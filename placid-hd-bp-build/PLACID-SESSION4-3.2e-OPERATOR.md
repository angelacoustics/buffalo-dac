# Session 4 — Half B differential operator card (§3.2f R0–R5)

**Status (2026-10-29 evening):** **ACTIVE** — **§3.2f R0☑ R1☑ R5☑ · R3 FAIL** (across REF **0.12 V**) · **R2 next**. Silk match **OK** (assembly photos) — fix **feed/net**, not more flips / not new **LT1034**.

**Runbook:** [PLACID-BENCH-SESSION-4.md §3.2f](PLACID-BENCH-SESSION-4.md) · **Log:** [BUILD-LOG.md §3.2f](BUILD-LOG.md) · **Bench sheet:** [PLACID-SESSION4-3.2f-BENCH-SHEET.md](PLACID-SESSION4-3.2f-BENCH-SHEET.md) · **Silk:** [`photos/04-pcb-top-unpopulated.jpg`](photos/04-pcb-top-unpopulated.jpg) · **Schematic:** [Leon guide p13](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf)

**Safety:** **28013** off **S1/S2** · **OUT** unloaded · bleed **C1A/C1B** (**< 1 V**) before/after solder.

**Stop swapping LT1034** unless **§3.2f R3** shows **|V across device| < ~2 V** **and** feed leg proven good (**R1/R2**).

**Reference rules (corrected):**

| Wrong | Right |
|-------|-------|
| **TP_VREF−** must read **+2.5 V** | **~−2.4…−2.6 V** vs **OUT GND** under **−** injection |
| **REF pin 1 ~2.5 V** vs GND | Voltage **across** LT1034 (cathode → anode); half **A** @ PASS has pin **1** at **17 V** / **0.2 V** |
| Install **REF*B** flat = **REF*A** | Match **− B** silk; confirm with **R1** pin map (mirrored PCB) |

**Silk:** **TP_VREF+** / **TP_VREF−** on PCB (same as **TP_REF±** in older logs). **TP_GND2** beside **IC1/IC2**.

---

## R0 — Schematic (15 min, no power)

1. Open Leon PDF **p4** (layout), **p12** (parts), **p13** (schematic).
2. Write six lines for **half B:** **REF1B** feed · **VR1B** → CCS · **QP2** · **QN3–QN5** / **QN4** · **IC2** / **REF2B**.

---

## R1 — Pin map + **QN4** diode (power off, ~45 min)

**Full probe order:** [PLACID-SESSION4-3.2f-BENCH-SHEET.md](PLACID-SESSION4-3.2f-BENCH-SHEET.md) §R1.

1. **C1 < 1 V** · DMM **Ω** · both polarities; log **lower** value.
2. Map **REF1/REF2 A & B** pins → **TP_VIN±**, **TP_OUT±**, **GND** — compare **A** vs **B** every row.
3. **QN4:** diode mode — **BC550B** **NPN** (same table as **QN3** in [SESSION-4 §1.6](PLACID-BENCH-SESSION-4.md)):

| Red | Black | Expect |
|-----|-------|--------|
| **B** | **E** | **~0.55–0.75 V** |
| **B** | **C** | **~0.55–0.75 V** |
| **E** | **B** | **OL** |
| **C** | **B** | **OL** |

4. Re-measure **QP2** mid → **TP_VIN−** vs **QN2** mid → **TP_VIN+** (probe **legs**, not heatsink).

| Outcome | Next |
|---------|------|
| **B** **OL** where **A** conducts | Reflow / trace / orientation (**REF*B** suspect) |
| Pin **1** net differs **A** vs **B** | Fix **B** orientation per silk |
| **QN4** wrong pattern | Replace **QN4** → **§3.2b** |
| All match **A** | **R2** |

**Log:** BUILD-LOG **R1** paste block → chat.

---

## R2 — Resistors **B** vs **A** (power off)

**R3B, R5B, R6B, R8B, R10B, R11B** (+ any bias **R** from **p13**) vs **A** twins. Outlier → rework before **R3**.

---

## R3 — Powered differential (~20 min)

| Bench **+** | Bench **−** |
|-------------|-------------|
| **OUT GND** / **TP_GND1** | **TP_VIN−** |

**20 V / 200 mA** · **VR1B ~75 Ω** · **VR2B ~1 kΩ** · **DMM black → OUT GND**.

| Order | Check | Pass |
|-------|-------|------|
| 1 | Sign: **red TP_VIN−** vs GND | **−18…−22 V** |
| 2 | **Across REF1B** (cathode → anode, **2 V**) | **|V| ~2.4–2.6 V** |
| 3 | **Across REF2B** | same |
| 4 | **red TP_VREF−** vs GND | **~−2.4…−2.6 V** |
| 5 | **§3.2b** **CCS** @ **VR1B ~75 Ω** | **> ~30 mV** → skip to **§3.2d** |

Run **+ inj** twin rows on **REF*A** same session (BUILD-LOG **R3** block).

**CCS still 0** with **|V across REF1B| OK** → **R4**. **|V across REF| low** → **R1** joint/feed, not new chip.

---

## R4 — Loop split (≤30 s)

**330 Ω 2 W** from **OUT−** to **TP_VIN−** · same bench · confirm **C2B/C3B/C8B ≥ 25 V**.

| **OUT−** ~**−7.5 V**, **VR2B** moves it | **CCS chain only** (**QN4**, **REF1B** feed, **QP2**, drivers) |
| **OUT−** ~0 or **−20 V**, **VR2B** dead | Voltage/shunt path — finish **R1/R2** |

Remove resistor · log **R4** block.

---

## R5 — One named fix → **§3.2b** → **§3.2d**

Replace **one** part or reflow **one** net from **R1–R4**. **No variac Phase 6** until **§3.2d PASS**.

On **§3.2d PASS:** assistant updates BUILD-LOG summary, SESSION-4 gate, HANDOFF (see BUILD-LOG §3.2e assistant checklist — apply to **§3.2d**).

**Optional spares:** **2× LT1034IZ-2.5** to repopulate both halves after debug moves — **not** required to fix **B**.
