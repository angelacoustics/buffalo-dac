# QP1 / QP2 / QN1 / QN2 Transistor Testing Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Safely remove, identify, diode-test (and optionally live-test) the four Placid HD-BP power Darlingtons, then decide pass/fail before any refit or mains bring-up.

**Architecture:** These are the CCS/shunt TO-220s on the Placid HD-BP. On 2026-10-17 they were fitted swapped (NPN in QP, PNP in QN), which burned R1A/R1B/R2A/R2B. This plan covers **only** transistor removal + testing. Refit, new 1 Ω resistors, and dim-bulb bring-up stay in [`placid-hd-bp-build/BUILD-LOG.md`](../../../placid-hd-bp-build/BUILD-LOG.md).

**Tech Stack:** DMM (diode + continuity), desoldering pump/braid, optional 9 V battery + LED + resistors for a live switch test. Parts: **MJF122** (NPN) and **MJF127** (PNP), both TO-220F isolated, pinout **B–C–E**. Meter used: **Fluke 17B+**, diode mode.

## Results summary (filled 2026-10-17)

**Verdict: all four transistors PASS diode suite.** Live LED test skipped. Safe to refit in correct QP/QN homes after new 1 Ω resistors.

| Bag | From | Type (diode ID) | BC `(red B)/(black B)` | BE `(red B)/(black B)` | CE `(red C)/(black C)` | Overall | Refit to |
|-----|------|-----------------|------------------------|------------------------|------------------------|---------|----------|
| A | **QP1** (origin confirmed) | **MJF127** PNP | OL / 0.648 | 1.551 / 0.701 | 0.526 / OL | **PASS** | **QP1** |
| B | **QP2** (origin confirmed) | **MJF127** PNP | OL / 0.649 | 1.551 / 0.702 | 0.527 / OL | **PASS** | **QP2** |
| C | **QN1** (origin confirmed) | **MJF122** NPN | 0.624 / OL | 0.687 / 1.568 | OL / 0.486 | **PASS** | **QN1** |
| D | **QN2** (origin confirmed) | **MJF122** NPN | 0.625 / OL | 0.688 / 1.569 | OL / 0.486 | **PASS** | **QN2** |

- Step 1 shorts: **none** (initial one-way screen also OK).
- B–E: **PASS (soft)** — both directions conduct; internal Darlington resistors; pairs match.
- Confirm body print before soldering: A/B = MJF127, C/D = MJF122.
- **Bag origin (user confirmed 2026-10-17):** A←QP1, B←QP2, C←QN1, D←QN2 — not mixed up during removal.
- At removal, diode ID matches **correct** type per footprint (PNP in QP, NPN in QN). Refit **same bag → same footprint** (do not cross A/B or C/D).
- Next: **[refit + variac bring-up plan](2026-10-17-placid-refit-variac-bringup.md)** (this test plan closed for diode work).

## Global Constraints

- Power **off**; discharge **C1A/C1B** to **< 1 V DC** before unbolting or desoldering.
- Do **not** cut TO-220 legs (no spares on hand until replacements arrive).
- Do **not** use DMM **hFE** socket results as pass/fail — Darlingtons with internal resistors give misleading hFE.
- Identify by **body marking** (MJF122 vs MJF127), not by which footprint they came from.
- Correct board mapping after testing: **MJF127 → QP1/QP2**, **MJF122 → QN1/QN2**.
- Do **not** apply mains or variac until this plan’s pass/fail sheet is complete and failed parts are replaced.
- TIP122/TIP127 are **not** drop-in substitutes without mica + bushings (live collector tab).

---

## File / doc map

| Path | Role |
|------|------|
| `docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md` | This plan (test procedure + record sheet) |
| `placid-hd-bp-build/BUILD-LOG.md` | Incident + full repair checklist (parent) |
| `placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md` §2.2 / §4.3 | Correct QP/QN mapping and heatsink notes |
| `placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md` | Post-repair bring-up (after this plan) |

---

### Task 1: Safety and removal prep

**Files:**
- Modify (log only when done): `placid-hd-bp-build/BUILD-LOG.md` — tick removal items under 2026-10-17 repair checklist §1
- Test: none (bench procedure)

**Interfaces:**
- Consumes: Board powered down; C1A/C1B accessible
- Produces: Four free TO-220s, still labeled by **where they came from** and **body marking**

- [x] **Step 1: Confirm power is off and caps are discharged** — done by user before removal (2026-10-17)

- [x] **Step 2: Photograph and label before removal** — bags A–D used

| Bag ID | Came from footprint | Type from diode tests | Correct home after test |
|--------|---------------------|----------------------|-------------------------|
| A | **QP1** | **MJF127** PNP | **QP1** |
| B | **QP2** | **MJF127** PNP | **QP2** |
| C | **QN1** | **MJF122** NPN | **QN1** |
| D | **QN2** | **MJF122** NPN | **QN2** |

