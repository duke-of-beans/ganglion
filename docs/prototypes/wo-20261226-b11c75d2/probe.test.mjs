import test from "node:test";
import assert from "node:assert/strict";
import { probeGraph, probeDns, runProbe } from "./probe.mjs";

const env = { GRAPH_TENANT_ID: "t", GRAPH_CLIENT_ID: "c", GRAPH_CLIENT_SECRET: "SUPERSECRET" };
const goodDns = { resolveTxt: async () => [["v=spf1 -all"]], resolveMx: async () => [{ exchange: "m" }] };

test("graph: missing env, ok, and expired grant without leaking secret", async () => {
  assert.equal((await probeGraph({})).ok, false);
  assert.equal((await probeGraph(env, async () => ({ ok: true }))).ok, true);
  const bad = await probeGraph(env, async () => ({ ok: false, status: 401, json: async () => ({ error: "invalid_client", error_description: "SUPERSECRET" }) }));
  assert.deepEqual(bad, { check: "graph", ok: false, detail: "HTTP 401 invalid_client" });
  const net = await probeGraph(env, async () => { throw Object.assign(new Error("x SUPERSECRET"), { code: "ENOTFOUND" }); });
  assert.equal(net.detail, "request failed: ENOTFOUND");
});

test("dns: good, missing records, resolver error", async () => {
  assert.ok((await probeDns("a.com", goodDns)).every((r) => r.ok));
  const none = await probeDns("b.com", { resolveTxt: async () => [["hello"]], resolveMx: async () => [] });
  assert.deepEqual(none.map((r) => r.ok), [false, false]);
  const err = await probeDns("c.com", { resolveTxt: async () => { throw Object.assign(new Error(), { code: "ENOTFOUND" }); }, resolveMx: goodDns.resolveMx });
  assert.equal(err[0].detail, "ENOTFOUND");
});

test("runProbe collects only failures, no secrets in report", async () => {
  const rep = await runProbe({ env: { ...env, PROBE_DOMAINS: "a.com, b.com" }, fetchFn: async () => ({ ok: false, status: 400, json: async () => ({ error: "invalid_grant" }) }), dns: goodDns, now: new Date(0) });
  assert.equal(rep.checked, 5);
  assert.deepEqual(rep.failures, [{ check: "graph", detail: "HTTP 400 invalid_grant" }]);
  assert.ok(!JSON.stringify(rep).includes("SUPERSECRET"));
});
