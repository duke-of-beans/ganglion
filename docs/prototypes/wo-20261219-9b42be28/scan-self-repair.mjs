#!/usr/bin/env node
// Prototype: chart self-repair-failed (g7-wsl) recurrences from the GANGLION
// records repo. The repo keeps no fleet logs; the only incident history it
// carries is the "Recently recorded" block in STATUS.md, so we mine every
// historical revision of that file through git.
//
// Usage:
//   node docs/prototypes/wo-20261219-9b42be28/scan-self-repair.mjs
//   node docs/prototypes/wo-20261219-9b42be28/scan-self-repair.mjs --json

import { execFileSync } from "node:child_process";

const TARGET = "self-repair-failed (g7-wsl)";
const INCIDENT_RE =
  /^-\s+(\d{4}-\d{2}-\d{2})\s+`(wo-\d{8}-[0-9a-f]{8})`\s+\*\*Fleet incident: self-repair-failed \(g7-wsl\)\*\*/;
// Optional fields appended by the record step. `incident-at` is the moment the
// watchdog raised the incident; `error:` runs to the end of the line.
const INCIDENT_AT_RE = /\bincident-at\s+(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\b/;
const ERROR_RE = /\berror:\s*(.+?)\s*$/;

export function parseIncidentLine(line) {
  const m = INCIDENT_RE.exec(line);
  if (!m) return null;
  const [, recordedDate, order] = m;
  const orderDate = `${order.slice(3, 7)}-${order.slice(7, 9)}-${order.slice(9, 11)}`;
  const at = INCIDENT_AT_RE.exec(line);
  const err = ERROR_RE.exec(line);
  return {
    order,
    recordedDate,
    incidentDate: orderDate,
    incidentAt: at ? at[1] : null,
    error: err ? err[1] : null,
    text: line.trim(),
  };
}

// Emit a self-repair-failed record that carries the real incident time and the
// failure text, so recurrence charts no longer have to use commit times. The
// record step that writes STATUS.md should call this (or emit the same
// `incident-at <ISO>` / `error: <text>` markers).
export function formatIncidentRecord({
  order,
  incidentAt,
  error,
  recordedDate = incidentAt.slice(0, 10),
  machine = "g7-wsl",
  lane = "observe",
}) {
  const suffixes = [`incident-at ${incidentAt}`];
  if (error) suffixes.push(`error: ${String(error).replace(/\s+/g, " ").trim()}`);
  return `- ${recordedDate} \`${order}\` **Fleet incident: self-repair-failed (${machine})** (ganglion) — ${lane} · ${suffixes.join(" · ")}`;
}

export function extractIncidents(text) {
  const out = [];
  for (const line of text.split("\n")) {
    const hit = parseIncidentLine(line);
    if (hit) out.push(hit);
  }
  return out;
}

function mergeIncident(prev, inc) {
  const merged = { ...prev };
  if (inc.incidentAt) merged.incidentAt = inc.incidentAt;
  if (inc.error) merged.error = inc.error;
  if (inc.recordedAt && (!prev.recordedAt || inc.recordedAt < prev.recordedAt)) {
    merged.recordedAt = inc.recordedAt;
  }
  return merged;
}

export function dedupeIncidents(list) {
  const byOrder = new Map();
  for (const inc of list) {
    const prev = byOrder.get(inc.order);
    if (!prev) {
      byOrder.set(inc.order, inc);
      continue;
    }
    byOrder.set(inc.order, mergeIncident(prev, inc));
  }
  return [...byOrder.values()].sort(
    (a, b) => a.incidentDate.localeCompare(b.incidentDate) || a.order.localeCompare(b.order),
  );
}

export function dayGaps(dates) {
  const uniq = [...new Set(dates)].sort();
  const gaps = [];
  for (let i = 1; i < uniq.length; i += 1) {
    const a = Date.parse(`${uniq[i - 1]}T00:00:00Z`);
    const b = Date.parse(`${uniq[i]}T00:00:00Z`);
    gaps.push({ from: uniq[i - 1], to: uniq[i], days: Math.round((b - a) / 86400000) });
  }
  return gaps;
}

export function longestDailyStreak(dates) {
  const uniq = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const d of uniq) {
    const t = Date.parse(`${d}T00:00:00Z`);
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1;
    if (run > best) best = run;
    prev = t;
  }
  return best;
}

// Prefer the real incident time; fall back to the first-record (commit) time
// only for the legacy records that do not carry one.
export function incidentTime(inc) {
  return inc.incidentAt || inc.recordedAt || null;
}