**Bag origin confirmed by builder:** each bag went straight from that footprint into the bag — no mix-up.

Diode ID + body print: **MJF127** in QP footprints, **MJF122** in QN footprints = correct QP/QN pairing at removal. Refit each part to **its** footprint; still verify silkscreen **QP** vs **QN** and body marking before soldering.

- [x] **Step 3: Unbolt from heatsinks** — done (user: parts detached)

- [x] **Step 4: Desolder without cutting legs** — done (user: parts detached)

---

### Task 2: Pinout and identity check

**Files:**
- None (bench)

**Interfaces:**
- Consumes: Four free TO-220s in bags A–D
- Produces: Confirmed part type per bag (MJF122 NPN vs MJF127 PNP)

- [x] **Step 1: Orient the package** — B–C–E used for all measurements

```
        [ printed face ]
   Lead:   1       2       3
           B       C       E
```

- [x] **Step 2: Identify type** — from diode polarity (confirm body print before solder)

| Bag | Diode ID | Must go to |
|-----|----------|------------|
| A, B | **MJF127** PNP | **QP1, QP2** |
| C, D | **MJF122** NPN | **QN1, QN2** |

- [x] **Step 3: Do not rely on footprint history** — refit by type above, not by “came from QP1”

---

### Task 3: DMM diode-mode tests (required)

**Files:**
- Record results in Task 5 sheet (below) and optionally tick `placid-hd-bp-build/BUILD-LOG.md` §2

**Interfaces:**
- Consumes: DMM diode mode; one transistor at a time on a non-conductive surface
- Produces: Pass/fail per junction check

**Meter setup:** Diode/continuity mode. Note which probe is **red (+)** and **black (−)** — reverse the probes for the opposite direction.

**Polarity reminder:**

| Part | Base junction forward | Built-in C–E diode forward |
|------|----------------------|----------------------------|
| **MJF122** NPN | Red on **B**, black on **C** or **E** | Red on **E**, black on **C** |
| **MJF127** PNP | Black on **B**, red on **C** or **E** | Red on **C**, black on **E** |

- [x] **Step 1: Short check (all parts)** — **PASS** all four (2026-10-17)

**Goal of this step only:** catch a **dead short** between two pins. You are **not** looking for one specific “good” number yet — Steps 2–4 name the exact good voltages. Here you only fail a part if a pin pair looks like a wire (≈0 V both ways).

**Fluke 17B+:** stay in **diode mode** (diode symbol on the display). Do **not** switch to the continuity-beep function for this step — diode mode already shows volts.

**What to probe (one transistor, leads clean):**

Hold the part with the printed face toward you, leads down: left = **B**, middle = **C**, right = **E**.

Measure these **6 combinations** (3 pairs × both probe directions):

1. Red on **B**, black on **C** — then swap probes  
2. Red on **B**, black on **E** — then swap probes  
3. Red on **C**, black on **E** — then swap probes  

**What the display means (Step 1 pass/fail):**

| Fluke display (typical) | Meaning for Step 1 | Action |
|-------------------------|--------------------|--------|
| **`0.000`** … **`0.050`** (near zero) **in both probe directions** on the same pin pair | Hard short | **FAIL** that transistor |
| **`OL`** (open) in one or both directions | Not a short | **OK for Step 1** — continue to Steps 2–4 |
| A voltage like **`0.5xx`**, **`0.6xx`**, **`1.xxx`** in **one** direction | Normal diode / junction | **OK for Step 1** — record it; Steps 2–4 check if the value is right |
| Near zero in **only one** direction, voltage or OL the other way | Normal diode behavior, not a short | **OK for Step 1** |

**Concrete example — healthy part in Step 1:**

You will see a mix of **`OL`** and numbers around **0.5–1.4 V** as you swap probes. That is expected.  
You only fail here if, for example, B–C shows **`0.000`** with red on B / black on C **and** still **`0.000`** after you swap the probes.

**Ignore for Step 1:** whether 0.55 vs 0.65 is “correct,” or whether B–E is 1.2 V — that is Steps 2–3.

Record: ☑ Bag A ☑ Bag B ☑ Bag C ☑ Bag D — hard short? **N** for all

#### Logged Step 1 readings (2026-10-17 — initial one-way screen)

Red on first letter of each pair. `0L` = **OL**.

| Bag | BC | BE | CE | Hard short? | Step 1 |
|-----|----|----|----|-------------|--------|
| A | OL | 1.5 | 0.5 | No | **PASS** |
| B | OL | 1.5 | 0.5 | No | **PASS** |
| C | 0.6 | 0.6 | OL | No | **PASS** |
| D | 0.6 | 0.6 | OL | No | **PASS** |

- [x] **Step 2: Base–collector (B–C) only — measure, then swap the probes** — **PASS** all four

