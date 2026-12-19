import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseIncidentLine,
  extractIncidents,
  dedupeIncidents,
  dayGaps,
  longestDailyStreak,
  hourHistogram,
  summarise,
} from "./scan-self-repair.mjs";

const line = (date, order) =>
  `- ${date} \`${order}\` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe`;

test("parses a g7-wsl self-repair incident line", () => {
  const inc = parseIncidentLine(line("2026-12-19", "wo-20261219-9d28e694"));
  assert.equal(inc.order, "wo-20261219-9d28e694");
  assert.equal(inc.recordedDate, "2026-12-19");
  assert.equal(inc.incidentDate, "2026-12-19");
});

test("uses the order id date, not the record date, as the incident date", () => {
  const inc = parseIncidentLine(line("2026-12-07", "wo-20261206-be70bfc1"));
  assert.equal(inc.incidentDate, "2026-12-06");
  assert.equal(inc.recordedDate, "2026-12-07");
});

test("ignores other incident kinds", () => {
  const text = [
    line("2026-12-19", "wo-20261219-9d28e694"),
    "- 2026-12-18 `wo-20261218-491b0a83` **Fleet incident: unverified-burst** (ganglion) — observe",
    "- 2026-12-17 `wo-20261217-e5848f19` **Fleet incident: pending-stuck** (ganglion) — observe",
  ].join("\n");
  assert.equal(extractIncidents(text).length, 1);
});

test("dedupes the same order seen in many historical STATUS snapshots", () => {
  const a = parseIncidentLine(line("2026-12-18", "wo-20261218-32b1549a"));
  const b = parseIncidentLine(line("2026-12-18", "wo-20261218-32b1549a"));
  assert.equal(dedupeIncidents([a, b]).length, 1);
});

test("computes gaps and the longest consecutive-day run", () => {
  assert.deepEqual(dayGaps(["2026-12-12", "2026-12-15", "2026-12-16"]), [
    { from: "2026-12-12", to: "2026-12-15", days: 3 },
    { from: "2026-12-15", to: "2026-12-16", days: 1 },
  ]);
  assert.equal(longestDailyStreak(["2026-12-15", "2026-12-16", "2026-12-17", "2026-12-19"]), 3);
});

test("buckets record times by UTC hour when times exist", () => {
  const hist = hourHistogram([
    { recordedAt: "2026-12-19T08:13:00Z" },
    { recordedAt: "2026-12-18T08:40:00Z" },
    { recordedAt: "2026-12-17T21:05:00Z" },
    {},
  ]);
  assert.deepEqual(hist, { hist: { 8: 2, 21: 1 }, known: 3 });
});

test("summarise counts, dates, gaps and healing references", () => {
  const incidents = [
    parseIncidentLine(line("2026-12-15", "wo-20261215-6a1df194")),
    parseIncidentLine(line("2026-12-16", "wo-20261216-996fd8f7")),
    parseIncidentLine(line("2026-12-17", "wo-20261217-8f544291")),
  ];
  const s = summarise(incidents, 12, []);
  assert.equal(s.incidentCount, 3);
  assert.equal(s.firstDate, "2026-12-15");
  assert.equal(s.lastDate, "2026-12-17");
  assert.equal(s.longestConsecutiveDays, 3);
  assert.equal(s.healingCommandsReferences, 0);
});
