# Mercury — build log

**Up:** [`README.md`](README.md) · [Assembly](MERCURY-ASSEMBLY.md) · [Handoff](../HANDOFF.md)

Chronological notes for **Mercury V1.1** on this chassis.

---

## 2026-10-14 — Through-hole populate complete

| Item | Status |
|------|--------|
| **R1 / R2** | **60.4 Ω** (ES9038PRO) — all L/R positions |
| **CF1 / CF2** | Film caps fitted per silk |
| **K1_1**, **K1_2** | **Omron G6K-2P** 24 V — orientation verified (case stripe ↔ silk notch on **K1_***) |
| **CD1–CD4** | **330 µF** electrolytics — polarity per silk |
| **IN_L**, **IN_R** | **1×3** male stack headers — pins **up** toward Buffalo |
| **Terminals** | **PWRL**, **PWRR**, **OUT_L**, **OUT_R**; **2-pos** at SE taps |
| **KL1** | Not populated (optional / not in kit) |

![Through-hole populated — top](photos/05-through-hole-assembled.jpg)

Project album copy: [`../photos/16-mercury-through-hole-assembled.jpg`](../photos/16-mercury-through-hole-assembled.jpg).

### Bench sequence status (2026-11-08)

| Item | Status |
|------|--------|
| **±15 V** at **PWRL/PWRR** (Placid trim) | ☑ **2026-11-08** — **CCS 220 mA**, shunt **55 mV** |
| [BENCH-SEQUENCE](BENCH-SEQUENCE-AFTER-PHASE-8.md) Steps **1–5** | ☑ |
| Step **6** stack + both PSUs | ☐ |
| Stage C **S/PDIF** / audio | ☐ |

See [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) · [HANDOFF.md](../HANDOFF.md).

---

## 2026-11-06 — Stage C prep (repo + photo; bench open)

**Scope:** Documentation sync for the **Mercury Stage C** continuation — wiring review from saved bench photo; **no** new DMM readings in-repo.

### Wiring photo (saved project asset)

