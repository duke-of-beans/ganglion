#!/usr/bin/env python3
"""Prototype: does BitNet b1.58 2B4T triage email on CPU?

Runs a quantised BitNet b1.58 2B4T GGUF through llama.cpp (via
llama-cpp-python) on 100 synthetic emails labelled with a 20-category
email taxonomy and reports accuracy at the 8/12/16/20-category tiers,
tokens/sec and peak RSS.

No real mail. The taxonomy in this file is a stand-in for the
Maciejewska catalog, which does not live in this repo; swap LEAF_SPECS
for the real one before trusting the numbers.

Usage:
    python3 bitnet_email_eval.py --fetch-model --run
    python3 bitnet_email_eval.py --run --model /path/to/ggml-model-i2_s.gguf
"""

from __future__ import annotations

import argparse
import json
import os
import random
import re
import resource
import sys
import time
import urllib.request
from pathlib import Path

TIERS = (8, 12, 16, 20)

# leaf -> (tier8, tier12, tier16, prompt description). The leaf is tier20.
LEAF_SPECS = [
    ("invoice-received", "billing-invoices", "invoice", "invoice-received", "A supplier sends an invoice for goods or services."),
    ("payment-reminder", "billing-invoices", "invoice", "payment-reminder", "A reminder that an invoice is due or overdue."),
    ("expense-reimbursement", "billing-invoices", "expense", "expense-reimbursement", "An employee asks to be reimbursed for an expense."),
    ("inbound-lead", "sales-leads", "lead", "inbound-lead", "A prospective customer asks about buying."),
    ("quote-request", "sales-leads", "lead", "quote-request", "A prospect requests a price quote or proposal."),
    ("partnership-outreach", "sales-leads", "partner", "partnership-outreach", "Another company proposes a partnership or integration."),
    ("bug-report", "support-complaints", "product-support", "product-support", "A user reports a product bug or error."),
    ("account-help", "support-complaints", "product-support", "product-support", "A user asks for help with their account or how to use a feature."),
    ("complaint-escalation", "support-complaints", "complaint", "complaint-escalation", "A customer complains and asks for escalation or a refund."),
    ("meeting-request", "scheduling-meetings", "scheduling", "scheduling", "Someone asks to book a meeting or call."),
    ("calendar-change", "scheduling-meetings", "scheduling", "scheduling", "Someone reschedules or cancels an existing meeting."),
    ("vendor-onboarding", "vendor-procurement", "vendor", "vendor-onboarding", "A vendor sends onboarding or tax paperwork."),
    ("purchase-order", "vendor-procurement", "vendor", "purchase-order", "A purchase order or order confirmation is exchanged."),
    ("job-application", "hr-recruiting", "hiring", "job-application", "A candidate applies for a job or sends a CV."),
    ("employee-request", "hr-recruiting", "people-ops", "people-ops", "An employee asks HR for leave, equipment or a policy answer."),
    ("security-alert", "security-alerts", "security-ops", "security-ops", "A security tool reports a login, breach or suspicious activity."),
    ("service-monitoring", "security-alerts", "security-ops", "security-ops", "An automated monitor reports service health or downtime."),
    ("newsletter", "personal-low-priority", "noise", "newsletter", "A newsletter or marketing digest."),
    ("social-invite", "personal-low-priority", "noise", "social-and-spam", "A personal or social invitation."),
    ("spam", "personal-low-priority", "noise", "social-and-spam", "Unsolicited bulk mail, scams or phishing."),
]

LEAVES = [s[0] for s in LEAF_SPECS]
DESCRIPTIONS = {s[0]: s[4] for s in LEAF_SPECS}


def _tier_map(index: int) -> dict[str, str]:
    return {s[0]: s[index] for s in LEAF_SPECS}


TIER_MAP = {
    8: _tier_map(1),
    12: _tier_map(2),
    16: _tier_map(3),
    20: {leaf: leaf for leaf in LEAVES},
}