**What “both ways” means:** you touch only pins **B** and **C**. You take **two** readings on that same pair:

1. Red probe on **B**, black probe on **C** → write number 1  
2. **Swap the probes** (now black on **B**, red on **C**) → write number 2  

Same two metal legs — you only exchange which color probe is on which leg. That is “both ways.” Write it as `number1 / number2`, for example `0.65 / OL`.

Do **not** put black on B for every part as a rule. NPN and PNP conduct in opposite directions; the swap finds which way works.

**Expected (healthy):** one of the two readings is ~**0.5–0.7 V**, the other is **OL**.

| Part (body marking) | ~0.5–0.7 V when | Other reading |
|---------------------|-----------------|---------------|
| **MJF122** NPN (likely C/D) | Red on **B**, black on **C** | **OL** |
| **MJF127** PNP (likely A/B) | Black on **B**, red on **C** | **OL** |

List format:

```
A BC: (red on B) / (black on B)
B BC: (red on B) / (black on B)
C BC: (red on B) / (black on B)
D BC: (red on B) / (black on B)
```

Fail if: ~0 / ~0, OL / OL, or ~0.6 / ~0.6.

#### Logged Step 2 B–C (2026-10-17, user — both probe directions)

Format: `(red on B) / (black on B)`

| Bag | BC | Type from B–C | Step 2 |
|-----|-----|---------------|--------|
| A | OL / 0.648 | **PNP** (MJF127) | **PASS** |
| B | OL / 0.649 | **PNP** (MJF127) | **PASS** |
| C | 0.624 / OL | **NPN** (MJF122) | **PASS** |
| D | 0.625 / OL | **NPN** (MJF122) | **PASS** |

- [x] **Step 3: Base–emitter (B–E)** — **PASS (soft)** all four

#### Logged Step 3 B–E (2026-10-17, user)

Format: `(red on B) / (black on B)`

| Bag | BE | Notes | Step 3 |
|-----|-----|-------|--------|
| A | 1.551 / 0.701 | PNP pair; both directions soft (internal R). Not shorted, not open. | **PASS (soft)** |
| B | 1.551 / 0.702 | Same as A | **PASS (soft)** |
| C | 0.687 / 1.568 | NPN pair; same soft pattern, mirrored | **PASS (soft)** |
| D | 0.688 / 1.569 | Same as C | **PASS (soft)** |

Textbook “~1.2 V only in forward, OL reverse” did not appear cleanly — common on MJF122/127 because of base–emitter resistors. Criteria used: no ~0 hard short, not OL/OL, A/B match each other, C/D match each other, polarity grouping matches Step 2. Optional Task 4 live test later if extra confidence is wanted before mains.

- [x] **Step 4: Collector–emitter (C–E)** — **PASS** all four

#### Logged Step 4 C–E (2026-10-17, user)

Format: `(red on C) / (black on C)`

| Bag | CE | Built-in diode | Step 4 |
|-----|-----|----------------|--------|
| A | 0.526 / OL | **MJF127** (red on C conducts) | **PASS** |
| B | 0.527 / OL | **MJF127** | **PASS** |
| C | OL / 0.486 | **MJF122** (black on C conducts) | **PASS** |
| D | OL / 0.486 | **MJF122** | **PASS** |

- [x] **Step 5: Repeat for all four bags** — complete 2026-10-17

**Pass rule (diode suite):** Steps 1–4 all green for that bag → **PASS (diode)**. Any hard short or open-junction failure → **FAIL**.

**Diode-suite overall (2026-10-17):** A/B/C/D all **PASS**. Confirm body print (MJF127 on A/B, MJF122 on C/D) before soldering. Task 4 live test is optional — not required to proceed to refit.

---

### Task 4: Optional live switch test (recommended if diode results are borderline)

**Files:**
- None (breadboard / alligator clips)

**Interfaces:**
- Consumes: Parts that already **PASS (diode)** or are ambiguous on B–E softness
- Produces: **PASS (live)** / **FAIL (live)**

**Do not run this on a part that failed Step 1 (hard short).**

**Status 2026-10-17: SKIPPED (user did not run Task 4)** — diode suite clean enough; **not required** before refit or dim-bulb bring-up.

- [x] **Step 1: Build the NPN (MJF122) fixture** — skipped (optional; not performed)

```
9 V (+) ── 1 kΩ ── LED anode → LED cathode ── Collector (C)
9 V (−) ─────────────────────────────────────── Emitter (E)

9 V (+) ── 100 kΩ ── Base (B)     [connect only for "base fed"]
Base open for "LED must stay off"
```

Expected:

1. Base **open** → LED **off**.
2. Base fed through 100 kΩ → LED **on**.

- [x] **Step 2: Build the PNP (MJF127) fixture** — skipped (optional; not performed)

