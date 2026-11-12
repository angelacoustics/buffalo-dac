# Placid HD-BP — pre-variac check runbook

**Use this at the bench.** Tick boxes and fill tables as you go. Do not apply mains until **Phases 1–5** pass.

**Related:** [BUILD-LOG](BUILD-LOG.md) · [PLACID-HD-BP-ASSEMBLY §6](PLACID-HD-BP-ASSEMBLY.md) · [LEON-FIRST-USE-MEASURING](LEON-FIRST-USE-MEASURING.md) · [refit/variac plan](../docs/superpowers/plans/2026-10-17-placid-refit-variac-bringup.md)

**Scope:** **28013** primary via **isolated variac**; **OUT unloaded** (no Mercury). **18011** secondaries **not** on Placid.

**Naming:** Sense parts are **1 Ω** (**R1A/R1B/R2A/R2B**). **~1 kΩ** is **VR2** on the **outer VR pads** only.

### **S1 / S2 — PCB silk (photos 04 / 10 / 11)**

Top row **left → right:** **S2A/S2B** (above **C1B**, left) · **S1A/S1B** (above **C1A**, right).

| Pads | Rail / half | **28013** wires | Board | Cap | Test points / trimmers |
|------|-------------|-----------------|-------|-----|------------------------|
| **S1A / S1B** | **+** (**A**) | **Red + Yellow** | **Right** | **C1A** | **TP_VIN+**, **TP_OUT+**, **VR1A**, **VR2A** |
| **S2A / S2B** | **−** (**B**) | **Blue + Grey** | **Left** | **C1B** | **TP_VIN-**, **TP_OUT-**, **VR1B**, **VR2B** |

**Confirm:** one pair only → **`TP_VIN±` on that half** ~**±21 V** vs **TP_GND1**. **2026-10-21** logged **TP_VIN+ +21.5 V** with **Blue/Grey → S2** — that does **not** match silk (**S2** = **−**); re-check which pads had Blue/Grey and log **TP_VIN−** on repeat.

**Phase 6 (−):** only **Blue/Grey → S2**. **Phase 7 (+):** only **Red/Yellow → S1**.

---

## Abort card (keep visible)

```
STOP → variac 0 → mains off
  • CCS keeps RISING with primary (no plateau) at fixed VR1
  • |TP_VIN ↔ TP_CCS| > ~500 mV AND still climbing, or R1/R2 hot/smoke
  • Any part too hot to hold, bulb full bright, smoke / smell / arc
  • OUT runaway (e.g. OUT+ toward TP_VIN+ uncontrolled)
```

**Not an abort by itself:** **~300–400 mV** CCS with **plateau** vs variac step (design + trim can be **~260 mA** loaded later). **~7 W** on one pass device while **OUT** is railed low is **expected** until **VR2** trim works — see [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md).

**Leon:** **TP_VIN ↔ TP_CCS** and **TP_OUT ↔ TP_SHUNT** — **mV = mA** (all **DC** on those test points).

### DMM range & probe cheat sheet (Phases 5–8)

**Convention (use every session):**

| Probe | Use for |
|-------|---------|
| **Red** | “Higher” or “rail” side — **TP_VIN±**, **TP_OUT±**, **OUT +/−** screw, cap **+** |
| **Black** | Reference — **TP_CCS±**, **TP_SHUNT±**, **TP_GND1**, **OUT GND**, cap **−** |

**Differential (CCS & shunt):** Leon allows **either** orientation on the pair; keep **red/black on the same pads** all day so the sign is consistent. For **abort** and **mV = mA**, use **|reading|** (e.g. **−120 mV** counts as **120 mA**).