- **File:** bench photo in Cursor project assets, e.g. `c:\Users\JanHerman\.cursor\projects\c-Users-JanHerman-Downloads-buffalo-mercury-build\assets\c__Users_JanHerman_..._connection-mercury-placid-....jpg` (copy into [`photos/`](../photos/) if you want it in the git tree).
- **Placid (left) 6-pos block (silk, top→bottom):** **V+**, **V−**, **V+**, **V−**, **GND**, **V+** — this is **not** the minimal **3-pin OUT (+ / GND / −)** callout in the main guide; it matches Leon-style **fan-out** / multi-tap wiring. **Treat wire color as non-authoritative** until each screw is confirmed against silk and [§9.1](../BUFFALO-MERCURY-BUILD.md#91-dc-distribution).
- **Board at bottom-right** shows **TP_OUT±** / **TP_SHUNT−** — reads like a **Placid** half / bench sense point, **not** Mercury **PWRL/PWRR**.
- **Mercury** needs **two** **3-pos** **PWR** blocks (**+15**, **GND**, **−15** each per [MERCURY-ASSEMBLY.md](MERCURY-ASSEMBLY.md)). A **2-pos** **+ / GND** only is **not** enough for full **±15** on that channel — if that corner board is Mercury, add the **−15** run before idle load test.
- **PASS for Stage C wiring:** Placid **OUT + / GND / −** (however you break it out at the screws) → Mercury **PWRL** and **PWRR** **+ / GND / −** per checklist table; **star GND** first.

### Buffalo Stage B (digital-only gate)

- **Step 5 PASS (2026-11-08):** [BENCH-SEQUENCE Step 5](BENCH-SEQUENCE-AFTER-PHASE-8.md) — Centaur → Buffalo **VD** only; Placid off / Mercury **±15** off; **not** stacked. User report: **all well**, Trident **barely warm** (short run). **LOCK** N/A (no S/PDIF). *(VD / Trident pin V optional paste below.)*

### Bench — paste when measured

Use the block in [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) **Log paste**:

```text
Mercury Stage C (YYYY-MM-DD)
  Placid OUT+ ___ V  OUT- ___ V  (under Mercury load)
  Shunt + ___ mV  Shunt - ___ mV
  LOCK with S/PDIF: Y/N
  DC on SE: ___ mV
  Notes:
  PASS: Y/N
```

Also note **VD** at Buffalo (**5.0–5.10 V** target) and Trident **OUT** pins if Stage B/C combined in one session.

### Bench session — Step 1 (**2026-11-06**)

- **PASS:** All four module **GND** returns tied to one **common DC node** (Placid **OUT** centre, Centaur **GND**, Buffalo **GND**, Mercury **PWRL**/**PWRR** centres) — [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) Step 1.

### Bench session — Step 2 / DIP (**2026-11-06**)

- **SW1** and **SW2** set per [**Coax S/PDIF quick preset**](../references/BUFFALO-DIP-SWITCHES.md#quick-presets-this-project) (`BUFFALO-DIP-SWITCHES.md`). **Power-cycle** (mains off or **VD** disconnected) after changing switches so firmware re-reads them before first **VD** apply — [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) Step 2.

### Bench session — Step 3 / Placid Stage A (**2026-11-06**)

- **PASS:** Placid **only** (Mercury **±15** not connected, Buffalo **VD** off). **OUT+** / **OUT−** vs common GND **±15 V** OK — [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) Step 3. *(Shunt mV optional to note on next paste block.)*

---

## 2026-11-08 — Step 4 attempt #1 (FAIL — rail collapse, CCS under-trimmed)

**Runbook (next bench):** [MERCURY-STAGE-C-STEP4-CCS-TRIM.md](MERCURY-STAGE-C-STEP4-CCS-TRIM.md) · Background PDF: [../docs/chatgpt-placid-mercury-summary-2026-11-08.pdf](../docs/chatgpt-placid-mercury-summary-2026-11-08.pdf)

**Mercury disconnected — resistance (power off):**

| Measure | PWRL | PWRR |
|---------|------|------|
| **V+** vs GND | 10.55 kΩ | 10.83 kΩ |
| **V−** vs GND | 8.83 kΩ | 8.76 kΩ |
| **V+** vs **V−** | 4.80 kΩ | 4.85 kΩ |

**With Mercury connected (Placid energized):**

| Location | **+** rail vs GND | **−** rail vs GND |
|----------|-------------------|-------------------|
| Placid **OUT** | **+2.79 V** | **~−0.49 V** |
| Mercury **PWR** | Same as Placid | Same as Placid |

**Placid alone (no Mercury, user / PDF session):** **±15 V** at **OUT**; reservoir **~±20 V**; secondaries **~16.9 V AC** each; **CCS ~65 mA** per rail; **shunt ~49 mA** per rail (no load).

**Diagnosis:** Phase **8** set shunt for **no load** → CCS **~65 mA** total per rail. Mercury needs **~200 mA** per rail at idle — [LEON-FIRST-USE-MEASURING.md](../placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) steps **9–10** under load **not** done yet. Collapse is consistent with **insufficient CCS**, not wire drop (equal readings at both ends). Mercury **Ω** L/R similar — no obvious short; still verify per-channel in runbook **Steps C–D** after dummy **L1/L2** CCS trim.

**Action:** Do **not** leave Mercury on collapsed rails. Follow [MERCURY-STAGE-C-STEP4-CCS-TRIM.md](MERCURY-STAGE-C-STEP4-CCS-TRIM.md) **A → F** (dummy **270 Ω** loads, then one channel, then both).

### Step B — L1 dummy **270 Ω** (**2026-11-08**, in progress)

**Load:** **1× 270 Ω** per rail (**~56 mA**). **Mercury off.**

| Check | Result | Step B gate |
|-------|--------|-------------|
| **OUT ±** | **+15 / −15 V** | ☑ |
| **CCS** | **70 / 71 mA** | Low — only ~**5 mA** above **56 + 16** |
| **Shunt** | **0 / 0 mV** | ☐ need **50–60 mV** |
| **VR1** | **108.1 / 115.3 Ω** (was **~69 / ~75** no-load) | Raise further |
| **Heatsink** | OK | ☑ |

**Verdict:** **PARTIAL — not PASS.** With the dummy on, the **~56 mA** load plus **~16 mA** internal uses almost all **~70 mA** CCS — nothing left for the shunt path, so **shunt reads 0 mV** (expected until CCS is raised). **±15 V** holding on **L1** is good.

**Next (still on L1, power on):**

1. DMM **400 mV** DC on **TP_OUT+ → TP_SHUNT+** and **TP_OUT− → TP_SHUNT−** (not vs GND).
2. Increase **VR1A**, then **VR1B** in **small** steps (**higher Ω = more CCS**).
3. Stop when **shunt 50–60 mV** each half **and** **OUT** stays **±15 V** — expect **CCS ~120–130 mA**.
4. If **CCS > 200 mA** and shunt still **0**, re-check probe pair / half.
5. Log **VR1 Ω** (power off, bled) and mark **PASS** before Step **C**.

```text
Step B — L1 270 ohm dummy (2026-11-08) attempt 1
  OUT+ 15 V   OUT- -15 V
  CCS+ 70 mV   CCS- 71 mV   Shunt+ 0 mV   Shunt- 0 mV
  VR1A 108.1 Ω   VR1B 115.3 Ω   Heatsink finger-test OK: Y
  PASS: N (raise VR1 → shunt 50-60 mV, CCS ~120 mA class)
```

**Step B — L1 PASS (2026-11-08):** **±15 V** · **CCS 130 mA** both halves · **shunt 57 mV** both · **VR1A 185.9 Ω** · **VR1B 192.8 Ω** · heatsinks OK. **Next:** **Direct commission** — [Gate R + both Mercury](MERCURY-STAGE-C-STEP4-CCS-TRIM.md#direct-commission-skip-steps-ce) (**~230 mA** CCS / **~55 mA** shunt provisional) after **raw DC** check; skip Steps **C–E** unless fault isolation needed.

### Direct commission — Mercury load (**2026-11-08**, builder sign-off)

**With both Mercury `PWR` connected**, Leon band met:

| CCS + | CCS − | Shunt + | Shunt − |
|-------|-------|---------|---------|
| **220 mA** | **220 mA** | **55 mV** | **55 mV** |

**Verdict:** **PASS** (user satisfied). **±15 V** assumed stable at trim — add **OUT** / **VR1 Ω** to paste below if you log later.

**Implied idle (≈16 mA internal):** load **≈ 220 − 55 − 16 ≈ 149 mA** per rail (total stereo) — plausible if not all relays/firmware active yet; re-check shunt after **VD** + **S/PDIF**.

**Next bench:** [BENCH-SEQUENCE Step 6](BENCH-SEQUENCE-AFTER-PHASE-8.md) (stack, Placid + Centaur together, recheck **±15** / **VD**) · full Stage C when coax ready.

```text
Direct commission (2026-11-08)
  OUT+ ___ V   OUT- ___ V   (assumed ±15 at trim)
  CCS+ 220 mV   CCS- 220 mV   Shunt+ 55 mV   Shunt- 55 mV
  VR1A ___ Ω   VR1B ___ Ω   Soak: optional
  PASS: Y
```

```text
Step B — L1 270 ohm dummy (2026-11-08) FINAL
  OUT+ 15 V   OUT- -15 V
  CCS+ 130 mV   CCS- 130 mV   Shunt+ 57 mV   Shunt- 57 mV
  VR1A 185.9 Ω   VR1B 192.8 Ω   Heatsink finger-test OK: Y   PASS: Y
```

```text
Mercury Step 4 attempt #1 (2026-11-08)
  Placid unloaded: OUT+ +15 V  OUT- -15 V  CCS ~65 mA  shunt ~49 mA
  Mercury Ohm: PWRL V+/GND 10.55k  PWRR 10.83k  (see table)
  With Mercury: OUT+ 2.79 V  OUT- -0.49 V  (Placid = Mercury)
  FAIL: Y  Next: MERCURY-STAGE-C-STEP4-CCS-TRIM.md
```

---

### Bench session — Step 5 / Buffalo Stage B (**2026-11-08**)

Per [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) Step 5: **Centaur → VD** only · Mercury **±15** off or Placid off · stack **not** assembled.

| Item | Result |
|------|--------|
| Bring-up | **PASS** (user: all well) |
| Trident thermal | **Barely warm** (short run — fits Stage B expectation) |
| **LOCK** | N/A (no S/PDIF) |

```text
Step 5 — Buffalo digital only (2026-11-08)
  Centaur DC_OUT (pre-VD): ___ V
  Buffalo VD vs GND: ___ V
  Trident OUT (×2 / 1.3): ___ / ___ / ___ V
  Trident warm: barely
  LOCK: N/A
  PASS: Y
```

---

## Reference

| Document | Use |
|----------|-----|
| [MERCURY-ASSEMBLY.md](MERCURY-ASSEMBLY.md) | Kit map, build order, stack |
| [Buffalo assembly](../buffalo-build/BUFFALO-ASSEMBLY.md) | Stack **female** headers, Stage B |
