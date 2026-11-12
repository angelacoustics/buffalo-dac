# Placid HD-BP — Bench Session 4 (off-mains debug)

**Up:** [BUILD-LOG.md](BUILD-LOG.md) · [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) · [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) · [FAULT-ANALYSIS](PLACID-FAULT-ANALYSIS.md) · [§3.2f bench sheet](PLACID-SESSION4-3.2f-BENCH-SHEET.md)

---

## Overview

**You are here:** **Session 5** — [PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md) (**Part 1** re-check, then variac **Phase 7 → 6 → 8**). Session 4 **§3.2d PASS** (2026-11-04): **QN3→QP1** jumper; Stages **4–5** skipped per plan.

### Document map

| § | Section | Status |
|---|---------|--------|
| — | [Setup notes](#setup-notes) (gear, safety, half map, power rules) | read once |
| **0** | [Stage 0 — Setup](#stage-0--setup-power-off) | ☑ |
| **1** | [Stage 1 — Power-off mapping](#stage-1--power-off-mapping-no-power-at-all) | ☑ |
| **2** | [Stage 2 — Half A (+) injection](#stage-2--half-a--bench-injection) | ☑ PASS |
| **3** | [Stage 3 — Half B (−) injection](#stage-3--half-b--bench-injection) | ☑ **§3.2d PASS** |
| **4** | [Stage 4 — Half B bridge (mains)](#stage-4--half-b-bridge-mains-s2-only) | ☐ optional before variac |
| **5** | [Stage 5 — Verdict & restore](#stage-5--verdict-condemn-restore-for-variac) | ☐ |
| — | [Session 4 sign-off](#session-4-sign-off) | partial |
| — | [Reference](#reference-read-after-session-not-mid-bench) | as needed |

### Stage 3 map (letter order)

| § | Role | Status |
|---|------|--------|
| [3.1](#31-connection-and-hard-sign-gate) | Sign gate (− inj) | ☑ |
| [3.2](#32-three-meter-snapshot-half-b) | Snapshot OUT / CCS / shunt | ☑ CCS **0** |
| [3.2a](#32a-vr1b-health-sweep-power-off) | VR1B health | ☑ |
| [3.2b](#32b-powered-snapshots--three-vr1b-settings) | VR1B powered sweep | ☑ CCS **0** |
| [3.2c](#32c-ref-and-ccs-chain-if-32b-all-ccs--0) | REF compare A vs B | ☑ **TP_VREF− = 0** |
| [3.2d](#32d-stage-3-pass-gate-mirror-stage-2) | **PASS** gate (CCS must work) | ☐ |
| [3.2e](#32e-ref-swap-log-historical--do-not-repeat-blind-replace) | REF borrow / prove chips | ☑ LT1034 OK |
| [3.2f](#32f-differential-half-b-process-r0r5) | Differential debug **R0–R5** | ⏳ **R2** next |
| [3.3](#33-stage-3-branch-summary) | Branch summary + Stage 3 gate | — |

**CCS ≈ 0 path:** finish **§3.2c** → **§3.2e** → **§3.2f** → return **§3.2d**.

### §3.2f steps (R0→R5)

| Step | Role | Status |
|------|------|--------|
| **R0** | Schematic half B | ☑ |
| **R1** | Pin map + QN4 + QP2 | ☑ |
| **R2** | Resistors B vs A | ⏳ R5 body **1.99 kΩ** · VIN→R5 **~6 kΩ both ends A&B** · **REF pin map next** |
| **R3** | Powered across REF / CCS | ☑ FAIL (**0.12 V**) — re-run after R2 |
| **R4** | 330 Ω loop split | ☐ if across-REF OK & CCS still 0 |
| **R5** | One named fix | ☑ REF1B reflow / silk OK — may repeat |

**Log:** [BUILD-LOG.md §3.2f](BUILD-LOG.md)

---

## Setup notes

**When:** After Phases **1–5** (2026-10-20) and partial Phases **6–7** (2026-10-21/22). **Before** more variac at **~238 V** primary.

**Gear:** Isolated **bench DC supply** (current limit **~100 mA**), **two DMMs**, **scope**, **component tester**, **loupe**, **load resistor(s)** (roughly **500 Ω–2 kΩ**, **≥ 2 W** for Stage 4 ripple).

**Safety:** **28013** off **S1** and **S2** (taped) for Stages **0–3**. Mains only in **Stage 4**. **OUT** unloaded throughout Session 4.

**Background (read once):** Two independent faults historically — half **A** voltage loop railed on variac (**OUT+ ~ +2 V**); half **B** CCS **~0**. **Bench update:** half **A** Stage **2 PASS** (**OUT+ ~7.45 V**, CCS **~50 mA**); half **B** **VIN− OK** on injection, **CCS still 0**, refs **not** regulating (**across REF\*B 0.12 V**). Full hypothesis list: [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md).

**Half map:**

| Pads | Half | Wires | Trimmers | Cap | Op-amp |
|------|------|-------|----------|-----|--------|
| **S1** (right) | **+ A** | Red + Yellow | **VR1A** / **VR2A** | **C1A** | **IC1** |
| **S2** (left) | **− B** | Blue + Grey | **VR1B** / **VR2B** | **C1B** | **IC2** |

**Leon voltage trim (why VR2A cannot explain +2 V):** `Vout = Vref × (R_fixed + VR2) / VR2` with **Vref = 2.5 V** and fixed leg **~2 kΩ** ([Leon guide](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf)). Minimum commanded **OUT** with **VR2 = 2 kΩ** is **5.0 V**. **OUT+ = +2.0 V** is **below** anything **VR2A** can ask for → loop is **not** controlling the shunt; sweeping **VR2A** is only a **confirmation**, not the main test.

**Session flow:** Complete stages in order. Each stage ends in a **gate** — do not power the board until **Stage 1** passes (or you have a documented fix). You may stop after any stage and resume later; re-do **Stage 0** discharge and trimmer baseline if caps were charged.

**What powers the board (read this once):**

| Stages | **28013** on **S1/S2**? | **28013** primary / variac? | **Bench DC** on **C1**? |
|--------|-------------------------|-----------------------------|-------------------------|
| **0–1** | **No** — secondaries **off** pads, ends **taped** | **Off** | **No** |
| **2–3** | **No** (still taped off) | **Off** | **Yes** — first **powered** debug |
| **4** | **S2 only** (Blue/Grey) for bridge test | **On** (low variac first) | **No** |
| **5** | Disconnect / restore per checklist | **Off** | **No** |

**First energized test in this session = Stage 2** (bench **+** on **C1A +**, **−** on **GND**). **Do not** apply variac or connect **28013** until **Stage 4** (and only if Stage 3 says the control loop is OK on injection).

---

## Stage 0 — Setup (power off)

**Goal:** Safe starting state, known trimmers, repeatable measurements.

### 0.1 Discharge **C1A** / **C1B**

Do **not** short with a screwdriver (**15 mF @ ~21 V ≈ 3.3 J** per cap).

1. Power off, **28013** disconnected from **S1/S2**.
2. Bleed each cap through **~1–10 kΩ** (DMM on **Ω** across **+** to **−** is OK) until **< 1 V** DC.
3. Log:

| Cap | DC V (+ to −) | Pass? |
|-----|---------------|-------|
| **C1A** | **0.002 V** *(2026-10-27)* | ☑ **< 1 V** |
| **C1B** | **0.002 V** *(2026-10-27)* | ☑ **< 1 V** |

### 0.2 Restore and baseline trimmers (outer pads only)

| Trimmer | Target | Measured Ω | Notes |
|---------|--------|------------|-------|
| **VR2A** | **0.9–1.1 kΩ** | **1007** *(2026-10-27)* | ☑ Restored from **~0 Ω** (2026-10-22) |
| **VR2B** | **~1 kΩ** | **1008** *(2026-10-27)* | ☑ |
| **VR1A** | **~500 Ω** (Leon) | **505** *(2026-10-27)* | ☑ Baseline — return here after debug |
| **VR1B** | **~500 Ω** | **504** *(2026-10-27)* | ☑ |

For Stage **2**, you may set **VR1A** toward the **low-CCS** end of travel **after** logging baseline; note the new Ω in the Stage 2 log.

### 0.3 Meter hygiene (mandatory)

**DMM convention (every DC reading in Session 4):**

| Lead | Always |
|------|--------|
| **Black (COM)** | **OUT GND** (centre **OUT** screw) or **TP_GND1** — same net. If the bench **+** uses **TP_GND1**, put **DMM black** on the **OUT GND** screw (or clip black to the bench **−** lead when it is on **OUT GND**). |
| **Red (V)** | Signal under test (**TP_VIN±**, **OUT±**, **TP_CCS±**, **TP_SHUNT±**, **TP_REF±**, etc.) |

Display shows **red potential minus black**. Half **B** sign gate: **red** on **TP_VIN−**, **black** on **GND** / **TP_GND1** → display must be **negative** (~**−20 V**). **+20 V** on that row ⇒ **bench +/− swapped** for Stage 3 or **DMM leads reversed** — not a valid **−** rail.

**Common mistake:** **Red** on **TP_GND1** and **black** on **TP_VIN−** shows **+20 V** on the sign-gate row — that is **lead swap**, not a failed rail. **Bench +** may stay on **TP_GND1**; **DMM black (COM)** on **OUT GND** screw (same net). **CCS / shunt:** neither DMM lead on ground — **red** **TP_VIN−** or **TP_OUT−**, **black** **TP_CCS−** or **TP_SHUNT−**, **400 mV** range.

Past sessions logged **0.3 V** as **0.3 mV** and **TP_VIN+ +21.5 V** with **S2-only** (wrong pad/sign). Prevent repeats:

| Rule | Action |
|------|--------|
| **Range** | Lock **manual** range on both DMMs. Write **range** in every log row (e.g. **DC V 20 V**, **DC mV 400 mV**). |
| **Rails** | **DC V**: **red** on **TP_VIN+** or **TP_VIN−**; **black** on **OUT GND** / **TP_GND1**. |
| **CCS / shunt** | **DC V** or **DC mV**: **red** on **TP_VIN±** or **TP_OUT±**; **black** on matching **TP_CCS±** or **TP_SHUNT±** (not GND). **\|mV\| ≈ mA**. |
| **Decisive readings** | Photo display **with probe tips visible**; file as `photos/13-session4-meter-*.jpg` if useful. |
| **Half B only** | **TP_VIN−** must read **negative**; **TP_VIN+** must read **~0 V**. **+21 V** on **TP_VIN+** ⇒ wrong wiring or probes — **stop**, redo Stage **1.1**. |

### 0.4 Abort (bench supply)

**Stop** injection if:

- Supply stays in **current limit** with output **< ~2 V** for **> ~30 s** → near-short on that half; return to **Stage 1.5**.
- Smell, smoke, or any part **too hot to hold** (~**60 °C** touch limit).

**Stage 0 gate:** ☑ Caps **< 1 V** · ☑ **VR2A ~1 kΩ** · ☑ Baseline **VR1/VR2** logged · ☑ **28013** off **S1/S2** *(Stages 2–3)*

---

## Stage 1 — Power-off mapping (no power at all)

**Goal:** Name wiring, topology, and visual damage **before** bench or mains. **~45–60 min.**

**No transformer power, no bench supply in Stage 1.** The **28013** stays **disconnected from the board** (Stage 0): primary **off**, secondaries **not** on **S1/S2**. Stage **1.1** is a **cold** wiring check only — not “connect the trafo for bring-up.”

### 1.1 Secondary wire → pad identity (Ω, power off)

**Not** “hook up **28013** for testing.” With **mains off** and secondaries **free** (or landed on pads but **trafo primary unplugged**), use the DMM **Ω** range:

- One probe on the **bare wire** (or screw terminal if used).
- Other probe on the **S1A/S1B** or **S2A/S2B** pad that wire should reach.

You are confirming **Red+Yellow → S1** and **Blue+Grey → S2** before any power. If wires are **already soldered** to pads and you cannot reach both ends, verify pair-to-pair: **Red–Yellow** low Ω, **Blue–Grey** low Ω, **between pairs** **OL** (power off, at the **28013** harness ends with board leads disconnected).

| Wire | Expected pad | Lands on (confirmed) | Pass? |
|------|--------------|----------------------|-------|
| Red | **S1** | **S1** *(when landed)* | ☑ |
| Yellow | **S1** | **S1** | ☑ |
| Blue | **S2** | **S2** *(when landed)* | ☑ |
| Grey | **S2** | **S2** | ☑ |

**28013 harness (power off, at trafo leads)** — *2026-10-27*:

| Measurement | Ω | Expect | Pass? |
|-------------|---|--------|-------|
| **Red – Yellow** (secondary 1) | **1.2** | **~0.5–2 Ω** (one winding) | ☑ |
| **Blue – Grey** (secondary 2) | **1.2** | same | ☑ |
| **Red/Yellow ↔ Blue/Grey** (all cross-pair checks) | **OL** | **OL** (isolated windings) | ☑ |
| **White – White** (primary) | **51.1** | **tens of Ω** (230 V series primary) | ☑ |

**Wiring plan (variac / Stage 4):** **Red + Yellow → S1** (+ half); **Blue + Grey → S2** (− half) — [ASSEMBLY §5.1](PLACID-HD-BP-ASSEMBLY.md). Bench Stages **2–3** do **not** need the trafo on the board.

### 1.2 TO-220 — silk ref and body print (STOP if wrong)

**Source of truth:** [`photos/04-pcb-top-unpopulated.jpg`](photos/04-pcb-top-unpopulated.jpg) — read the **silk** next to each TO-220 pad.

| Kit / assembly rule | Meaning |
|---------------------|---------|
| **MJF127 → QP1, QP2** | **127** only in **QP1** and **QP2** footprints |
| **MJF122 → QN1, QN2** | **122** only in **QN1** and **QN2** footprints |

**Where those footprints are on the PCB (Placid HD-BP 2.1):**

| Silk | Rail / **C1** | Body print | Pass? |
|------|---------------|------------|-------|
| **QN1** | **+ A** · **C1A** (right) | **MJF122** | ☑ *2026-10-28* |
| **QN2** | **+ A** (right, lower) | **MJF122** | ☑ *2026-10-28* |
| **QP1** | **− B** · **C1B** (left) | **MJF127** | ☑ *2026-10-28* |
| **QP2** | **− B** (left, lower) | **MJF127** | ☑ *2026-10-28* |

**Correct build pattern:** **both 122** on the **+** side (**QN1**, **QN2**); **both 127** on the **−** side (**QP1**, **QP2**). **Fail:** **127** in any **QN** slot or **122** in any **QP** slot (same pinout — caused R1/R2 burn).

See [PLACID-HD-BP-ASSEMBLY §2.2](PLACID-HD-BP-ASSEMBLY.md).

### 1.2b TO-220 — which Darlington is CCS vs shunt? (optional, power off)

**Why:** On each rail, **one** TO-220 sets **CCS current** (between **TP_VIN** and **TP_CCS**, with **R1**), and **one** sets **shunt current** (between **TP_OUT** and **TP_SHUNT**, with **R2**). On **+ A** both are **MJF122** (**QN1**, **QN2**); on **− B** both are **MJF127** (**QP1**, **QP2**). You cannot tell by part number — only by **which test points** each transistor is wired to.

**You can skip §1.2b** if you prefer: **Stage 2** **shunt mV vs CCS mV** answers the same question under power. Do §1.2b only if you want to know **QN1 vs QN2** (or **QP1 vs QP2**) before bench power, e.g. for **which heatsink gets hot**.

#### Two paths on half **A** (+) — names only

```text
CCS path:   TP_VIN+  ──[pass device]──  R1A (1 Ω)  ──  TP_CCS+
Shunt path: TP_OUT+  ──[pass device]──  R2A (1 Ω)  ──  TP_SHUNT+
```

Half **B** is the same with **−** test points (**TP_VIN−**, **TP_CCS−**, **TP_OUT−**, **TP_SHUNT−**).

#### Step 0 — sanity (half **A**)

Power off. DMM **Ω** (not beep-only):

| Measure | Red | Black | Expect |
|---------|-----|-------|--------|
| **R1A** | **TP_VIN+** | **TP_CCS+** | **~1.0–1.2 Ω** |
| **R2A** | **TP_OUT+** | **TP_SHUNT+** | **~1.0–1.2 Ω** |

If those are wrong, fix **R1A/R2A** before interpreting transistors.

| Measure | Measured *(2026-10-28)* | Pass? |
|---------|---------------------------|-------|
| **R1A** | **1.1 Ω** | ☑ |
| **R2A** | **1.1 Ω** | ☑ |
| **R1B** | **1.1 Ω** | ☑ |
| **R2B** | **1.1 Ω** | ☑ |

#### Step 1 — one transistor at a time (**QN1** on **+ A**)

Use the **three TO-220 holes** at **QN1** (component side or careful bottom access). **Do not** press hard enough to short adjacent pads.

1. Fix **red** probe on **TP_VIN+**.
2. Touch **black** to **each** of the **three QN1** holes, one at a time. Write the **smallest** Ω reading → **QN1_min_VIN** (often **~0.5–50 Ω** in-circuit; **OL** is OK on some pins).
3. Move **red** to **TP_OUT+**. Repeat black on the **same three holes**. Smallest reading → **QN1_min_OUT**.

**Guess:**

| Result | **QN1** role |
|--------|----------------|
| **QN1_min_VIN** clearly **lower** than **QN1_min_OUT** | **CCS** pass (closer to **VIN/CCS** branch) |
| **QN1_min_OUT** clearly **lower** | **Shunt** pass (closer to **OUT/SHUNT** branch) |
| Both **OL** or similar | Inconclusive — try other pins or skip to Stage 2 |

4. Repeat steps 1–3 for **QN2**.

**Expect on + half:** **one** of **QN1/QN2** scores as **CCS**, the **other** as **shunt**. If **both** look the same, note “inconclusive” and rely on Stage 2.

#### Step 2 — half **B** (−)

Same method with **QP1** and **QP2**, using **TP_VIN−**, **TP_CCS−**, **TP_OUT−**, **TP_SHUNT−**. Confirm **R1B** / **R2B** ~**1 Ω** first.

#### Log (optional)

| Device | **min to VIN** | **min to OUT** | Role (CCS / shunt) | Notes *(2026-10-28)* |
|--------|----------------|----------------|---------------------|----------------------|
| **QN1** | **1.1 Ω** (mid leg) | **0.5 Ω** | **Shunt** | OUT branch lower — matches prior **QN1** warm @ railed **OUT+** |
| **QN2** | **1.1 Ω** | **1.2 Ω** (mid leg) | **CCS** | Marginal split; other pins **~7.1 mΩ** |
| **QP1** | **1.2 Ω** (mid leg) | **0.2 Ω** | **Shunt** | |
| **QP2** | **3.9 mΩ** | **1.2 Ω** (mid leg) | **CCS** | Very low **VIN** reading likely tab/base in parallel |

**Half A:** **QN2** = CCS pass · **QN1** = shunt pass. **Half B:** **QP2** = CCS · **QP1** = shunt. Topology **PASS** (one each per half).

**Tips:** Readings are **messy in-circuit** (other resistors in parallel). You only need **which side is lower**, not exact Ω. **Heatsink** tabs are often tied to **collector** — if you can probe the **tab** safely, one tab often gives the clearest “low to **TP_VIN+**” vs “low to **TP_OUT+**” difference.

### 1.3 **VR2** divider leg and trimmer health (half A, then B)

Leon’s **R12 = 2 kΩ** fixed leg may be silk **R5/R6/R9** (2.00 kΩ) on this BOM — find the **~2 kΩ** resistor between **VR2** wiper network and **OUT±**, not by designator alone.

**Probe method (power off, DMM Ω, manual range — log range with value):**

1. **Half A (right):** **Red** on **OUT+** or **TP_OUT+**; **black** on **VR2A** **centre (wiper) pad**. That is the **wiper node ↔ OUT+** check. Repeat with **black** on each **outer** **VR2A** pad if you need to see which outer ties to the **~2 kΩ** network (expect **~1.8–2.2 kΩ** on the divider path, not necessarily on both outers).
2. **Half B (left):** same with **OUT−** / **TP_OUT−** and **VR2B**.
3. **VR2** end-to-end: **outer pad ↔ outer pad** (same as Stage **0.2** — already **1007 Ω** / **1008 Ω** on **2026-10-27**).
4. **Wiper health:** **centre ↔ outer A** and **centre ↔ outer B**; sum should **≈** end-to-end (no open wiper).
5. **Optional cross-check:** each **R5A–R9A** / **R5B–R9B** body reads **~2 kΩ** on silk ([ASSEMBLY §2](PLACID-HD-BP-ASSEMBLY.md)); in-circuit parallel paths may read lower — the **OUT± ↔ wiper** row is the gate.

| Test | Half A | Half B | Expect | Pass? |
|------|--------|--------|--------|-------|
| Fixed **~2 kΩ** leg (wiper node ↔ **OUT±**) | **2.97 kΩ** *(2026-10-28)* **OUT+ ↔ VR2A wiper** | **2.97 kΩ** *(2026-10-28)* **OUT− ↔ VR2B wiper** | **~1.8–2.2 kΩ** *(in-circuit often **~2.5–3.3 kΩ**)* | ☑ |
| **VR2** outer pads end-to-end | **1007** *(2026-10-27)* | **1008** *(2026-10-27)* | **~0–2 kΩ** smooth | ☑ |
| Centre ↔ outer A + centre ↔ outer B | **0.2 Ω + 1.007 kΩ** *(2026-10-28)* | **1.008 kΩ + 0.3 Ω** *(2026-10-28)* | **≈** end-to-end | ☑ |

**VR2A** continuity (power off): wiper path to **IC1** feedback node and **OUT+** network — compare to **VR2B** / **IC2** side.

### 1.4 Heatsink / device map

| Device | Part | Heatsink shared with? | Notes |
|--------|------|----------------------|-------|
| **QP1** | MJF127 | | **Shunt** *(§1.2b 2026-10-28)* |
| **QN1** | MJF122 | | **Shunt** — prior run: **QN1** warm on + half *(consistent)* |
| **QP2** | MJF127 | | **CCS** *(§1.2b)* |
| **QN2** | MJF122 | | **CCS** *(§1.2b)* |

### 1.5 **OUT** to **GND** resistance (critical — before any power)

**Why:** You are checking that the **regulated output node** is **not shorted to ground** through a bad cap, solder bridge, or damaged part. A **low, fixed** Ω reading means something is pulling **OUT+** or **OUT−** toward **GND** — that can explain **OUT+ stuck at ~+2 V** with current flowing elsewhere.

**Setup:** Mains **off**. **28013** **off** **S1/S2**. Bench supply **not** connected. **C1** already bled (**< 1 V** from Stage 0).

**DMM:** **Resistance (Ω)** mode, **manual range** — start **200 Ω** or **2 kΩ** (not beep/diode). Write down the **range** you used.

**Where is GND?** Use the same reference as Leon trim: **OUT GND** screw/pad, **TP_GND1**, or the **GND** pin on the **OUT** terminal block — all tie to the board’s output ground.

#### Test A — positive output (**half A**)

1. **Red** probe → **OUT +** screw, **TP_OUT+**, or **OUT+** pad (right / **+** rail).
2. **Black** probe → **GND** as above.
3. Watch the display for **~10–20 s** (do not rush).

**Normal (PASS):**

- First reading may be **low** or **OL** depending on range.
- Within seconds the reading **increases** and keeps **climbing** (often toward **kΩ** / **MΩ** / **OL**). That is the **47 µF** (and other) caps **charging** from the DMM’s tiny test current — **not** a dead short.

**Fail (STOP before Stage 2 power):**

- Reading stays **stuck low** — e.g. **1–10 Ω** (or similar) and **barely moves** for 20 s.
- Fault analysis tied **~2 V / ~360 mA** to **~5.5 Ω** load on **OUT+** if shunt sense reads **≈ 0** — this test catches that **before** you energize **C1A**.

Log: **first Ω** + **range** + **climbing Y/N**.

#### Test B — negative output (**half B**)

Same steps with **red** on **OUT −**, **TP_OUT−**, or **OUT−** pad (left / **−** rail); **black** on **GND**.

Same **PASS** = climbing; **FAIL** = stuck low → lift **C2B**, **C3B**, **C8B** one leg at a time (runbook lift test below).

**You are not** measuring **C1**, **TP_VIN±**, or **VR2** here — only **OUT±** versus **GND**.

DMM **Ω** (reading will **climb** as **47 µF** charge from meter).

| Test | Half A | Half B | Expect | If fail |
|------|--------|--------|--------|---------|
| **OUT+** ↔ **GND** | **2.97 kΩ** *(2026-10-28)* | | **High**, climbing | **PASS** — not stuck **~5 Ω** |
| **OUT−** ↔ **GND** | | **2.97 kΩ** *(2026-10-28)* | **High**, climbing | **PASS** |

**Lift test (half A only, if OUT+–GND stuck low):** Desolder **one leg at a time** **C2A**, **C3A**, **C8A** — re-ohm **OUT+** to **GND** after each. Part that clears low Ω → condemn or replace.

### 1.6 TO-92 type and rotation (loupe)

Phase 3 (2026-10-20) used **diode mode only**. Wrong **BC550B** / **BC560B** or **180°** rotation can kill CCS on one half.

| Silk | Part only | Coupled pairs |
|------|-----------|---------------|
| **QN** | **BC550B** NPN | **QN3+QN5** (left / B); **QN4** (single, same type) |
| **QP** | **BC560B** PNP | **QP3+QP5** (right / A); **QP4** (single, same type) |

- **Loupe:** body print matches table; **flat face** matches silk.
- **Thermal pairs (required):** **QP3+QP5** and **QN3+QN5** are **glued face-to-face** per [ASSEMBLY §4.4](PLACID-HD-BP-ASSEMBLY.md) — **not** a fault.
- **Photo:** `photos/12-session4-to92-rotation.jpg` for log *(user photos 2026-10-28: **QP3/QP5** @ **VR1A** side, **QN3/QN5** @ **VR1B** side)*.
- **In-circuit tester:** unreliable for **rotation** — verdict = **print + rotation** when visible. **Optional:** diode pattern below when print hidden under glue.

#### Optional — diode check per **QN3 / QN5 / QP3 / QP5** (you know **C-B-E** at pads)

Power **off**. DMM **diode** mode (▷|). **Red** = DMM positive, **Black** = negative.

**Expect NPN (**BC550B** in **QN** only):**

| Red on | Black on | Expect |
|--------|----------|--------|
| **B** | **E** | **~0.55–0.75 V** |
| **B** | **C** | **~0.55–0.75 V** |
| **E** | **B** | **OL** / no reading |
| **C** | **B** | **OL** / no reading |

**Expect PNP (**BC560B** in **QP** only):**

| Red on | Black on | Expect |
|--------|----------|--------|
| **E** | **B** | **~0.55–0.75 V** |
| **C** | **B** | **~0.55–0.75 V** |
| **B** | **E** | **OL** / no reading |
| **B** | **C** | **OL** / no reading |

Repeat at **each** ref (**QN3**, **QN5**, **QP3**, **QP5**) — probe **pad** or **leg** for **B**, **C**, **E**. In-circuit paths may **soften** voltage slightly; you need the **NPN vs PNP pattern**, not exact mV.

**Fail:** **QN** shows **PNP** table (or vice versa on **QP**) → wrong type (same class as **QN4/QP4** swap). **Both** forward B-E and B-C **OL** on all four tests → open/wrong pin identification — recheck **C-B-E** vs silk.

Log template:

```text
QN3: NPN pattern Y/N  (B-E ___ V, B-C ___ V)
QN5: NPN pattern Y/N
QP3: PNP pattern Y/N  (E-B ___ V, C-B ___ V)
QP5: PNP pattern Y/N
```

| Ref | Body print | Rotation OK? | Coupled? | Pass? |
|-----|------------|--------------|----------|-------|
| QN3 | **BC550B** *(diode NPN 2026-10-28)* | ☑ | QN3+QN5 | ☑ **coupled** |
| QN5 | **NPN** *(B–C **0.599 V**; B–E **0 V** in-circuit)* | ☑ | | ☑ *(matches **QN3**)* |
| **QN4** | **BC550B** *(swapped 2026-10-28)* | ☑ | — | ☑ |
| QP3 | **BC560B** *(diode PNP 2026-10-28)* | ☑ | QP3+QP5 | ☑ **coupled** |
| QP5 | **PNP** *(C–B **0.602 V**; E–B **0 V** in-circuit)* | ☑ | | ☑ *(matches **QP3**)* |
| **QP4** | **BC560B** *(swapped 2026-10-28)* | ☑ | — | ☑ |
| *(other QN/QP)* | | ☐ | | ☐ |

**§1.6 gate:** ☑ **PASS** (2026-10-28) — pairs diode OK; **QN4/QP4** swap done.

### 1.7 Loupe — burn-affected areas (A vs B)

Inspect **half A** and compare to **half B** at same locations.

| Area | Half A | Half B | Verdict |
|------|--------|--------|---------|
| **VR2A** footprint (3 pads) bridges | clean *(2026-10-28)* | VR2B | ☑ clean / ☐ suspect |
| **IC1** / **IC2** SMD pins | clean *(2026-10-28)* | | ☑ clean / ☐ suspect |
| **R1A/R2A** pads & traces | clean *(2026-10-28)* | R1B/R2B | ☑ clean / ☐ suspect |
| **REF1A/REF2A** pads | clean *(2026-10-28)* | REF1B/REF2B | ☑ clean / ☐ suspect |

**§1.7:** ☑ **OK** (2026-10-28 user) — no burn/bridge suspects. Dead **VR2A** trim on variac is **not** explained by visible pad damage.

**Suspect on VR2A only** → strong explanation for dead **VR2A** trim; repair before Stage 2.

### 1.8 Optional — wrong-trimmer sanity (power off)

| Trimmer moved (later, powered) | Should **not** affect |
|--------------------------------|------------------------|
| **VR2B** only | **OUT+** when debugging half A |
| **VR2A** only | **OUT−** when debugging half B |

### Stage 1 gate — stop and fix before powering

| Condition | Action |
|-----------|--------|
| Any **Stage 1.1** wire fail | Fix wiring; do not proceed |
| **OUT+–GND** stuck low on A | **Lift test**; may **end Session 4** for half A if part found |
| TO-92 **fail** | Replace wrong part; re-inspect |
| **VR2A** visual bridge | Clear bridge / rework **VR2A** |
| All rows pass or documented fix | → **Stage 2** |

☑ **Stage 1 complete** — Date: **2026-10-28**

---

## Stage 2 — Half A (+) bench injection

**Goal:** One **simultaneous** snapshot: **OUT+**, **CCS mV**, **shunt mV**. No mains.

### 2.1 Connection and limits

Power off. **28013** off **S1/S2**.

1. Set **VR1A** toward **low CCS** if needed for **~30–50 mA** at injection (log Ω).
2. **Bench +** → unregulated **+** rail (**same net as C1A +**). Prefer **TP_VIN+** (clip-friendly). Alternatives: **C1A** positive **lead/pad** (right big cap, silk **+**), or bridge **A1A** DC **+** out. **Not** **S1A/S1B** (AC), **not** **OUT+**, **not** **TP_CCS+**.
3. **Bench −** → **TP_GND1** or **OUT GND** (centre of **OUT − / GND / +**). Same net.
4. **~20 V**, current limit **~100 mA**.

**Bench supply wires (Stage 2):**

| Bench lead | Connect to board |
|------------|------------------|
| **+ (red)** | **TP_VIN+** (or **C1A +** pad) |
| **− (black)** | **OUT GND** / **TP_GND1** |

**Expect:** Supply in **current limit** briefly while **C1A** charges — normal. If supply lands on **TP_VIN+**, leave room for the CCS DMM (stack clip / temporary wire).

### 2.2 Rail and sanity

**DMM:** **black** on **OUT GND** (or clip to bench **−** wire). **Range** manual **DC V 20 V**.

| Reading | Range | **Red probe** | **Black probe** | Expect on display | Measured | Pass? |
|---------|-------|---------------|-----------------|-------------------|----------|-------|
| Unreg **+** | DC V 20 V | **TP_VIN+** | **OUT GND** / **TP_GND1** | **+18…+22 V** | **#1 8.80 V CC** → **#2 20 V CV** *(VR1A **69.7 Ω**)* | ☑ |
| Wrong half | DC V 20 V | **TP_VIN−** | **OUT GND** / **TP_GND1** | **~0 V** (A only) | **0.009 V** | ☑ |

### 2.3 Three-meter snapshot (same moment, same bench voltage)

Use **two DMMs** + note bench V, or move one DMM quickly without changing **VR1A/VR2A**. **Rails:** **black** stays on **OUT GND** unless noted.

| Quantity | Range | **Red probe** | **Black probe** | Measured | Notes |
|----------|-------|---------------|-------------------|----------|-------|
| **OUT+** | DC V 20 V | **OUT+** / **TP_OUT+** | **OUT GND** / **TP_GND1** | **7.43 V** *(#1 & #2)* | ≈ Leon @ **VR2 ~1 kΩ** |
| **CCS** | DC V 400 mV or 2 V | **TP_VIN+** | **TP_CCS+** | **#1 0.102 V** → **#2 0.048 V** | **V ≈ mA** on **R1A** |
| **Shunt** | DC V 400 mV or 2 V | **TP_OUT+** | **TP_SHUNT+** | **#1 0.093 V** → **#2 0.039 V** | ≈ CCS — unloaded OK |

### 2.4 Snapshot truth table (half A)

| CCS mV | Shunt mV | Interpretation | Next step |
|--------|----------|----------------|-----------|
| **≈ 0** | any | CCS not conducting | **VR1A**, CCS drivers, **QP1** topology; compare **Stage 1.2** |
| **> ~30** | **≈ 0** | **Fault load** on **OUT+** (~**V/I**) | **Stage 1.5** / lift **C2A/C3A/C8A** |
| **> ~30** | **≈ CCS** | Loop **railed**, shunt saturated | **§2.5** REF / **IC1** — **not** more **VR2A** sweeping |
| **> ~30** | between 0 and CCS | Mixed / re-measure | Re-do snapshot; check probes |

**Prior variac data:** **OUT+ ~ +2 V** and **CCS ~ 360 mV** were **not** logged together — this snapshot replaces that ambiguity.

### 2.5 Reference and op-amp (if shunt ≈ CCS)

Fine tips; do not short **IC1** SMD pins. **IC1** = half **A** only (**IC2** is half **B**). **Black** on **OUT GND** for all **vs GND** rows.

| Node | Range | **Red probe** | **Black probe** | Expect (half A) | Measured A | Measured B (compare) | Pass A? |
|------|-------|---------------|-----------------|-----------------|------------|----------------------|---------|
| **TP_REF+** *(+ half)* | DC V 20 V | **TP_REF+** *(right / **A**)* | **OUT GND** / **TP_GND1** | **~2.4–2.6 V** | | **TP_REF+** *(left / **B**)* ~same | ☐ |
| **TP_REF−** *(+ half)* | DC V 20 V | **TP_REF−** *(right / **A**)* | **OUT GND** / **TP_GND1** | **~2.4–2.6 V** | | **TP_REF−** *(left / **B**)* ~same | ☐ |
| **IC1 in+ − in−** | DC mV | **IC1 in+** | **IC1 in−** | **< ~10 mV** | | | ☐ |
| **IC1 out** | DC V 20 V | **IC1 out** | **OUT GND** | Not stuck at rail if loop healthy | | | ☐ |

| **in+ − in−** | **OUT+** stuck low? | Likely cause |
|---------------|---------------------|--------------|
| **Large** (> ~50 mV) | Yes | **VR2A** / divider / feedback open — **Stage 1.3** |
| **Small**, output railed | Yes | **IC1** or shunt driver (**QN1** if shunt device) |
| REF bad on A only | — | Condemn **LT1034** **REF1A/REF2A** (BOM) per evidence table |

**Silk vs BOM:** probe **TP_REF+** / **TP_REF−** on each half; part designators **REF1/REF2** × **A** or **B** are for ordering/rework only.

### 2.6 **VR2A** sweep — confirmation only (~2 min)

At **fixed** injection (~20 V), **VR2A** outer pads. **OUT+:** **red** **OUT+**, **black** **OUT GND**.

| VR2A Ω | Commanded **OUT+** (Leon, unloaded ideal) | **Red** | **Black** | Measured **OUT+** | Shunt (R→**TP_OUT+**, B→**TP_SHUNT+**) | CCS (R→**TP_VIN+**, B→**TP_CCS+**) |
|--------|-------------------------------------------|---------|-----------|-------------------|----------------------------------------|-----------------------------------|
| **~2000** | **~5.0 V** min | **OUT+** | **OUT GND** | | | |
| **~1000** | **~7.5 V** | **OUT+** | **OUT GND** | | | |
| **~500** | **~12.5 V** | **OUT+** | **OUT GND** | | | |

If **OUT+** stays **~2 V** while **shunt mV ≈ CCS mV** at all **VR2A** settings → feedback not in control (already proven; sweep documents it).

**Do not** leave **VR2A** at **~0 Ω** — restore **~1 kΩ** before leaving bench.

### 2.7 Thermal note (optional, after injection off)

Power off, touch heatsinks vs **other half**: device that was hot during railed **OUT+** at high CCS is likely **shunt** pass if **shunt mV ≈ CCS mV** (per **Stage 1.2** role table).

**Stage 2 gate:** ☑ Snapshot #2 logged · ☑ Branch = **healthy** (OUT tracks VR2; shunt≈CCS; not +2 V rail) · ☑ **VR2A** sweep OK · restored **~1 kΩ** *(2026-10-28)*

**Stage 2 complete** — continue to Stage 3. **Note:** **lower VR1A Ω → lower CCS** on this board.

---

## Stage 3 — Half B (−) bench injection

**Goal:** Prove **control loop** on **B** without **A1B** or transformer. Injection at **C1B −** **bypasses** bridge **A1B** entirely.

**Status / section order:** see [Stage 3 map](#stage-3-map-letter-order) at top. **CCS ≈ 0** → **§3.2e → §3.2f** → return **§3.2d**. No Stage **4** until **§3.2d PASS**.

### 3.1 Connection and hard sign gate

Power off. **28013** off **S1/S2**.

1. Power off. Remove half-A injection leads from **TP_VIN+** / **GND**.
2. Preset **VR1B** low Ω first (**~50–150 Ω** outer pads) — same rule as **A** (**lower Ω → lower CCS**). **VR2B** stay **~1 kΩ**.
3. **Bench +** → **GND** / **TP_GND1** / **OUT GND** (centre).
4. **Bench −** → unregulated **−** rail: prefer **TP_VIN−** (clip-friendly). Alternatives: **C1B** negative **lead/pad** (left big cap), or bridge **A1B** DC **−**. **Not** **S2A/S2B**, **not** **OUT−**, **not** **TP_CCS−**.
5. **~20 V**, limit **~200 mA** (same as successful Stage 2).

**Bench supply wires (Stage 3 — mirror of Stage 2):**

| Bench lead | Connect to board |
|------------|------------------|
| **+ (red)** | **OUT GND** / **TP_GND1** |
| **− (black)** | **TP_VIN−** (or **C1B −** pad) |

**DMM sign gate:** **black (COM)** on **OUT GND** or **TP_GND1** (same net as bench **+**); **red** on signal. **Range** **DC V 20 V** (display must show **minus** on **TP_VIN−** row). Do **not** put **red** on **GND** for rail rows.

| Reading | Range | **Red probe** | **Black probe** | Expect on display | Measured | Pass? |
|---------|-------|---------------|-----------------|-------------------|----------|-------|
| **TP_VIN−** | DC V 20 V | **TP_VIN−** | **OUT GND** / **TP_GND1** | **−18…−22 V** (negative) | **#1 +20 V invalid** → **#2 −19.99 V** | ☑ |
| **TP_VIN+** sanity | DC V 20 V | **TP_VIN+** | **OUT GND** / **TP_GND1** | **~0 V** | **0.004 V** *(#2)* | ☑ |

**If TP_VIN− reads +20 V (not −20 V):** bench **+** and **−** are almost certainly **swapped** for Stage 3 — **stop**, fix bench table above, retry. **Not** “CCS dead” until sign gate passes.

**If TP_VIN+ reads +21 V:** probes or wiring wrong — **stop**, redo **Stage 1.1** and **3.1**.

### 3.2 Three-meter snapshot (half B)

**Black** on **OUT GND** for **OUT−**; **black** on **TP_CCS−** / **TP_SHUNT−** for differential rows (not GND).

| Quantity | Range | **Red probe** | **Black probe** | Measured |
|----------|-------|---------------|-------------------|----------|
| **OUT−** | DC V 20 V | **OUT−** / **TP_OUT−** | **OUT GND** / **TP_GND1** | **#2: 0.000 V** | |
| **CCS** | DC V 400 mV or 2 V | **TP_VIN−** | **TP_CCS−** | **#2: 0.000 V** | **mV ≈ mA** on **R1B** |
| **Shunt** | DC V **400 mV** (not 20 V) | **TP_OUT−** | **TP_SHUNT−** | **#2: −19.99 V** *(wrong — re-probe)* | expect **\|V\| < ~0.2 V** |

Use **§2.4** truth table (same logic).

### 3.2a **VR1B** health sweep (power off)

**After** attempt **#2** (**VIN− OK**, **CCS 0** @ **~77 Ω**): prove trimmer and sweep setpoint before condemning parts.

1. Power off. **28013** off **S1/S2**. Bleed **C1B** if charged (**< 1 V**).
2. DMM **Ω**, **outer pads of VR1B only** (not wiper). Log end / mid / end of travel.

| Stop | VR1B outer↔outer (Ω) | Smooth? | Pass? |
|------|------------------------|---------|-------|
| End A | **2.0** *(2026-10-29)* | ☑ very smooth | ☑ |
| Mid (~½ travel) | *(not logged — hard to judge mid)* | ☑ smooth travel | ☑ |
| End B | **2000** *(2026-10-29)* | ☑ | ☑ |

**Fail:** stuck, open, or jump → repair/replace **VR1B** before powered tests. **§3.2a PASS** — full **0–2 kΩ** span; **VR1B** not open.

**Powered sweep setpoints:** **~75 Ω**, **~200 Ω**, **~500 Ω** (change **VR1B** power off between rows). **Lower Ω → lower CCS** on this board (same as **VR1A** @ **~70 Ω** on half **A**).

### 3.2b Powered snapshots @ three **VR1B** settings

**Pre-flight:** Wiggle-check **bench leads at the supply** (and clips) before trusting **Owon 0.000 A** — a flaky **+** at the supply can look like **CCS 0** with **VIN−** still reading **−20 V** on a DMM. Re-run this section if any lead was loose.

**Wiring:** bench **+ → TP_GND1** *(or **OUT GND** screw — same net)* · bench **− → TP_VIN-** · **~20 V** · limit **~200 mA** · **VR2B ~1 kΩ**.

**DMM:** **black (COM) → OUT GND** screw *(or **TP_GND1** if free)* for rail rows; **CCS/shunt** differential as in **§3.2**.

**DMM black on OUT GND screw:** ☑ *(2026-10-29)* · **VR2B** **1008 Ω** · limit **0.2 A** *(user log “200 A” = **200 mA**)*.

| VR1B (Ω) | Owon V / A | **Red** **VIN−** **Black** GND | **OUT−** vs GND | **CCS** R **VIN−** B **CCS−** (400 mV) | **Shunt** R **OUT−** B **SHUNT−** (400 mV) |
|----------|------------|--------------------------------|-----------------|------------------------------------------|---------------------------------------------|
| **75** *(2026-10-29 #1)* | **19.98 / 0.000 A** | **−19.99 V** | **0.000 V** | **0.000 V** | **0.000 V** |
| **200.8** | **19.98 / 0.000 A** | **−19.99 V** | **0.000 V** | **0.000 V** | **0.000 V** |
| **500** | **19.98 / 0.000 A** | **−19.99 V** | **0.000 V** | **0.000 V** | **0.000 V** |
| **1004** *(optional high)* | **19.98 / 0.000 A** | **−19.99 V** | **0.000 V** | **0.000 V** | **—** |
| **74.9** *(REDO — firm leads)* | **20 / 0.000 A** | **−20.00 V** | **0.000 V** | **0.000 V** | **0.000 V** |

**Verdict *(2026-10-29)*:** **CCS ≈ 0** at **75 → 1004 Ω** with **VIN− OK**; **REDO @ 74.9 Ω** same (**bench + firm**) → **prior rows trusted**. **Not VR1B**, **not injection / flaky lead** → **§3.2c** (**REF**, then **QP2** / **QN3–QN5** / **QN4**). **Owon 0 A** = no **R1B** current path.

### 3.2c **REF** and CCS chain (if **§3.2b** all **CCS ≈ 0**)

**28013** off **S1/S2**. **DMM:** **black (COM)** on **OUT GND** screw, **TP_GND1**, or **TP_GND2** (same net); **red** on signal. **Range** **DC V 20 V**. Probe silk **TP_VREF+** / **TP_VREF−** (docs also say **TP_REF±** — same pads). **TP_GND2** sits beside **IC1** / **IC2** — handy for ref/op-amp checks. BOM **REF1/REF2** × **A/B** are the **LT1034** parts.

**Do not** use **LT1034 pin 1 vs GND** as pass/fail — half **A** @ **Stage 2 PASS** shows **REF1A pin 1 ~17 V**, **REF2A pin 1 ~0.2 V** while **TP_VREF+ ~2.5 V**. Judge refs at **TP_VREF±** and by voltage **across** each device (cathode pin → anode pin, **neither** probe on GND); see **§3.2f R3**.

**Important:** Half **A** and half **B** are **not** both fed by one injection wiring. **Re-connect the bench** between **B** REF and **A** compare, then **restore Stage 3** before any more **−** half work.

#### Step 1 — **B** references *(keep Stage 3 wiring)*

Same as **§3.1 / §3.2b** — do **not** move bench yet:

| Bench lead | Connect to |
|------------|------------|
| **+ (red)** | **TP_GND1** / **OUT GND** |
| **− (black)** | **TP_VIN−** |

**Sign gate** (before **TP_REF±**):

| Reading | **Red** | **Black** | Expect |
|---------|---------|-----------|--------|
| **TP_VIN-** | **TP_VIN-** | **OUT GND** screw *(or **TP_GND1**)* | **−18…−22 V** |
| **TP_VIN+** sanity | **TP_VIN+** | **OUT GND** screw *(or **TP_GND1**)* | **~0 V** |

Then on **left / B** half: **TP_VREF−** vs **OUT GND** / **TP_GND2** → expect **~−2.4…−2.6 V** (negative) under **−** injection (**TP_VREF+** reads **~0** — **A** off). Log in **Measured B** column below.

#### Step 2 — **A** compare *(rewire to Stage 2)*

1. **Power off.** Disconnect Stage 3 leads from **TP_VIN−** / **TP_GND1**.
2. **Stage 2 wiring** (**§2.1** above):

| Bench lead | Connect to |
|------------|------------|
| **+ (red)** | **TP_VIN+** |
| **− (black)** | **TP_GND1** / **OUT GND** |

3. **~20 V**, limit **~200 mA**. **VR1A** may stay **~70 Ω** (from Stage 2); **VR2A ~1 kΩ** — only **REF** read needed, not full Stage 2 snapshot.

**Sign gate** (before **TP_REF±** on **A**):

| Reading | **Red** | **Black** | Expect |
|---------|---------|-----------|--------|
| **TP_VIN+** | **TP_VIN+** | **OUT GND** screw *(or **TP_GND1**)* | **+18…+22 V** |
| **TP_VIN-** sanity | **TP_VIN-** | **OUT GND** screw *(or **TP_GND1**)* | **~0 V** |

4. On **right / A** half: **TP_VREF+** vs **OUT GND** → expect **~+2.4–2.6 V** under **+** injection (**TP_VREF−** reads **~0** — **B** off). Log in **Measured A** column.

#### Step 3 — **Restore Stage 3** before **QP2** / driver work or **§3.2b** repeat

**Power off.** Remove Stage 2 leads from **TP_VIN+** / **TP_GND1**. Re-apply **§3.1** table (**+ → TP_GND1**, **− → TP_VIN-**). Re-check **TP_VIN-** negative vs **TP_GND1** before continuing on **− B**.

| Silk (probe) | Expect when that rail is injected | Measured **− inj** *(Step 1)* | Measured **+ inj** *(Step 2)* | Pass? |
|--------------|-----------------------------------|-------------------------------|-------------------------------|--------|
| **TP_VREF+** | **~+2.4–2.6 V** under **+** inj (**A**) | **0.000 V** *(A unpowered — OK)* | **2.501 V** *(2026-10-29)* | ☑ **A OK** |
| **TP_VREF−** | **~−2.4…−2.6 V** under **−** inj (**B**) | **0.000 V** *(2026-10-29 — also check **across REF*B** in §3.2f)* | **0.000 V** *(B unpowered — OK)* | ☐ **B open loop** |

**Silk note *(2026-10-29):*** **TP_VREF+** / **TP_VREF−** are **rail-named** (one pad per polarity), not “two +2.5 V readings on one half.” Do **not** condemn **A** because **TP_VREF− = 0** under **+** injection. **Do not** order **LT1034** on **TP_VREF− = 0** alone — borrow test showed good chips on **B** pads unchanged (**BUILD-LOG §3.2e**).

| Result | Next |
|--------|------|
| **§3.2b** **CCS ≈ 0**, rail **−** OK *(this board)* | **§3.2e** (prove chips) → **§3.2f** (find fault) → return **§3.2d** — **not** blind **REF*B** replace |
| **TP_VREF± OK** when each rail is injected **and** **CCS > 0** | Go to **§3.2d** PASS gate |

**Paste block (chat → log):** copy from [BUILD-LOG.md](BUILD-LOG.md) Session 4 block (silk **TP_** names) or:

```text
Stage 3 §3.2c Step 1 — bench +→TP_GND1  −→TP_VIN-
  DMM black on OUT GND screw (same net as TP_GND1): Y/N
  red TP_VIN- black OUT GND → ___ V
  red TP_VIN+ black OUT GND → ___ V
  half B: red TP_REF+ black OUT GND → ___ V
  half B: red TP_REF- black OUT GND → ___ V

Stage 3 §3.2c Step 2 — bench +→TP_VIN+  −→OUT GND screw (or TP_GND1)
  red TP_VIN+ black OUT GND → ___ V
  red TP_VIN- black OUT GND → ___ V
  half A: red TP_REF+ black OUT GND → ___ V
  half A: red TP_REF- black OUT GND → ___ V

Stage 3 §3.2c Step 3 — bench +→TP_GND1  −→TP_VIN- restored: Y/N
```

Optional **§2.5** rows for **IC2** if **shunt mV ≈ CCS mV** with **OUT−** railed.

### 3.2d Stage 3 **PASS** gate (mirror Stage 2)

**(Letter order: after §3.2c.)** Run this gate only when **CCS > ~30 mV**. If **CCS ≈ 0** after §3.2c, skip to **§3.2e → §3.2f**, fix, re-run §3.2b/R3, **then** return here.

When **§3.2b** shows **CCS > ~30 mV** (target **~40–60 mA** like half **A** @ **VR1B ~70 Ω**):

| Check | Range | **Red** | **Black** | Expect | Measured | Pass? |
|-------|-------|---------|-----------|--------|----------|-------|
| **VIN−** sign | DC V 20 V | **TP_VIN−** | **GND** | **−18…−22 V** | | ☐ |
| **TP_VREF−** | DC V 20 V | **TP_VREF−** | **GND** | **~−2.4…−2.6 V** (negative) | | ☐ |
| **OUT−** | DC V 20 V | **OUT−** | **GND** | **~−7.5 V** @ **VR2B ~1 kΩ** | | ☐ |
| **CCS** | 400 mV | **TP_VIN−** | **TP_CCS−** | **> ~30 mV** | | ☐ |
| **Shunt** | 400 mV | **TP_OUT−** | **TP_SHUNT−** | **≈ CCS**, unloaded | | ☐ |
| **VR2B** nudge | DC V 20 V | **OUT−** | **GND** | **OUT−** moves; restore **VR2B ~1 kΩ** | | ☐ |

**Success:** log to [BUILD-LOG.md](BUILD-LOG.md) · set **Stage 3 gate** below · continue Session 4 sign-off · then [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) Phase **6** (**S2** only).

### 3.2e **REF swap log** *(historical — do not repeat blind replace)*

**2026-10-29 findings:** Diode **REF*A/B** all match. **Borrow test:** ex-**A** refs on **B** → **TP_VREF−** still **0**, **CCS 0**; **REF*B** node **−13.65 V** (≈ old **−13.79 V**) with **two different** LT1034 → device **out of circuit**, not dead. **Old REF*B @ REF*A** → **Stage 2 PASS**. **Do not** order parts to “fix **REF*B**” unless **§3.2f R3** shows **|V across REF| < ~2 V** **and** feed leg proven good.

**Pin ID:** LT1034IZ-2.5 — numbering per [`photos/lt1034-z-package.png`](photos/lt1034-z-package.png): **p2** = 2.5 V cathode · **p3** = ANODE · **p1** = 7 V pin *(measured 2026-11-04: 2.5 V across p2–p3 on both halves)*. On **− B**, match **left-half silk** — **not** “same flat as **+ A**” without **§3.2f R1** pin-map check (mirrored board).

#### Step 0 — Diode test *(logged 2026-10-29 — PASS all four)*

See [BUILD-LOG.md](BUILD-LOG.md) §3.2e paste block. **B matches A** → **not** a dead **B** chip; proceed **§3.2f**, not Step 2 replace.

#### Step 1 — Powered ref check *(superseded by §3.2f R3)*

At **−** injection, measure **across** each **REF*B** (red cathode pin, black anode pin, **2 V** range) and **TP_VREF−** vs GND (**expect negative ~−2.5 V** when loop works). **Do not** branch on pin **1** vs GND.

#### Step 2 — Replace **REF1B/REF2B**

**Not required for this board** — four good **LT1034** already proven. Optional shop order = **spares** to restore **REF*A** after moving pairs during debug. If rework: orientation per **B silk**, verified by **§3.2f R1**.

#### Step 3 — Retest **−** injection

After any **REF*B** rework only: sign gate → **TP_VREF− ~−2.5 V** → **§3.2b** → **§3.2d**. If **TP_VREF−** still **0** with **|V across REF| ~2.5 V** → trace to **TP_VREF−** pad. If **|V across REF| ≪ 2.5 V** → open feed/joint (**§3.2f R1/R2**).

**Log:** [BUILD-LOG.md](BUILD-LOG.md) · **Operator card:** [PLACID-SESSION4-3.2e-OPERATOR.md](PLACID-SESSION4-3.2e-OPERATOR.md) (**R0–R4**).

### 3.2f Differential half **B** process (**R0–R5**)

**When:** **§3.2b** **CCS ≈ 0** with **VIN−** sign gate **PASS**. **Goal:** find **one** named fault using half **A** as known-good mirror — **no** part orders until a differential test fails.

**Schematic:** [Leon Placid HD BP 2.1 guide](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) — layout **p4**, parts **p12**, schematic **p13** (images).

**§3.2f progress (R0→R5):** R0 ☑ · R1 ☑ · **R2 ☐ next** · R3 ☑ FAIL (across REF **0.12 V**) · R4 ☐ · R5 ☑ (REF1B reflow; silk OK) · then **§3.2d**. Detail: [BUILD-LOG.md §3.2f](BUILD-LOG.md) · [3.2f-BENCH-SHEET](PLACID-SESSION4-3.2f-BENCH-SHEET.md)

#### R0 — Read schematic (15 min, no board) — ☑ **DONE** (2026-10-29)

From **p13**, note for **half B** only: **REF1B** feed and anode/cathode nets · **VR1B** → CCS setpoint · **QP2** CCS path · **QN3–QN5** / **QN4** drivers · **IC2** / **REF2B** voltage loop. Six lines logged in BUILD-LOG.

#### R1 — Power-off pin map, **A** vs **B** (45 min) — ☑ **DONE** (2026-10-29)

**28013** off **S1/S2** · **C1A/C1B < 1 V**. DMM **Ω**, both polarities per pin; log **lower** reading.

For **REF1**, **REF2**, **QN4**/**QP4**, **QN3+QN5**/**QP3+QP5**, **QN2**/**QP2** (CCS Darlington): each pin → **TP_VIN±**, **TP_OUT±**, **OUT GND**. Every **B** row needs **A** twin same session.

| Fail pattern | Meaning |
|--------------|---------|
| **B** pin **OL**, **A** low Ω | Open joint, lifted pad, wrong pin |
| Same **physical** pin **1** net on **A**, different pin on **B** | Mirrored footprint — fix **B** silk orientation, not copy **A** flat |

**Logged verdict:** **REF1B pin 1** was **OL** to **OUT−/GND** (vs **A** **MΩ** one way) · **p2/p3** pattern inverted vs **A** → treated as joint/net (assembly silk later confirmed **OK**). **QN4** diode: **B–C 0.58 V** NPN OK — **do not replace first**. **QP2/QN2 mid→VIN ~0.46/0.48 Ω** (not old **3.9 mΩ** short). Full paste in BUILD-LOG.

#### R2 — Resistor audit **B** vs **A** — ☐ **NEXT**

Power off. **R3B, R5B, R6B, R8B, R10B, R11B** (and any ref-bias **R** named on **p13**) vs **A** twins — both directions. Log outliers. Ran **R5** then **R3** early; **R3 FAIL** (across REF **≪ 2.5 V**, silk OK) → do **R2** now, then re-**R3**.

#### R3 — Powered differential (same session as **A** twin rows) — ☑ run / **FAIL** (2026-10-29)

**− inj:** bench **+ → OUT GND/TP_GND1**, **− → TP_VIN−** · **20 V / 200 mA** · **VR1B ~75 Ω** · **VR2B ~1 kΩ**.

| Measurement | Pass hint | Measured |
|-------------|-----------|----------|
| **Across REF1B** (cathode → anode, **2 V** range) | **\|V\| ~2.4–2.6 V** if biased | **0.12 V** |
| **Across REF2B** | same | **0.12 V** |
| **TP_VREF−** vs **OUT GND** | **~−2.4…−2.6 V** when **−** loop ref alive | **0 V** |
| **CCS** (**TP_VIN−** → **TP_CCS−**) | **> ~30 mV** | **0 V** · Owon **0.000 A** |
| Sign **TP_VIN−** | **−18…−22 V** | **−19.99 V** ☑ |

**Branch:** **\|V across REF\| ≪ 2.5 V** → **R2** feed (and continuity rematch) — **not** R4 yet, **not** LT1034 order. Re-run **R3** after **R2** fix.

#### R4 — Loop split (decisive, ≤30 s) — ☐ skip until across-REF OK

Confirm **C2B/C3B/C8B** rated **≥ 25 V**. Bridge **330 Ω 2 W** from **OUT−** to **TP_VIN−** (delivers ~40 mA into output node). **Only if** **\|V across REF\| ~2.5 V** and **CCS still 0**.

| **OUT−** vs GND | **VR2B** nudge | Verdict |
|-----------------|----------------|---------|
| **~−7.5 V**, moves with **VR2B** | **Y** | Voltage loop + **IC2** + **REF2B** + shunt **OK** → **one** fault: **CCS chain** (**QN4**, **REF1B** feed, **QP2**, **QN3+QN5**) |
| Stays **~0 V** or pulls to **−20 V** | **N** | **Two** faults or dead shunt/voltage path — **R1/R2** first |

Remove **330 Ω** before leaving bench.

```text
R4 — loop split: 330 Ω 2 W OUT- to TP_VIN-, 20 V / 200 mA, max 30 s
  red TP_OUT- black OUT GND → ___ V
  red TP_OUT- black TP_SHUNT- (400 mV) → ___ V
  VR2B nudge moved OUT- : Y/N
```

#### R5 — One named fix → retest — ☑ **DONE** (REF1B reflow 2026-10-29); may repeat after **R2**

**Done:** reflow/reorient **REF1B** + **R5B/R3B**; spot **p1→OUT− 21.9 MΩ** (was **OL**). Assembly photos: silk match **OK** — further flips not indicated. Order parts only when **R1–R4** names a designator. **No variac Phase 6** until **§3.2d PASS**.

### 3.3 Stage 3 branch summary

| Injection result | Meaning | Next |
|------------------|---------|------|
| Rail **~−21 V**, **CCS > 0** | Loop can run on **B** | Mains issue likely **A1B**, **S2**, **C1B** → **Stage 4** |
| Rail **~−21 V**, **CCS ≈ 0** | CCS chain dead | **§3.2f R0–R5** (not blind **LT1034** swap) |
| No negative rail | Injection wiring or **C1B** | **C1B** polarity, **Ω** climb test (power off) |
| Shunt ≈ 0, CCS high | Fault load on **OUT−** | **Stage 1.5** lift on **B** |

Fill **§2.5** compare column for **IC2** / **TP_REF±** on **B** if shunt mV ≈ CCS mV on B.

**Stage 3 gate:** ☑ **3.1** · ☑ **§3.2a** · ☑ **§3.2b** · ☑ **§3.2c** · ☑ **§3.2d PASS** *(2026-11-04)* · ☑ **§3.2e** · ☑ **§3.2f** *(QN3→QP1 jumper)*

**Stop point** — **Variac Phases 7 → 6 → 8** per [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md). Session 4 **Stage 4–5** (S2 mains half, ripple) still optional before variac.

---

## Stage 4 — Half B bridge (mains, **S2** only)

**When:** Stage 3 showed **~−21 V** and **CCS > 0** on injection, but variac **CCS ~ 0** — fault in **rectifier / secondary / C1B** path.

**Not useful** with **OUT** unloaded and **CCS = 0**: no current → no ripple. **Load resistor required.**

### 4.1 Load resistor sizing

Place **R_load** from **TP_VIN−** to **GND** (brief test only). Approx peak ripple on **C1**:

`V_ripple ≈ I_load / (2 × f × C)` full-wave (**100 Hz** EU); **half-wave → ~50 Hz** and **~2×** amplitude for same **I**.

| Example **R_load** | **I** @ −21 V | **100 Hz**, **C1 ≈ 15 mF** | Scope? |
|--------------------|---------------|----------------------------|--------|
| **1 kΩ** | ~21 mA | ~**14 mV** | Marginal |
| **470 Ω** | ~45 mA | ~**30 mV** | Better |
| **220 Ω** | ~95 mA | ~**64 mV** | Good |
| **150 Ω** | ~140 mA | ~**93 mV** | Good; check **P ≈ 3 W** on resistor |

Pick from your stock; **≥ 2 W** rating; **~30 s** max energized with load.

### 4.2 Procedure

Power off, variac **0**. **Red/Yellow** taped off **S1**. **Blue/Grey → S2** only.

1. Install **R_load**.
2. Variac **low first** (**~60–80 V** primary, **~5 V AC** secondary) — frequency still valid.
3. **Scope:** **TP_VIN−** vs **GND**, AC coupled, measure dominant ripple frequency.
4. Optional: repeat at **~150 V** primary only if low-voltage inconclusive.
5. **Control:** same **R_load** and variac on half **A** (**TP_VIN+** vs **GND**) if comparing bridges.
6. Power off, variac **0**, **remove R_load** before trim.

| Primary AC (DMM) | Dominant ripple | Verdict |
|------------------|-----------------|---------|
| ~60–80 V | **~100 Hz** | **A1B** full-wave likely OK |
| ~60–80 V | **~50 Hz** | Suspect **A1B** open leg — diode re-check, then condemn |
| | **TP_VIN−** DC V | |
| | CCS mV (**TP_VIN− ↔ TP_CCS−**) | |

### 4.3 If rail missing on mains (injection was OK)

| Point | Mode | Expect | Measured |
|-------|------|--------|----------|
| **S2A–S2B** at pads | AC V | Variac AC | |
| After **A1B** (+ toward **C1B**) | DC V | Negative | |
| **C1B** + to − | DC V | Negative | |

**C1B** (power off): **Ω** across cap — should **climb**; stuck low → condemn.

**Stage 4 gate:** ☐ **R_load** removed · ☐ Ripple frequency logged · ☐ **C1** bled **< 1 V**

---

## Stage 5 — Verdict, condemn, restore for variac

### 5.1 Copy to [BUILD-LOG.md](BUILD-LOG.md) Session 4 table

### 5.2 Condemn only on named test failure

| Part | Condemn if test shows |
|------|------------------------|
| **LT1034** | **~2.5 V** bad on **one** half only (**§2.5**) |
| **KBP201G A1B** | **~50 Hz** ripple with load (**§4.2**) or missing diode drop |
| **BC550/560** | Wrong print or rotation (**§1.6**) |
| **C1A/C1B** | Bulge; **Ω** stuck low |
| **C2/C3/C8** | Lift clears **OUT±–GND** low Ω (**§1.5**) |
| **VR2A/B** | Open wiper; pad bridge (**§1.7**) |
| **IC1/IC2** | After REF/divider cleared |
| **MJF122/127** | Out-of-circuit test per [TO-220 plan](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md) |

Order list: [PLACID-FAULT-ANALYSIS.md § Clear or condemn](PLACID-FAULT-ANALYSIS.md).

### 5.3 TO-220 out-of-circuit (if still suspect)

| Part | Footprint | hFE / tester | Task 4 live switch | Pass? |
|------|-----------|--------------|-------------------|-------|
| MJF127 | QP1 | | | ☐ |
| MJF127 | QP2 | | | ☐ |
| MJF122 | QN1 | | | ☐ |
| MJF122 | QN2 | | | ☐ |

### 5.4 Restore before variac Phases 6–8

- [ ] **R_load** removed
- [ ] **VR2A** / **VR2B** **~1 kΩ**; **VR1A/B** to Stage **0** baseline (or Leon **~500 Ω**)
- [ ] **C1A/C1B < 1 V**
- [ ] **OUT** unloaded
- [ ] Dim-bulb or primary monitor on **28013**
- [ ] Continue [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md): Phase **7** (+) → Phase **6** (−) → Phase **8**

---

## Session 4 sign-off

| Field | Value |
|-------|-------|
| Date | **2026-11-04** *(Stage 3 §3.2d PASS)* |
| **Stage 1** gate passed? | ☑ **2026-10-28** |
| **CCS vs shunt** device roles logged? | ☑ **QN1/QP1 CCS** · **QN2/QP2 shunt** *(corrected 2026-11-04)* |
| Divider **~2 kΩ** leg Ω (A / B) | **2.97 / 2.97 kΩ** OUT↔wiper |
| **REF** A vs B (**TP_VREF±** / across device) | **A:** **TP_VREF+ 2.501 V** ☑ · **B:** **TP_VREF− −2.49 V** @ §3.2d |
| Half A snapshot: **OUT+** V / CCS mV / shunt mV | **7.45 / 50 / ~** *(recheck old REF\*B @ A)* |
| Half B snapshot: **OUT−** V / CCS mV / shunt mV | **−7.41 / 42 / 34** @ **§3.2d PASS** |
| Half B injection: CCS works? | ☑ **Y** |
| Stage 4 ripple **50 / 100 Hz** (if run) | — not started |
| **TP_VIN−** DC @ variac (if run) | — not started |
| TO-92 all PASS? | ☑ pairs + **QN4/QP4** swap; **QN3→QP1 jumper** |
| Loupe **VR2A/IC1/R1A** verdict | ☑ clean |
| Parts condemned | **None** — LT1034 OK |
| Half A root cause (tentative) | Bench loop OK; variac **+2 V** era = pre-**QP4** fix |
| Half B root cause (confirmed) | Open **QN3 C → QP1 B**; **jumper** repair |
| Ready for variac Phases 6–7? | ☑ **Y** *(Phase **7** then **6**)* |

---

## Reference (read after session, not mid-bench)

| Document | Role |
|----------|------|
| [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md) | Hypotheses, thermal arithmetic, abort criteria |
| [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) | Phases 1–8 probe tables |
| [PLACID-HD-BP-ASSEMBLY.md](PLACID-HD-BP-ASSEMBLY.md) | BOM, wiring, §8 troubleshooting |