| What you measure | DMM mode | **Red** probe | **Black** probe | Notes |
|------------------|----------|---------------|-----------------|-------|
| **CCS** (+ half A) | **DC mV** | **TP_VIN+** | **TP_CCS+** | Phase **7** ramp; Phase **8** **VR1A** |
| **CCS** (− half B) | **DC mV** | **TP_VIN-** | **TP_CCS-** | Phase **6** ramp; Phase **8** **VR1B** |
| **Shunt** (+ half) | **DC mV** | **TP_OUT+** | **TP_SHUNT+** | Phase **8** / Leon step 10; **|mV| = mA** |
| **Shunt** (− half) | **DC mV** | **TP_OUT-** | **TP_SHUNT-** | Same |
| **Unregulated rail** | **DC V** | **TP_VIN+** or **TP_VIN-** | **TP_GND1** or **OUT GND** | Expect **+** rail **+20…+23 V**, **−** rail **−20…−23 V** |
| **Regulated OUT** | **DC V** | **OUT +** or **OUT −** screw (or **TP_OUT±**) | **OUT GND** or **TP_GND1** | Phase **8** **VR2** → **±15.0 V** |
| **C1A / C1B** safe? | **DC V** | Cap **+** (silk **+**) | Cap **−** | Power off; **< 1 V** before work |
| **28013 primary V** | **AC V** | Either white | Other white | Log **DMM** V, not only variac dial |
| **28013 secondary** (Phase 3) | **AC V** | Either wire of pair | Other wire of **same** pair | No load |
| **28013 primary I** (optional) | **AC A** / clamp | **In series** on one white, or clamp one lead | — | Mains path only |

**Do not** use **AC** on **TP_VIN**, **TP_CCS**, **OUT**, or **TP_SHUNT** for bring-up — those readings are **DC**. AC on the board secondaries at **S1/S2** is expected before the bridge; you are not required to measure AC on the PCB during half-bring-up.

---

## Phase 1 — R1/R2 and pads (power off)

- [ ] **C1A/C1B** each **< 1 V** DC (if caps were ever charged)
- [x] Desolder burnt **R1A, R2A, R1B, R2B**; clean pads — no bridges
- [x] Inspect R1/R2 pads/traces — no lifting; wire link if needed
- [x] DMM each new resistor **before** install: **~0.9–1.1 Ω**, **≥ 1 W**
- [x] Installed in **R1A, R2A, R1B, R2B**; bodies **~2–3 mm** off PCB

| Designator | Measured Ω (pre-solder) | Installed |
|------------|-------------------------|-----------|
| R1A | **1.1** | ☑ |
| R2A | **1.1** | ☑ |
| R1B | **1.1** | ☑ |
| R2B | **1.1** | ☑ |

**Logged 2026-10-20:** all four within **0.9–1.1 Ω** (carbon tolerance). On the bench, **mV ≈ mA** is slightly high vs true current: **I (mA) ≈ mV ÷ 1.1** if you want exact mA. Use the **abort card** above (plateau / **~500 mV** climbing / temperature), not a fixed **300 mV** stop during trim bring-up.

---

## Phase 2 — TO-220 refit (power off)

Confirm **all four** (not only one device):

| Bag | Part | Footprint | Body print OK? | Bolt then solder? |
|-----|------|-----------|----------------|-------------------|
| A | MJF127 PNP | **QP1** | ☑ | ☑ |
| B | MJF127 PNP | **QP2** | ☑ | ☑ |
| C | MJF122 NPN | **QN1** | ☑ | ☑ |
| D | MJF122 NPN | **QN2** | ☑ | ☑ |

- [x] Thin thermal paste on all four
- [x] Heatsinks not shorting traces; leads routed cleanly

**Logged 2026-10-20:** **A→QP1**, **B→QP2**, **C→QN1**, **D→QN2** (correct **QP = PNP**, **QN = NPN**).

Diode tests on removed parts: all **PASS** ([test plan](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md)).

---

## Phase 3 — Collateral checks (power off)

- [x] **BC550B** — diode B–E, B–C (~0.6–0.7 V one way); no shorts *(2026-10-20)*
- [x] **BC560B** — same *(2026-10-20)*
- [ ] **TO-92 type + rotation** — **BC550B** only in **QN**, **BC560B** only in **QP**; flat face vs silk; **QN3+QN5** / **QP3+QP5** coupled — **not done at Phase 3**; required in [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) before condemning half B CCS
- [x] **A1A / A1B** — four diode drops each; no +/− short *(2026-10-20)*
- [x] **IC1/IC2** (OPA209), **REF1/REF2** (LT1034) — visual, no burn marks *(2026-10-20)*
- [x] **VR1A/B, VR2A/B** — smooth rotation; ~2 kΩ end-to-end *(2026-10-20)*
- [x] **QN3+QN5**, **QP3+QP5** — thermally coupled (assembly §4.4) *(2026-10-20)*
- [x] **C1A/C1B** — polarity **+** correct; discharged *(2026-10-20, §3.1)*
- [x] **28013** (disconnected from board): Blue–Grey low Ω; Red–Yellow low Ω; **OL** between pairs *(2026-10-20)*

