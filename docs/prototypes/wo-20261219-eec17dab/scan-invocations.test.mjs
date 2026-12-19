import { test } from "node:test";
import assert from "node:assert/strict";
import { classifySource, scanText, verdictLabel } from "./scan-invocations.mjs";

test("detects a claude -p json invocation and its final-result parser", () => {
  const src = [
    'const r = await run("claude", ["-p", prompt, "--output-format", "json"]);',
    "const text = JSON.parse(r.stdout).result;",
  ].join("\n");
  const v = classifySource(src);
  assert.equal(v.invokesClaude, true);
  assert.equal(v.outputFormatJson, true);
  assert.equal(v.readsJsonResult, true);
  assert.equal(v.readsEarlierResults, false);
  assert.equal(verdictLabel(v), "reads final result only - may drop earlier turns");
});

test("recognises a parser that already reads earlier_results", () => {
  const src = [
    'const r = run("claude", ["-p", prompt, "--output-format", "json"]);',
    "const out = JSON.parse(r.stdout);",
    "const answers = [...(out.earlier_results ?? []), out].map((x) => x.result);",
  ].join("\n");
  const v = classifySource(src);
  assert.equal(v.readsEarlierResults, true);
  assert.equal(v.readsJsonResult, true);
  assert.equal(verdictLabel(v), "handles earlier_results");
});

test("ignores files that never invoke claude -p", () => {
  assert.equal(scanText("notes.md", "the result was good"), null);
  const v = classifySource('run("claude", ["-p", prompt]);');
  assert.equal(v.invokesClaude, true);
  assert.equal(v.outputFormatJson, false);
  assert.equal(v.readsJsonResult, false);
});

test("--output-format=json form is recognised", () => {
  const v = classifySource('claude -p --output-format=json | jq .result');
  assert.equal(v.outputFormatJson, true);
  assert.equal(v.invokesClaude, true);
});
