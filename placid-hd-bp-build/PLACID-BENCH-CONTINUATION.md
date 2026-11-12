# Placid HD-BP — bench continuation (Phases 6–8)

**At the bench now?** Use this page with **[PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md)** (full probe tables). Log results in **[BUILD-LOG.md](BUILD-LOG.md)** and tick **[HANDOFF.md](../HANDOFF.md)** when each phase PASSes.

**At the bench:** **[PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md)** (Part 1 re-check → Phases **7→6→8**). Session 4 **§3.2d PASS** (2026-11-04) unblocks variac; **do not** skip Part 1 off-mains re-check. Background: [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md).

**Variac order (after Session 4):** finish **Phase 7** (+ half) → re-run **Phase 6** (− half) → **Phase 8** (both). Phases 1–5 already done (2026-10-20).

| Pads | Half | Wires | Trimmers |
|------|------|-------|----------|
| **S1** (right, **C1A**) | **+** | Red + Yellow | **VR1A** / **VR2A** |
| **S2** (left, **C1B**) | **−** | Blue + Grey | **VR1B** / **VR2B** |

**Abort:** variac **0** → mains off per [checklist abort card](PLACID-PRE-VARIAC-CHECKLIST.md) (runaway CCS, **~500 mV** climbing, hot parts, smoke, OUT runaway). **OUT** unloaded through Phase 8.

---

## Session 0 — Before mains (~2 min)

Power off, variac **0**.

- [ ] **C1A** and **C1B** each **< 1 V** DC (cap **+** to **−**)
- [ ] **OUT** — nothing connected
- [ ] **18011** not on Placid (Centaur only)
- [ ] Wiring matches active phase (photo: [`photos/11-placid-28013-wiring.jpg`](photos/11-placid-28013-wiring.jpg))

**Phase 7 start:** only Red/Yellow on **S1**; Blue/Grey taped off **S2**.

**Phase 8:** optional **40–60 W** bulb in variac hot for first full-voltage minute ([checklist Phase 5](PLACID-PRE-VARIAC-CHECKLIST.md)).

---

## Session 4 — Off-mains debug (do before Session 1)

**Runbook:** [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) (Stages **0 → 5**)

