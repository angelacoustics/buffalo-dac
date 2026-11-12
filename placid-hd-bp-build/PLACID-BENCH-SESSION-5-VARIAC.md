# Placid HD-BP — Session 5 (post −B fix): re-check + variac + Mercury prep

**Up:** [BUILD-LOG.md](BUILD-LOG.md) · [HANDOFF.md](../HANDOFF.md) · [Session 4](PLACID-BENCH-SESSION-4.md) · [Continuation Phases 6–8](PLACID-BENCH-CONTINUATION.md) · [Pre-variac checklist](PLACID-PRE-VARIAC-CHECKLIST.md) · [Leon measuring](LEON-FIRST-USE-MEASURING.md) · [Mercury Stage C](../mercury-build/MERCURY-STAGE-C-CHECKLIST.md)

**Plan (2026-11-05):** Off-mains **Stage 0 + 2 + 3** re-check → skip Session 4 Stages **4–5** → variac **Phase 7 → 6 → 8** → Mercury **Stage C** (after Phase 8 PASS).

---

## Overview

**Status (2026-11-08):** **Complete.** Phase **8 PASS** 2026-11-05. Placid under Mercury load trim **2026-11-08** (**CCS 220 mA**, shunt **55 mV**). **At bench now:** [BENCH-SEQUENCE Step 6](../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) — not this variac doc.

| Part | Work | Gate |
|------|------|------|
| **1** | Stage **0**, **2** (+A), **3** (−B) | Both halves **CCS > ~30 mV**, **OUT± ~±7.4 V**, refs **~±2.5 V** |
| **2** | Variac Session **0** | **C1 < 1 V**, **OUT** unloaded, **S1-only** for Phase 7 |
| **3** | **Phase 7** (+, **S1**) | **OUT+ ~ +15.0 V**, **TP_VIN+ ~ +21 V** |
| **4** | **Phase 6** (−, **S2**) | **OUT− ~ −15.0 V**, **TP_VIN− ~ −21 V** |
| **5** | **Phase 8** (both) | **±15 V**, shunt **50–60 mV** each half |
| **6** | Mercury wiring | **Done** via [BENCH-SEQUENCE](../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) + CCS trim **2026-11-08** |

**Permanent hardware:** insulated jumper **QN3 collector → QP1 base** on **− B** (do not remove).

**OUT terminal screws (viewing board, OUT toward you):** **Left = −** · **Centre = GND** · **Right = +** (verified 2026-11-04 vs **TP_GND1** / **TP_OUT±**).

**DMM (Session 4 §0.3):**

- Rail rows: **COM → centre GND screw** or **TP_GND1** (same net).
- **CCS:** red **TP_VIN±**, black **TP_CCS±** (not GND). **mV = mA**.
- **Shunt:** red **TP_OUT±**, black **TP_SHUNT±**.

**Abort (variac):** [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) abort card — variac **0**, mains off on runaway CCS, smoke, hot **R1**, **OUT** runaway. **~360 mA** CCS at full **+** half was a **plateau** in Oct 2025 logs — not auto-abort if cool.

---

## Part 1 — Off-mains re-check

**28013** taped off **S1** and **S2**. **18011** not on Placid.

### Stage 0 (power off)

- [ ] **C1A** DC (+ to −): ___ V  (target **< 1 V**)
- [ ] **C1B** DC (+ to −): ___ V
- [ ] **VR1A** outer pads: ___ Ω  (Leon **~500 Ω**)
- [ ] **VR1B** outer pads: ___ Ω
- [ ] **VR2A** outer pads: ___ Ω  (**~1 kΩ** before variac)
- [ ] **VR2B** outer pads: ___ Ω
- [ ] **QN3 C → QP1 B** jumper: ___ Ω  (expect **~0.3 Ω** + leads)

**Gate:** ☑ / ☐ — proceed only if caps bled and **VR2 ~1 kΩ**.

### Stage 2 — Half **A** (+ injection)

| Connection | Point |
|------------|--------|
| Bench **+** | **TP_VIN+** |
| Bench **−** | **Centre OUT GND screw** (not **TP_VIN−**) |
| Set | **20.0 V** · limit **200 mA** |

Use **VR1A ~70–75 Ω** if supply hits **CC** before **20 V** (see [BUILD-LOG](BUILD-LOG.md) 2026-10-28).

| Reading | Red | Black | Value | Pass? |
|---------|-----|-------|-------|-------|
| Supply | — | — | ___ V / ___ A | CV ~20 V |
| **TP_VIN+** | TP_VIN+ | GND | ___ V | ~**+20 V** |
| **OUT+** | OUT+ screw | GND | ___ V | ~**+7.4 V** |
| **CCS** | TP_VIN+ | TP_CCS+ | ___ mV | ~**40–50 mA** |
| **Shunt** | TP_OUT+ | TP_SHUNT+ | ___ mV | ~**30–50 mV** |
| **TP_VREF+** | TP_VREF+ | GND | ___ V | ~**+2.5 V** |

**Stop if:** **OUT+ ~ +2 V** or **CCS ≈ 0** — do **not** apply variac.

### Stage 3 — Half **B** (− injection)

| Connection | Point |
|------------|--------|
| Bench **+** | **TP_GND1** or **centre GND screw** |
| Bench **−** | **TP_VIN−** |
| Set | **20.0 V** · limit **200 mA** |

**Sign gate:** red **TP_VIN−**, black **GND** → display **negative** (~**−20 V**).

