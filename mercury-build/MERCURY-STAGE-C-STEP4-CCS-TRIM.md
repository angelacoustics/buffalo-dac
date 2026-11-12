# Mercury Stage C — Step 4: Placid CCS trim under load (dummy loads)

**Up:** [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) · [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) · [Leon steps 9–10](../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) · [Placid BUILD-LOG](../placid-hd-bp-build/BUILD-LOG.md) · [Mercury BUILD-LOG](BUILD-LOG.md) · [HANDOFF](../HANDOFF.md)

**When:** After Placid **Phase 8 PASS** (±15 V **no load**, shunt **~50 mV** per half) and **before** (or instead of blindly re-trying) full Mercury **±15** bring-up.

**This chassis:** **RESOLVED 2026-11-08** — **CCS 220 mA**, shunt **55 mV**, both Mercury **PWR** on. Keep for **re-trim** if rails collapse again after stack/**VD**/S/PDIF.

**Background (not authoritative):** [`../docs/chatgpt-placid-mercury-summary-2026-11-08.pdf`](../docs/chatgpt-placid-mercury-summary-2026-11-08.pdf) — first collapse in [BUILD-LOG.md](BUILD-LOG.md).

---

## Why this runbook exists

| Observation | Meaning |
|-------------|---------|
| Phase 8 trimmed **shunt** to **50 mA** with **no load** | CCS ≈ shunt + ~**16 mA** Placid internal ≈ **~65 mA** per rail |
| Mercury idle ≈ **~200 mA per rail** (~100 mA × 2 channels) | Load needs **more CCS** than no-load Phase 8 set |
| Rails **+2.79 V** / **−0.49 V** with Mercury (same at Placid and Mercury) | Classic **CCS too low** — not wire drop |
| Mercury **Ω** L/R similar, no dead short | **No** obvious Mercury assembly short; still rule out channel fault in Steps **C–D** |

**Leon target under Mercury load:** **±15 V** at **OUT**; shunt **50–60 mV** per half; CCS ≈ **load + shunt + ~16 mA internal** → order **~270 mA** CCS per rail for full stereo idle.

**Do not** confuse forum **500–600 mA** “supply sizing” with Mercury idle draw — use **measured** load in Steps **C–D** and dummy **L2** in Step **E**.

**VR1 on this board:** **Higher Ω on VR1A/VR1B → higher CCS** (opposite of generic “lower R = more current” intuition). Turn in **small** steps; **69 / 75 Ω** was correct for **no load**, not for Mercury.

---

## Dummy loads (5 W metal film — builder stock)

Apply **one load circuit per polarity** at Placid **OUT** screws (Mercury **disconnected** unless step says otherwise).

### **270 Ω only (your stock — use this)**

Wire **all paralleled bodies** at one node (twist/splice/bus wire), other end to **GND**. Same count on **+** rail and **−** rail.

| Id | Parts per rail | R_eq | I @ 15 V | P per resistor | CCS target after trim (incl. ~16 mA internal + 50 mA shunt) |
|----|----------------|------|----------|----------------|------------------------------------------------------------|
| **L1** | **1× 270 Ω** | 270 Ω | **56 mA** | **0.83 W** | **~120 mA** |
| **L1b** (optional) | **2× 270 Ω** // | 135 Ω | **111 mA** | **0.83 W** each | **~175 mA** — between one channel and full load |
| **L2** | **4× 270 Ω** // | **67.5 Ω** | **222 mA** | **0.83 W** each | **~290 mA** — matches full Mercury idle |

**Stock for L2:** **8× 270 Ω** (4 per rail). **L1** uses **2×** (one per rail).

**How to parallel:** For **L2**, tie **four** resistor leads together → **OUT +** (or **OUT −**); other four leads together → **GND**. Do **not** stack only two resistors and call it L2 — you need **four** per rail for ~200 mA.

### Alternate (if you find 220 Ω later)

| Id | Parts | I @ 15 V |
|----|-------|----------|
| **L1** | 1× **220 Ω** | **68 mA** |
| **L2** | 3× **220 Ω** // (**73 Ω**) | **205 mA** |

**Safety:** Resistors get **hot** at **L2** — off the wood, spaced, **≤ few minutes** per adjustment. **Power off** before moving loads or **VR1**.

---

## DMM rules (same as Leon)

