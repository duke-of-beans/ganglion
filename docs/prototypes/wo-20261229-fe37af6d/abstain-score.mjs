// Per-model counts of abstains, no-JSON failures, confident-but-wrong. Usage: node abstain-score.mjs log.jsonl...
import { readFileSync } from "node:fs";

// shortcut: assumed record shape {model, error?, abstain?, confidence?, correct?}; adapt once real log schema is seen.
export function score(lines, threshold = 0.8) {
  const out = {};
  for (const l of lines) {
    let r;
    try { r = JSON.parse(l); } catch { continue; }
    if (!r || typeof r !== "object") continue;
    const m = (out[r.model ?? "unknown"] ??= { n: 0, abstain: 0, noJson: 0, confidentWrong: 0, confidentRight: 0 });
    m.n++;
    if (/no JSON object/i.test(String(r.error ?? ""))) m.noJson++;
    else if (r.abstain === true || /don'?t know/i.test(String(r.verdict ?? ""))) m.abstain++;
    else if (typeof r.confidence === "number" && r.confidence >= threshold && typeof r.correct === "boolean") {
      r.correct ? m.confidentRight++ : m.confidentWrong++;
    }
  }
  return out;
}

if (process.argv[1]?.endsWith("abstain-score.mjs")) {
  const lines = process.argv.slice(2).flatMap((f) => readFileSync(f, "utf8").split("\n").filter(Boolean));
  console.log(JSON.stringify({ records: lines.length, perModel: score(lines) }, null, 2));
}
