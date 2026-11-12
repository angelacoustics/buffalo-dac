# Placid HD-BP — fault analysis (asymmetric halves, post-repair)

**Up:** [`README.md`](README.md) · [BUILD-LOG](BUILD-LOG.md) · **[Bench Session 4](PLACID-BENCH-SESSION-4.md)** · [Pre-variac checklist](PLACID-PRE-VARIAC-CHECKLIST.md) · [Handoff](../HANDOFF.md)

**Last updated:** 2026-10-29  
**Status:** Session 4 **§3.2f** differential debug — **all four LT1034 proven good**; half **B** CCS **0** @ bench **−** inj. **Schematic:** [Leon guide p13](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf). No variac until **§3.2d PASS**.

---

## Executive summary

After the **2026-10-20** repair (new **R1/R2** ×4 at **1.1 Ω**, TO-220 refit **A→QP1**, **B→QP2**, **C→QN1**, **D→QN2**), Phases **1–5** passed. Phases **6** and **7** show **two independent faults**, not a single “asymmetric” mystery:

| Half | Symptom | Working theory |
|------|---------|----------------|
| **A (+)** | CCS **~324–363 mA** (plateau with primary); **OUT+ ~ +2.0 V**; **VR2A** has no effect | **Voltage loop railed** — shunt saturated; CCS path largely OK (**R1A** cool) |
| **B (−)** | **CCS ~0** on variac **and** bench **−** inj (**VIN− −20 V OK**) | **CCS/reference chain** — **not** proven dead **LT1034** (borrow test **2026-10-29**) |

**Half A @ bench (2026-10-28/29):** **Stage 2 PASS** — **OUT+ ~7.45 V**, **CCS ~50 mA**, **VR2A** works. Variac **OUT+ ~+2 V** story is **pre-bench** / **QP4** swap era — treat bench as truth for **+** loop health.

**Half B has never run** in any session. **A**’s root cause was **wrong TO-92 type** (**QP4**); **B** got **QN4/QP4** swap **2026-10-28** but **QN4** was **never diode-tested** and had lived in the **wrong** footprint through the burn. **Prioritize build/rework defects** over “burn killed **REF*B**.”

