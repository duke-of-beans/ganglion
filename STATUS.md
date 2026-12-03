# GANGLION — STATUS

Status: infra
Last Updated: 2026-12-03
Last Recorded: wo-20261203-6f4d51a1 — G7 restarts a hung WSL by itself

<!-- work-orders:begin (generated from portfolio.orders by the record step; edits inside this block are overwritten) -->
## Work orders

_Generated 2026-12-03T19:28:28.818Z from the work-order store. Done means verified and recorded; the live view is GregLite._

**Project:** ganglion (GANGLION, infra)

### Waiting on David

Nothing.

### In flight

| Order | Project | State | Title | Updated |
|---|---|---|---|---|
| `wo-20261203-c29b9162` | ganglion | drafted | Delete rescue branches behind closed PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261203-f81130c5` | ganglion | drafted | Close stale reconciler rescue PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261202-adc55eb1` | ganglion | drafted | g7-wsl effector stuck on 2026-11-28 code: find why its git-plane update stopped | 2026-12-02 |
| `wo-20261202-cd5f0b26` | ganglion | drafted | Prototype for a pitch: Pauses between Greg's model calls may be costing cache hits | 2026-12-02 |
| `wo-20261201-6b15d56f` | ganglion | drafted | Fleet Console runs are not counted against the Console credit | 2026-12-01 |
| `wo-20261201-bdab4c08` | ganglion | drafted | Fleet faults: Console lane fails on g7-wsl; harness committed straight to main | 2026-12-01 |
| `wo-20261130-b0bcae8a` | ganglion | drafted | Greg did: Use claude doctor's new connectivity check to sort scheduled-job failures | 2026-11-30 |
| `wo-20261128-99cfe956` | ganglion | blocked | Router/caveman evaluation: live re-run with web tools | 2026-11-28 |
| `wo-20261128-15c6e3af` | ganglion | blocked | SafeWord discovery scan wakes Furnace before using it, and keeps it awake during the scan | 2026-11-28 |
| `wo-20261128-df485d0d` | ganglion | blocked | Adopt skills pack + skill activation hook | 2026-11-28 |
| `wo-20261128-df47d77f` | ganglion | blocked | Jobs never run in the effector's own checkout | 2026-11-28 |
| `wo-20261128-7f920fba` | ganglion | blocked | Declarative lane tiers file (tiers.json pattern) | 2026-11-28 |
| `wo-20261128-b406f10f` | ganglion | blocked | Savings telemetry: RTK + terse gains into fleet cost records | 2026-11-28 |
| `wo-20261128-5a6b021d` | ganglion | blocked | Fleet claude lane: allow WebSearch/WebFetch for research jobs | 2026-11-28 |
| `wo-20261128-46379217` | ganglion | drafted | RTK live on Sentinel effector | 2026-11-28 |

### Receipts

None.

### Open kickbacks

None.

### Recently recorded (last 30 days)