- **CCS:** **TP_VIN±** to **TP_CCS±** — **mV = mA** sourced.
- **Shunt:** **TP_OUT±** to **TP_SHUNT±** — **mV = mA** shunted.
- **OUT voltage:** screw **OUT +/−** vs **OUT GND** (centre).
- **COM** → **OUT GND** or **TP_GND1** unless half-**B** sign check needs **red on TP_VIN−**.

Probe pairs **per half only** — do not mix **TP_VIN+** with **TP_CCS−**.

Detail: [LEON-FIRST-USE-MEASURING.md](../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md).

---

## Abort (every step)

Power off / variac **0** if any:

- **CCS** > **350 mV** either half while trimming
- **OUT** stops tracking **VR1** or sags when you **decrease** load
- **R1A/R1B**, TO-220, or dummy resistor **too hot to touch** quickly
- Smoke, smell, arcing, runaway **OUT**
- Mercury-only: disconnect **±15** first; leave Placid if fault is on Mercury

Historical note: **MJF122/127 swap** burned sense resistors — watch **R1** if CCS runaway ([BUILD-LOG](../placid-hd-bp-build/BUILD-LOG.md)).

---

## Direct commission (skip Steps C–E)

Use this **after Step B PASS** (you have **~130 mA** CCS and **~57 mV** shunt on **L1**) when you accept provisional **Mercury IV** idle figures and want **one** load trim, not per-channel dummy steps.

**Commissioning targets (provisional — not TPA spec):**

| Parameter | Target |
|-----------|--------|
| **OUT +** / **OUT −** | **+15.0 V** / **−15.0 V** |
| **CCS +** / **CCS −** | **~230 mA** each (*raise toward **~260–270 mA** if shunt cannot reach **50–60 mA** with both channels on*) |
| **Shunt +** / **Shunt −** | **~55 mA** (**50–60 mV**) |

**Arithmetic with both Mercury channels (~200 mA idle per rail):**  
`CCS ≈ 200 + 55 + 16 ≈ 270 mA`. If you hold **230 mA** CCS at full load, expect **shunt ~15–25 mA** unless actual idle is lower — **not wrong**, but not Leon’s **55 mA** headroom band. Prefer **±15 V + 55 mV shunt** over fixing CCS at **230** on paper.

### Gate R — raw DC input (before raising VR1 past L1)