def tier_categories(tier: int) -> list[str]:
    return sorted(set(TIER_MAP[tier].values()))


def tier_of(leaf: str, tier: int) -> str | None:
    if tier == 20:
        return leaf if leaf in DESCRIPTIONS else None
    return TIER_MAP[tier].get(leaf)


def build_system_prompt(tier: int = 20) -> str:
    lines = [
        "You sort business email into exactly one category.",
        "Reply with the category name only. No explanation.",
        "",
        "Categories:",
    ]
    for category in tier_categories(tier):
        if tier == 20:
            desc = DESCRIPTIONS[category]
        else:
            members = [leaf for leaf in LEAVES if tier_of(leaf, tier) == category]
            desc = "; ".join(DESCRIPTIONS[m] for m in members)
        lines.append(f"- {category}: {desc}")
    return "\n".join(lines)


def build_prompt(email: dict, tier: int = 20) -> str:
    return (
        f"{build_system_prompt(tier)}\n\n"
        f"Subject: {email['subject']}\n\n"
        f"Body:\n{email['body']}\n\n"
        "Category:"
    )


_NORMALISE = re.compile(r"[^a-z0-9]+")


def _norm(text: str) -> str:
    return _NORMALISE.sub("-", text.lower()).strip("-")


def parse_label(text: str) -> str | None:
    """Return the first leaf category named in model output, if any."""
    haystack = f"-{_norm(text)}-"
    best = None
    for leaf in LEAVES:
        needle = f"-{_norm(leaf)}-"
        if needle in haystack:
            if best is None or len(leaf) > len(best):
                best = leaf
    return best


# --- synthetic mail ---------------------------------------------------------

_NAMES = ["Alex Moreau", "Priya Nair", "Sam Okafor", "Lena Fischer", "Tomas Rios", "Mei Chen", "Noor Haddad", "Ivan Petrov"]
_COMPANIES = ["Northwind Tools", "Acme Logistics", "Blue Harbor Ltd", "Cedar Analytics", "Kestrel Design", "Ridgeway Foods"]
_DOMAINS = ["example.com", "example.org", "example.net"]


def _person(rng: random.Random) -> str:
    return rng.choice(_NAMES)


def _company(rng: random.Random) -> str:
    return rng.choice(_COMPANIES)


def _mail(rng: random.Random) -> str:
    return f"{_person(rng).split()[0].lower()}@{rng.choice(_DOMAINS)}"


def _amount(rng: random.Random) -> str:
    return f"{rng.randint(50, 9500)}.{rng.randint(10, 99)}"


