# Prototype: Claude Code `earlier_results`

Order: wo-20261219-eec17dab
Hypothesis under test: runners that call `claude -p --output-format json` and
read only the final `result` drop answers that Claude Code 2.1.353 now puts in
`earlier_results` when background work starts another turn.

## What this is

Two small files plus tests, in their own directory, with no change to any
existing behaviour:

- `claude-json.mjs` - a parser for the JSON payload. `finalAnswer()` keeps the
  old single-`result` behaviour. `collectAnswers()` returns every turn
  (earlier answers first, final answer last) and tolerates a missing or empty
  `earlier_results`, string entries, and `{result}` / `{text}` / `{content}`
  objects. `answerText()` joins them, but only when
  `GANGLION_CLAUDE_EARLIER_RESULTS=1` (or `true`/`yes`) is set; default is off,
  so wiring it in changes nothing until a caller opts in.
- `scan-invocations.mjs` - scans a tree for `claude -p` / `--print` with
  `--output-format json|stream-json`, flags files that read `.result`, and
  reports which ones already read `earlier_results`.

It skips its own directory so it never reports itself.

## Parsers found

Run against this worktree (`node .../scan-invocations.mjs .`):

| File | Invokes `claude -p` json | Parser | Missing `earlier_results` | Multi-turn |
|---|---|---|---|---|
| - | none found | - | - | - |

**Zero `claude -p --output-format json` invocations exist in this repo.** It is
the GANGLION records/docs repo; the real runners live in the other checkouts
(`duke-of-beans/ganglion-private`, `duke-of-beans/greg-backend`) which are not
present in this worktree and cannot be read from here. So the audit of the
actual parsers has not been run yet - the scanner is ready to run against those
repos. The parser module is safe to adopt in any of them.

## How to try it

From the repo root:

```
node --test docs/prototypes/wo-20261219-eec17dab/claude-json.test.mjs docs/prototypes/wo-20261219-eec17dab/scan-invocations.test.mjs
node docs/prototypes/wo-20261219-eec17dab/scan-invocations.mjs /path/to/ganglion-private
node docs/prototypes/wo-20261219-eec17dab/scan-invocations.mjs /path/to/ganglion-private --json
```

12 tests cover: absent `earlier_results`, empty array, multi-turn ordering,
default final-only behaviour, JSON-string input, malformed top-level input,
string/`text`/`content` earlier entries, earlier-only payloads, and the flag.

To see the flag turn a multi-turn payload into one string:

```
GANGLION_CLAUDE_EARLIER_RESULTS=1 node --input-type=module -e 'import {answerText} from "./docs/prototypes/wo-20261219-eec17dab/claude-json.mjs"; console.log(answerText({result:"final", earlier_results:[{result:"earlier"}]}))'
```

## What I would do next

1. Run the scanner against `ganglion-private` and `greg-backend`; each hit that
   says "reads final result only" is a real answer-loss candidate.
2. In those runners, replace the direct `.result` read with `answerText()` and
   leave the flag off until a run confirms the payload shape.
3. Capture one real `claude -p --output-format json` payload with background
   work to confirm `earlier_results` exists and what each entry looks like
   before enabling the flag in production.
