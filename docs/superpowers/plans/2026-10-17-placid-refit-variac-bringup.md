# Placid HD-BP — R1/R2 refit, TO-220 refit, variac bring-up

> **Prerequisite:** [2026-10-17 QP1/QP2/QN1/QN2 transistor testing](2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md) — all four **PASS** (Task 4 live test **not** required).

**Goal:** Replace burnt **R1/R2**, refit power Darlingtons **A→QP1, B→QP2, C→QN1, D→QN2**, then apply **variac** safely (dim-bulb, **one half at a time**) before Leon trim to **±15 V**.

**Parent log:** [`placid-hd-bp-build/BUILD-LOG.md`](../../../placid-hd-bp-build/BUILD-LOG.md) (2026-10-17 incident).

**Bench runbook (fill at iron):** [`placid-hd-bp-build/PLACID-PRE-VARIAC-CHECKLIST.md`](../../../placid-hd-bp-build/PLACID-PRE-VARIAC-CHECKLIST.md)

**Transformer (your build):** **28013** only on Placid; **Red/Yellow → S1** (− half), **Blue/Grey → S2** (+ half). **18011** not connected. **OUT** unloaded (no Mercury).

---

## File map

| Path | Role |
|------|------|
| This plan | Bench steps + measurement log |
| [`PLACID-HD-BP-ASSEMBLY.md`](../../../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) §6.1 / §6.3 | VR presets, dim-bulb ramp |
| [`LEON-FIRST-USE-MEASURING.md`](../../../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) | After both halves OK: steps 5–10 (±15 V, shunt 50–60 mA) |

---

## Global rules

- **Power off** for all soldering and preset checks.
- **C1A/C1B** discharged (**< 1 V DC**) before touching power traces after any prior mains.
- **Abort:** variac to **0**, power off if CCS sense **> ~300 mV**, dim-bulb **bright**, **R1/R2 warm**, smoke, smell, or arcing.
- **Leon:** **TP_VIN ↔ TP_CCS** and **TP_OUT ↔ TP_SHUNT** — **mV = mA** (CCS and shunt current).

---

## Refit map (do not change)

| Bag | Part | Footprint |
|-----|------|-----------|
| **A** | MJF127 PNP | **QP1** |
| **B** | MJF127 PNP | **QP2** |
| **C** | MJF122 NPN | **QN1** |
| **D** | MJF122 NPN | **QN2** |

Confirm **body print** at the iron. Bolt TO-220 to heatsink **before** soldering legs.

---

### Task 1: Finish R1/R2 and pad inspection

**Files:** tick [`BUILD-LOG.md`](../../../placid-hd-bp-build/BUILD-LOG.md) §1 items still open.

- [ ] **Step 1:** Desolder burnt **R1A, R2A, R1B, R2B**. Clean pads.
- [ ] **Step 2:** Inspect **R1/R2** pads and traces — no lifted pads; wire link if needed.
- [ ] **Step 3:** Install **four new 1 Ω** in **R1A, R2A, R1B, R2B**; bodies **~2–3 mm** off PCB for airflow.

**Parts note (2026-10-17):** User has **four carbon 1 Ω, 2 W** — **OK for R1/R2** (meets/exceeds kit 1 W metal film). Still measure each **~0.9–1.1 Ω** before solder. OK for bring-up **only if**:

| Check | Requirement |
|-------|-------------|
| **Power rating** | **≥ 1 W** each — user parts are **2 W** ✓ |
| **Value** | DMM Ω: each **~0.9–1.1 Ω** (carbon tolerance is looser than 1 % metal film; shunt/CCS mV readings scale with actual R). |
| **Type** | Carbon **composition** or **film** is fine temporarily; **metal film / wirewound 1 W+** is better long-term (lower drift, survived the kit spec). |

Measure and note each resistor before solder (e.g. R1A = ___ Ω).

| Designator | Role | Installed? |
|------------|------|------------|
| R1A / R1B | CCS sense (TP_VIN ↔ TP_CCS) | ☐ |
| R2A / R2B | Shunt sense (TP_OUT ↔ TP_SHUNT) | ☐ |

---

### Task 2: Collateral checks (power off)

**Files:** tick BUILD-LOG §3.

- [ ] **BC550B** / **BC560B** — diode mode, B–E and B–C one way ~0.6–0.7 V; no pin-pair short.
- [ ] **A1A / A1B** bridges — four diode drops each; no AC or +/− short.
- [ ] **IC1/IC2** (OPA209), **REF1/REF2** A/B (LT1034) — visual, no burn marks.
- [ ] **VR1A/B, VR2A/B** — smooth rotation; ~2 kΩ end-to-end on the trimmer.

| Footprint | Pad/trace OK? | Notes |
|-----------|---------------|-------|
| QP1 | ☐ | |
| QP2 | ☐ | |
| QN1 | ☐ | |
| QN2 | ☐ | |