| Footprint | Pad/trace OK? |
|-----------|---------------|
| QP1 | ☑ |
| QP2 | ☑ |
| QN1 | ☑ |
| QN2 | ☑ |

- [x] **§3.9** — QP1–QN2 pad/solder visual *(2026-10-20)*

---

## Phase 4 — VR presets (power off, transformer disconnected)

Measure **outer two pads** of each VR footprint:

| Trimmer | Target | Measured |
|---------|--------|----------|
| VR1A | ~500 Ω | OK *(2026-10-20)* |
| VR1B | ~500 Ω | OK *(2026-10-20)* |
| VR2A | ~1 kΩ | OK *(2026-10-20)* |
| VR2B | ~1 kΩ | OK *(2026-10-20)* |

- [x] VR2 not ~10 kΩ (adjust Voltage trimmers to **0.9–1.1 kΩ**, re-check VR1) *(2026-10-20)*

---

## Phase 5 — Wiring sanity (before variac)

- [ ] **OUT** — nothing connected
- [x] **18011** — **not** on Placid (feeds **Centaur** only; bench **5.00 V** OK — see [centaur BUILD-LOG](../centaur-build/BUILD-LOG.md)) *(2026-10-20)*
- [ ] **28013** when both on: **Red/Yellow → S1** (+); **Blue/Grey → S2** (−) — [ASSEMBLY §5.1](PLACID-HD-BP-ASSEMBLY.md)
- [ ] **40–60 W** bulb in series with variac **hot** **or** **AC** current monitor on **28013** primary (DMM **A~** in series, or clamp) — does **not** replace **DC mV** on **TP_VIN ↔ TP_CCS**
- [ ] Variac at **0 V** before connect

### 28013 open-secondary check (before Phase 6 on board)

Log **DMM AC V** on the primary (not only variac dial). Secondaries **no load**, not on Placid pads (or only probing at trafo).

| Date | Variac dial (~) | **Primary DMM (AC V)** | Secondary **Blue–Grey** (AC V) | Secondary **Red–Yellow** (AC V) | Notes |
|------|-----------------|------------------------|--------------------------------|---------------------------------|-------|
| **2026-10-21** | ~225 | **246** | **~17** | **~17** | House/variac high vs nominal 230 V; OK for bring-up — log **measured** primary at each Phase 6 step |

---

## Session 0 — Before mains (Phases 6–8 continuation)

**Bench sheet:** [PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md) · **Off-mains history:** [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) · **Variac tables:** [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) · **Then variac:** Phase **7** (+ trim) → Phase **6** (−) → **Phase 8** (both).

Power off, variac **0**.

- [ ] **C1A** / **C1B** each **< 1 V** DC
- [ ] **OUT** unloaded · **18011** not on Placid
- [ ] Wiring matches active phase — compare [`photos/11-placid-28013-wiring.jpg`](photos/11-placid-28013-wiring.jpg)
- [ ] **Phase 7:** only **Red/Yellow → S1**; **Blue/Grey** taped off **S2**
- [ ] **Phase 8 (optional):** **40–60 W** bulb in variac hot for first full-voltage minute

---

## Phase 6 — **− half only** (Blue/Grey → **S2**, left / **C1B**)

- [x] **Only** **Blue + Grey** → **S2A + S2B** (**−** half — **TP_VIN-**, **VR1B**, **VR2B**) *(2026-10-21)*
- [x] **Red/Yellow** taped — **not** on **S1** *(2026-10-21)*

**Main meter (required):** **DC mV** — red **TP_VIN-**, black **TP_CCS-** (half **B**; probe table above). Use **abort card** (plateau / **~500 mV** climbing / hot parts).

**Optional:** **AC A** on **28013** primary (if no bulb) — **no dim-bulb** this session; variac + DMM only.

| Primary **DMM AC V** (variac dial ~) | **DC mV** TP_VIN- ↔ TP_CCS- | Primary I | Notes |
|--------------------------------------|------------------------------|-----------|-------|
| 0 | — | off | |
| **~50** | **~0** | — | no abort |
| **~100** | **~0** | — | same |
| **~150** | **~0** | — | same |
| **~246** (~225 dial) | **~0** | — | **Trafo hum**; caps charged — bled with **DMM** after test |

*2026-10-21 session:* also logged **TP_VIN+ +21.5 V** and **OUT+ 0 V** — with silk **S2 = −**, expect **TP_VIN− ~ −21 V** and **OUT −** activity, not **OUT+**. Re-log **TP_VIN−** / **OUT −**; confirm Blue/Grey on pads above **left** half (**C1B**).