export function hourHistogram(incidents) {
  const hist = {};
  let known = 0;
  let fromIncident = 0;
  for (const inc of incidents) {
    const time = incidentTime(inc);
    if (!time) continue;
    const d = new Date(time);
    if (Number.isNaN(d.getTime())) continue;
    const h = d.getUTCHours();
    hist[h] = (hist[h] || 0) + 1;
    known += 1;
    if (inc.incidentAt) fromIncident += 1;
  }
  return { hist, known, fromIncident };
}

function git(args, opts = {}) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...opts });
}

export function collectFromGit() {
  const commits = git(["log", "--all", "--pretty=%H", "--", "STATUS.md"])
    .trim()
    .split("\n")
    .filter(Boolean);
  const dates = new Map();
  const dateLines = git(["log", "--all", "--pretty=%H%x09%cI"]).trim().split("\n");
  for (const row of dateLines) {
    const [hash, iso] = row.split("\t");
    dates.set(hash, iso);
  }

  const byOrder = new Map();
  for (const hash of commits) {
    let text;
    try {
      text = git(["show", `${hash}:STATUS.md`]);
    } catch {
      continue;
    }
    const committedAt = dates.get(hash) || null;
    for (const inc of extractIncidents(text)) {
      const prev = byOrder.get(inc.order);
      if (!prev) {
        byOrder.set(inc.order, { ...inc, recordedAt: committedAt });
      } else {
        byOrder.set(inc.order, mergeIncident(prev, { ...inc, recordedAt: committedAt }));
      }
    }
  }

  const incidents = [...byOrder.values()].sort(
    (a, b) => a.incidentDate.localeCompare(b.incidentDate) || a.order.localeCompare(b.order),
  );

  const healingCommits = git(["log", "--all", "--oneline", "-S", "healing_commands"])
    .trim()
    .split("\n")
    .filter(Boolean);

  return { commitsScanned: commits.length, incidents, healingCommits };
}

export function summarise(incidents, commitsScanned, healingCommits) {
  const dates = incidents.map((i) => i.incidentDate);
  const { hist, known, fromIncident } = hourHistogram(incidents);
  return {
    source: "git history of STATUS.md in the GANGLION records repo",
    target: TARGET,
    commitsScanned,
    incidentCount: incidents.length,
    incidents,
    firstDate: dates[0] || null,
    lastDate: dates[dates.length - 1] || null,
    byDate: dates.reduce((acc, d) => ((acc[d] = (acc[d] || 0) + 1), acc), {}),
    gapsDays: dayGaps(dates),
    longestConsecutiveDays: longestDailyStreak(dates),
    recordHourUtc: hist,
    recordHoursKnown: known,
    incidentTimesKnown: fromIncident,
    hourBasis: fromIncident === incidents.length ? "incident-at" : "incident-at where present, else first-record time",
    healingCommandsReferences: healingCommits.length,
    healingCommandsCommits: healingCommits,
    hasIncidentErrorText: incidents.some((i) => Boolean(i.error)),
    errorTextCount: incidents.filter((i) => Boolean(i.error)).length,
  };
}

function printHuman(s) {
  console.log(`source: ${s.source}`);
  console.log(`target: ${s.target}`);
  console.log(`commits scanned: ${s.commitsScanned}`);
  console.log(`incidents: ${s.incidentCount} (${s.firstDate} .. ${s.lastDate})`);
  console.log("");
  console.log("date        order                 incident at (UTC)            first recorded (UTC)      hour");
  for (const i of s.incidents) {
    const time = incidentTime(i);
    const h = time ? String(new Date(time).getUTCHours()).padStart(2, "0") + ":00" : "unknown";
    console.log(
      `${i.incidentDate}  ${i.order}  ${(i.incidentAt || "unknown").padEnd(26)}  ${(i.recordedAt || "unknown").padEnd(24)}  ${h}`,
    );
  }
  console.log("");
  console.log(`longest consecutive-day run: ${s.longestConsecutiveDays}`);
  console.log(`gaps (days): ${s.gapsDays.map((g) => g.days).join(", ") || "n/a"}`);
  console.log(`hour basis: ${s.hourBasis}`);
  console.log(`record-hour histogram (UTC): ${JSON.stringify(s.recordHourUtc)}`);
  console.log(`healing_commands references in repo history: ${s.healingCommandsReferences}`);
  console.log(`incident records carrying error text: ${s.errorTextCount}/${s.incidentCount}`);
}

function main() {
  const { commitsScanned, incidents, healingCommits } = collectFromGit();
  const summary = summarise(incidents, commitsScanned, healingCommits);
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    printHuman(summary);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
