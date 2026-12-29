# Greg's "I don't know" as a score (wo-20261229-fe37af6d)

## Built
`docs/prototypes/wo-20261229-fe37af6d/abstain-score.mjs`: reads JSONL logs and prints, per model, counts of abstains, `no JSON object` failures, and confident-but-wrong vs confident-right (confidence >= 0.8). Test alongside it.

## Finding
No pitch-verifier or dispatch logs exist in this repo or sandbox (searched for `*.jsonl|log|ndjson` and the string `no JSON object`; only STATUS.md mentions the idea). So the numbers are not produced yet: `ran: false`.

## Try
`node docs/prototypes/wo-20261229-fe37af6d/abstain-score.mjs path/to/verifier.jsonl path/to/dispatch.jsonl`
`node --test docs/prototypes/wo-20261229-fe37af6d/abstain-score.test.mjs`

The record shape (`model`, `error`, `abstain`, `confidence`, `correct`) is assumed; adjust once a real log is seen.

## Next
1. Run on the real logs on the Greg host and report the counts.
2. Make the verifier log `confidence` and `correct`. Without them the confidence-vs-correctness curve cannot be drawn.
3. Bucket confidence and plot the calibration curve.