**Do not** treat **363 mV** CCS alone as “runaway” — see [Abort criteria](#abort-criteria-corrected) and [BUILD-LOG](BUILD-LOG.md).

**Next bench work:** [PLACID-BENCH-SESSION-4.md §3.2f](PLACID-BENCH-SESSION-4.md) **R0** (schematic **p13**) → **R1** (**QN4** + A/B pin map) → **R4** loop split. Prior debug was **schematic-blind** — use Leon **p4/p12/p13** before more swaps.

---

## Original burn event (2026-10-17)

### What failed

- First mains on new **28013**: variac to **230 V**, **OUT** unloaded.
- **R1A, R2A, R1B, R2B** (all **1 Ω** sense resistors) burned on **both** halves.

**R1** = CCS sense (**TP_VIN** ↔ **TP_CCS**). **R2** = shunt sense (**TP_OUT** ↔ **TP_SHUNT**). Both burning on both halves means **very high current** in the CCS and shunt paths simultaneously.

### Mechanism: MJF122 / MJF127 swap (QN vs QP)

**MJF122** (NPN) and **MJF127** (PNP) share **B-C-E pinout** and fit either footprint. Board rule: **QN = NPN (MJF122)**, **QP = PNP (MJF127)**.

If **MJF122** is installed in a **QP** slot (or **MJF127** in **QN**), the internal **body diode** can present a **low-resistance path** from the rectified rail toward the output node. Current is limited mainly by **R1/R2 (1 Ω)** and transformer impedance — **tens of amperes** are plausible. That explains **all four** sense resistors failing together.

**Post-removal:** All four TO-220s **passed** diode suite; refit **2026-10-20** with correct mapping. Diode tests do **not** prove hFE, leakage, or saturation under load — see [Clear / condemn](#clear-or-condemn-by-evidence).

### Collateral from the burn (why REF / op-amp matter now)

During the fault, the output node and feedback network were driven far beyond the **±15 V** trim target (~**+21 V** unregulated per half is normal at idle, but runaway current and wrong transistor topology stress **LT1034**, **OPA209**, dividers, and **VR2** nodes).

Phase **3** collateral (2026-10-20) was **visual** on **IC1/IC2** and **REF** — **not** powered reference or loop measurements. Half **A**’s “**VR2A dead**” pattern matches **reference or feedback failure** on that half more than a repeat MJF swap ( **R1A** cool at **~360 mA**).

**Bridges A1A/A1B** saw extreme current. Four-diode-drop tests catch shorts/opens but **not** a weak leg. **50 Hz** ripple on **TP_VIN−** (vs **100 Hz**) under transformer power implicates **half-wave** rectification → condemn **A1B** or solder on that bridge.

---

## Logged symptoms (post-repair)

### Half A (+), S1 only (Red/Yellow)

| Primary (approx) | TP_VIN+ → TP_CCS+ | ≈ CCS |
|------------------|-------------------|-------|
| dial ~50 | 0.032 V | ~32 mA |
| ~100 | 0.324 V | ~324 mA |
| ~150 | 0.351 V | ~351 mA |
| ~220 (**238.5 V** AC) | 0.363 V | ~363 mA |

- **TP_VIN+** vs GND: **+20.8 V** (2026-10-21) — consistent with + rectifier up.
- **OUT+** vs GND: **+2.0 V** — **not** trimmed; regulator “up” but wrong.
- **VR2A** swept to **~0 Ω** (outer pads): **OUT+ unchanged**.
- **VR1A** increases CCS — stopped per runbook (trim **VR1** after **VR2** per Leon).
- **Thermal:** **QN1** (right half, **MJF122** in **QN1**) heatsink hot ~10 s hold; **R1A** cool.

**Restore before next power-on:** **VR2A** → **0.9–1.1 kΩ** (was left near **0 Ω**).

### Half B (−), S2 only (Blue/Grey)

- CCS **~0** at **~246 V** primary (2026-10-21) and **~150 V** (2026-10-22).
- **TP_VIN−** DC, **OUT−** not logged on 2026-10-22.
- 2026-10-21: **TP_VIN+ +21.5 V** with “S2 only” — **inconsistent** with silk (**S2** = **−** half); likely **probe/pad** error (e.g. measuring **TP_VIN−** with reversed sign → reads **+21.5 V**). Confirm **across C1B (+ to −)** and **TP_VIN−** vs **TP_GND1** (expect **negative**).

---

## Power and thermal arithmetic (half A)

At **OUT+ = +2.0 V**, **TP_VIN+ ≈ +20.8 V**, **I_CCS ≈ 363 mA**:

| Element | Approx power |
|---------|----------------|
| **CCS pass** (MJF in CCS path) | **(20.8 − 2.0) × 0.363 ≈ 6.8 W** |
| **Shunt pass** (if shunt carries ~363 mA) | **2.0 × 0.363 ≈ 0.7 W** |

So if **OUT+** was truly **+2 V** during the **363 mA** ramp, the **CCS** device should be **much hotter** than the **shunt** device.

**QN1** is **MJF122** on the **right** half — in a Placid half, **QN1** is in the **shunt** leg, not the CCS leg. **QN1 hot** with **OUT+ = 2 V** is **consistent** with the **shunt** carrying current. **R1A cool** is consistent with **363 mA** in **1.1 Ω** (**P ≈ 0.15 W**).

If instead the **CCS** device (typically **QP** side on + half) were the hot one, re-check **OUT+** and **TP_OUT+ ↔ TP_SHUNT+** in the **same** session — the loop may not have been at **+2 V** during the ramp.

### OUT+ ≈ 2 V interpretation

**~2 V** at **OUT+** with heavy shunt current matches **shunt saturated**: **V_OUT ≈ Vce(sat) + I × R2**. **MJF122** **Vce(sat)** at **~0.36 A** is on the order of **1–2 V**; plus **~0.36 V** across **R2A** → **~2 V** total.

The error amplifier is commanding **minimum** output voltage; **VR2A** has **no authority** until the loop is **not** pinned at the shunt end-stop.

### Why VR2A “should” move OUT (divider sanity)

Leon notes **~402 Ω** on **VR2** at **±15 V** (from **~1 kΩ** preset). With a **~2.5 V** reference and a **2 kΩ** fixed leg, **OUT ≈ Vref × (R_fixed + R_VR2) / R_VR2** → **~15 V** at **~402 Ω**. At **VR2 = 1 kΩ**, expect **OUT** well above **2 V** (order **~4.5–7.5 V** depending on exact divider). Turning **VR2** toward **0 Ω** demands **higher** **OUT+**; if **OUT+** stays at **+2 V** while **CCS** stays **~363 mA**, the **feedback path is not controlling the shunt**.

**Critical missing measurement:** **TP_OUT+ ↔ TP_SHUNT+** (DC mV) at the same time as **OUT+** and **CCS**.

| Shunt mV | Meaning |
|----------|---------|
| **≈ CCS mV** (~360 mV) | Shunt transistor carries the CCS current → loop railed, feedback/reference/divider/amp |
| **≈ 0** | **363 mA** not through shunt sense → **~2 V / 0.363 A ≈ 5.5 Ω** fault load on **OUT+** node |

---

## Hypothesis set

### Half A (+) — voltage loop

1. **LT1034** (**REF1A/REF2A**) or bias network damaged — reference near **0 V** on A, OK on B.
2. **IC1 (OPA209)** input damaged or output railed; inputs may still “match” if both inputs are dragged wrong.
3. **Open or wrong node on VR2A / divider** — footprint bridge, cracked trace from burn, cold joint.
4. **Shunt driver chain** (small **BC** transistors, **QN1**) — less likely if shunt mV ≈ CCS mV and only voltage is wrong.
5. **Fault load on OUT+** (damaged **C2A/C3A/C8A**, solder bridge) — if shunt mV ≈ 0.

### Half B (−) — CCS / rail *(2026-10-29 update)*

**Bench proved:** **−21 V** injection OK · **CCS 0** @ all **VR1B** · **TP_VREF− = 0** (pass target is **~−2.5 V**, not **+2.5 V**) · **REF1B** pin-1 node **−13.7 V** **unchanged** with **two different** LT1034 → device **out of circuit** (joint/orientation/feed), **not** condemn chip.

**Ranked suspects (test before ordering):**

1. **QN4** — **no diode log**; ex-**QP4** wrong-slot survivor; fresh joints on **− B** driver chain.
2. **REF1B** pads / feed resistor / orientation — **§3.2f R1** pin map vs **A** twin.
3. **QP2** / **R1B** — **QP2** mid→**TP_VIN−** **3.9 mΩ** vs **QN2** **1.1 Ω** (re-measure).
4. **R3B/R5B/R6B/R8B/R10B/R11B** vs **A** — **§3.2f R2**.
5. **IC2** / voltage loop — after **§3.2f R4** loop split shows shunt path alive.

**Deprioritized (unless R1–R4 fail):**

- **Dead LT1034 REF*B** — disproven by borrow + **old B @ A PASS**.
- **A1B / S2 / C1B** — bench **−** rail OK without transformer.
- **Probe-only** — Stage **3** sign gate **PASS** on retest.

**Legacy variac notes:** **CCS ~0** @ **S2** only; **TP_VIN+ +21.5 V** “S2 only” likely probe error — confirm **TP_VIN−** negative vs **GND**.

---

## Decision tree (half A, powered)

```mermaid
flowchart TD
  start["Half A powered, I_CCS known"] --> shunt{"TP_OUT+ to TP_SHUNT+"}
  shunt -->|"approx equals I_CCS"| railed["Loop railed, shunt saturated"]
  shunt -->|"approx 0"| fault["Fault load on OUT+ approx 5.5 ohm"]
  railed --> ref{"LT1034 on A vs B"}
  ref -->|"A bad, B OK"| condemnRef["Condemn REF1A/REF2A or bias R"]
  ref -->|"both OK"| amp{"IC1 in+ in- out"}
  amp -->|"large input error"| openFb["VR2A pads, divider, continuity"]
  amp -->|"inputs equal, out railed"| condemnAmp["IC1 or shunt driver"]
  fault --> isolate["OUT+ to GND ohm, lift C2A C3A C8A"]
```

Full step-by-step: [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md).

---

## Abort criteria (corrected)

**Retire** the single rule **|TP_VIN ↔ TP_CCS| > 300 mV ⇒ abort** for trim bring-up.

Mercury idle target is **~200 mA**/rail plus **~50–60 mA** shunt → **~260 mA** CCS is **normal** after trim. **363 mA** at **VR1** preset is **high but plateaued** (324 → 363 mA from dial 100 → 220), not a runaway climb.

**Stop (variac 0, mains off) if any of:**

1. **CCS rises continuously** with primary voltage (no plateau) at a fixed **VR1** setting.
2. **|TP_VIN ↔ TP_CCS| > ~500 mV** (0.5 V) **and** climbing, or accompanied by **R1/R2** hot/smoke.
3. Any part **too hot to hold**, smoke, smell, arc, or **OUT** runaway (e.g. **OUT+** shoots toward **TP_VIN+** uncontrolled).

**Not** an abort by itself: **~7 W** on one pass transistor while **OUT** is railed low at high **CCS** — expected until **VR2** trim works.

Details in [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) abort card.

---

## Clear or condemn by evidence

Replace parts only when a **named test** fails. Differential **A vs B** at the same node localises the fault.

| Part | Clear if | Condemn if |
|------|----------|------------|
| **MJF122 / MJF127** (×4) | Out-of-circuit **hFE** + live switch test OK | Low hFE, **C-E** leakage, won’t saturate |
| **LT1034** (×4) | Powered **|V across device| ~2.5 V**; **TP_VREF±** sign-correct vs GND | **|V across| ≪ 2.5 V** on one half **and** feed proven (**§3.2f R1/R2**) — **not** **TP_VREF− = 0** alone |
| **KBP201G** **A1A/A1B** | **100 Hz** ripple on rail; 4 diode drops | **50 Hz** ripple; missing diode drop |
| **BC550B / BC560B** | Type + rotation match silk; tester OK | Wrong type, wrong rotation, tester fail |
| **C1A / C1B** | No bulge; **Ω** climbs when charging | Vent/bulge; stuck low **Ω** |
| **C2/C3/C8** (fault half) | Lifting doesn’t change **OUT** fault | Lift clears low **OUT**–**GND** **Ω** |
| **VR2A/B** | Monotonic **Ω**; no bridge on pads | Open wiper; solder bridge on footprint |
| **IC1 / IC2 (OPA209)** | Ref + divider OK; amp behaves | Only after upstream cleared; SMD rework or TPA |

### Order list

**Order anytime (cheap spares):** **1 Ω 2 W** (×4), **BC550B** / **BC560B**, **KBP201G**, **47 µF** low-ESR, **2 kΩ** trimmers, **MJF122G** / **MJF127G**, **LT1034IZ-2.5** (optional spares — **not** required for current **B** fault).

**Order on condemn verdict:** **15 000 µF** **C1**, **OPA209** or board-level repair from TPA. **LT1034** only after **§3.2f** feed proof.

---

## References

| Document | Role |
|----------|------|
| [BUILD-LOG.md](BUILD-LOG.md) | Repair history, variac tables |
| [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) | Off-mains debug runbook |
| [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) | Phases 1–8, abort card |
| [PLACID-HD-BP-ASSEMBLY.md](PLACID-HD-BP-ASSEMBLY.md) §2.2, §8 | QN/QP, troubleshooting |
| [docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md) | TO-220 diode + Task 4 |
