# GANGLION — STATUS

Status: infra
Last Updated: 2027-01-01
Last Recorded: wo-20270101-452fa957 — Fleet incident: self-repair-failed (g7-wsl)

<!-- work-orders:begin (generated from portfolio.orders by the record step; edits inside this block are overwritten) -->
## Work orders

_Generated 2027-01-01T23:32:14.099Z from the work-order store. Done means verified and recorded; the live view is GregLite._

**Project:** ganglion (GANGLION, infra)

### Waiting on David

- `wo-20261219-a7014259` **G7 admin effector reports exit-code evidence (false unverified-burst)** (ganglion) — kicked up: "deployed, not in use for 48h: no real use of effector:g7-admin since it shipped. Is it used, or does it still need wiring?"
- `wo-20261220-566a2049` **Greg did: Next step: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — kicked up: "duke-of-beans/ganglion-private#270 clean-context review asks for changes: The PR adds only a result file documenting that the fixture does not exist; it does n…"
- `wo-20261225-8b3926ad` **Greg did: Ollama 0.40.26 speeds Claude Code on local models and fixes tool calls** (ganglion) — kicked up: "duke-of-beans/ganglion#146 clean-context review asks for changes: The order requires a measured test to have run and recorded its result; this PR only records …"
- `wo-20261231-aa1909c2` **Greg did: Next step: Update Agent SDKs and Claude Code together: Windows rm check** (ganglion) — kicked up: "duke-of-beans/ganglion#164 clean-context review asks for changes: The PR only records a search result and does not perform the requested bump of claude-agent-s…"
- `wo-20270101-b44172fa` **AI Gateway credit is empty (empty)** (ganglion) — kicked up: "AI Gateway credit is down to $0.99: OpenCode runs will fail until it is topped up Raised by the fleet watchdog at 2027-01-01T04:16:00.062369+00:00 (incident ga…"

### In flight