| Reading | Red | Black | Value | Pass? |
|---------|-----|-------|-------|-------|
| Supply | — | — | ___ V / ___ A | |
| **TP_VIN−** | TP_VIN− | GND | ___ V | **−19…−20 V** |
| **OUT−** | OUT− screw | GND | ___ V | ~**−7.4 V** |
| **CCS** | TP_VIN− | TP_CCS− | ___ mV | ~**40 mA** |
| **Shunt** | TP_OUT− | TP_SHUNT− | ___ mV | ~**30–40 mV** |
| **TP_VREF−** | TP_VREF− | GND | ___ V | ~**−2.5 V** |
| **QP1 B–E** | L | R (legs down) | ___ V | ~**−1.2 V** |

**Part 1 gate:** ☑ / ☐ — log paste block in [BUILD-LOG.md](BUILD-LOG.md) § Session 5.

```text
Session 5 Part 1 (YYYY-MM-DD)
  Stage 0: C1A ___ V  C1B ___ V  VR1A ___  VR1B ___  VR2A ___  VR2B ___  QN3→QP1 ___ Ω
  Stage 2 A: Owon ___ V / ___ A  VIN+ ___  OUT+ ___  CCS ___ mV  shunt ___ mV  TP_VREF+ ___
  Stage 3 B: Owon ___ V / ___ A  VIN- ___  OUT- ___  CCS ___ mV  shunt ___ mV  TP_VREF- ___  QP1 BE ___
  Part 1 PASS: Y/N
```

---

## Part 2 — Variac Session 0 (~2 min)

Power off · variac **0**.

- [ ] **OUT** unloaded (no Mercury)
- [ ] **18011** not on Placid
- [ ] **Red + Yellow → S1 only**; **Blue + Grey taped off S2**
- [ ] Photo ref: [`photos/11-placid-28013-wiring.jpg`](photos/11-placid-28013-wiring.jpg)

---

## Part 3 — Phase 7 (+ half, S1 only)

Full tables: [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) Phase 7 · [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) Session 1.

### Ramp (log each step)

| Dial ~ | Primary AC V (DMM) | TP_VIN+→TP_CCS+ | ≈ mA | Notes |
|--------|-------------------|-----------------|------|-------|
| ~50 | | | | |
| ~100 | | | | |
| ~150 | | | | |
| ~220 | | | | |

**Baseline (2026-10-22):** at **238.5 V** primary, CCS **363 mV** plateau — monitor **R1A** / + heatsink temperature.

### Trim at full primary (one DMM job at a time)

| Step | Red | Black | Target | Value |
|------|-----|-------|--------|-------|
| Unreg | TP_VIN+ | GND | **+20…+23 V** | |
| OUT+ | OUT+ | GND | **+15.0 V** via **VR2A** | |
| CCS | TP_VIN+ | TP_CCS+ | stable, not runaway | |
| Shunt | TP_OUT+ | TP_SHUNT+ | log mV | |

**If OUT+ stuck ~+2 V:** use decision table in [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) — **− B** jumper does **not** fix **+ A** without **OUT+** moving.

- [ ] **Phase 7 PASS**

```text
Phase 7 (YYYY-MM-DD)
  Primary AC ___ V (dial ~___)
  TP_VIN+ vs GND: ___
  OUT+ vs GND: ___
  CCS mV: ___  Shunt mV: ___
  VR2A Ω after trim: ___  VR1A touched: Y/N
  PASS: Y/N
```

---

## Part 4 — Phase 6 (− half, S2 only)

Power off · variac **0** · bleed **C1**.

- [ ] **Blue + Grey → S2 only**; **Red + Yellow off S1**
- [ ] Sanity: **TP_VIN+ vs GND ~ 0 V**

Ramp + trim **VR2B** → **OUT− −15.0 V**; **VR1B** if **OUT−** low.

- [ ] **Phase 6 PASS**

```text
Phase 6 (YYYY-MM-DD)
  Primary AC ___ V
  TP_VIN- vs GND: ___  TP_VIN+ sanity: ___
  OUT- vs GND: ___
  CCS mV: ___  Shunt mV: ___
  VR2B / VR1B: ___
  PASS: Y/N
```

---

## Part 5 — Phase 8 (both halves, Leon trim)

- [ ] **S1 + S2** both connected
- [ ] Optional **40–60 W** bulb on variac hot — first full-voltage minute
- [ ] **~230 V** measured primary (**OUT** still unloaded)

| Check | Target | Value |
|-------|--------|-------|
| **OUT+** | **+15.0 V** | |
| **OUT−** | **−15.0 V** | |
| **CCS +** mV | reasonable | |
| **CCS −** mV | reasonable | |
| **Shunt +** mV | **50–60** | |
| **Shunt −** mV | **50–60** | |

Trim order: **VR2A/B** for voltage → **VR1A/B** for CCS/shunt → re-check **±15 V** after each **VR1** tweak ([LEON-FIRST-USE-MEASURING.md](LEON-FIRST-USE-MEASURING.md) step 10).

- [ ] **Phase 8 PASS**

---

## Part 6 — Mercury (after Phase 8 only)

Do **not** connect Mercury until Part **5** PASS.

**Runbook:** [../mercury-build/MERCURY-STAGE-C-CHECKLIST.md](../mercury-build/MERCURY-STAGE-C-CHECKLIST.md) · system [§9–10](../BUFFALO-MERCURY-BUILD.md).

---

## Session 5 sign-off

| Field | Value |
|-------|-------|
| Date | |
| Part 1 re-check | ☐ PASS |
| Phase 7 | ☐ PASS |
| Phase 6 | ☐ PASS |
| Phase 8 | ☐ PASS |
| Mercury Stage C | ☐ (separate checklist) |
| Logged in BUILD-LOG | ☐ |
| HANDOFF updated | ☐ |
