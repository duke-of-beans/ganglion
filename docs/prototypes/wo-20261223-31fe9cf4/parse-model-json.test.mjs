import { test } from "node:test";
import assert from "node:assert/strict";
import { repairJson, parseModelJson } from "./parse-model-json.mjs";

test("repairs fences, prose, trailing commas", () => {
  assert.deepEqual(repairJson('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(repairJson('Here: {"a":[1,2,],} ok'), { a: [1, 2] });
  assert.throws(() => repairJson("no json"));
});

test("retries until valid, passes last error", async () => {
  const seen = [];
  const v = await parseModelJson(
    async (i, e) => (seen.push(e), i < 2 ? "garbage" : '{"ok":true}'),
    { validate: (x) => x.ok === true },
  );
  assert.deepEqual(v, { ok: true });
  assert.equal(seen.length, 3);
  assert.ok(seen[1] instanceof SyntaxError);
});

test("throws after retries; validation failure counts", async () => {
  let n = 0;
  await assert.rejects(parseModelJson(async () => (n++, '{"x":1}'), { validate: () => false, retries: 1 }));
  assert.equal(n, 2);
});
