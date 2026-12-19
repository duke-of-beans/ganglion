// Prototype: find places that run `claude -p ... --output-format json` and
// read the parsed answer, then say whether they also read `earlier_results`.
//
// Usage:
//   node docs/prototypes/wo-20261219-eec17dab/scan-invocations.mjs [root]
//   node docs/prototypes/wo-20261219-eec17dab/scan-invocations.mjs [root] --json
//
// The default root is the current directory. Point it at a runner repo, e.g.
// a checkout of ganglion-private, to audit the real parsers.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Never scan this prototype's own directory: its source contains the patterns
// it looks for and would report itself.
const TOOL_DIR = fileURLToPath(new URL(".", import.meta.url));

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "coverage"]);
const TEXT_EXT = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".py",
  ".sh",
  ".bash",
  ".yml",
  ".yaml",
]);

const CLAUDE_PRINT = /\bclaude\b[^\n]{0,80}?(?:-p|--print)\b/;
const OUTPUT_JSON = /--output-format["']?(?:\s*[=,]\s*|\s+)["']?(?:json|stream-json)\b/;
const READS_RESULT = /\.result\b|\[\s*["']result["']\s*\]|["']result["']\s*:/;
const READS_EARLIER = /earlier_results/;

export function classifySource(text) {
  const invokesClaude = CLAUDE_PRINT.test(text);
  const outputFormatJson = OUTPUT_JSON.test(text);
  return {
    invokesClaude,
    outputFormatJson,
    readsJsonResult: invokesClaude && outputFormatJson && READS_RESULT.test(text),
    readsEarlierResults: READS_EARLIER.test(text),
  };
}

export function scanText(name, text) {
  const verdict = classifySource(text);
  if (!verdict.invokesClaude && !verdict.readsEarlierResults) return null;
  return { file: name, ...verdict };
}

export function walk(root) {
  const out = [];
  const stack = [root];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      continue;
    }
    for (const entry of entries) {
      const abs = join(dir, entry);
      let st;
      try {
        st = statSync(abs);
      } catch {
        continue;
      }
      if (st.isDirectory()) {
        if (!SKIP_DIRS.has(entry) && resolve(abs) !== resolve(TOOL_DIR)) stack.push(abs);
        continue;
      }
      const dot = entry.lastIndexOf(".");
      const ext = dot === -1 ? "" : entry.slice(dot);
      if (!TEXT_EXT.has(ext)) continue;
      out.push(relative(root, abs));
    }
  }
  return out.sort();
}

export function scanDir(root) {
  const findings = [];
  for (const file of walk(root)) {
    let text;
    try {
      text = readFileSync(join(root, file), "utf8");
    } catch {
      continue;
    }
    const hit = scanText(file, text);
    if (hit) findings.push(hit);
  }
  return findings;
}

export function verdictLabel(f) {
  if (f.readsJsonResult && f.readsEarlierResults) return "handles earlier_results";
  if (f.readsJsonResult) return "reads final result only - may drop earlier turns";
  if (f.invokesClaude && f.outputFormatJson) return "invokes json but parser not seen in file";
  if (f.readsEarlierResults) return "mentions earlier_results";
  return "invokes claude, not json";
}

function main() {
  const args = process.argv.slice(2);
  const asJson = args.includes("--json");
  const root = args.find((a) => !a.startsWith("--")) || process.cwd();
  const findings = scanDir(root);
  const summary = {
    root,
    claudePrintInvocations: findings.filter((f) => f.invokesClaude).length,
    jsonResultParsers: findings.filter((f) => f.readsJsonResult).length,
    handleEarlierResults: findings.filter((f) => f.readsEarlierResults).length,
    findings,
  };
  if (asJson) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }
  console.log(`root: ${root}`);
  if (findings.length === 0) {
    console.log("no claude -p invocations found");
    return;
  }
  for (const f of findings) console.log(`${verdictLabel(f)}  ${f.file}`);
  console.log("");
  console.log(
    `${summary.claudePrintInvocations} invocation files, ` +
      `${summary.jsonResultParsers} json-result parsers, ` +
      `${summary.handleEarlierResults} read earlier_results`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
