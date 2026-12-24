import test from "node:test";
import assert from "node:assert/strict";
import { countedParse, stats, resetStats } from "./counted-parse.mjs";

test("repairs fenced json, no retry", async () => {
  resetStats();
  const v = await countedParse(() => '```json\n{"a":1,}\n```');
  assert.deepEqual(v, { a: 1 });
  assert.deepEqual({ ...stats }, { calls: 1, retries: 0, failures: 0 });
});

test("retries then succeeds", async () => {
  resetStats();
  const v = await countedParse((i) => (i < 2 ? "nope" : '{"ok":true}'));
  assert.deepEqual(v, { ok: true });
  assert.deepEqual({ ...stats }, { calls: 1, retries: 2, failures: 0 });
});

test("counts failure when exhausted or invalid", async () => {
  resetStats();
  await assert.rejects(countedParse(() => "nope", { retries: 1 }));
  await assert.rejects(countedParse(() => "{}", { validate: (v) => "x" in v, retries: 0 }));
  assert.deepEqual({ ...stats }, { calls: 2, retries: 1, failures: 2 });
});
