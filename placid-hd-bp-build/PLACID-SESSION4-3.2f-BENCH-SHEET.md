# Session 4 — §3.2f bench sheet (R1 → §3.2d)

**At iron:** [PLACID-SESSION4-3.2e-OPERATOR.md](PLACID-SESSION4-3.2e-OPERATOR.md) · **Log:** [BUILD-LOG.md §3.2f](BUILD-LOG.md) · **Schematic:** [Leon p13](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf)

**Safety:** **28013** off **S1/S2** · **OUT** unloaded · **C1A/C1B < 1 V** before/after solder · **no variac** until **§3.2d PASS**.

**Execution checklist**

| Step | Done | Paste to BUILD-LOG §3.2f |
|------|------|---------------------------|
| R0 schematic | ☑ | six lines logged |
| R1 pin map + QN4 | ☑ | REF OL→feed; QN4 OK; QP2 ~0.48 Ω |
| R2 resistors B vs A | ☐ **NEXT** | R2 table |
| R3 powered differential | ☑ **FAIL** | across REF **0.12 V** · CCS **0** · sign OK — re-run after R2 |
| R4 loop split *(if needed)* | ☐ | only after across-REF ~2.5 V |
| R5 one fix + retest | ☑ | REF1B reflow; spot **21.9 MΩ**; silk OK — may repeat after R2 |
| → then §3.2d PASS gate | ☐ | [SESSION-4 §3.2d](PLACID-BENCH-SESSION-4.md) |

---

## R1 — Power off (~45 min)

**DMM:** **Ω** for pin map (both polarities → log **lower**). **Diode** for **QN4**.

**LT1034 package** (numbering per [`photos/lt1034-z-package.png`](photos/lt1034-z-package.png)): **p2** = 2.5 V cathode · **p3** = anode · **p1** = 7 V pin. Measured 2026-11-04: **2.50 V across p2–p3** on A and **2.51 V** on B. The 2.5 V reference is **p2–p3**, not p1–p3. On **−B**, p3 sits on VIN−; on **+A**, p2 sits on VIN+ (mirror, correct).

**Anchors (per half):**

| Half | TP_VIN | TP_OUT | GND |
|------|--------|--------|-----|
| **A** | **TP_VIN+** | **TP_OUT+** / **OUT+** | **OUT GND** screw |
| **B** | **TP_VIN−** | **TP_OUT−** / **OUT−** | **OUT GND** screw |

For each **REF1A/B, REF2A/B**, measure pin **1, 2, 3** → three readings to **TP_VIN±**, **TP_OUT±**, **GND** (9 numbers per ref × 4 refs).

### QN4 — diode (BC550B NPN)

Identify **B / C / E** at **QN4** pads (TO-92 silk). DMM **diode** mode — **red** = DMM +, **black** = DMM −.

| Red | Black | Expect |
|-----|-------|--------|
| **B** | **E** | **~0.55–0.75 V** |
| **B** | **C** | **~0.55–0.75 V** |
| **E** | **B** | **OL** |
| **C** | **B** | **OL** |

**NPN Y/N** = steps 1–2 forward, 3–4 OL.

### QP2 / QN2 mid leg (re-measure)

**QP2** collector/mid → **TP_VIN−** (prior **3.9 mΩ** — probe **device leg**, not heatsink tab). **QN2** mid → **TP_VIN+** (prior **1.1 Ω**).

### R1 decision

| Result | Next |
|--------|------|
| **B** **OL** where **A** conducts | **R5** reflow that net → spot re-R1 |
| **REF1** pin **1** net ≠ **A** pin **1** net | Reorient **REF\*B** to **− B** silk → **R5** |
| **QN4** not NPN | Replace **QN4** **BC550B** → **R5** → **§3.2b** |
| All match **A** | **R2** |

