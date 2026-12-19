// Prototype: read Claude Code's `claude -p --output-format json` payload
// without dropping earlier answers.
//
// Claude Code 2.1.353 adds `earlier_results` to that payload: the answers of
// earlier turns when background work starts another turn. Runners that read
// only the final `result` field return the last answer and silently drop the
// earlier ones. This module keeps the existing single-`result` behaviour by
// default and can include `earlier_results` behind a flag.
//
// Flag: GANGLION_CLAUDE_EARLIER_RESULTS=1 (or "true"). Default: off, so this
// changes nothing until a caller opts in.

export const EARLIER_RESULTS_FLAG = "GANGLION_CLAUDE_EARLIER_RESULTS";

export function earlierResultsEnabled(env = process.env) {
  const raw = env[EARLIER_RESULTS_FLAG];
  if (raw == null) return false;
  const v = String(raw).trim().toLowerCase();
  return v === "1" || v === "true" || v === "yes";
}

export function parseClaudeJson(raw) {
  const value = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("claude json: expected a top-level object");
  }
  return value;
}

function normalizeAnswer(entry) {
  if (entry == null) return null;
  if (typeof entry === "string") return entry;
  if (typeof entry === "object") {
    if (typeof entry.result === "string") return entry.result;
    if (typeof entry.text === "string") return entry.text;
    if (typeof entry.content === "string") return entry.content;
  }
  return null;
}

// Every answer in the payload, oldest first, final answer last. An older
// payload with no `earlier_results` yields exactly one final turn; an empty
// `earlier_results` array yields the same. Unreadable earlier entries are
// skipped rather than throwing.
export function collectAnswers(raw) {
  const payload = parseClaudeJson(raw);
  const earlier = Array.isArray(payload.earlier_results) ? payload.earlier_results : [];
  const turns = [];
  earlier.forEach((entry, index) => {
    const answer = normalizeAnswer(entry);
    if (answer !== null) turns.push({ turn: "earlier", index, answer });
  });
  const final = normalizeAnswer(payload);
  if (final !== null) turns.push({ turn: "final", index: null, answer: final });
  return turns;
}

// The single final answer, exactly as existing parsers read it.
export function finalAnswer(raw) {
  return normalizeAnswer(parseClaudeJson(raw));
}

// Answer text for a caller. Default preserves the old behaviour: final only.
// With includeEarlier (or the flag) earlier answers are prepended, so a runner
// that only surfaces one string no longer loses the earlier turns.
export function answerText(raw, { includeEarlier = earlierResultsEnabled() } = {}) {
  const payload = parseClaudeJson(raw);
  const final = normalizeAnswer(payload);
  if (!includeEarlier) return final;
  const earlier = collectAnswers(payload)
    .filter((t) => t.turn === "earlier")
    .map((t) => t.answer);
  const parts = [...earlier];
  if (final !== null) parts.push(final);
  return parts.length > 0 ? parts.join("\n\n") : null;
}