At **~246 V primary** (dial ~225):

| Measurement | DMM | Value | Notes |
|-------------|-----|-------|-------|
| **TP_VIN-** vs **TP_GND1** | **DC V** | *(re-measure)* | Target ~**−20…−23 V** |
| **TP_VIN+** vs **TP_GND1** | **DC V** | **+21.5 V** *(logged)* | If **S2-only**, should be ~**0** — verify pad wiring |
| **TP_VIN-** ↔ **TP_CCS-** | **DC mV** | **~0** | Raise **VR1B** slowly if OUT dead |
| **OUT −** / **TP_OUT-** vs **GND** | **DC V** | *(not logged)* | Trim **VR2B** toward **−15.0 V** when CCS up |
| **TP_OUT-** ↔ **TP_SHUNT-** | **DC mV** | **~0** | |

### Phase 6 finish (still Blue/Grey → S2 only)

Same **one DMM / one job** pattern as Phase 7 trim table:

| Step | DMM mode | **Red** | **Black** | Action |
|------|----------|---------|-----------|--------|
| **A** | **DC mV** | **TP_VIN-** | **TP_CCS-** | **abs(mV)**; abort per card |
| **B** | **DC V** | **OUT −** or **TP_OUT-** | **GND** | **VR2B** (left) → **−15.0 V** |
| **C** | **DC mV** | **TP_VIN-** | **TP_CCS-** | **VR1B** if **OUT −** low, then **B** |

1. Power off, variac **0**, **C1A/C1B < 1 V** before rewiring.
2. At **~246 V** primary (log **DMM AC** on whites): confirm **TP_VIN− ~ −21 V** vs **TP_GND1**.
3. **S2-only sanity:** **TP_VIN+** vs **TP_GND1** must be **~0 V**. **+21 V** here means wires on **S1** or probes on **+** TPs — fix before trim.

**Re-run after Phase 7 PASS** if you have not already logged **TP_VIN−**, **OUT −**, and **VR2B** trim on a confirmed **S2** wiring session.

- [ ] **− half PASS** — CCS stable (trim target **~50–60 mA** shunt later); **TP_VIN− ~ −21 V**; **OUT −** near **−15 V**

---

## Phase 7 — **+ half only** (Red/Yellow → **S1**, right / **C1A**)

**Power off**, variac **0**, caps **< 1 V**.

- [x] **Blue/Grey** disconnected from **S2** (taped) *(2026-10-21 Phase 7)*
- [x] **Only** **Red + Yellow** → **S1A + S1B** (**+** half — **TP_VIN+**, **VR1A**, **VR2A**) *(2026-10-21)*

**Main meter (required):** **DC mV** — red **TP_VIN+**, black **TP_CCS+** (half **A**; probe table above). Use **abort card**.

| Primary **DMM AC V** (variac dial ~) | **TP_VIN+ → TP_CCS+** (builder log) | **≈ mV** (if DC V range) | Notes |
|--------------------------------------|--------------------------------------|---------------------------|-------|
| 0 | — | off | |
| **~50** | **0.01 V** *(2026-10-21)* · **0.032 V** *(2026-10-22)* | **~10–32 mV** | OK — no runaway |
| **~100** | **0.324 V** *(2026-10-22)* | **~324 mV** | **Confirmed DC V range** — ~300 mA CCS |
| **~150** | **0.351 V** *(2026-10-22)* | **~351 mV** | Plateau — not climbing like burn fault |
| **~220** | **0.363 V** *(2026-10-22)* | **~363 mV** | Primary DMM **238.5 V AC**; slightly above abort guide |

*2026-10-22:* **0.3** readings from 2026-10-21 were **volts** (~**300 mA** CCS), not millivolts. At dial ~220, CCS **363 mV** — monitor **R1A** / + heatsink; if stable and cool, proceed to **OUT+** / **VR2A** trim.

At **~220** variac dial (primary **238.5 V AC** on 2026-10-22):

| Measurement | DMM | Value |
|-------------|-----|-------|
| **TP_VIN+** vs **TP_GND1** | **DC V** | **+20.8 V** *(2026-10-21)* — OK (+ half rectifier **S1**) |
| **OUT +** vs **GND** | **DC V** | **+2.0 V** *(2026-10-21 @ ~220 dial)* — regulator **up**, not trimmed |

