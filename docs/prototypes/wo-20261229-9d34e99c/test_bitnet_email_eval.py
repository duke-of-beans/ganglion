import json

import pytest

import bitnet_email_eval as ev


def test_taxonomy_tiers_are_consistent_and_nested():
    assert len(ev.LEAVES) == 20
    assert len(set(ev.LEAVES)) == 20
    for tier, expected in {8: 8, 12: 12, 16: 16, 20: 20}.items():
        assert len(ev.tier_categories(tier)) == expected
    # every leaf maps into exactly one category at each tier
    for leaf in ev.LEAVES:
        for tier in ev.TIERS:
            assert ev.tier_of(leaf, tier) is not None


def test_generate_emails_is_deterministic_and_balanced():
    a = ev.generate_emails()
    b = ev.generate_emails()
    assert a == b
    assert len(a) == 100
    assert len({e["id"] for e in a}) == 100
    counts = {}
    for email in a:
        counts[email["category"]] = counts.get(email["category"], 0) + 1
    assert set(counts) == set(ev.LEAVES)
    assert all(n == 5 for n in counts.values())
    for email in a:
        for real in ("gmail.com", "outlook.com", "yahoo.com", "hotmail.com"):
            assert real not in email["body"]


def test_parse_label_matches_case_and_punctuation():
    assert ev.parse_label("invoice-received") == "invoice-received"
    assert ev.parse_label("  The answer is Payment Reminder. ") == "payment-reminder"
    assert ev.parse_label("category: ACCOUNT_HELP") == "account-help"
    assert ev.parse_label("I cannot decide") is None
    # longest match wins when two leaf names overlap in text
    assert ev.parse_label("security-alert vs security") == "security-alert"


def test_build_prompt_lists_every_category_at_tier():
    prompt = ev.build_prompt({"subject": "Hi", "body": "There"}, tier=8)
    for category in ev.tier_categories(8):
        assert category in prompt
    assert "Category:" in prompt


def test_score_counts_unparsed_as_wrong():
    gold = ["invoice-received", "spam", "bug-report"]
    pred = ["invoice-received", "newsletter", None]
    out = ev.score(gold, pred)
    assert out["total"] == 3
    assert out["unparsed"] == 1
    # tier 8: invoice-received correct, spam->newsletter both personal-low-priority
    assert out["per_tier"]["8"]["correct"] == 2
    assert out["per_tier"]["8"]["accuracy"] == pytest.approx(2 / 3, abs=1e-4)
    assert out["per_tier"]["8"]["accuracy_parsed"] == 1.0
    assert out["per_tier"]["20"]["correct"] == 1


def test_evaluate_with_fake_classifier_reports_schema():
    emails = ev.generate_emails(per_category=1)
    gold = [e["category"] for e in emails]

    def fake(email):
        return {
            "label": email["category"],
            "raw": email["category"],
            "elapsed_s": 0.01,
            "prompt_tokens": 100,
            "completion_tokens": 2,
        }

    out = ev.evaluate(emails, fake, model_name="fake.gguf", load_s=0.5)
    assert out["emails"] == 20
    assert out["scores"]["per_tier"]["20"]["accuracy"] == 1.0
    assert out["completion_tokens_per_s"] > 0
    assert out["peak_rss_mb"] > 0
    assert len(out["predictions"]) == 20
    doc = ev.result_document(out, "/models/fake.gguf")
    assert doc["ran"] is True
    assert "fake" not in doc["result"]
    assert "100%" in doc["result"]
    assert doc["not_run_because"] is None
    assert len(doc["next"]) == 3
    json.dumps(doc)


def test_make_classifier_parses_model_response():
    class FakeLlama:
        def __call__(self, prompt, **kwargs):
            assert "Category:" in prompt
            return {"choices": [{"text": " invoice-received\n"}], "usage": {"prompt_tokens": 10, "completion_tokens": 2}}

    classify = ev.make_classifier(FakeLlama())
    out = classify({"subject": "Invoice 1", "body": "Please pay"})
    assert out["label"] == "invoice-received"
    assert out["prompt_tokens"] == 10
    assert out["completion_tokens"] == 2
    assert out["elapsed_s"] >= 0


def test_baseline_labels_and_comparison(tmp_path):
    emails = ev.generate_emails(per_category=1)
    path = tmp_path / "baseline.json"
    path.write_text(json.dumps({e["id"]: e["category"] for e in emails}))
    labels = ev.load_baseline_labels(str(path), emails)
    assert labels == [e["category"] for e in emails]
    baseline_scores = ev.score([e["category"] for e in emails], labels)

    def fake(email):
        return {"label": email["category"], "raw": "", "elapsed_s": 0.01, "prompt_tokens": 1, "completion_tokens": 1}

    out = ev.evaluate(emails, fake, model_name="fake.gguf")
    doc = ev.result_document(out, "/models/fake.gguf", baseline_scores)
    assert "Current-lane baseline" in doc["result"]
    assert doc["metrics"]["baseline_scores"]["per_tier"]["20"]["accuracy"] == 1.0


def test_evaluate_handles_partial_parse():
    emails = ev.generate_emails(per_category=1)
    calls = {"n": 0}

    def half(email):
        calls["n"] += 1
        label = email["category"] if calls["n"] % 2 == 0 else None
        return {"label": label, "raw": "", "elapsed_s": 0.01, "prompt_tokens": 1, "completion_tokens": 1}

    out = ev.evaluate(emails, half, model_name="fake.gguf")
    assert out["scores"]["unparsed"] == 10
    assert out["scores"]["per_tier"]["20"]["accuracy"] == 0.5


def test_dry_run_does_not_touch_model(capsys):
    rc = ev.main([])
    assert rc == 0
    payload = json.loads(capsys.readouterr().out)
    assert payload == {"emails": 100, "categories": 20, "tiers": [8, 12, 16, 20]}