_TEMPLATES: dict[str, list[tuple[str, str]]] = {
    "invoice-received": [
        ("Invoice {n} from {co}", "Hi, please find invoice {n} attached for {amt} EUR covering last month's services. Payment terms are 30 days."),
        ("New invoice {n}", "Attached is invoice {n} for {amt} EUR. Let us know if you need a PO number referenced."),
        ("Remittance for invoice {n}", "Our finance team sent invoice {n} ({amt} EUR) for the recent delivery. Please confirm receipt."),
        ("Invoice {n} due on receipt", "Please find invoice {n} for {amt} EUR. It is due on receipt as agreed in the contract."),
        ("Supplier invoice {n}", "Hello, invoice {n} for {amt} EUR is attached. Thank you for your business."),
    ],
    "payment-reminder": [
        ("Reminder: invoice {n} overdue", "This is a friendly reminder that invoice {n} for {amt} EUR was due last week and is now overdue."),
        ("Past due balance {n}", "Our records show invoice {n} ({amt} EUR) remains unpaid. Please arrange payment this week."),
        ("Second notice for invoice {n}", "We have not received payment for invoice {n} of {amt} EUR. Please advise on the status."),
        ("Overdue: {amt} EUR", "Invoice {n} for {amt} EUR is 14 days past due. A late fee may apply if it stays unpaid."),
        ("Payment status request", "Could you confirm when invoice {n} ({amt} EUR) will be paid? It shows as outstanding."),
    ],
    "expense-reimbursement": [
        ("Expense claim for {evt}", "Hi, I paid {amt} EUR for {evt} on the company card and need reimbursement. Receipt attached."),
        ("Reimbursement request", "Please reimburse my travel costs of {amt} EUR for the {evt} trip. All receipts are in the portal."),
        ("Expenses from {evt}", "Submitting {amt} EUR of expenses for {evt}: taxi, hotel and meals. Thanks."),
        ("Mileage and parking claim", "Claiming {amt} EUR for mileage and parking during {evt}. Happy to provide details."),
        ("Out-of-pocket costs", "I covered {amt} EUR of client dinner costs at {evt}. Can this go through payroll?"),
    ],
    "inbound-lead": [
        ("Question about your product", "Hi, I found {co} online and want to know whether your product fits a 40-person team. Can we talk?"),
        ("Evaluating {co}", "We are comparing vendors for a project this quarter and would like a short intro to your offering."),
        ("Interested in a demo", "I lead operations at {co} and would like a demo of your platform for our support team."),
        ("New enquiry from {co}", "A colleague recommended you. We need a tool for invoice processing and would like pricing."),
        ("Looking for a solution", "Our current setup is not working and we are shopping for an alternative. Are you taking new customers?"),
    ],
    "quote-request": [
        ("Quote for {n} seats", "Please send a quote for {n} seats of your product, billed annually, starting next month."),
        ("Proposal for {co}", "Could you prepare a proposal and price for a rollout across our {n} offices?"),
        ("Pricing for integration", "We need an estimate for the API integration described in the attached brief. What would it cost?"),
        ("RFQ: {co} project", "Attached is our request for quotation for the {evt} project. Please return pricing by Friday."),
        ("Budget estimate needed", "Can you give a rough budget for {n} users plus onboarding? We are preparing next year's plan."),
    ],
    "partnership-outreach": [
        ("Partnership idea with {co}", "I work at {co} and think our products complement each other. Would you explore a referral partnership?"),
        ("Integration proposal", "We would like to integrate your API into our platform and co-market the result. Open to a call?"),
        ("Reseller opportunity", "Our agency serves 200 clients who need what you sell. Could we discuss a reseller arrangement?"),
        ("Joint webinar?", "Would {co} be interested in co-hosting a webinar for our shared audience next quarter?"),
        ("Strategic alliance", "We are mapping partners in this space and see a strong fit with your team. Who handles partnerships?"),
    ],
    "bug-report": [
        ("Error when exporting report", "Clicking Export throws 'HTTP 500' and the CSV never downloads. This started after yesterday's release."),
        ("Login loop on Safari", "The app keeps redirecting me back to the login page on Safari. Chrome works fine."),
        ("Crash on upload", "Uploading a file over 20 MB crashes the tab. Console shows a memory error. Reproducible every time."),
        ("Wrong totals in dashboard", "The dashboard total is off by a factor of ten for this month. Screenshot attached."),
        ("Broken email notifications", "I stopped receiving assignment emails three days ago. Others on my team see the same thing."),
    ],
    "account-help": [
        ("How do I add a teammate?", "I cannot find where to invite a colleague. Can you point me to the right settings page?"),
        ("Reset my password", "I am locked out and the reset email never arrives. Can you check my account?"),
        ("Change billing address", "Where do I update the billing address on our account? I do not see the field."),
        ("Enable two-factor", "How do I turn on two-factor authentication for my user? The help article is unclear."),
        ("Transfer ownership", "The original admin left the company. How do we move account ownership to me?"),
    ],
    "complaint-escalation": [
        ("Very unhappy with service", "This is the third time our order arrived late. I want to escalate and discuss a refund."),
        ("Escalating ticket {n}", "Your support has not resolved ticket {n} in two weeks. Please involve a manager."),
        ("Requesting a refund", "The product does not do what the sales page promised. I am requesting a full refund."),
        ("Formal complaint", "I am filing a formal complaint about the damaged delivery and the rude response I received."),
        ("Cancelling unless fixed", "If this outage is not resolved today we will cancel the contract and dispute the charge."),
    ],
    "meeting-request": [
        ("Can we meet next week?", "Are you free for a 30-minute call on Tuesday or Wednesday to go over the project?"),
        ("Intro call with {co}", "I would like to schedule an introduction with your team. Does Thursday at 10:00 work?"),
        ("Kickoff meeting", "Let us book the project kickoff. Please send a few slots that suit you this month."),
        ("Coffee to discuss {evt}", "Would you have time for coffee before {evt} to align on the agenda?"),
        ("Quarterly review", "Time to book our quarterly review. I propose the first week of next month."),
    ],
    "calendar-change": [
        ("Rescheduling our 2pm", "Something came up. Can we move our 2pm call to tomorrow morning?"),
        ("Cancel Friday's meeting", "I need to cancel Friday's planning session. Let us find a new date next week."),
        ("Meeting moved to 3pm", "The room booking changed, so our meeting is now at 3pm instead of 1pm."),
        ("Apologies, need to shift", "I am double-booked at the time we agreed. Could we push our meeting by an hour?"),
        ("Updating the invite", "Please note the workshop has moved to Thursday. I will send an updated invite."),
    ],
    "vendor-onboarding": [
        ("Vendor setup form", "To onboard {co} as a supplier, please complete the attached W-9 and banking details form."),
        ("New supplier packet", "Welcome aboard. Attached is the supplier packet: tax form, insurance certificate and contacts."),
        ("Banking details for {co}", "Please update our remittance details using the attached vendor change form."),
        ("Compliance documents", "We need your signed data-processing agreement and company registration before we can pay."),
        ("Onboarding call for vendors", "Our procurement team would like a short call to complete vendor onboarding for {co}."),
    ],
    "purchase-order": [
        ("PO {n} for {co}", "Attached is purchase order {n} for the agreed items. Please confirm acceptance and delivery date."),
        ("Order confirmation {n}", "We confirm order {n} for {n} units. Shipping is scheduled for next Monday."),
        ("PO amendment", "Please update purchase order {n} to add ten more units and the extended warranty."),
        ("Goods received note", "The delivery against PO {n} arrived complete. Please invoice against this order."),
        ("Blanket PO renewal", "Your blanket purchase order {n} is up for renewal. Confirm the same quantities for next year?"),
    ],
    "job-application": [
        ("Application: operations role", "I am applying for the operations role. My CV and cover letter are attached."),
        ("Candidate for {co}", "I saw the opening on your site and would love to apply. Five years of relevant experience."),
        ("Following up on application", "I applied two weeks ago and wanted to reiterate my interest in the analyst position."),
        ("Referral: {person}", "{person} suggested I reach out about the engineering opening. Resume attached."),
        ("Portfolio for design role", "Please find my portfolio for the product design position. Happy to do a test task."),
    ],
    "employee-request": [
        ("Annual leave request", "I would like to take leave from the 8th to the 12th. My calendar is clear that week."),
        ("New laptop request", "My laptop is five years old and struggling. Can I request a replacement through IT?"),
        ("Policy question", "What is the policy on working abroad for two weeks? I could not find it in the handbook."),
        ("Parental leave paperwork", "I am planning parental leave in spring. What paperwork do I need to start?"),
        ("Training budget", "Can I use the training budget for a certification course next month?"),
    ],
    "security-alert": [
        ("New sign-in from unrecognised device", "A new sign-in to your account came from an unrecognised Windows device in another country."),
        ("Password breach detected", "A password used on your account appeared in a public breach. Change it now."),
        ("Suspicious OAuth grant", "An application was granted access to your mailbox. If this was not you, revoke it."),
        ("Failed login attempts", "We blocked 20 failed login attempts against your account in the last hour."),
        ("Malware blocked", "Our endpoint tool quarantined a suspicious attachment opened on your workstation."),
    ],
    "service-monitoring": [
        ("[ALERT] API latency high", "API p95 latency exceeded 2s for 10 minutes. Current value 2.8s. Runbook attached."),
        ("[RECOVERED] Database", "The primary database is healthy again after 4 minutes of replication lag."),
        ("Cron job failed", "Nightly billing job exited with code 1 at 02:00. See logs in the linked dashboard."),
        ("Disk usage at 91%", "Disk usage on worker-3 is at 91 percent. Cleanup is recommended within 24 hours."),
        ("Certificate expires in 7 days", "The TLS certificate for api.example.com expires in seven days. Renew it soon."),
    ],
    "newsletter": [
        ("This week in {evt}", "Our weekly digest: five stories on {evt}, a product update and a reader Q&A."),
        ("{co} monthly newsletter", "The latest news from {co}: new features, upcoming events and a customer story."),
        ("Webinar replay available", "Missed our webinar on {evt}? Watch the replay and download the slides."),
        ("Tips and tricks for {evt}", "Ten practical tips for {evt}, plus a discount code for subscribers."),
        ("Product update bulletin", "Here is what shipped this month, what is coming next and how to give feedback."),
    ],
    "social-invite": [
        ("Dinner on Saturday?", "A few of us are getting dinner on Saturday. Want to join? No work talk, promise."),
        ("Birthday drinks", "Come celebrate my birthday on Friday at the usual place. Bring nothing but yourself."),
        ("Weekend hike", "We are hiking the ridge on Sunday morning. Meet at the trailhead at 8."),
        ("Board game night", "Board games at ours on Thursday. We will order pizza; let me know if you can make it."),
        ("Wedding save-the-date", "Save the date for our wedding next summer. Formal invitation to follow."),
    ],
    "spam": [
        ("You have won a prize!", "Congratulations, your address was selected for a 1000 EUR gift card. Click here to claim now."),
        ("Urgent: verify your account", "Your mailbox will be closed unless you confirm your password at the link below within 24 hours."),
        ("Cheap loans approved", "Guaranteed approval for a loan up to 50000 EUR. No credit check. Reply STOP to opt out."),
        ("Work from home, earn {amt}", "Make {amt} EUR a week from home with this simple system. Limited spots available."),
        ("Final notice from customs", "A parcel is held at customs. Pay the release fee immediately or it will be returned."),
    ],
}


