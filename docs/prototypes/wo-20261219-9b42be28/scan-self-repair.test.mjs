import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseIncidentLine,
  formatIncidentRecord,
  extractIncidents,
  dedupeIncidents,
  dayGaps,
  longestDailyStreak,
  hourHistogram,
  incidentTime,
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

test("parses the incident time and error text when the record carries them", () => {
  const inc = parseIncidentLine(
    line("2026-12-19", "wo-20261219-9d28e694") +
      " · incident-at 2026-12-19T21:07:33Z · error: healing_commands spawn ENOENT",
  );
  assert.equal(inc.incidentAt, "2026-12-19T21:07:33Z");
  assert.equal(inc.error, "healing_commands spawn ENOENT");
});

test("legacy records keep null incident time and error text", () => {
  const inc = parseIncidentLine(line("2026-12-18", "wo-20261218-32b1549a"));
  assert.equal(inc.incidentAt, null);
  assert.equal(inc.error, null);
});

test("formats a record carrying incident time and error text that parses back", () => {
  const text = formatIncidentRecord({
    order: "wo-20261220-9088c7a6",
    incidentAt: "2026-12-20T19:03:11Z",
    error: "restart timed   out",
  });
  const inc = parseIncidentLine(text);
  assert.equal(inc.recordedDate, "2026-12-20");
  assert.equal(inc.order, "wo-20261220-9088c7a6");
  assert.equal(inc.incidentAt, "2026-12-20T19:03:11Z");
  assert.equal(inc.error, "restart timed out");
});

test("dedupe keeps incident time and error text when a later snapshot adds them", () => {
  const legacy = { ...parseIncidentLine(line("2026-12-19", "wo-20261219-9d28e694")), recordedAt: "2026-12-19T08:13:00Z" };
  const enriched = parseIncidentLine(
    line("2026-12-19", "wo-20261219-9d28e694") +
      " · incident-at 2026-12-19T21:07:33Z · error: healing_commands spawn ENOENT",
  );
  const [inc] = dedupeIncidents([legacy, enriched]);
  assert.equal(inc.incidentAt, "2026-12-19T21:07:33Z");
  assert.equal(inc.error, "healing_commands spawn ENOENT");
  assert.equal(inc.recordedAt, "2026-12-19T08:13:00Z");
});

test("buckets record times by UTC hour when times exist", () => {
  const hist = hourHistogram([
    { recordedAt: "2026-12-19T08:13:00Z" },
    { recordedAt: "2026-12-18T08:40:00Z" },
    { recordedAt: "2026-12-17T21:05:00Z" },
    {},
  ]);
  assert.deepEqual(hist, { hist: { 8: 2, 21: 1 }, known: 3, fromIncident: 0 });
});

test("prefers the real incident time over the record commit time", () => {
  const legacy = { recordedAt: "2026-12-19T08:13:00Z" };
  const enriched = { recordedAt: "2026-12-19T08:13:00Z", incidentAt: "2026-12-19T21:07:33Z" };
  assert.equal(incidentTime(enriched), "2026-12-19T21:07:33Z");
  assert.equal(incidentTime(legacy), "2026-12-19T08:13:00Z");
  const hist = hourHistogram([legacy, enriched]);
  assert.deepEqual(hist, { hist: { 8: 1, 21: 1 }, known: 2, fromIncident: 1 });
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
  assert.equal(s.errorTextCount, 0);
});

test("summarise reports how many records carry real incident times and errors", () => {
  const legacy = parseIncidentLine(line("2026-12-18", "wo-20261218-32b1549a"));
  const enriched = parseIncidentLine(
    line("2026-12-19", "wo-20261219-9d28e694") +
      " · incident-at 2026-12-19T21:07:33Z · error: healing_commands spawn ENOENT",
  );
  const s = summarise([legacy, enriched], 4, []);
  assert.equal(s.incidentTimesKnown, 1);
  assert.equal(s.errorTextCount, 1);
  assert.equal(s.hasIncidentErrorText, true);
  assert.equal(s.recordHourUtc[21], 1);
});