```text
R1 — power-off pin map (both polarities, take lower; caps < 1 V)
  REF1A p1/p2/p3 → TP_VIN+ ___ / ___ / ___   TP_OUT+ ___ / ___ / ___   GND ___ / ___ / ___
  REF1B p1/p2/p3 → TP_VIN- ___ / ___ / ___   TP_OUT- ___ / ___ / ___   GND ___ / ___ / ___
  REF2A p1/p2/p3 → TP_VIN+ ___ / ___ / ___   TP_OUT+ ___ / ___ / ___   GND ___ / ___ / ___
  REF2B p1/p2/p3 → TP_VIN- ___ / ___ / ___   TP_OUT- ___ / ___ / ___   GND ___ / ___ / ___
  QN4 diode: B-E ___ V  B-C ___ V  E-B ___  C-B ___  → NPN Y/N
  QP2 mid → TP_VIN- ___ Ω   QN2 mid → TP_VIN+ ___ Ω
  Same-pin net A vs B for REF1 pin1: match Y/N
```

---

## R2 — Resistors B vs A (power off, ~20 min)

Both directions; log **lower**. Compare to **A** twin.

| B | Nominal | A twin | B → lower | A → lower | Match? |
|---|---------|--------|-----------|-----------|--------|
| R3B | 4.7 kΩ | R3A | | | |
| R5B | 2 kΩ | R5A | | | |
| R6B | 2 kΩ | R6A | | | |
| R8B | 470 Ω | R8A | | | |
| R10B | 470 Ω | R10A | | | |
| R11B | 470 Ω | R11A | | | |
| R12B | 2 kΩ | R12A | | | |
| R13B | 470 Ω | R13A | | | |
| R7B | 47 Ω | R7A | | | |

Outlier → **R5** rework that designator before **R3**.

---

## R3 — Powered differential (~20 min)

**− inj:** bench **+ → OUT GND** (or **TP_GND1**) · **− → TP_VIN−** · **20 V / 200 mA** · **VR1B ~75 Ω** · **VR2B ~1 kΩ** · DMM **black → OUT GND**. **Firm** supply **+** lead.

| # | Red | Black | Pass |
|---|-----|-------|------|
| 1 | **TP_VIN−** | **GND** | **−18…−22 V** |
| 2 | **REF1B** cathode pin | anode pin (**2 V**) | **\|V\| ~2.4–2.6 V** |
| 3 | **REF2B** cathode | anode | same |
| 4 | **TP_VREF−** | **GND** | **~−2.4…−2.6 V** |
| 5 | **TP_VIN−** | **TP_CCS−** (**400 mV**) | **> ~30 mV** → **§3.2d** |

**+ inj** (same session): bench **+ → TP_VIN+** · **− → OUT GND** · **VR1A ~70 Ω** · twin **REF1A/REF2A** across + **TP_VREF+**.

| Branch | Next |
|--------|------|
| **CCS > ~30 mV** | **§3.2d** (skip R4) |
| **\|V across REF\| OK**, **CCS 0** | **R4** |
| **\|V across REF\| ≪ 2.5 V** | **R1/R2** feed — **no** LT1034 order |

---

## R4 — Loop split (≤30 s, only if R3 CCS still 0)

**C2B/C3B/C8B ≥ 25 V**. **330 Ω 2 W**: **OUT− → TP_VIN−**. Same **−** injection. **Remove** resistor when done.

| **OUT−** vs GND | **VR2B** nudge | Verdict |
|-----------------|----------------|---------|
| **~−7.5 V**, moves | **Y** | Voltage loop OK → **one** CCS fault → **R5** |
| **~0** or **~−20 V**, dead | **N** | Finish **R1/R2** |

---

## R5 — One named fix

Reflow or replace **one** designator from **R1–R4**. Bleed caps. Re-run **R3** or **§3.2b** CCS @ **VR1B ~75 Ω**.

---

## §3.2d — Stage 3 PASS (after CCS > 0)

**− inj** as Stage 3. Fill BUILD-LOG **§3.2d** block. Restore **VR2B ~1 kΩ** after nudge test.

On **PASS:** assistant updates BUILD-LOG summary, SESSION-4 Stage 3 gate, HANDOFF → variac Phase **6** (**S2** only).