def generate_emails(seed: int = 20261229, per_category: int = 5) -> list[dict]:
    """Deterministic synthetic emails, `per_category` per leaf (default 100)."""
    rng = random.Random(seed)
    events = ["the conference", "the product launch", "the audit", "the offsite", "the migration"]
    emails = []
    for leaf in LEAVES:
        templates = _TEMPLATES[leaf]
        for i in range(per_category):
            subject_t, body_t = templates[i % len(templates)]
            fill = {
                "n": str(rng.randint(1000, 9999)),
                "co": _company(rng),
                "amt": _amount(rng),
                "evt": rng.choice(events),
                "person": _person(rng),
            }
            emails.append({
                "id": f"{leaf}-{i + 1}",
                "category": leaf,
                "subject": subject_t.format(**fill),
                "body": body_t.format(**fill),
            })
    rng.shuffle(emails)
    return emails


# --- scoring ----------------------------------------------------------------

def score(gold: list[str], pred: list[str | None]) -> dict:
    out = {"total": len(gold), "per_tier": {}, "unparsed": 0}
    for tier in TIERS:
        correct = 0
        parsed = 0
        for g, p in zip(gold, pred):
            if p is None:
                continue
            parsed += 1
            if tier_of(p, tier) == tier_of(g, tier):
                correct += 1
        out["per_tier"][str(tier)] = {
            "correct": correct,
            "parsed": parsed,
            "accuracy": round(correct / len(gold), 4) if gold else 0.0,
            "accuracy_parsed": round(correct / parsed, 4) if parsed else 0.0,
        }
    out["unparsed"] = sum(1 for p in pred if p is None)
    return out