**Power:** variac/mains as Phase 8 · **28013** only · load = what you will trim with next (**Mercury both** *or* **L2** **4× 270 Ω** // — same **~220 mA** class).

**Mercury off** quick check first (optional repeat at end with load):

| Measurement | Probes | Pass band |
|-------------|--------|-----------|
| **Reservoir +** | **TP_VIN+** vs **OUT GND** | **+18 … +24 V** DC |
| **Reservoir −** | **TP_VIN−** vs **OUT GND** (red on **TP_VIN−** → display **negative**) | **−18 … −24 V** DC |
| **AC secondaries** | Each **Red/Yellow**, **Blue/Grey** pair, no load or loaded | **~15–18 V AC** (you logged **~16.9 V**) |

**Fail gate:** **TP_VIN** below **~±17 V** under **no** excessive Placid load · wrong sign on **−** half · AC missing on one winding → **fix transformer/wiring** before more **VR1**.

Paste:

```text
Gate R — raw DC (YYYY-MM-DD)
  Load: none / L2 / Mercury both
  TP_VIN+ vs GND: ___ V
  TP_VIN- vs GND: ___ V
  Sec1 AC: ___ V   Sec2 AC: ___ V
  PASS: Y/N
```

### Direct trim — Mercury both (or **L2**), single session

1. **Step B PASS** confirmed · remove **L1** dummies if still fitted.
2. **Gate R** **PASS**.
3. Wire **both** **PWRL** + **PWRR** (**+ / GND / −**). **VD** off.
4. Power on. Expect **±15** to sag vs unloaded — **normal** until CCS catches load.
5. **VR1A**, then **VR1B**: small steps, **higher Ω = more CCS** (you are near **186 / 193 Ω** from L1).
6. Trim for **OUT ±15 V** first (**VR2** only if **OUT** drifts > **0.2 V** after **VR1** moves).
7. Stop when **shunt ≈ 50–60 mV** each half; log **CCS** (expect **~230–280 mA** depending on real idle).
8. **Thermal:** finger-test **TO-220** / **R1** at **1 min**, then **~10 min** soak — stop if untouchable or **CCS > 350 mV** runaway.

```text
Direct commission (YYYY-MM-DD)
  Gate R: Y/N
  OUT+ ___ V   OUT- ___ V
  TP_VIN+ ___ V   TP_VIN- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  VR1A ___ Ω   VR1B ___ Ω   Soak 10 min heatsink OK: Y/N
  PASS: Y/N
```

**If rails collapse** before shunt reaches **50 mV:** power off — **Mercury fault table** below *or* retry once with **L2** only (no Mercury) to separate PSU vs I/V.

Steps **C–E** remain in this doc if you need to isolate a channel later.

---

## Bench flow (Steps A–F)

```mermaid
flowchart TD
    A0["A: Placid unloaded warm-up log"] --> W["W: Wiring continuity 6-pos to PWRL/PWRR"]
    W --> L1["B: L1 dummy raise VR1 shunt 50-60 mV CCS ~140 mA"]
    L1 --> ML["C: Mercury PWRL only"]
    ML --> MR["D: Mercury PWRR only"]
    MR --> L2["E: L2 dummy CCS ~270 mA shunt 50-60 mV"]
    L2 --> MB["F: Mercury both channels soak 10 min"]
    ML -->|collapse or over 150 mA one ch| Fault["Mercury fault table"]
    MR -->|L vs R over 20 percent| Fault
```

---

### Step A — Placid unloaded confirmation (Mercury off)

1. **28013** only; **OUT** open (no Mercury, no dummy yet).
2. Ramp variac as **2026-11-05** Phase 8.
3. Let run **~5 min**; log:

| Check | Target |
|-------|--------|
| **OUT+ / OUT−** vs GND | **±15.0 V** |
| **TP_VIN±** vs GND | **~±20 V** class reservoir |
| **CCS** each half | Note mV (expect **~65 mA** class if still no-load trim) |
| **Shunt** each half | **50–60 mV** from Phase 8 |
| **28013** secondaries | **~17 V AC** each pair (no load) |

```text
Step A — Placid unloaded (YYYY-MM-DD)
  Primary AC ___ V   Sec1 AC ___ V   Sec2 AC ___ V
  OUT+ ___ V   OUT- ___ V   TP_VIN+ ___ V   TP_VIN- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  VR1A ___ Ω   VR1B ___ Ω   PASS: Y/N
```

---

### Step W — Wiring (power off)

Before first Mercury or sustained load:

- [ ] Every screw on Placid **6-pos** (or **OUT** fan-out) → **silk** label (**V+**, **V−**, **GND**) → **PWRL** / **PWRR** **+ / GND / −**
- [ ] **Not** colour-only — confirm with meter **continuity** from Placid screw to Mercury block screw
- [ ] **Both** channels need **−15**, not **+ / GND** only

---

### Step B — Dummy **L1** (≈56 mA per rail with **1× 270 Ω**)

1. Power off. **L1** = **1× 270 Ω** per rail (**OUT +** → **GND**, **OUT −** → **GND**).
2. Power on; adjust **VR1A** then **VR1B** (small turns, **higher Ω = more CCS**) until:
   - **OUT** still **±15 V** (±0.2 V)
   - **Shunt** **50–60 mV** each half
   - **CCS** roughly **~115–130 mA** (shunt + **~16 mA** + **~56 mA** load)

If **±15** is easy but CCS still low, swap to **L1b** (**2× 270 Ω** // per rail) and re-trim shunt before Step **C**.

```text
Step B — L1 dummy (YYYY-MM-DD)
  OUT+ ___ V   OUT- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  VR1A ___ Ω   VR1B ___ Ω   Heatsink finger-test OK: Y/N   PASS: Y/N
```

---

### Step C — Mercury **PWRL** only

1. Power off. Remove **L1**; wire **±15** + **GND** to **PWRL** only (**PWRR** **±** open or **PWRR −** disconnected — **no** partial shorts).
2. Power Placid only (**VD** off, Buffalo off).

| Check | Pass |
|-------|------|
| **PWRL + / −** vs block GND | **~+15 / −15 V** |
| **Shunt** each half | **50–60 mV** |
| **Channel draw** ≈ **CCS − shunt − ~16 mA** | **~80–120 mA** one channel |

**Fail:** collapse or **> ~150 mA** one channel → [Mercury fault table](#mercury-fault-if-steps-cd-fail) (left channel).

```text
Step C — Mercury PWRL only (YYYY-MM-DD)
  OUT+ ___ V   OUT- ___ V   PWRL+ ___ V   PWRL- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  Est I_L ch ≈ ___ mA   PASS: Y/N
```

---

### Step D — Mercury **PWRR** only

Repeat Step C for **PWRR** only; compare draw to Step C (**within ~20%**).

```text
Step D — Mercury PWRR only (YYYY-MM-DD)
  PWRR+ ___ V   PWRR- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  Est I_R ch ≈ ___ mA   vs Step C: OK / FAIL   PASS: Y/N
```

---

### Step E — Dummy **L2** (≈222 mA per rail with **4× 270 Ω** //)

1. Power off. Mercury **disconnected**. Fit **L2** (**4× 270 Ω** in parallel per rail).
2. Raise **VR1A/B** to **shunt 50–60 mV**; target **CCS ~250–290 mV** per half.
3. Re-check **±15 V**; log **VR1** Ω (bled).

Optional: if **L2** and Mercury both pass separately, you may skip re-trimming on dummy and go straight to **F** with small **VR1** tweaks only.

```text
Step E — L2 dummy full-rail load (YYYY-MM-DD)
  OUT+ ___ V   OUT- ___ V
  CCS+ ___ mV   CCS- ___ mV   Shunt+ ___ mV   Shunt- ___ mV
  VR1A ___ Ω   VR1B ___ Ω   PASS: Y/N
```

---

### Step F — Mercury **both** channels (Leon 9–10)

1. Power off. Remove **L2**; connect **both** **PWRL** and **PWRR**.
2. Power on; final **VR1** tweak for **shunt 50–60 mV** and **±15 V** at **OUT** and Mercury **PWR** pins.
3. **10 min** soak: touch-check heatsinks, **R1**, Mercury caps.

**Sign-off for** [BENCH-SEQUENCE Step 4](BENCH-SEQUENCE-AFTER-PHASE-8.md):

```text
Step F — Mercury both channels under trim (YYYY-MM-DD)
  Placid OUT+ ___ V   OUT- ___ V  (Mercury load)
  Mercury PWRL +/-: ___ / ___ V   PWRR +/-: ___ / ___ V
  Shunt+ ___ mV   Shunt- ___ mV   CCS+ ___ mV   CCS- ___ mV
  VR1A ___ Ω   VR1B ___ Ω   Soak 10 min: Y/N   PASS: Y/N
```

Paste **Step F** into [BUILD-LOG.md](BUILD-LOG.md) and tick [HANDOFF](../HANDOFF.md) Placid under-load trim.

---

## Mercury fault (if Steps C/D fail)

| Symptom | Likely cause | Next |
|---------|--------------|------|
| **±15** OK on dummy **L1/L2**, fails one Mercury channel | Channel-specific solder bridge, wrong part, leaky cap | Visual + compare **Ω** to good channel; reflow **CD**, relay, **60.4 Ω** |
| Both channels fail, dummy **L2** OK | Wiring or star GND | Re-run **Step W** |
| Dummy **L2** fails before Mercury | Placid CCS/thermal limit | Stop **VR1** increase; check **QP/QN** pairs, **VR1** travel, **R1** |
| One channel **>150 mA** idle | Shorted electrolytic or relay stuck | Power off; **Ω** with caps discharged |

---

## Quick reference — internal current split (no load vs loaded)

```
CCS_mA ≈ I_internal (~16) + I_shunt (50–60) + I_load (Mercury or dummy)
```

Phase 8 at **no load:** **~65 ≈ 16 + 49 + 0**  
Target with Mercury:**~270 ≈ 16 + 55 + 200**

---

## Related docs

| Doc | Use |
|-----|-----|
| [PLACID-BENCH-SESSION-5-VARIAC.md](../placid-hd-bp-build/PLACID-BENCH-SESSION-5-VARIAC.md) | Variac ramp, Phase 8 baseline |
| [LEON-FIRST-USE-MEASURING.md](../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) | Steps 7–10 with load |
| [MJF122-MJF127-PINOUT.md](../placid-hd-bp-build/MJF122-MJF127-PINOUT.md) | TO-220 roles if CCS won’t rise |
