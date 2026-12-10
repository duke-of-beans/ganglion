# GANGLION — STATUS

Status: infra
Last Updated: 2026-12-10
Last Recorded: wo-20261210-ed011aec — Gliacyte Windows observer on G7: scheduled tasks report to the scheduler catalog

<!-- work-orders:begin (generated from portfolio.orders by the record step; edits inside this block are overwritten) -->
## Work orders

_Generated 2026-12-10T18:44:41.118Z from the work-order store. Done means verified and recorded; the live view is GregLite._

**Project:** ganglion (GANGLION, infra)

### Waiting on David

- `wo-20261205-e4ca7e4d` **Drains can't deadlock: count only running work, register the real status** (ganglion) — kicked up: "appetite:wo-20261205-e4ca7e4d"
- `wo-20261207-0d84c342` **G7 desktop-hygiene watcher (stray console windows, GitHub sign-in prompts)** (ganglion) — kicked up: "duke-of-beans/ganglion-private#232 clean-context review asks for changes: The credential-helper fix does not converge: when the cortex helper is preceded by an…"
- `wo-20261208-bbc02925` **G7 console pop-ups survive a reset: watcher registered by the rebuild, and it fixes Claude Desktop's npx servers** (ganglion) — kicked up: "duke-of-beans/ganglion-private#235 clean-context review asks for changes: The npx-to-node rewrite in desktop-hygiene.ps1 builds `$rest` by dropping every argum…"

### In flight

| Order | Project | State | Title | Updated |
|---|---|---|---|---|
| `wo-20261209-cfe44fbc` | ganglion | drafted | Greg gets it himself: Which fleet machine has a GPU, with model and VRAM | 2026-12-09 |
| `wo-20261209-da3accf1` | ganglion | drafted | G7 after the reset: BrainSync window back (admin re-register), WSL disk owned by the old account (g7-wsl down) | 2026-12-09 |
| `wo-20261209-7423c0e2` | ganglion | drafted | G7 NVIDIA driver: GTX 1060 Max-Q has nothing newer than the Dell 462.31 | 2026-12-09 |
| `wo-20261209-aa3356ec` | ganglion | drafted | G7 Defender: quiet it down (exclusions for D: and dev paths, low-priority scanning) | 2026-12-09 |
| `wo-20261208-32a0cd4f` | ganglion | drafted | Greg gets it himself: Where Duet's tool scopes and allowed-tool lists are declared | 2026-12-08 |
| `wo-20261208-79582e5e` | ganglion | drafted | Greg gets it himself: GPU model and free VRAM or RAM on each fleet machine | 2026-12-08 |
| `wo-20261208-3f2e03ae` | ganglion | drafted | Greg gets it himself: The Claude Code version and CLI config on each fleet machine, compared to the 2.1.337 pin | 2026-12-08 |
| `wo-20261208-840b9391` | ganglion | drafted | Greg gets it himself: Which fleet runs were resumed or rerun on a different machine or account than they started on, over the last 30 days | 2026-12-08 |
| `wo-20261207-318f5df0` | ganglion | drafted | Greg gets it himself: Where fleet effectors set environment variables for Claude lanes | 2026-12-07 |
| `wo-20261207-d4459c42` | ganglion | drafted | Greg gets it himself: Per-run token totals for fleet Claude runs over the last 30 days, split by turn type | 2026-12-07 |
| `wo-20261206-7ead9097` | ganglion | drafted | Live runs: live test (steer, answer, rewind) on Sentinel | 2026-12-06 |
| `wo-20261205-dce2de94` | ganglion | blocked | Failure bursts reach David at once, not after an hour | 2026-12-05 |
| `wo-20261204-1eab0385` | ganglion | drafted | Greg did: Use the SDK's new 'unfinished at resume' signal to sort crashed jobs | 2026-12-04 |
| `wo-20261204-66ac6897` | ganglion | drafted | Greg gets it himself: GPU model and free VRAM or RAM on each fleet machine | 2026-12-04 |
| `wo-20261204-e600a70f` | ganglion | drafted | Prototype for a pitch: New Claude startup failure: unanswered Consumer Terms can silently kill jobs | 2026-12-04 |
| `wo-20261204-b98eb1be` | ganglion | drafted | Greg gets it himself: Claude Code versions on each fleet machine and each scheduled job | 2026-12-04 |
| `wo-20261204-204f2368` | ganglion | drafted | Greg did: SDK default flip could silently break your old-Claude-Code jobs | 2026-12-04 |
| `wo-20261203-c29b9162` | ganglion | drafted | Delete rescue branches behind closed PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261203-f81130c5` | ganglion | drafted | Close stale reconciler rescue PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261202-adc55eb1` | ganglion | drafted | g7-wsl effector stuck on 2026-11-28 code: find why its git-plane update stopped | 2026-12-02 |
| `wo-20261202-cd5f0b26` | ganglion | drafted | Prototype for a pitch: Pauses between Greg's model calls may be costing cache hits | 2026-12-02 |
| `wo-20261201-bdab4c08` | ganglion | drafted | Fleet faults: Console lane fails on g7-wsl; harness committed straight to main | 2026-12-01 |
| `wo-20261130-b0bcae8a` | ganglion | drafted | Greg did: Use claude doctor's new connectivity check to sort scheduled-job failures | 2026-11-30 |