- 2026-12-03 `wo-20261202-3dc42b96` **Console lane: record true spend, cache prompts, advisor on Claude lanes** (ganglion) — [duke-of-beans/ganglion-private#202](https://github.com/duke-of-beans/ganglion-private/pull/202), [duke-of-beans/ganglion-private#203](https://github.com/duke-of-beans/ganglion-private/pull/203) · merged, checks green, deployed
- 2026-12-03 `wo-20261203-6f4d51a1` **G7 restarts a hung WSL by itself** (ganglion) — [duke-of-beans/ganglion-private#205](https://github.com/duke-of-beans/ganglion-private/pull/205) · merged, checks green, deployed
- 2026-12-02 `wo-20261202-3b952420` **Fleet detects a dead Claude sign-in and recovers without anyone noticing it** (ganglion) — [duke-of-beans/ganglion-private#200](https://github.com/duke-of-beans/ganglion-private/pull/200), [duke-of-beans/ganglion-private#201](https://github.com/duke-of-beans/ganglion-private/pull/201) · merged, checks green, deployed
- 2026-12-02 `wo-20261202-83f40ced` **G7 WSL repair stops before restart; fleet_dispatch multi-capability pin** (ganglion) — [duke-of-beans/ganglion-private#199](https://github.com/duke-of-beans/ganglion-private/pull/199), [duke-of-beans/Gregore-private#1339](https://github.com/duke-of-beans/Gregore-private/pull/1339) · merged, checks green, deployed
- 2026-12-02 `wo-20261202-3532f69a` **OpenCode lane: adb device access on non-Max lanes, Console key from SafeWord** (ganglion) — [duke-of-beans/ganglion-private#198](https://github.com/duke-of-beans/ganglion-private/pull/198), [duke-of-beans/Gregore-private#1338](https://github.com/duke-of-beans/Gregore-private/pull/1338) · merged, checks green, deployed
- 2026-12-01 `wo-20261201-16aa00aa` **Console-first model pin for fleet dispatch (opencode/anthropic-direct/...)** (ganglion) — [duke-of-beans/ganglion-private#196](https://github.com/duke-of-beans/ganglion-private/pull/196) · merged, checks green, deployed
- 2026-12-01 `wo-20261201-a18e0f70` **Console credit first for all OpenCode work; Gateway becomes the fallback** (ganglion) — [duke-of-beans/ganglion-private#197](https://github.com/duke-of-beans/ganglion-private/pull/197) · merged, checks green, deployed
- 2026-11-30 `wo-20261130-1cf9978b` **Mesh admission shadow-mode checkup write-up** (ganglion) — [duke-of-beans/ops-context#299](https://github.com/duke-of-beans/ops-context/pull/299) · merged, checks green
- 2026-11-30 `wo-20261130-4283de36` **Mesh admission: enforce mode in promote()** (ganglion) — [duke-of-beans/greg-backend#81](https://github.com/duke-of-beans/greg-backend/pull/81) · merged, checks green, deployed
- 2026-11-30 `wo-20261130-f274140e` **Make RTK and the skills pack actually fire on effectors** (ganglion) — [duke-of-beans/ganglion-private#194](https://github.com/duke-of-beans/ganglion-private/pull/194) · merged, checks green, deployed
- 2026-11-29 `wo-20261129-ea7e919b` **G7 fleet worker may make venvs, pip install and manage files under D:\Datasets and D:\Projects** (ganglion) — [duke-of-beans/ganglion-private#193](https://github.com/duke-of-beans/ganglion-private/pull/193) · merged, checks green, deployed
- 2026-11-28 `wo-20261128-1c1513b9` **ganglion-effector deploys failing since #186** (ganglion) — [duke-of-beans/ganglion-private#190](https://github.com/duke-of-beans/ganglion-private/pull/190), [duke-of-beans/ganglion-private#192](https://github.com/duke-of-beans/ganglion-private/pull/192) · merged, checks green, deployed
- 2026-11-28 `wo-20261128-6f240816` **Fleet runs in repos with no verifier land on the plane's gates instead of holding for David** (ganglion) — [duke-of-beans/ganglion-private#183](https://github.com/duke-of-beans/ganglion-private/pull/183) · merged, checks green, deployed
- 2026-11-28 `wo-20261125-dd0e65b9` **Agent skills pack: security-audit-skill, ponytail, impeccable** (ganglion) — [duke-of-beans/ops-context#263](https://github.com/duke-of-beans/ops-context/pull/263) · merged, checks green
- 2026-11-28 `wo-20261125-744de24f` **RTK token compression on fleet lanes** (ganglion) — [duke-of-beans/ganglion-private#180](https://github.com/duke-of-beans/ganglion-private/pull/180) · merged, checks green, deployed
- 2026-11-28 `wo-20261125-c2437307` **Evaluate opencode-model-router and caveman for lanes** (ganglion) — [duke-of-beans/ganglion-private#179](https://github.com/duke-of-beans/ganglion-private/pull/179) · merged, checks green, deployed
- 2026-11-28 `wo-20261128-e38bfc52` **Fleet reports "completed" when a worker made no change and shipped nothing** (ganglion) — [duke-of-beans/ganglion-private#182](https://github.com/duke-of-beans/ganglion-private/pull/182) · merged, checks green, deployed
- 2026-11-25 `wo-20261125-bc75443a` **Yokoten: missing spec fix from cloud-lane-scratch** (ganglion) — [duke-of-beans/ganglion-private#175](https://github.com/duke-of-beans/ganglion-private/pull/175) · merged, checks green, deployed
- 2026-11-25 `wo-20261125-6fdbd90f` **Fleet falls back to the Console credit on the Gateway's empty-balance refusal** (ganglion) — [duke-of-beans/ganglion-private#174](https://github.com/duke-of-beans/ganglion-private/pull/174) · merged, checks green, deployed
- 2026-11-25 `wo-20261120-37d32d2e` **Fleet default: DeepSeek V4.1 Flash 1017 from confirm run** (ganglion) — [duke-of-beans/ganglion-private#146](https://github.com/duke-of-beans/ganglion-private/pull/146), [duke-of-beans/ops-context#208](https://github.com/duke-of-beans/ops-context/pull/208) · merged, checks green
- 2026-11-22 `wo-20261118-4b298de0` **git-credential-cortex rejects git-plane tokens that contain a dot** (ganglion) — [duke-of-beans/Gregore-private#1020](https://github.com/duke-of-beans/Gregore-private/pull/1020) · merged, checks green
- 2026-11-22 `wo-20261122-04ab39b5` **Self-ship retries a busy git plane instead of stranding pushed branches** (ganglion) — [duke-of-beans/ganglion-private#172](https://github.com/duke-of-beans/ganglion-private/pull/172), [duke-of-beans/ganglion-private#173](https://github.com/duke-of-beans/ganglion-private/pull/173) · merged, checks green, deployed
- 2026-11-22 `wo-20261122-e88ed889` **AI Gateway: watch and alert on the real credit balance, not the spending cap** (ganglion) — [duke-of-beans/ganglion-private#171](https://github.com/duke-of-beans/ganglion-private/pull/171), [duke-of-beans/ops-context#237](https://github.com/duke-of-beans/ops-context/pull/237) · merged, checks green
- 2026-11-22 `wo-20261122-c4e7fcf1` **Mesh admission engine: wire it in log-only mode for a week** (ganglion) — [duke-of-beans/greg-backend#74](https://github.com/duke-of-beans/greg-backend/pull/74) · merged, checks green, deployed
- 2026-11-22 `wo-20261120-7552f300` **Deterministic+agent clean-context reviewer (OpenCodeReview pattern)** (ganglion) — [duke-of-beans/ganglion-private#160](https://github.com/duke-of-beans/ganglion-private/pull/160), [duke-of-beans/ganglion-private#165](https://github.com/duke-of-beans/ganglion-private/pull/165), [duke-of-beans/ganglion-private#170](https://github.com/duke-of-beans/ganglion-private/pull/170) · merged, checks green, deployed
- 2026-11-22 `wo-20261120-137423a8` **Router: overflow ladder G7→Sentinel→Furnace, rent only on approval; close Max-plan null-model gap** (ganglion) — [duke-of-beans/greg-backend#64](https://github.com/duke-of-beans/greg-backend/pull/64), [duke-of-beans/ops-context#210](https://github.com/duke-of-beans/ops-context/pull/210) · merged, checks green
- 2026-11-22 `wo-20261120-3dd823e3` **Budgets hold back runaway automation, not David's own work** (ganglion) — [duke-of-beans/greg-backend#72](https://github.com/duke-of-beans/greg-backend/pull/72), [duke-of-beans/ganglion-private#168](https://github.com/duke-of-beans/ganglion-private/pull/168), [duke-of-beans/ops-context#221](https://github.com/duke-of-beans/ops-context/pull/221) · merged, checks green
- 2026-11-22 `wo-20261120-91ac000a` **Privacy by lane: regular fleet runs drop zero-retention** (ganglion) — [duke-of-beans/ganglion-private#143](https://github.com/duke-of-beans/ganglion-private/pull/143), [duke-of-beans/ops-context#206](https://github.com/duke-of-beans/ops-context/pull/206) · merged, checks green
- 2026-11-21 `wo-20261121-40133c93` **Yokoten: ambiguous spec fix from gregore** (ganglion) — [duke-of-beans/ganglion#61](https://github.com/duke-of-beans/ganglion/pull/61) · merged, checks green
- 2026-11-21 `wo-20261121-411c8a3d` **Record: Claude MAX stays, upgrade at first compound TEA client** (ganglion) — [duke-of-beans/ops-context#228](https://github.com/duke-of-beans/ops-context/pull/228) · merged, checks green
- 2026-11-20 `wo-20261120-286d38b9` **OpenCode retries always require a Linux machine (recorded in repo)** (ganglion) — [duke-of-beans/ganglion-private#167](https://github.com/duke-of-beans/ganglion-private/pull/167) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-40b52cc7` **Effector tags a spent Console lane so failed work restarts in another lane at once** (ganglion) — [duke-of-beans/ganglion-private#166](https://github.com/duke-of-beans/ganglion-private/pull/166) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-afeca958` **Native G7 effector: dependency preflight fails on every job** (ganglion) — [duke-of-beans/ganglion-private#164](https://github.com/duke-of-beans/ganglion-private/pull/164) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-671bc754` **Fleet watchdog: monitor plus safe self-fixes for the dispatch fleet** (ganglion) — [duke-of-beans/ganglion-private#163](https://github.com/duke-of-beans/ganglion-private/pull/163) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-a2a261b5` **Per-lane/agent rolling budgets + actor audit (Paperclip pattern)** (ganglion) — [duke-of-beans/ganglion-private#162](https://github.com/duke-of-beans/ganglion-private/pull/162) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-4d3f4f6e` **Output compression on effector lanes (caveman), eval-gated** (ganglion) — [duke-of-beans/ganglion-private#156](https://github.com/duke-of-beans/ganglion-private/pull/156), [duke-of-beans/ganglion-private#157](https://github.com/duke-of-beans/ganglion-private/pull/157), [duke-of-beans/ganglion-private#159](https://github.com/duke-of-beans/ganglion-private/pull/159) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-2a0aeaa1` **All sessions dispatch the same way: opencode rows drop claude-code (trigger + note)** (ganglion) — [duke-of-beans/ops-context#219](https://github.com/duke-of-beans/ops-context/pull/219) · merged, checks green
- 2026-11-20 `wo-20261120-35dea016` **Prompt-contract check must not refuse negated mentions** (ganglion) — [duke-of-beans/ganglion-private#158](https://github.com/duke-of-beans/ganglion-private/pull/158) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-ef91bd23` **Router: OpenCode rows always require Linux; self-healing work goes first** (ganglion) — [duke-of-beans/greg-backend#71](https://github.com/duke-of-beans/greg-backend/pull/71) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-e879f843` **Router: re-resolve a row the Max-plan cap rewrites to OpenCode so it requires linux** (ganglion) — [duke-of-beans/greg-backend#69](https://github.com/duke-of-beans/greg-backend/pull/69) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-bb84dbb5` **Put the live-only ganglion_dispatch triggers into the repo as a migration** (ganglion) — [duke-of-beans/ganglion-private#161](https://github.com/duke-of-beans/ganglion-private/pull/161) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-f34ef6a6` **Fix g7 npm ci preflight: npm cannot start on Windows without a shell; surface spawn errors** (ganglion) — [duke-of-beans/ganglion-private#155](https://github.com/duke-of-beans/ganglion-private/pull/155) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-e2b3c944` **Re-ordered overflow ladder: G7 guard, early Furnace wake, Sentinel last, NUC slot** (ganglion) — [duke-of-beans/greg-backend#68](https://github.com/duke-of-beans/greg-backend/pull/68) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-9c377f35` **Furnace as a GANGLION effector, third rung of the ladder** (ganglion) — [duke-of-beans/ganglion-private#148](https://github.com/duke-of-beans/ganglion-private/pull/148), [duke-of-beans/greg-backend#67](https://github.com/duke-of-beans/greg-backend/pull/67), [duke-of-beans/ganglion-private#150](https://github.com/duke-of-beans/ganglion-private/pull/150), [duke-of-beans/ganglion-private#151](https://github.com/duke-of-beans/ganglion-private/pull/151), [duke-of-beans/ops-context#213](https://github.com/duke-of-beans/ops-context/pull/213) · merged, checks green
- 2026-11-20 `wo-20261120-f788858f` **Router: no starvation behind locked repos; free locks of rows awaiting confirmation** (ganglion) — [duke-of-beans/greg-backend#66](https://github.com/duke-of-beans/greg-backend/pull/66) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-0deeb8d6` **Sentinel GitHub runners: just-in-time, one per queued job** (ganglion) — [duke-of-beans/ganglion-private#149](https://github.com/duke-of-beans/ganglion-private/pull/149), [duke-of-beans/ganglion-private#152](https://github.com/duke-of-beans/ganglion-private/pull/152) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-5afd84bd` **Effector honours action_params.land = hold (review before landing)** (ganglion) — [duke-of-beans/ganglion-private#147](https://github.com/duke-of-beans/ganglion-private/pull/147) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-c1a24f1c` **Router auto-continues stopped fleet jobs from their PARTIAL branch** (ganglion) — [duke-of-beans/greg-backend#65](https://github.com/duke-of-beans/greg-backend/pull/65) · merged, checks green, deployed
- 2026-11-20 `wo-20261120-94fc6df3` **Fleet default model: DeepSeek V4.1 Flash** (ganglion) — [duke-of-beans/ganglion-private#142](https://github.com/duke-of-beans/ganglion-private/pull/142), [duke-of-beans/ops-context#205](https://github.com/duke-of-beans/ops-context/pull/205) · merged, checks green
- 2026-11-20 `wo-20261120-88dc5182` **Fleet model picks from public benchmarks + confirm run** (ganglion) — [duke-of-beans/ganglion-private#144](https://github.com/duke-of-beans/ganglion-private/pull/144), [duke-of-beans/ganglion-private#145](https://github.com/duke-of-beans/ganglion-private/pull/145) · merged, checks green, deployed

<!-- work-orders:recorded wo-20261118-4b298de0 wo-20261120-0deeb8d6 wo-20261120-137423a8 wo-20261120-286d38b9 wo-20261120-2a0aeaa1 wo-20261120-35dea016 wo-20261120-37d32d2e wo-20261120-3dd823e3 wo-20261120-40b52cc7 wo-20261120-4d3f4f6e wo-20261120-5afd84bd wo-20261120-671bc754 wo-20261120-7552f300 wo-20261120-88dc5182 wo-20261120-91ac000a wo-20261120-94fc6df3 wo-20261120-9c377f35 wo-20261120-a2a261b5 wo-20261120-afeca958 wo-20261120-bb84dbb5 wo-20261120-c1a24f1c wo-20261120-e2b3c944 wo-20261120-e879f843 wo-20261120-ef91bd23 wo-20261120-f34ef6a6 wo-20261120-f788858f wo-20261121-40133c93 wo-20261121-411c8a3d wo-20261122-04ab39b5 wo-20261122-c4e7fcf1 wo-20261122-e88ed889 wo-20261125-6fdbd90f wo-20261125-744de24f wo-20261125-bc75443a wo-20261125-c2437307 wo-20261125-dd0e65b9 wo-20261128-1c1513b9 wo-20261128-6f240816 wo-20261128-e38bfc52 wo-20261129-ea7e919b wo-20261130-1cf9978b wo-20261130-4283de36 wo-20261130-f274140e wo-20261201-16aa00aa wo-20261201-a18e0f70 wo-20261202-3532f69a wo-20261202-3b952420 wo-20261202-3dc42b96 wo-20261202-83f40ced wo-20261203-6f4d51a1 -->
<!-- work-orders:end -->