---

### Task 3: Refit TO-220 and preset trimmers

**Files:** tick BUILD-LOG §5.

- [ ] **A → QP1**, **B → QP2** — **MJF127**; **C → QN1**, **D → QN2** — **MJF122**.
- [ ] Thin **thermal paste**; heatsink bolted, then solder.
- [ ] **VR presets** (Ω on **outer two pads** of each VR footprint):

| Trimmer | Target | Measured |
|---------|--------|----------|
| VR1A | ~500 Ω | |
| VR1B | ~500 Ω | |
| VR2A | ~1 kΩ | |
| VR2B | ~1 kΩ | |

---

### Task 4: Dim-bulb wiring — positive half (+)

**Setup**

- [ ] **OUT** terminals: **nothing** connected.
- [ ] **40–60 W incandescent** lamp in **series** with variac **output** (hot path).
- [ ] **Only** secondary **Blue + Grey → S2A + S2B** (+ half, **C1A** side).
- [ ] **Red/Yellow** ends **taped** — not on **S1**.

**DMM:** DC **mV** between **TP_VIN+** and **TP_CCS+** (black on **TP_GND1** or **OUT GND** for voltage checks only).

| Variac (~primary V) | TP_VIN+ ↔ TP_CCS+ (mV) | Bulb | Notes |
|---------------------|-------------------------|------|-------|
| 0 | — | off | |
| ~50 | | | |
| ~100 | | | |
| ~150 | | | |
| ~230 | | | |

At **~230 V** if OK, also record:

| Measurement | Value |
|-------------|-------|
| **TP_VIN+** vs **TP_GND1** (DC V) | (expect ~+20 to +23 V) |
| **OUT +** vs **GND** (DC V) | (~+15 V per VR2) |

- [ ] **+ half PASS** — all steps **≤ ~300 mV** CCS, no abort conditions.

---

### Task 5: Dim-bulb wiring — negative half (−)

**Power off**, variac **0**.

- [ ] Disconnect **Blue/Grey** from **S2** (tape ends).
- [ ] **Only** **Red + Yellow → S1A + S1B** (− half, **C1B** side).

| Variac (~primary V) | TP_VIN- ↔ TP_CCS- (mV) | Bulb | Notes |
|---------------------|-------------------------|------|-------|
| 0 | — | off | |
| ~50 | | | |
| ~100 | | | |
| ~150 | | | |
| ~230 | | | |

At **~230 V** if OK:

| Measurement | Value |
|-------------|-------|
| **TP_VIN-** vs **TP_GND1** (DC V) | (expect ~−20 to −23 V magnitude) |
| **OUT -** vs **GND** (DC V) | (~−15 V per VR2) |

- [ ] **− half PASS** — all steps **≤ ~300 mV** CCS, no abort conditions.

---

### Task 6: Both halves — Leon trim (no Mercury yet)

**Power off**, variac **0**.

- [ ] Connect **both** secondaries (**Red/Yellow → S1**, **Blue/Grey → S2**).
- [ ] Remove dim-bulb **or** keep it for first full-voltage minute (your choice).
- [ ] Apply variac → **~230 V**, **OUT** still unloaded.

Follow [`LEON-FIRST-USE-MEASURING.md`](../../../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md):

| Step | Action | Target | Done |
|------|--------|--------|------|
| 5 | **VR2A / VR2B** | **OUT +** / **OUT -** vs **GND** | **±15.0 V** | ☐ |
| 6 | **VR1A / VR1B** | **TP_VIN± ↔ TP_CCS±** (mV) | reasonable CCS, no load | ☐ |
| — | *(steps 7–8 = Mercury — later)* | | |
| 9–10 | After Mercury | shunt **TP_OUT± ↔ TP_SHUNT±** | **50–60 mV** | ☐ later |

Record final **VR2** resistances at 15 V if you ever fit fixed resistors (~**402 Ω** per Leon).

---

### Task 7: Hand-off

- [ ] Update [`BUILD-LOG.md`](../../../placid-hd-bp-build/BUILD-LOG.md) — tick §5–§6, note variac log summary.
- [ ] Update [`HANDOFF.md`](../../../HANDOFF.md) Placid status when **±15 V** no-load is stable.

**If CCS runaway returns** (> ~300 mV at low variac): power off; re-check TO-220 print vs **QP/QN**, small transistor orientation, **REF** pins, **QN3/QN5** and **QP3/QP5** thermal pairs ([`PLACID-HD-BP-ASSEMBLY.md`](../../../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) §4.4).

---

## Quick abort card (keep at bench)

```
STOP → variac 0 → mains off
  • TP_VIN to TP_CCS  > ~300 mV
  • R1 or R2 warm
  • bulb full bright
  • smoke / smell / arc
```