| Order | Project | State | Title | Updated |
|---|---|---|---|---|
| `wo-20261128-46379217` | ganglion | drafted | RTK live on Sentinel effector | 2026-11-28 |
| `wo-20261201-bdab4c08` | ganglion | drafted | Fleet faults: Console lane fails on g7-wsl; harness committed straight to main | 2026-12-01 |
| `wo-20261202-adc55eb1` | ganglion | drafted | g7-wsl effector stuck on 2026-11-28 code: find why its git-plane update stopped | 2026-12-02 |
| `wo-20261203-c29b9162` | ganglion | drafted | Delete rescue branches behind closed PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261203-f81130c5` | ganglion | drafted | Close stale reconciler rescue PRs #176-178 on ganglion-private | 2026-12-03 |
| `wo-20261205-e4ca7e4d` | ganglion | blocked | Drains can't deadlock: count only running work, register the real status | 2026-12-19 |
| `wo-20261206-7ead9097` | ganglion | drafted | Live runs: live test (steer, answer, rewind) on Sentinel | 2026-12-06 |
| `wo-20261209-7423c0e2` | ganglion | drafted | G7 NVIDIA driver: GTX 1060 Max-Q has nothing newer than the Dell 462.31 | 2026-12-09 |
| `wo-20261209-aa3356ec` | ganglion | drafted | G7 Defender: quiet it down (exclusions for D: and dev paths, low-priority scanning) | 2026-12-09 |
| `wo-20261209-da3accf1` | ganglion | drafted | G7 after the reset: BrainSync window back (admin re-register), WSL disk owned by the old account (g7-wsl down) | 2026-12-09 |
| `wo-20261213-b7957bb8` | ganglion | drafted | Dispatch followup re-dispatches into a nonexistent greg-directive repo and blocks the order | 2026-12-13 |
| `wo-20261214-f3224bba` | ganglion | blocked | Fleet placement: no-model script actions skip the fuel gate; Greg's repo work runs on any free Linux machine | 2026-12-14 |
| `wo-20261220-65f895e8` | ganglion | drafted | Prototype for a pitch: Check the 'Don't pay Claude API rates' post against Greg's lanes | 2026-12-20 |
| `wo-20261221-44797085` | ganglion | drafted | Greg did: Turn OpenAI's runaway-agents story into a goal-drift check for Greg | 2026-12-21 |
| `wo-20261222-34a36e08` | ganglion | drafted | Greg did: New 'resumption' beta may fix the crashed long-run jobs you keep re-prompting | 2026-12-22 |
| `wo-20261222-69fa85f1` | ganglion | drafted | Greg did: Refusals will hit your security and investigative work; plan a fallback now | 2026-12-22 |
| `wo-20261222-6e101740` | ganglion | drafted | Greg did: Opus 5.6 retains data by default; your unpublished work runs through Claude lanes | 2026-12-22 |
| `wo-20261222-ed6ba62d` | ganglion | drafted | Greg did: Agent SDK 0.3.354 fixes a lost-subagent-answer bug; maybe behind 'pending-stuck' | 2026-12-22 |
| `wo-20261223-04a69aef` | ganglion | drafted | Greg gets it himself: The hardware specs of the Dell G7 (GPU model, RAM, storage) and the other fleet machines | 2026-12-23 |
| `wo-20261223-09aaf3d7` | ganglion | drafted | Greg did: Vulkan FP8 KV cache could stretch local context on your G7 | 2026-12-23 |
| `wo-20261223-7cdef271` | ganglion | drafted | Prototype for a pitch: Check whether g7-wsl's repeat failures are really a RAM problem | 2026-12-23 |
| `wo-20261224-a8373d7f` | ganglion | drafted | Greg gets it himself: Greg's pitch-verifier logs: how often it returns no JSON, and with which model. | 2026-12-24 |
| `wo-20261226-38eed2b4` | ganglion | drafted | Prototype for a pitch: GLM-5.4 and Kimi 3.2 Flash could clear your backlog while credit is capped | 2026-12-26 |
| `wo-20261227-e433c460` | ganglion | drafted | Greg did: Three identical self-repair-failed incidents on g7-wsl: is the brief seeing one? | 2026-12-27 |
| `wo-20261231-63c16cef` | ganglion | dispatched | Sentinel memory: agent scratch on disk, CI runners on demand and staying that way | 2026-12-31 |
| `wo-20261231-ce6a4d70` | ganglion | drafted | Greg did: llama.cpp's Anthropic endpoint fix could let Claude tools use a local model | 2026-12-31 |

### Receipts

None.

### Open kickbacks

None.

### Recently recorded (last 30 days)

- 2027-01-01 `wo-20270101-452fa957` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-31 `wo-20261231-571adb10` **Checks no longer wait 10 minutes when a runner took an older job** (ganglion) — [duke-of-beans/ganglion-private#302](https://github.com/duke-of-beans/ganglion-private/pull/302) · merged, checks green, deployed; in use: task:gliacyte-pulse by scheduler at 2026-12-31T22:50:41.811076+00:00
- 2026-12-31 `wo-20261231-ddfe52cc` **Knowledge: Sentinel memory fix of 2026-12-31** (ganglion) — [duke-of-beans/ops-context#665](https://github.com/duke-of-beans/ops-context/pull/665) · merged, checks green
- 2026-12-31 `wo-20261231-6cd59b1f` **Greg did: Next step: Claude 5.6 structured-output failures bill you; add a repair-and-retry wrapper** (ganglion) — [duke-of-beans/ganglion#162](https://github.com/duke-of-beans/ganglion/pull/162) · merged, checks green
- 2026-12-30 `wo-20261230-c33f0a38` **Prototype for a pitch: llama.cpp now writes prompt-cache files private (mode 0600)** (ganglion) — [duke-of-beans/ganglion#160](https://github.com/duke-of-beans/ganglion/pull/160) · merged, checks green
- 2026-12-29 `wo-20261229-fe37af6d` **Greg did: Make Greg's confident 'I don't know' a measurable score** (ganglion) — [duke-of-beans/ganglion#158](https://github.com/duke-of-beans/ganglion/pull/158) · merged, checks green
- 2026-12-29 `wo-20261229-9d34e99c` **Greg did: A 2B BitNet model could be the cheap email classifier Greg needs** (ganglion) — [duke-of-beans/ganglion#156](https://github.com/duke-of-beans/ganglion/pull/156) · merged, checks green
- 2026-12-29 `wo-20261228-b16083a7` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-28 `wo-20261228-c644e5c4` **Greg did: llama.cpp now saves the outgoing chat to its prompt cache** (ganglion) — [duke-of-beans/ganglion#153](https://github.com/duke-of-beans/ganglion/pull/153) · merged, checks green
- 2026-12-28 `wo-20261227-8dd84575` **AI Gateway credit is empty (empty)** (ganglion) — observe
- 2026-12-28 `wo-20261228-fe2da7f9` **Fleet Claude sign-in is dead (g7-wsl)** (ganglion) — observe
- 2026-12-26 `wo-20261225-99b3b2e2` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-26 `wo-20261226-b11c75d2` **Prototype for a pitch: Dispatch a Graph token refresh check before it blocks email automation** (ganglion) — [duke-of-beans/ganglion#148](https://github.com/duke-of-beans/ganglion/pull/148) · merged, checks green; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-25 `wo-20261225-08082e12` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-24 `wo-20261224-3468d495` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-24 `wo-20261224-5cea5787` **Greg did: Update Agent SDKs and Claude Code together: Windows rm check** (ganglion) — [duke-of-beans/ganglion#142](https://github.com/duke-of-beans/ganglion/pull/142) · merged, checks green
- 2026-12-24 `wo-20261224-0e8c4288` **Prototype for a pitch: Claude 5.6 structured-output failures bill you; add a repair-and-retry wrapper** (ganglion) — [duke-of-beans/ganglion#143](https://github.com/duke-of-beans/ganglion/pull/143) · merged, checks green; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-23 `wo-20261223-069c9857` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-23 `wo-20261223-31fe9cf4` **Greg did: Claude 5.6 may break your JSON-parsing agents silently** (ganglion) — [duke-of-beans/ganglion#139](https://github.com/duke-of-beans/ganglion/pull/139) · merged, checks green
- 2026-12-23 `wo-20261223-93b1e286` **Backlog L1: Windows service wrapper for G7 (currently run as a manual foreground process)** (ganglion) — [duke-of-beans/ganglion-private#285](https://github.com/duke-of-beans/ganglion-private/pull/285) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-22 `wo-20261222-0657d681` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-22 `wo-20261222-ee0ec5c1` **Fleet incident: unverified-burst** (ganglion) — observe
- 2026-12-22 `wo-20261222-572f1fd0` **Greg gets it himself: Which fleet machines have 24GB+ RAM or a GPU, with their free memory** (ganglion) — [duke-of-beans/ganglion#134](https://github.com/duke-of-beans/ganglion/pull/134) · merged, checks green
- 2026-12-21 `wo-20261220-9717e3f0` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-21 `wo-20261221-6ae20ce5` **Fleet incident: unverified-burst** (ganglion) — observe
- 2026-12-21 `wo-20261221-d6df8685` **Backlog L2: GANGLION-specific POSTCOG config (currently reuses DEFAULT_CONFIG for both lanes — a real config tuned for dispatch-kind actions is future work)** (ganglion) — [duke-of-beans/ganglion-private#284](https://github.com/duke-of-beans/ganglion-private/pull/284) · merged, checks green, deployed
- 2026-12-21 `wo-20261221-76e4384f` **Backlog L3: Streaming execute output (v1 uses execSync, buffers full output)** (ganglion) — [duke-of-beans/ganglion-private#283](https://github.com/duke-of-beans/ganglion-private/pull/283) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-21 `wo-20261221-b1ee2b89` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-21 `wo-20261220-8e0f4a01` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-20 `wo-20261220-5d099b42` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-20 `wo-20261220-d68a2eab` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-20 `wo-20261219-f06e6930` **Fleet incident: unverified-burst** (ganglion) — observe
- 2026-12-20 `wo-20261220-e23b68f8` **Self-hosted library docs server for the fleet** (ganglion) — [duke-of-beans/ganglion-private#273](https://github.com/duke-of-beans/ganglion-private/pull/273), [duke-of-beans/gregore-private#1700](https://github.com/duke-of-beans/gregore-private/pull/1700), [duke-of-beans/gregore-private#1701](https://github.com/duke-of-beans/gregore-private/pull/1701), [duke-of-beans/ganglion-private#275](https://github.com/duke-of-beans/ganglion-private/pull/275), [duke-of-beans/gregore-private#1702](https://github.com/duke-of-beans/gregore-private/pull/1702), [duke-of-beans/ganglion-private#277](https://github.com/duke-of-beans/ganglion-private/pull/277), [duke-of-beans/gregore-private#1703](https://github.com/duke-of-beans/gregore-private/pull/1703), [duke-of-beans/ganglion-private#278](https://github.com/duke-of-beans/ganglion-private/pull/278), [duke-of-beans/ganglion-private#280](https://github.com/duke-of-beans/ganglion-private/pull/280), [duke-of-beans/ganglion-private#281](https://github.com/duke-of-beans/ganglion-private/pull/281), [duke-of-beans/gregore-private#1705](https://github.com/duke-of-beans/gregore-private/pull/1705) · merged, checks green
- 2026-12-20 `wo-20261202-3dc42b96` **Console lane: record true spend, cache prompts, advisor on Claude lanes** (ganglion) — [duke-of-beans/ganglion-private#202](https://github.com/duke-of-beans/ganglion-private/pull/202), [duke-of-beans/ganglion-private#203](https://github.com/duke-of-beans/ganglion-private/pull/203) · merged, checks green, deployed
- 2026-12-20 `wo-20261220-9818c1ce` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-20 `wo-20261220-6438906f` **Context7 library docs for the fleet's coding agents** (ganglion) — [duke-of-beans/ganglion-private#272](https://github.com/duke-of-beans/ganglion-private/pull/272), [duke-of-beans/ops-context#509](https://github.com/duke-of-beans/ops-context/pull/509) · merged, checks green; in use: svc:ganglion-effector by scheduler at 2026-12-20T05:00:56.14084+00:00
- 2026-12-20 `wo-20261220-1c0d434b` **Greg did: Next step: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — [duke-of-beans/ganglion-private#271](https://github.com/duke-of-beans/ganglion-private/pull/271) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261220-7535efb3` **Greg did: Next step: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — [duke-of-beans/greg-backend#103](https://github.com/duke-of-beans/greg-backend/pull/103) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261219-31286416` **Fleet incident: pending-stuck** (ganglion) — observe
- 2026-12-20 `wo-20261220-650cebf3` **Greg did: Next step: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — [duke-of-beans/ganglion-private#268](https://github.com/duke-of-beans/ganglion-private/pull/268) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261220-9088c7a6` **Greg did: Next step: g7-wsl keeps failing self-repair; check your healing-commands poller** (ganglion) — [duke-of-beans/ganglion#116](https://github.com/duke-of-beans/ganglion/pull/116) · merged, checks green; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261220-decc7bf4` **Greg did: Next step: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — [duke-of-beans/ganglion-private#269](https://github.com/duke-of-beans/ganglion-private/pull/269) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261220-dd89988c` **Greg did: Next step: g7-wsl keeps failing self-repair; check your healing-commands poller** (ganglion) — [duke-of-beans/ganglion-private#267](https://github.com/duke-of-beans/ganglion-private/pull/267) · merged, checks green, deployed; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-20 `wo-20261207-0d84c342` **G7 desktop-hygiene watcher (stray console windows, GitHub sign-in prompts)** (ganglion) — [duke-of-beans/ganglion-private#232](https://github.com/duke-of-beans/ganglion-private/pull/232), [duke-of-beans/ganglion-private#265](https://github.com/duke-of-beans/ganglion-private/pull/265) · merged, checks green, deployed
- 2026-12-19 `wo-20261208-bbc02925` **G7 console pop-ups survive a reset: watcher registered by the rebuild, and it fixes Claude Desktop's npx servers** (ganglion) — [duke-of-beans/ganglion-private#235](https://github.com/duke-of-beans/ganglion-private/pull/235), [duke-of-beans/ganglion-private#264](https://github.com/duke-of-beans/ganglion-private/pull/264) · merged, checks green, deployed
- 2026-12-19 `wo-20261219-f2691e3c` **Fallback effector claims jobs nobody claimed after revivals** (ganglion) — [duke-of-beans/ganglion-private#263](https://github.com/duke-of-beans/ganglion-private/pull/263) · merged, checks green, deployed; in use: task:fleet-wake by scheduler at 2026-12-19T22:27:09.751905+00:00
- 2026-12-19 `wo-20261219-d2fff32c` **Fleet incident: self-repair-failed (g7-wsl)** (ganglion) — observe
- 2026-12-19 `wo-20261219-eec17dab` **Greg did: Claude Code's new earlier_results may change what Greg's headless runs return** (ganglion) — [duke-of-beans/ganglion#108](https://github.com/duke-of-beans/ganglion/pull/108) · merged, checks green; not watched: the order named no monitors (G8), so real use was not checked
- 2026-12-19 `wo-20261219-6e9b4c4b` **Greg gets it himself: Greg's incident log for repeating fleet incidents (self-repair-failed, unverified-burst, pending-stuck)** (ganglion) — [duke-of-beans/ganglion#107](https://github.com/duke-of-beans/ganglion/pull/107) · merged, checks green
- 2026-12-19 `wo-20261219-9b42be28` **Greg did: g7-wsl keeps failing self-repair; check your healing-commands poller** (ganglion) — [duke-of-beans/ganglion#106](https://github.com/duke-of-beans/ganglion/pull/106) · merged, checks green

<!-- work-orders:recorded wo-20261202-3dc42b96 wo-20261207-0d84c342 wo-20261208-bbc02925 wo-20261219-31286416 wo-20261219-6e9b4c4b wo-20261219-9b42be28 wo-20261219-d2fff32c wo-20261219-eec17dab wo-20261219-f06e6930 wo-20261219-f2691e3c wo-20261220-1c0d434b wo-20261220-5d099b42 wo-20261220-6438906f wo-20261220-650cebf3 wo-20261220-7535efb3 wo-20261220-8e0f4a01 wo-20261220-9088c7a6 wo-20261220-9717e3f0 wo-20261220-9818c1ce wo-20261220-d68a2eab wo-20261220-dd89988c wo-20261220-decc7bf4 wo-20261220-e23b68f8 wo-20261221-6ae20ce5 wo-20261221-76e4384f wo-20261221-b1ee2b89 wo-20261221-d6df8685 wo-20261222-0657d681 wo-20261222-572f1fd0 wo-20261222-ee0ec5c1 wo-20261223-069c9857 wo-20261223-31fe9cf4 wo-20261223-93b1e286 wo-20261224-0e8c4288 wo-20261224-3468d495 wo-20261224-5cea5787 wo-20261225-08082e12 wo-20261225-99b3b2e2 wo-20261226-b11c75d2 wo-20261227-8dd84575 wo-20261228-b16083a7 wo-20261228-c644e5c4 wo-20261228-fe2da7f9 wo-20261229-9d34e99c wo-20261229-fe37af6d wo-20261230-c33f0a38 wo-20261231-571adb10 wo-20261231-6cd59b1f wo-20261231-ddfe52cc wo-20270101-452fa957 -->
<!-- work-orders:end -->