### Receipts

None.

### Open kickbacks

None.

### Recently recorded (last 30 days)

- 2026-12-10 `wo-20261201-6b15d56f` **Fleet Console runs are not counted against the Console credit** (ganglion) — [duke-of-beans/ganglion-private#206](https://github.com/duke-of-beans/ganglion-private/pull/206) · merged, checks green, deployed
- 2026-12-10 `wo-20261202-3dc42b96` **Console lane: record true spend, cache prompts, advisor on Claude lanes** (ganglion) — [duke-of-beans/ganglion-private#202](https://github.com/duke-of-beans/ganglion-private/pull/202), [duke-of-beans/ganglion-private#203](https://github.com/duke-of-beans/ganglion-private/pull/203) · merged, checks green, deployed
- 2026-12-10 `wo-20261203-6f4d51a1` **G7 restarts a hung WSL by itself** (ganglion) — [duke-of-beans/ganglion-private#205](https://github.com/duke-of-beans/ganglion-private/pull/205) · merged, checks green, deployed
- 2026-12-10 `wo-20261204-1067eec6` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-10 `wo-20261204-418b3da7` **Router: one bandwidth budget per machine, specialised lanes kept open** (ganglion) — [duke-of-beans/greg-backend#86](https://github.com/duke-of-beans/greg-backend/pull/86) · merged, checks green, deployed
- 2026-12-10 `wo-20261204-51ff5375` **More lanes per machine, governed live by CPU and memory headroom** (ganglion) — [duke-of-beans/ganglion-private#207](https://github.com/duke-of-beans/ganglion-private/pull/207) · merged, checks green, deployed
- 2026-12-10 `wo-20261204-78d22079` **Fleet incident: unverified-burst** (ganglion) — observe
- 2026-12-10 `wo-20261204-f2ac7b9c` **Router wakes Furnace through Sentinel (Railway can't send Wake-on-LAN)** (ganglion) — [duke-of-beans/greg-backend#85](https://github.com/duke-of-beans/greg-backend/pull/85) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-032dc7f8` **Fleet incident: run-loop (c6b1511513ab7579d47b1c9c235dee0a)** (ganglion) — observe
- 2026-12-10 `wo-20261205-0d8ebc49` **Router: rows leave "no machine yet" — projection stops pace, not halt** (ganglion) — [duke-of-beans/greg-backend#88](https://github.com/duke-of-beans/greg-backend/pull/88) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-2b70a8bf` **Live runs item A: Agent SDK live lane (claude-live.ts)** (ganglion) — [duke-of-beans/ganglion-private#219](https://github.com/duke-of-beans/ganglion-private/pull/219) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-4108694f` **Effector slots keep a memory reserve so a machine can't fill up and lock** (ganglion) — [duke-of-beans/ganglion-private#210](https://github.com/duke-of-beans/ganglion-private/pull/210) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-42a0b6dd` **Live runs B: durable run log and inbox, resume after restart** (ganglion) — [duke-of-beans/ganglion-private#218](https://github.com/duke-of-beans/ganglion-private/pull/218) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-4f174814` **Live runs D: red checks wake the run that wrote the PR** (ganglion) — [duke-of-beans/Gregore-private#1402](https://github.com/duke-of-beans/Gregore-private/pull/1402) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-58309abb` **Fleet self-repair: stop counting runs our own restart killed** (ganglion) — [duke-of-beans/ganglion-private#221](https://github.com/duke-of-beans/ganglion-private/pull/221) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-5af84586` **Unplanned: Claude lane: no background shells in claude -p runs** (ganglion) — [duke-of-beans/ganglion-private#212](https://github.com/duke-of-beans/ganglion-private/pull/212) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-6076edeb` **CORTEX fleet-wake job: Sentinel sends Wake-on-LAN the router asks for** (ganglion) — [duke-of-beans/Gregore-private#1400](https://github.com/duke-of-beans/Gregore-private/pull/1400) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-6359de65` **Live runs A: Claude lane on the Agent SDK (steer, questions, usage-limit hold)** (ganglion) — [duke-of-beans/ganglion-private#213](https://github.com/duke-of-beans/ganglion-private/pull/213) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-7f6fd0e0` **Claude-lane runs stay on Linux and never end waiting on a background shell** (ganglion) — [duke-of-beans/greg-backend#90](https://github.com/duke-of-beans/greg-backend/pull/90), [duke-of-beans/ganglion-private#212](https://github.com/duke-of-beans/ganglion-private/pull/212) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-81ac9011` **Live runs: wire runClaudeLive into dispatch-listener behind GANGLION_LIVE_RUNS=1** (ganglion) — [duke-of-beans/ganglion-private#224](https://github.com/duke-of-beans/ganglion-private/pull/224) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-869e1f34` **Live runs C: save points per turn and rewind** (ganglion) — [duke-of-beans/ganglion-private#222](https://github.com/duke-of-beans/ganglion-private/pull/222) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-89cd217f` **G7 governor stops shutting down a healthy WSL every 4 minutes** (ganglion) — [duke-of-beans/ganglion-private#208](https://github.com/duke-of-beans/ganglion-private/pull/208) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-94ccabb9` **Fleet Claude sign-in is dead (furnace)** (ganglion) — observe
- 2026-12-10 `wo-20261205-9ed9232e` **Fleet incident: run-loop (e3a8cc15ba52ee552f1b6f31a5fe0687)** (ganglion) — observe
- 2026-12-10 `wo-20261205-9eebd674` **Fleet incident: run-loop (70e84371b733fe7faba7b7de0e0697c2)** (ganglion) — observe
- 2026-12-10 `wo-20261205-a51e1fd2` **Claude-lane runs ship their branch past Windows shell noise and non-zero exits** (ganglion) — [duke-of-beans/ganglion-private#211](https://github.com/duke-of-beans/ganglion-private/pull/211) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-a5607a07` **g7-wsl failed runs: single effector instance, retry source, DB record** (ganglion) — [duke-of-beans/ganglion-private#217](https://github.com/duke-of-beans/ganglion-private/pull/217), [duke-of-beans/ganglion-private#216](https://github.com/duke-of-beans/ganglion-private/pull/216), [duke-of-beans/ganglion-private#220](https://github.com/duke-of-beans/ganglion-private/pull/220), [duke-of-beans/ganglion-private#223](https://github.com/duke-of-beans/ganglion-private/pull/223) · merged, checks green, deployed
- 2026-12-10 `wo-20261205-cfa48faf` **AI Gateway credit is empty (empty)** (ganglion) — observe
- 2026-12-10 `wo-20261205-e9127ce9` **Fleet machines repair themselves: quarantine, restart, retry elsewhere** (ganglion) — [duke-of-beans/greg-backend#89](https://github.com/duke-of-beans/greg-backend/pull/89), [duke-of-beans/ganglion-private#209](https://github.com/duke-of-beans/ganglion-private/pull/209), [duke-of-beans/ops-context#364](https://github.com/duke-of-beans/ops-context/pull/364) · merged, checks green
- 2026-12-10 `wo-20261205-f84f714e` **Router orders work: infra ≈/> revenue > tools > everything else** (ganglion) — [duke-of-beans/greg-backend#91](https://github.com/duke-of-beans/greg-backend/pull/91), [duke-of-beans/ops-context#372](https://github.com/duke-of-beans/ops-context/pull/372) · merged, checks green
- 2026-12-10 `wo-20261206-b9176493` **Live runs: harden lane (errors fail the run, not the effector; questions actually asked)** (ganglion) — [duke-of-beans/ganglion-private#225](https://github.com/duke-of-beans/ganglion-private/pull/225), [duke-of-beans/ganglion-private#226](https://github.com/duke-of-beans/ganglion-private/pull/226) · merged, checks green, deployed
- 2026-12-10 `wo-20261206-be70bfc1` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-10 `wo-20261206-feadc20f` **Fleet incident: run-loop (19fcc3a9440b02c6fa0c22c95da0499c)** (ganglion) — observe
- 2026-12-10 `wo-20261207-3ef55c6c` **Claude lane: put ~/.local/bin on PATH (RTK hook broke every Bash call)** (ganglion) — [duke-of-beans/ganglion-private#228](https://github.com/duke-of-beans/ganglion-private/pull/228) · merged, checks green, deployed
- 2026-12-10 `wo-20261207-68159934` **Unplanned: claude lane: put ~/.local/bin on PATH (RTK hook)** (ganglion) — [duke-of-beans/ganglion-private#228](https://github.com/duke-of-beans/ganglion-private/pull/228) · merged, checks green, deployed
- 2026-12-10 `wo-20261207-6af746a2` **Claude lane: give repo-targeted runs the harness worktree** (ganglion) — [duke-of-beans/ganglion-private#229](https://github.com/duke-of-beans/ganglion-private/pull/229) · merged, checks green, deployed
- 2026-12-10 `wo-20261207-7196f00d` **G7: stop fleet work from popping console windows** (ganglion) — [duke-of-beans/ganglion-private#231](https://github.com/duke-of-beans/ganglion-private/pull/231) · merged, checks green, deployed
- 2026-12-10 `wo-20261207-776ca447` **Fleet incident: no-capacity** (ganglion) — observe
- 2026-12-10 `wo-20261207-acd109a6` **Router: when Console and Gateway are both out of money, run on the Max plan** (ganglion) — [duke-of-beans/ganglion-private#230](https://github.com/duke-of-beans/ganglion-private/pull/230) · merged, checks green, deployed
- 2026-12-10 `wo-20261207-b923be03` **Live runs: pin Claude Code 2.1.337 + version guard** (ganglion) — [duke-of-beans/ganglion-private#227](https://github.com/duke-of-beans/ganglion-private/pull/227) · merged, checks green, deployed
- 2026-12-10 `wo-20261208-628dafa3` **Fleet stops drawing on Console credit: Console-first opt-in, Gateway-money fallback goes to Max** (ganglion) — [duke-of-beans/ganglion-private#233](https://github.com/duke-of-beans/ganglion-private/pull/233) · merged, checks green, deployed
- 2026-12-10 `wo-20261210-2c1d8b2f` **JIT runner poller: poll only repos with live PRs (it was ~7k of the GitHub App's 11,150 calls/h)** (ganglion) — [duke-of-beans/ganglion-private#237](https://github.com/duke-of-beans/ganglion-private/pull/237) · merged, checks green, deployed; in use: hc:github-meter-railway by gliacyte-pulse at 2026-12-10T07:41:56.966811+00:00
- 2026-12-10 `wo-20261210-617fd22a` **Effector loops report their ticks to the scheduler catalog (Gliacyte loop beats)** (ganglion) — [duke-of-beans/ganglion-private#238](https://github.com/duke-of-beans/ganglion-private/pull/238) · merged, checks green, deployed; in use: task:effector-heartbeat by scheduler at 2026-12-10T15:29:42.506044+00:00; task:effector-poll by scheduler at 2026-12-10T15:29:02.581052+00:00
- 2026-12-10 `wo-20261210-a7350e85` **g7-admin: close the 10-minute restart gap in the task registration** (ganglion) — [duke-of-beans/ganglion-private#236](https://github.com/duke-of-beans/ganglion-private/pull/236) · merged, checks green, deployed; in use: hc:effector-g7-admin by gliacyte-pulse at 2026-12-10T05:45:04.727+00:00
- 2026-12-10 `wo-20261210-d1004cee` **GANGLION router loops report their ticks to the scheduler catalog (Gliacyte loop beats)** (ganglion) — [duke-of-beans/greg-backend#92](https://github.com/duke-of-beans/greg-backend/pull/92) · merged, checks green, deployed; in use: task:router-leader by scheduler at 2026-12-10T15:47:26.272694+00:00
- 2026-12-10 `wo-20261210-ed011aec` **Gliacyte Windows observer on G7: scheduled tasks report to the scheduler catalog** (ganglion) — [duke-of-beans/ganglion-private#239](https://github.com/duke-of-beans/ganglion-private/pull/239) · merged, checks green, deployed; in use: svc:g7-brainsync by scheduler at 2026-12-10T17:39:07.499066+00:00
- 2026-12-02 `wo-20261202-3b952420` **Fleet detects a dead Claude sign-in and recovers without anyone noticing it** (ganglion) — [duke-of-beans/ganglion-private#200](https://github.com/duke-of-beans/ganglion-private/pull/200), [duke-of-beans/ganglion-private#201](https://github.com/duke-of-beans/ganglion-private/pull/201) · merged, checks green, deployed
- 2026-12-02 `wo-20261202-83f40ced` **G7 WSL repair stops before restart; fleet_dispatch multi-capability pin** (ganglion) — [duke-of-beans/ganglion-private#199](https://github.com/duke-of-beans/ganglion-private/pull/199), [duke-of-beans/Gregore-private#1339](https://github.com/duke-of-beans/Gregore-private/pull/1339) · merged, checks green, deployed
- 2026-12-02 `wo-20261202-3532f69a` **OpenCode lane: adb device access on non-Max lanes, Console key from SafeWord** (ganglion) — [duke-of-beans/ganglion-private#198](https://github.com/duke-of-beans/ganglion-private/pull/198), [duke-of-beans/Gregore-private#1338](https://github.com/duke-of-beans/Gregore-private/pull/1338) · merged, checks green, deployed
- 2026-12-01 `wo-20261201-16aa00aa` **Console-first model pin for fleet dispatch (opencode/anthropic-direct/...)** (ganglion) — [duke-of-beans/ganglion-private#196](https://github.com/duke-of-beans/ganglion-private/pull/196) · merged, checks green, deployed

<!-- work-orders:recorded wo-20261201-16aa00aa wo-20261201-6b15d56f wo-20261202-3532f69a wo-20261202-3b952420 wo-20261202-3dc42b96 wo-20261202-83f40ced wo-20261203-6f4d51a1 wo-20261204-1067eec6 wo-20261204-418b3da7 wo-20261204-51ff5375 wo-20261204-78d22079 wo-20261204-f2ac7b9c wo-20261205-032dc7f8 wo-20261205-0d8ebc49 wo-20261205-2b70a8bf wo-20261205-4108694f wo-20261205-42a0b6dd wo-20261205-4f174814 wo-20261205-58309abb wo-20261205-5af84586 wo-20261205-6076edeb wo-20261205-6359de65 wo-20261205-7f6fd0e0 wo-20261205-81ac9011 wo-20261205-869e1f34 wo-20261205-89cd217f wo-20261205-94ccabb9 wo-20261205-9ed9232e wo-20261205-9eebd674 wo-20261205-a51e1fd2 wo-20261205-a5607a07 wo-20261205-cfa48faf wo-20261205-e9127ce9 wo-20261205-f84f714e wo-20261206-b9176493 wo-20261206-be70bfc1 wo-20261206-feadc20f wo-20261207-3ef55c6c wo-20261207-68159934 wo-20261207-6af746a2 wo-20261207-7196f00d wo-20261207-776ca447 wo-20261207-acd109a6 wo-20261207-b923be03 wo-20261208-628dafa3 wo-20261210-2c1d8b2f wo-20261210-617fd22a wo-20261210-a7350e85 wo-20261210-d1004cee wo-20261210-ed011aec -->
<!-- work-orders:end -->