# --- model execution --------------------------------------------------------

def load_llama(model_path: str, threads: int, ctx: int):
    from llama_cpp import Llama  # imported lazily so tests need no model
    started = time.perf_counter()
    llm = Llama(model_path=model_path, n_ctx=ctx, n_threads=threads, verbose=False)
    return llm, time.perf_counter() - started


def make_classifier(llm, tier: int = 20, max_tokens: int = 8):
    def classify(email: dict):
        prompt = build_prompt(email, tier)
        started = time.perf_counter()
        resp = llm(prompt, max_tokens=max_tokens, temperature=0.0, stop=["\n"], echo=False)
        elapsed = time.perf_counter() - started
        text = resp["choices"][0]["text"]
        usage = resp.get("usage") or {}
        return {
            "label": parse_label(text),
            "raw": text.strip(),
            "elapsed_s": elapsed,
            "prompt_tokens": int(usage.get("prompt_tokens", 0)),
            "completion_tokens": int(usage.get("completion_tokens", 0)),
        }
    return classify


def evaluate(emails: list[dict], classify, model_name: str, load_s: float = 0.0) -> dict:
    started = time.perf_counter()
    results = [classify(email) for email in emails]
    wall_s = time.perf_counter() - started
    gold = [e["category"] for e in emails]
    pred = [r["label"] for r in results]
    scores = score(gold, pred)
    gen_s = sum(r["elapsed_s"] for r in results)
    completion_tokens = sum(r["completion_tokens"] for r in results)
    prompt_tokens = sum(r["prompt_tokens"] for r in results)
    peak_mb = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024.0
    return {
        "model": model_name,
        "emails": len(emails),
        "lead_time_s": round(load_s, 3),
        "wall_s": round(wall_s, 3),
        "completion_tokens": completion_tokens,
        "prompt_tokens": prompt_tokens,
        "completion_tokens_per_s": round(completion_tokens / gen_s, 2) if gen_s else 0.0,
        "total_tokens_per_s": round((completion_tokens + prompt_tokens) / gen_s, 2) if gen_s else 0.0,
        "peak_rss_mb": round(peak_mb, 1),
        "scores": scores,
        "predictions": [
            {"id": e["id"], "gold": g, "pred": r["label"], "raw": r["raw"]}
            for e, g, r in zip(emails, gold, results)
        ],
    }


