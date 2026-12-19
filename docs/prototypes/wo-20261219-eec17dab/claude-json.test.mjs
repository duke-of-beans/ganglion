import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EARLIER_RESULTS_FLAG,
  earlierResultsEnabled,
  parseClaudeJson,
  collectAnswers,
  finalAnswer,
  answerText,
} from "./claude-json.mjs";

const payload = {
  type: "result",
  subtype: "success",
  result: "final answer",
  session_id: "abc",
};

test("old payload with no earlier_results yields only the final answer", () => {
  assert.equal(finalAnswer(payload), "final answer");
  assert.deepEqual(collectAnswers(payload), [
    { turn: "final", index: null, answer: "final answer" },
  ]);
  assert.equal(answerText(payload, { includeEarlier: true }), "final answer");
});

test("empty earlier_results is treated like absent", () => {
  const withEmpty = { ...payload, earlier_results: [] };
  assert.deepEqual(collectAnswers(withEmpty), [
    { turn: "final", index: null, answer: "final answer" },
  ]);
});

test("multi-turn payload keeps earlier answers in order before the final one", () => {
  const multi = {
    ...payload,
    earlier_results: [{ result: "first answer" }, { result: "second answer" }],
  };
  assert.deepEqual(collectAnswers(multi), [
    { turn: "earlier", index: 0, answer: "first answer" },
    { turn: "earlier", index: 1, answer: "second answer" },
    { turn: "final", index: null, answer: "final answer" },
  ]);
  assert.equal(
    answerText(multi, { includeEarlier: true }),
    "first answer\n\nsecond answer\n\nfinal answer",
  );
});

test("default field mode still returns only the final answer", () => {
  const multi = {
    ...payload,
    earlier_results: [{ result: "first answer" }],
  };
  assert.equal(answerText(multi, { includeEarlier: false }), "final answer");
});

test("accepts a JSON string and rejects a non-object", () => {
  assert.equal(finalAnswer(JSON.stringify(payload)), "final answer");
  assert.throws(() => parseClaudeJson("[1,2,3]"), TypeError);
  assert.throws(() => parseClaudeJson("null"), TypeError);
});

test("earlier entries that are strings or text objects are read", () => {
  const mixed = {
    ...payload,
    earlier_results: ["plain string", { text: "text field" }, { content: "content field" }, {}],
  };
  assert.deepEqual(
    collectAnswers(mixed).map((t) => t.answer),
    ["plain string", "text field", "content field", "final answer"],
  );
});

test("payload with no final result still surfaces earlier answers", () => {
  const onlyEarlier = { earlier_results: [{ result: "only answer" }] };
  assert.deepEqual(collectAnswers(onlyEarlier), [
    { turn: "earlier", index: 0, answer: "only answer" },
  ]);
  assert.equal(answerText(onlyEarlier, { includeEarlier: true }), "only answer");
});

test("flag is off unless explicitly enabled", () => {
  assert.equal(earlierResultsEnabled({}), false);
  assert.equal(earlierResultsEnabled({ [EARLIER_RESULTS_FLAG]: "0" }), false);
  assert.equal(earlierResultsEnabled({ [EARLIER_RESULTS_FLAG]: "false" }), false);
  assert.equal(earlierResultsEnabled({ [EARLIER_RESULTS_FLAG]: "1" }), true);
  assert.equal(earlierResultsEnabled({ [EARLIER_RESULTS_FLAG]: "TRUE" }), true);
  assert.equal(earlierResultsEnabled({ [EARLIER_RESULTS_FLAG]: "yes" }), true);
});