- [ ] **Stage 0** — discharge **C1**, **VR2A ~1 kΩ**, trimmer baseline, meter hygiene
- [ ] **Stage 1** — wiring, TO-220 topology, divider/**VR2**, **OUT±–GND** Ω, TO-92 (loupe), loupe burn areas; **gate** before power
- [ ] **Stage 2** — half **A** injection: **OUT+ / CCS / shunt** snapshot; REF/**IC1** if railed; **VR2A** confirmation only
- [ ] **Stage 3** — half **B** injection (bypasses **A1B**); **TP_VIN−** negative sign gate
- [ ] **Stage 4** — (if needed) variac **S2** only, ripple **50/100 Hz** with **load resistor**
- [ ] **Stage 5** — sign-off + condemn list in [BUILD-LOG.md](BUILD-LOG.md)

---

## Session 1 — Phase 7 (+ half) — finish trim

**Execute via** [PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md) **Part 3** after Part 1 PASS.

Wiring: **Red/Yellow → S1 only.**

### Ramp log (fill in)

| Primary DMM AC V (dial ~) | CCS (TP_VIN+ → TP_CCS+) | ≈ mA | Notes |
|---------------------------|-------------------------|------|-------|
| ~50 | **0.032 V** | **~32** | DMM likely **DC V** range — OK |
| ~100 | **0.324 V** | **~324** | Confirms 2026-10-21 **“0.3” = V**, not mV |
| ~150 | **0.351 V** | **~351** | Stable vs 100 V — not runaway climb |
| **~220** (DMM **238.5 V** AC) | **0.363 V** | **~363** | Slightly **> ~300 mV** abort guide; monitor **R1A** / + heatsink |

**2026-10-22:** CCS **~360 mA** at full + half is **high for ramp** but **plateaued** (324→363). If parts stay cool, continue Phase 7 trim: log **shunt mV**, **OUT+**, then **VR2A** → **+15.0 V**. If **R1A** warms or CCS keeps climbing, variac **0** and treat as runaway ([checklist](PLACID-PRE-VARIAC-CHECKLIST.md)).

### At ~220–246 V primary (one DMM job at a time)

| Reading | DMM | Red | Black | Value | Date |
|---------|-----|-----|-------|-------|------|
| CCS | DC mV | TP_VIN+ | TP_CCS+ | | |
| Shunt | DC mV | TP_OUT+ | TP_SHUNT+ | | |
| Unreg | DC V | TP_VIN+ | TP_GND1 | *(+20…+23 V)* | |
| OUT | DC V | OUT+ or TP_OUT+ | GND | *(target +15.0 V)* | |

**Trim:** **A** CCS mV → **B** **VR2A** → **+15.0 V** on OUT+ → **C** **VR1A** only if OUT+ stuck low ([checklist Phase 7](PLACID-PRE-VARIAC-CHECKLIST.md)).

### If OUT+ stuck ~2 V

| CCS (mV) | Shunt (mV) | + heatsink warm? | Action |
|----------|------------|------------------|--------|
| < ~50 | ~0 | No | Raise **VR1A** in small steps |
| ~250–300 | similar | Yes | **VR2A**; if no change → power off, inspect + shunt path |
| Rises with VR1A, OUT flat | ~0 | No | Power off → **A1A**, **C1A**, bridge polarity |

**VR touched:** **VR2A** swept to **~0 Ω** — **OUT+ no change** (~+2 V, 2026-10-21). **VR1A** not used for trim (raises CCS). **→ Restore VR2A ~1 kΩ** power off before next run.

- [x] **Phase 7 PASS** — **2026-11-05:** **TP_VIN+ 21.4 V** · **OUT+ 15.0 V** after **VR2A** · **CCS 41–50 mV** @ **VR1A ~69 Ω** · primary **238.5 V AC**

---

## Session 2 — Phase 6 (− half) — re-run

**Execute via** Session 5 **Part 4** after Phase 7 PASS (expect **CCS > 0** after **QN3→QP1** jumper).

Power off, variac **0**, caps **< 1 V**. **Blue/Grey → S2 only**; Red/Yellow taped off **S1**.

**Sanity:** **TP_VIN+** vs GND should be **~0 V**. If **+21 V**, fix wiring/probes before continuing.

### Ramp log

| Primary DMM AC V (dial ~) | CCS mV (TP_VIN− → TP_CCS−) | Notes |
|---------------------------|----------------------------|-------|
| **~150 V** *(variac)* | **~0** | 2026-10-22; sec **~11 V AC**; **VR1B ~500 Ω** |
| | | |
| | | |

### At full primary

| Reading | DMM | Red | Black | Value | Date |
|---------|-----|-----|-------|-------|------|
| Unreg − | DC V | TP_VIN− | TP_GND1 | *(−20…−23 V)* | |
| Sanity + | DC V | TP_VIN+ | TP_GND1 | *(~0 V S2-only)* | |
| OUT | DC V | OUT− or TP_OUT− | GND | *(target −15.0 V)* | |
| Shunt | DC mV | TP_OUT− | TP_SHUNT− | | |

**Trim:** **VR2B** → **−15.0 V**; **VR1B** if OUT− low.

**VR touched:** VR1B ___ · VR2B ___

- [x] **Phase 6 PASS** — **2026-11-05:** **TP_VIN− −21.5 V** · **OUT− −15.0 V** after **VR2B** · **CCS ~39–43 mV** @ **VR1B ~75 Ω**

---

## Session 3 — Phase 8 (both halves, no Mercury)

Both: **Red/Yellow → S1**, **Blue/Grey → S2**. Ramp to **~230 V** measured primary (often **~246 V** at dial ~225).

| Check | DMM | Probes | Target | Value |
|-------|-----|--------|--------|-------|
| OUT+ | DC V | OUT+ → GND | +15.0 V | |
| OUT− | DC V | OUT− → GND | −15.0 V | |
| CCS + | DC mV | TP_VIN+ → TP_CCS+ | abs(mV) reasonable | |
| CCS − | DC mV | TP_VIN− → TP_CCS− | abs(mV) reasonable | |
| Shunt + | DC mV | TP_OUT+ → TP_SHUNT+ | 50–60 mV | |
| Shunt − | DC mV | TP_OUT− → TP_SHUNT− | 50–60 mV | |

Adjust **VR2A/B** for voltage; **VR1A/B** for CCS/shunt (Leon step 10). Re-check **±15 V** after each **VR1** tweak.

**VR2 Ω at 15 V (optional):** VR2A ___ Ω · VR2B ___ Ω

- [x] **Phase 8 PASS** — **2026-11-05:** **±15.0 V** · shunt **50 mV** each half after **VR1A/B** · **VR2** unchanged

---

## Paste template (for Cursor / BUILD-LOG)

```
Date:
Phase: 6 / 7 / 8
Primary AC V (dial ~):
CCS mV:
TP_VIN± vs GND V:
OUT± vs GND V:
Shunt mV:
VR touched:
PASS/FAIL:
```

After Phase 8 PASS: copy tables into [BUILD-LOG.md](BUILD-LOG.md), update [HANDOFF.md](../HANDOFF.md), tick checklist **Session sign-off**.