### Phase 7 — trim **OUT +** to **+15.0 V** (one DMM, **OUT** still unloaded)

Use **one measurement at a time** — move probes when you change what you watch.

| Step | Goal | DMM mode | **Red** | **Black** | Action |
|------|------|----------|---------|-----------|--------|
| **A** | CCS safety | **DC mV** | **TP_VIN+** | **TP_CCS+** | Note **abs(mV)**; abort per card (runaway / hot R1). Before/after trimmer moves. |
| **B** | **OUT +** voltage | **DC V** | **OUT +** or **TP_OUT+** | **OUT GND** or **TP_GND1** | Slowly adjust **VR2A** (Voltage, **right**) toward **+15.0 V**. |
| **C** | If **OUT +** stuck low | **DC mV** | **TP_VIN+** | **TP_CCS+** | Small increase **VR1A** (Current, **right**), then repeat **B**. |

Do **not** max trimmers. After **OUT + ≈ +15.0 V**, optional **A** to log CCS mV.

**Diagnostic at ~220 dial** (log on **DC mV** for CCS and shunt):

| Reading | DMM | Red | Black |
|---------|-----|-----|-------|
| CCS | **DC mV** | TP_VIN+ | TP_CCS+ |
| Shunt | **DC mV** | TP_OUT+ | TP_SHUNT+ |
| OUT | **DC V** | OUT+ or TP_OUT+ | GND |

**If OUT + stuck ~2 V:**

| CCS (mV) | Shunt (mV) | + heatsink warm? | Action |
|----------|------------|------------------|--------|
| **< ~50** | ~0 | No | **VR1A** up in small steps, then **VR2A** |
| **~250–300** | similar | Yes | **VR2A**; if no change → power off, inspect + shunt path (REF/OPA/MJF on A) |
| Rises with VR1A, OUT flat | ~0 | No | Power off → **A1A**, **C1A**, bridge polarity |

- [ ] **+ half PASS** — CCS stable at ramp; **TP_VIN+ ~ +21 V**; **OUT + ~ +15 V** — **partial** (ramp OK; **VR2A** ineffective — complete [Session 4](PLACID-BENCH-SESSION-4.md) first)

---

## Phase 8 — Both halves + Leon trim (no Mercury)

**Power off**, variac **0**.

- [ ] Both secondaries: **Red/Yellow → S1** (+); **Blue/Grey → S2** (−)
- [ ] Dim-bulb removed **or** kept for first full-voltage minute
- [ ] Variac **~230 V**, **OUT** unloaded

| Step | DMM | Probes (red → black) | Target | Done |
|------|-----|----------------------|--------|------|
| VR2A / VR2B | **DC V** | **OUT +** or **OUT −** → **GND** | **±15.0 V** | ☐ |
| VR1A / VR1B | **DC mV** | **TP_VIN+→TP_CCS+** / **TP_VIN-→TP_CCS-** | reasonable CCS; use **abs(mV)** | ☐ |
| Shunt (Leon 10) | **DC mV** | **TP_OUT+→TP_SHUNT+** / **TP_OUT-→TP_SHUNT-** | **50–60 mV** idle | ☐ |
| Mercury steps 7–10 | — | **later** | — |

**VR2 Ω at 15 V (optional record):** VR2A = ___ Ω · VR2B = ___ Ω (~402 Ω per Leon if fixed later)

---

## Phase 9 — Log updates

After Phase 8 stable **±15 V** no-load:

- [ ] Copy measurements from [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) into [BUILD-LOG](BUILD-LOG.md) variac section
- [ ] Update [HANDOFF](../HANDOFF.md) Placid snapshot and open checkboxes
- [ ] Fill **Session sign-off** table below

---

## If CCS runaway returns

Power off; re-check **TO-220** vs **QP/QN**, small transistor orientation, **REF** pins, **QN3/QN5** / **QP3/QP5** thermal pairs ([PLACID-HD-BP-ASSEMBLY](PLACID-HD-BP-ASSEMBLY.md) §4.4).

---

## Session sign-off

| Field | Value |
|-------|-------|
| Date | |
| Phases 1–5 complete? | ☐ |
| Phase 6 − half (S2, Blue/Grey) | ☐ PASS / ☐ FAIL |
| Phase 7 + half (S1, Red/Yellow) | ☐ PASS / ☐ FAIL |
| Phase 8 ±15 V no-load | ☐ PASS / ☐ FAIL |