Polarity flips relative to the supply:

```
9 V (−) ── 1 kΩ ── LED cathode ← LED anode ── Collector (C)
9 V (+) ─────────────────────────────────────── Emitter (E)

9 V (−) ── 100 kΩ ── Base (B)     [connect only for "base fed"]
```

Same expected behavior: LED off with base open, on with base fed.

- [x] **Step 3: Interpret** — skipped (n/a; Task 4 not run)

---

### Task 5: Pass/fail record sheet

**Files:**
- Update: `placid-hd-bp-build/BUILD-LOG.md` §2 checkboxes to match this sheet
- Keep this table filled in the plan or copy into BUILD-LOG under a dated note

- [x] **Step 1: Fill results** — complete 2026-10-17

| Bag | From | Marking (confirm print) | Shorts OK? | B–C OK? | B–E OK? | C–E diode OK? | Live (opt.) | Overall | Refit to |
|-----|------|--------------------------|------------|---------|---------|---------------|-------------|---------|----------|
| A | QP1 | MJF127 (diode ID) | Yes | Yes | Yes soft | Yes | skipped | **PASS** | **QP1** |
| B | QP2 | MJF127 (diode ID) | Yes | Yes | Yes soft | Yes | skipped | **PASS** | **QP2** |
| C | QN1 | MJF122 (diode ID) | Yes | Yes | Yes soft | Yes | skipped | **PASS** | **QN1** |
| D | QN2 | MJF122 (diode ID) | Yes | Yes | Yes soft | Yes | skipped | **PASS** | **QN2** |

**Full numeric log** (also in Results summary at top):

| Bag | BC | BE | CE |
|-----|----|----|-----|
| A | OL / 0.648 | 1.551 / 0.701 | 0.526 / OL |
| B | OL / 0.649 | 1.551 / 0.702 | 0.527 / OL |
| C | 0.624 / OL | 0.687 / 1.568 | OL / 0.486 |
| D | 0.625 / OL | 0.688 / 1.569 | OL / 0.486 |

**Refit (one-to-one — bag origin confirmed):**

- **A** → **QP1** (MJF127)
- **B** → **QP2** (MJF127)
- **C** → **QN1** (MJF122)
- **D** → **QN2** (MJF122)

Never put MJF122 in a **QP** footprint or MJF127 in a **QN** footprint.

- [x] **Step 2: Decision tree**

```
All 4 PASS? → YES
  → Proceed to refit in BUILD-LOG §5 (correct QP/QN homes + new 1 Ω + paste)
  → Spares order still recommended but not blocking: 2× MJF127G + 2× MJF122G
```

- [ ] **Step 3: Log pad damage** — not yet reported by user

| Footprint | Pad/trace OK? | Notes |
|-----------|---------------|-------|
| QP1 | ☐ unknown | |
| QP2 | ☐ unknown | |
| QN1 | ☐ unknown | |
| QN2 | ☐ unknown | |

If a pad is lifted: stop refit for that pin; repair with a wire link before soldering a transistor back.

---

### Task 6: Hand-off to repair bring-up (out of scope detail)

**Files:**
- Follow: `placid-hd-bp-build/BUILD-LOG.md` §3–§6
- Follow: `placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md` after both halves OK

**Interfaces:**
- Consumes: Task 5 overall PASSes + correct refit mapping
- Produces: Safe entry into collateral checks and dim-bulb one-half-at-a-time bring-up

- [x] **Step 1: Diode test plan closed** — Task 5 sheet filled; all four PASS (2026-10-17)

Still required before variac (BUILD-LOG, not this plan):

1. Confirm body print matches diode ID.
2. Refit **PASS** parts in correct QP/QN homes.
3. New **1 Ω** (prefer 2 W) in R1A/R2A/R1B/R2B.
4. Fresh thermal paste; bolt to heatsink **before** soldering.

- [ ] **Step 2: Collateral checks (BUILD-LOG §3, not expanded here)** — pending

BC550B/BC560B diode check, bridges A1A/A1B, visual on OPA209/LT1034, VR1 ~500 Ω / VR2 ~1 kΩ on outer VR pads.

- [ ] **Step 3: Current-limited bring-up (BUILD-LOG §6)** — pending

One secondary at a time, dim-bulb or primary ammeter, abort if CCS sense **> ~300 mV**.

---

## Self-review

1. **Spec coverage:** Tests executed and logged — short check, B–C, B–E, C–E both ways; all PASS; live test skipped; refit mapping recorded.
2. **Results:** Top summary + Task 5 filled with numeric values from 2026-10-17 session.
3. **Consistency:** MJF127→QP, MJF122→QN matches assembly §2.2 and BUILD-LOG; pinout B-C-E consistent throughout.
4. **Open:** pad-damage check; body-print confirm; BUILD-LOG refit + bring-up.