MODEL_URL = "https://huggingface.co/microsoft/bitnet-b1.58-2B-4T-gguf/resolve/main/ggml-model-i2_s.gguf?download=true"
DEFAULT_MODEL = Path(__file__).parent / "models" / "ggml-model-i2_s.gguf"


def fetch_model(dest: Path = DEFAULT_MODEL) -> Path:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists():
        return dest
    print(f"downloading {MODEL_URL} -> {dest}", flush=True)
    urllib.request.urlretrieve(MODEL_URL, dest)
    return dest


def load_baseline_labels(path: str, emails: list[dict]) -> list[str | None]:
    raw = json.loads(Path(path).read_text())
    if not isinstance(raw, dict):
        raise ValueError("baseline labels must be a JSON object of {email id: category}")
    return [raw.get(email["id"]) for email in emails]


def result_document(eval_out: dict, model_path: str, baseline_scores: dict | None = None) -> dict:
    per = eval_out["scores"]["per_tier"]
    acc = {t: per[str(t)]["accuracy"] for t in TIERS}
    summary = (
        f"BitNet b1.58 2B4T (CPU, {eval_out['emails']} synthetic emails) scored "
        f"{acc[8]:.0%}/{acc[12]:.0%}/{acc[16]:.0%}/{acc[20]:.0%} at the 8/12/16/20-category "
        f"tiers, at {eval_out['completion_tokens_per_s']:.1f} generated tokens/s, "
        f"peak RSS {eval_out['peak_rss_mb']:.0f} MB."
    )
    if baseline_scores is not None:
        base = {t: baseline_scores["per_tier"][str(t)]["accuracy"] for t in TIERS}
        summary += (
            f" Current-lane baseline on the same emails: "
            f"{base[8]:.0%}/{base[12]:.0%}/{base[16]:.0%}/{base[20]:.0%}."
        )
    metrics = dict(eval_out)
    if baseline_scores is not None:
        metrics["baseline_scores"] = baseline_scores
    return {
        "ran": True,
        "result": summary,
        "data": f"{eval_out['emails']} synthetic emails (5 per category, 20 categories), no real mail; {Path(model_path).name} on CPU",
        "not_run_because": None,
        "next": [
            {"task": "Replace the stand-in taxonomy in LEAF_SPECS with the real Maciejewska catalog and rerun.", "why": "The accuracy figures only mean something against Greg's actual categories.", "obvious": True, "repo": "duke-of-beans/ganglion", "needs_david": None},
            {"task": "Export the current poller classifier's labels on the same 100 emails and rerun with --baseline-labels.", "why": "Beating the current lane, not just scoring well, is the point.", "obvious": True, "repo": "duke-of-beans/ganglion-private", "needs_david": None},
            {"task": "Try a larger n_ctx and few-shot examples per category to lift the tier-20 accuracy.", "why": "Zero-shot label matching loses on unparsed output; few-shot usually fixes that.", "obvious": False, "repo": "duke-of-beans/ganglion", "needs_david": None},
        ],
        "metrics": metrics,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", action="store_true", help="run the model (otherwise build emails only)")
    parser.add_argument("--model", default=os.environ.get("BITNET_GGUF", str(DEFAULT_MODEL)))
    parser.add_argument("--fetch-model", action="store_true", help="download the GGUF if missing")
    parser.add_argument("--threads", type=int, default=os.cpu_count() or 4)
    parser.add_argument("--ctx", type=int, default=2048)
    parser.add_argument("--max-tokens", type=int, default=8)
    parser.add_argument("--baseline-labels", help="JSON {email id: category} from the current lane, for comparison")
    parser.add_argument("--out", default=str(Path(__file__).parent.parent / "RESULT-c9cc31e17a64.json"))
    args = parser.parse_args(argv)

    emails = generate_emails()
    if not args.run:
        print(json.dumps({"emails": len(emails), "categories": len(LEAVES), "tiers": TIERS}, indent=2))
        return 0

    model_path = Path(args.model)
    if args.fetch_model and not model_path.exists():
        model_path = fetch_model(model_path if model_path != DEFAULT_MODEL else DEFAULT_MODEL)
    if not model_path.exists():
        print(f"model not found: {model_path} (use --fetch-model or --model)", file=sys.stderr)
        return 2

    try:
        llm, load_s = load_llama(str(model_path), args.threads, args.ctx)
    except ImportError:
        print("llama-cpp-python is not installed: pip install llama-cpp-python", file=sys.stderr)
        return 2

    classify = make_classifier(llm, tier=20, max_tokens=args.max_tokens)
    eval_out = evaluate(emails, classify, model_name=model_path.name, load_s=load_s)

    baseline_scores = None
    if args.baseline_labels:
        baseline_scores = score([e["category"] for e in emails], load_baseline_labels(args.baseline_labels, emails))
        eval_out["baseline_scores"] = baseline_scores

    document = result_document(eval_out, str(model_path), baseline_scores)
    Path(args.out).write_text(json.dumps(document, indent=2) + "\n")
    print(document["result"])
    print(f"wrote {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
