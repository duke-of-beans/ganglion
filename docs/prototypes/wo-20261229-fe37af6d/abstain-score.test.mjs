import test from "node:test";
import assert from "node:assert/strict";
import { score } from "./abstain-score.mjs";

test("counts per model", () => {
  const s = score([
    '{"model":"a","error":"no JSON object"}',
    '{"model":"a","abstain":true}',
    '{"model":"a","confidence":0.9,"correct":false}',
    '{"model":"b","confidence":0.9,"correct":true}',
    "garbage",
  ]);
  assert.deepEqual(s.a, { n: 3, abstain: 1, noJson: 1, confidentWrong: 1, confidentRight: 0 });
  assert.equal(s.b.confidentRight, 1);
});
