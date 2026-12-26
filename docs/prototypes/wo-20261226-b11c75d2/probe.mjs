// Nightly read-only probe: Graph client-credentials token + DNS TXT/MX per domain.
// Failures go to a JSON file the morning brief can ingest. Never prints secrets.
import { resolveTxt, resolveMx } from "node:dns/promises";
import { writeFileSync } from "node:fs";

export async function probeGraph(env, fetchFn = fetch) {
  const { GRAPH_TENANT_ID: t, GRAPH_CLIENT_ID: id, GRAPH_CLIENT_SECRET: s } = env;
  if (!t || !id || !s) return { check: "graph", ok: false, detail: "credentials env vars not set" };
  try {
    const r = await fetchFn(`https://login.microsoftonline.com/${encodeURIComponent(t)}/oauth2/v2.0/token`, {
      method: "POST",
      body: new URLSearchParams({ client_id: id, client_secret: s, scope: "https://graph.microsoft.com/.default", grant_type: "client_credentials" }),
    });
    if (r.ok) return { check: "graph", ok: true };
    const j = await r.json().catch(() => ({}));
    // error code only (e.g. invalid_client); never echo the body description or secret
    return { check: "graph", ok: false, detail: `HTTP ${r.status} ${j.error ?? ""}`.trim() };
  } catch (e) {
    return { check: "graph", ok: false, detail: `request failed: ${e.code ?? e.name}` };
  }
}

export async function probeDns(domain, dns = { resolveTxt, resolveMx }) {
  const out = [];
  try {
    const txt = (await dns.resolveTxt(domain)).map((c) => c.join(""));
    out.push({ check: `dns-txt:${domain}`, ok: txt.some((v) => /^(MS=|v=spf1)/.test(v)), detail: txt.length ? "no MS= or SPF record" : "no TXT records" });
  } catch (e) {
    out.push({ check: `dns-txt:${domain}`, ok: false, detail: e.code ?? e.name });
  }
  try {
    const mx = await dns.resolveMx(domain);
    out.push({ check: `dns-mx:${domain}`, ok: mx.length > 0, detail: "no MX records" });
  } catch (e) {
    out.push({ check: `dns-mx:${domain}`, ok: false, detail: e.code ?? e.name });
  }
  return out;
}

export async function runProbe({ env = process.env, domains, fetchFn, dns, now = new Date() } = {}) {
  const list = domains ?? (env.PROBE_DOMAINS ?? "").split(",").map((d) => d.trim()).filter(Boolean);
  const results = [await probeGraph(env, fetchFn), ...(await Promise.all(list.map((d) => probeDns(d, dns)))).flat()];
  return { probed_at: now.toISOString(), failures: results.filter((r) => !r.ok).map(({ check, detail }) => ({ check, detail })), checked: results.length };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const report = await runProbe();
  const out = process.env.PROBE_OUT ?? "probe-failures.json";
  writeFileSync(out, JSON.stringify(report, null, 2));
  console.log(`probe: ${report.checked} checks, ${report.failures.length} failures -> ${out}`);
  process.exitCode = report.failures.length ? 1 : 0;
}
