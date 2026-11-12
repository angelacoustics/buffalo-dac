# Placid HD-BP 2.1 — assembly, placement, and bench test

**Up:** [`../README.md`](../README.md) · [Placid package](README.md) · [Leon measuring](LEON-FIRST-USE-MEASURING.md) · [System guide](../BUFFALO-MERCURY-BUILD.md)

**Board:** Twisted Pear **Placid HD-BP** V2.1 (bipolar shunt regulator)  
**Your goal:** **±15 V** for Mercury (`PWRL` / `PWRR`) from Amplimo **28013** (2×15 V).  
**Reference:** [Leon Placid HD 2.1 guide](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) (also [online PDF](http://www.twistedpearaudio.com/docs/community_docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf)).

![PCB top](photos/04-pcb-top-unpopulated.jpg)

---

## 1. How to read the PCB (A vs B)

The board is **two mirror halves** that share **OUT** at the bottom.

| Half | PCB side | Silkscreen suffix | AC input pads | Develops rail | OUT terminal |
|------|-----------|-------------------|---------------|---------------|--------------|
| **A** | **Right** | `…A` (R1A, VR2A, C1A, …) | **S1A**, **S1B** | **Positive** (+15 V) | **+** |
| **B** | **Left** | `…B` (R1B, VR2B, C1B, …) | **S2A**, **S2B** | **Negative** (−15 V) | **−** |

**Silk (top row, left → right):** **S2A/S2B** above the **left** half (**C1B**); **S1A/S1B** above the **right** half (**C1A**) — see [`photos/04-pcb-top-unpopulated.jpg`](photos/04-pcb-top-unpopulated.jpg), [`photos/10-assembly-heatsinks-mounted.jpg`](photos/10-assembly-heatsinks-mounted.jpg), [`photos/11-placid-28013-wiring.jpg`](photos/11-placid-28013-wiring.jpg).

**GND** at **OUT** is the common reference between both halves.

**Already on the PCB:** **IC1** (right, near A) and **IC2** (left, near B) — **OPA209** op-amps (SMD). Do not reflow unless damaged.

**Do not swap A and B parts** — values are the same on both sides, but each physical part belongs on its labeled half only.

---

## 2. Kit inventory (from your photos)

Check every bag against this list before you solder.

### 2.1 Both halves (install **A** and **B**)

| Kit label | Value / part | PCB designators (each side) |
|-----------|----------------|-----------------------------|
| R1, R2 (A/B) | **1 Ω**, **1 W** metal film (large grey) | **R1A/R2A** (right), **R1B/R2B** (left) |
| R3 (A/B) | **4.7 kΩ**, ¼ W | **R3A**, **R3B** |
| R5, R6, R9 (A/B) | **2.00 kΩ**, ¼ W | **R5A–R9A**, **R5B–R9B** |
| R7 (A/B) | **47 Ω**, ¼ W | **R7A**, **R7B** |
| R8 (A/B) | **220 Ω**, ¼ W | **R8A**, **R8B** |
| R10, R11, R12 (A/B) | **470 Ω**, ¼ W | **R10A–R12A**, **R10B–R12B** |
| R13 (A/B) | **1 %** resistor (read value on body) | **R13A**, **R13B** |
| C2, C3, C8 (A/B) | **47 µF** low-ESR electrolytic | **C2/C3/C8** on each side — **+** to silkscreen **+** |
| C4, C6, C7 (A/B) | **0.22 µF** MKT film | **C4A/C6A/C7A**, **C4B/C6B/C7B** (non-polar) |
| C5 (A/B) | **100 pF** MKP film | **C5A**, **C5B** |
| VR1, VR2 (A/B) | **2 kΩ** multi-turn trimmer | **VR1** = **Current**, **VR2** = **Voltage** (per side) |
| A1 (A/B) | **KBP201G** 100 V / 2 A bridge | **A1A** (right), **A1B** (left) — **~** AC, **+** DC |
| REF1, REF2 (A/B) | **LT1034IZ-2.5** reference | **REF1A/REF2A**, **REF1B/REF2B** — see §4.5 |

### 2.2 One per half (not mirrored by label, but two of each in kit)

| Part | Qty | PCB |
|------|-----|-----|
| Nichicon **15 000 µF / 50 V** | **2** | **C1A** (right bank), **C1B** (left bank) — use **C1A1/C1B1** footprints (large circle); **+** to **+** on silkscreen |
| Heatsink (black finned) | **2** | **HS1+HS2** (right), **HS3+HS4** (left) |
| **MJF127** **PNP** Darlington (TO-220F) | **2** | **QP1, QP2** only (kit bag label "QP1, QP2 MJF127 PNP Darlington") |
| **MJF122** **NPN** Darlington (TO-220F) | **2** | **QN1, QN2** only (kit bag label "QN1, QN2 MJF122 NPN Darlington") |

**TO-220 silk vs rail ([`photos/04-pcb-top-unpopulated.jpg`](photos/04-pcb-top-unpopulated.jpg))** — match **ref name** to **silk**, then **body print**:

| Silk | PCB edge / rail | Near | Part |
|------|-----------------|------|------|
| **QN1** | **+ A** (right) | **C1A**, **TP_VIN+** | **MJF122** |
| **QN2** | **+ A** (right, lower) | **R10A** / **HS2** area | **MJF122** |
| **QP1** | **− B** (left) | **C1B**, **TP_VIN−** | **MJF127** |
| **QP2** | **− B** (left, lower) | **R10B** / **HS4** area | **MJF127** |

**+ half uses both QN footprints (122); − half uses both QP footprints (127).** Do **not** assume **QP1** sits on **C1A** — on this PCB **QP1** is on the **left** with **C1B**. Wrong **122/127** in a **QP** vs **QN** slot (not wrong side) still caused the 2026-10-17 burn.
| **BC550B** NPN (TO-92) | **3** | **QN** positions only (QN3, QN5, …) — follow the kit bag label |
| **BC560B** PNP (TO-92) | **3** | **QP** positions only (QP3, QP5, …) — follow the kit bag label |

> **Warning — this destroyed R1A/R1B/R2A/R2B on 2026-10-17.** **MJF122** and **MJF127** have the **same pinout and package** and fit **either** footprint. Rule: **QN = NPN (MJF122 / BC550B)**, **QP = PNP (MJF127 / BC560B)**. Swapped power transistors make the CCS and shunt run amps with no load. See [BUILD-LOG.md](BUILD-LOG.md).

**Action:** Keep each transistor in its **labeled kit bag** until the moment you solder it. Lay out all **TO-220** and **TO-92** parts next to the footprints and match **the bag label's QN/QP number to the silkscreen** before soldering — not just "it fits". Do not power the board until all **four** TO-220s are installed and heatsunk.

![Power parts](photos/01-kit-power-caps-heatsinks-transistors.jpg)  
![Passives](photos/03-kit-passives-set-2-full.jpg)

---

## 3. Build order (recommended)

Work **shortest → tallest**. Do **both A and B** for each step.

1. **1 Ω power resistors** **R1A/R2A** and **R1B/R2B** — keep bodies slightly off the PCB for airflow.
2. **All other resistors** R3–R13 on A and B.
3. **LT1034** references **REF1/REF2** on each side (§4.5).
4. **100 pF** **C5A/C5B**, then **0.22 µF** film **C4/C6/C7**, then **47 µF** **C2/C3/C8** (polarity).
5. **Bridge rectifiers** **A1A** and **A1B** — align **~** to AC pads, **+** toward the **C1** bank on that side.
6. **VR1A/VR1B** and **VR2A/VR2B** — **preset before mains** (§6.1).
7. **Small signal transistors** — **thermal couple** before soldering (§4.4).
8. **TO-220** on heatsinks, then solder to **HS** pads (§4.3) — **MJF127 → QP1/QP2**, **MJF122 → QN1/QN2**.
9. **15 000 µF** **C1A** and **C1B** last — double-check **+** (reverse polarity will destroy the cap).
10. **Chassis wiring** — screw terminals on **AC** / **OUT** if you have them (§3.1); otherwise solder test leads first.

### 3.1 No Placid terminal blocks? (misc bags vs this kit)

Leon’s guide describes a **full TPA kit** with green **AC** and **OUT** screw blocks plus standoffs. Your **Placid parts bag** (resistors, caps, transistors, heatsinks) does **not** include those — only the PCB pads **S1A/S1B**, **S2A/S2B**, and **OUT (− / GND / +)**.

| Bag | Terminals for Placid? | Use in *this* build |
|-----|------------------------|---------------------|
| **Placid pink / parts bag** | No | Electronic parts only |
| **`photos/06-buffalo-misc-bag…`** | One green block — **not** Placid spares | **Buffalo** (VD/GND, DIN) — keep for the DAC |
| **`photos/10-accessory-bag…`** | One **4-pos** green block + **4 standoffs/screws** | Block → **Buffalo**; standoffs → mount **any** module (Placid, Centaur, Buffalo) |
| **`mercury-build/photos/03-kit-hardware-thermal…`** | **Thermal paste** + **4-pos** + **3-pos** + standoffs | **Paste → Placid** TO-220/heatsinks; **3-pos** optional **Placid OUT**; terminals not in pink Placid parts bag |
| **`mercury-build/photos/02-kit-hardware…`** | Extra terminals/headers/standoffs | Primarily **Mercury** PWRL/PWRR/OUT — see [`../mercury-build/MERCURY-ASSEMBLY.md`](../mercury-build/MERCURY-ASSEMBLY.md) |
| **Centaur board** | Terminals already on **Centaur** | Do not remove for Placid |

**You do not need screw terminals to finish or bench-test Placid.** Solder insulated wire to the AC and OUT pads (or use a temporary **terminal strip** off-board). Connect the **28013** secondaries only for trimmed ±15 V tests; bench mains via **variac** (§6.3), fuse at **IEC** when installed in chassis.

**If you want terminals on the Placid PCB later:** buy PCB-mount blocks that match the pad pitch (often **5.08 mm**), e.g. **2-pin ×2** (or one **4-pin**) for **S1/S2** AC and **3-pin** for **OUT**. Do not sacrifice the only green block from the Buffalo misc bags unless you have replacements for the DAC.

**Accessory bag extras:** the **paired resistors** are optional **fixed VR2** parts (after trim tuning), not wiring hardware. The **732 Ω “R2 fixed”** part is for **Centaur ~5 V**, not Placid **±15 V**, unless the label explicitly says otherwise.

---

## 4. Placement notes (easy mistakes)

### 4.1 Resistors

- **R1/R2** are **1 W** — different size from ¼ W parts; do not put them in R3 slots. **R1** = CCS sense (TP_VIN ↔ TP_CCS), **R2** = shunt sense (TP_OUT ↔ TP_SHUNT). If they burn, the CCS and shunt ran away — check the power transistors (§2.2).
- **VR2** is a **trimmer**, not **R2** — do not confuse the **R2A** resistor footprint with the **VR2A** pot footprint (VR2 sits in the “**Voltage**” block).

### 4.2 Electrolytics

- Every electrolytic: **longer lead = +**, stripe = **−**, match PCB **+**.
- **C1** is the only **large** cap; it sits in the **big circle** at the top of each half.

### 4.3 TO-220 on heatsinks (MJF127)

Leon guide: **thin** thermal paste, bolt transistor to heatsink **first**, then solder leads.

- **MJF127** (QP1/QP2) and **MJF122** (QN1/QN2) are **isolated** (TO-220F) — no mica washer needed. Check the part number on each body before bolting.
- Route leads cleanly; avoid shorting the heatsink to unrelated pads.
- Heatsinks may serve **one or two** devices per side depending on your kit — use the **HS1–HS4** holes at the board edge.

### 4.4 Small transistors — thermal coupling (required)

Before soldering, **glue or tape together** (flat faces touching):

| Side | Pair to couple |
|------|----------------|
| **B (left)** | **QN3** + **QN5** (BC550B) |
| **A (right)** | **QP3** + **QP5** (BC560B) |

Match **flat side** of TO-92 to silkscreen print on the PCB. Wrong orientation = supply will not regulate.

### 4.5 LT1034IZ-2.5 (REF1, REF2)

- **3-pin** TO-92; orientation matters.
- On the PCB, one pad is marked **+** / **adj** — align the **LT1034** pinout per silkscreen (if unsure, compare with the [LT1034 datasheet](http://cds.linear.com/docs/en/datasheet/1034fe.pdf) and **do not power** until REF pins match).
- **Pin reference:** [`photos/lt1034-z-package.png`](photos/lt1034-z-package.png) Measured in-circuit on both halves: **p2** = 2.5 V cathode · **p3** = anode · **p1** = 7 V pin (2.5 V reads across **p2–p3**).
- **REF1** and **REF2** on each half are two references in the shunt control loop — install **both** on A and both on B.
- **Bench probes (silk):** each half exposes **TP_REF+** and **TP_REF−** (not “REF1 pad” on the silk). BOM **REF1A/REF2A** (+ half) and **REF1B/REF2B** (− half) are the **LT1034** parts; log measurements at **TP_REF±** on that half.

### 4.6 Bridge **A1A / A1B**

- **KBP201G**: AC inputs to **S1A/S1B** (A, + half) or **S2A/S2B** (B, − half); DC **+** toward **C1** on that side.

---

## 5. Transformer wiring (Amplimo 28013, 230 V EU)

**No load on OUT** for first tests. **First bench power:** feed the **28013** primary through an **isolated variac** (§6.3). Install a **mains fuse** (e.g. **0.25 A** slow) before final chassis use.

Leon’s PDF uses **Amplimo’s usual** secondary colours. Your **28013** harness uses a **different sleeve** — same **two isolated 15 V AC windings**, different wire colours.

### 5.1 Identify the two secondaries (DMM, power off)

Each winding is **two** wires with **low Ω** between them (~0.5–2 Ω), and **open** to any wire on the **other** pair.

**Your build (wired and verified):**

| Your 28013 pair | Placid pads | PCB half | **OUT** rail |
|-----------------|-------------|----------|--------------|
| **Red** + **Yellow** | **S1A** + **S1B** | **A** (right, **C1A**) | **+15 V** |
| **Blue** + **Grey** | **S2A** + **S2B** | **B** (left, **C1B**) | **−15 V** |

Leon / datasheet equivalent (colour names only — not your wire dress):

| Leon / Amplimo table | Same role as your pair |
|----------------------|-------------------------|
| **Black** + **Red** | **Red** + **Yellow** → **S1** (+ half) |
| **Orange** + **Yellow** | **Blue** + **Grey** → **S2** (− half) |

**Rules:**

- **Never** mix wires from **different** pairs onto **S1** or **S2** (e.g. **Blue** on **S1A** and **Yellow** on **S1B** is wrong if **Yellow** belongs with **Red**, not **Blue**).
- Swapping **which pair** goes to **S1** vs **S2** only swaps **+** / **−** at **OUT**; if signs are wrong after trim, swap the **two pairs** between **S1** and **S2** (not the **OUT** wires).
- AC polarity on a pair does not matter (**A**↔**B** swap on **S1A/S1B** is fine).

**Pad location on PCB:** **S2A/S2B** above the **left** half (**C1B**, **−** rail); **S1A/S1B** above the **right** half (**C1A**, **+** rail).

### 5.2 Your chassis (two trafos, one Placid)

![Placid + 28013 wiring](photos/11-placid-28013-wiring.jpg)

| Transformer | Feeds | Secondaries |
|-------------|--------|-------------|
| **28013** (50 VA, 2×15 V) | **Placid only** | **Both** pairs → **S1** + **S2** as in §5.1 |
| **18011** (30 VA, 2×9 V) | **Centaur** (later) | **Do not** connect to Placid — tape unused ends until Centaur is wired |

**Primary (both types):** each trafo’s **two white** leads → **L** and **N** (230 V EU). For **bench** tests, run **28013** whites through a **variac** (§6.3); fuse at the **IEC** when the supply is installed in the chassis.

**Check before mains:** Confirm **Blue–Grey** is one winding and **Red–Yellow** is the other (ohmmeter). Your routing: **Red/Yellow → S1**, **Blue/Grey → S2**. On a 4-way terminal strip, **adjacent screw colours are not necessarily a winding** — follow the pairs, not strip order.

Details: Leon guide § “Connecting the transformers” and parent guide §5.

---

## 6. Before first power-on

### 6.1 Preset trimmers (no transformer yet)

Power **off**, transformer **disconnected**. Adjust **all four** blue trimmers with a small flat screwdriver, then verify with a DMM (Ω).

Leon: set the resistance **across the trimmer**. Measure on the **two outer pads of the VR footprint** (the same pads a fixed resistor would use). These are **not** the R1/R2 pads — R1/R2 are the 1 Ω sense resistors.

| Trimmer | PCB label | Side | Measure between | Target (before mains) |
|---------|-----------|------|-----------------|------------------------|
| **VR1A** | **Current** | A (right) | **Outer two pads of the VR1A footprint** | **~500 Ω** |
| **VR1B** | **Current** | B (left) | **Outer two pads of the VR1B footprint** | **~500 Ω** |
| **VR2A** | **Voltage** | A | **Outer two pads of the VR2A footprint** | **~1 kΩ** |
| **VR2B** | **Voltage** | B | **Outer two pads of the VR2B footprint** | **~1 kΩ** |

**Your bench photos (2026 build):**

| Photo | What you measured | Reading | OK for first power-on? |
|-------|-------------------|---------|-------------------------|
| ![VR1A](photos/05-trim-vr1a-current-500ohm.jpg) | **VR1A** outer pads | **~501 Ω** | Yes |
| ![VR1B](photos/06-trim-vr1b-current-500ohm.jpg) | **VR1B** outer pads | **~501 Ω** | Yes |
| ![VR2A](photos/07-trim-vr2a-voltage.jpg) | **VR2A** outer pads | preset **~1 kΩ** (was ~10 kΩ in photo) | Yes when **~1 kΩ** |
| ![VR2B](photos/08-trim-vr2b-voltage.jpg) | **VR2B** outer pads | preset **~1 kΩ** | Yes when **~1 kΩ** |

**VR2 too high?** If **VR2** reads **~10 kΩ** instead of **~1 kΩ**, slowly adjust **Voltage** (**VR2A** / **VR2B**) until each side is **about 1 kΩ** (0.9–1.1 kΩ). Re-check **VR1** (~500 Ω) afterward.

**After mains (no load):** tune **VR2** for **±15.0 V** at **OUT** (§7 step 2), then **VR1** for CCS and **~50–60 mA** shunt (§7 steps 3–4). Record final **VR2** resistances if you later replace trimmers with fixed parts (~**402 Ω** at **15 V** per Leon).

**Do not** turn trimmers past their mechanical stops.

**Heatsink assembly reference:** ![in progress](photos/09-assembly-in-progress.jpg) · ![mounted](photos/10-assembly-heatsinks-mounted.jpg)

### 6.2 Visual checks

- No solder bridges on **IC1/IC2** area.
- All electrolytic **+** correct.
- Heatsinks not shorting adjacent traces.
- **OUT** not connected to Mercury yet.

### 6.3 First mains — variac (this build)

Use an **isolated variac** on the **28013** primary only for Placid bring-up (no fuse required **at the board** for this step; the variac limits inrush and fault energy).

1. **OUT** unloaded; **VR1** ~**500 Ω**, **VR2** ~**1 kΩ** on the **outer VR pads** (§6.1). Power transistors checked: **MJF127 in QP1/QP2**, **MJF122 in QN1/QN2** (§2.2).
2. **Only 28013** secondaries on Placid (**18011** secondaries taped — §5.2).
3. **Current limit:** a **40–60 W incandescent bulb** in series with the variac output (dim-bulb tester), or an ammeter in the **28013** primary.
4. **One half at a time:** first connect **only Blue/Grey → S2** (− half); Red/Yellow disconnected and insulated.
5. Variac **0 V** → raise in steps **~50 → 100 → 150 → 230 V**. At each step measure **TP_VIN- ↔ TP_CCS-** (DC mV, **mV = mA**).
6. **Abort (variac to 0)** if the CCS reads **> ~300 mV**, the bulb glows brightly, any resistor gets warm, or anything smells hot or arcs.
7. Power off, then repeat steps 4–6 with **only Red/Yellow → S1** (+ half), measuring **TP_VIN+ ↔ TP_CCS+**.
8. Both halves OK → connect both secondaries, remove the bulb, trim **±15 V** (§7). Then set **VR1** / shunt current (§7 step 3).
9. **Chassis / permanent install:** add **IEC fuse + switch** (e.g. **0.25 A** slow on **L**) as in [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §5.1 — variac is for **bench**, not a substitute in the finished DAC.

---

## 7. Bench test & trim (Leon first-use)

**Full step-by-step (Leon steps 1–10, every probe, mV = mA):** **[`LEON-FIRST-USE-MEASURING.md`](LEON-FIRST-USE-MEASURING.md)**.

Summary for **Mercury ±15 V**:

| Leon step | What you do |
|-----------|-------------|
| 1–2 | **VR1** ~**500 Ω**, **VR2** ~**1 kΩ** on the outer VR pads (§6.1), power off |
| 3–4 | **28013** on, **OUT** unloaded, apply power (variac §6.3) |
| 5 | **VR2A/B** → **±15 V** at **OUT** vs **GND** |
| 6 | **VR1A/B** using **TP_VIN+**/**TP_VIN-** to **TP_CCS+**/**TP_CCS-** (**mV = mA** CCS) |
| 7–8 | Power off → connect **Mercury** on **OUT** → power on |
| 9–10 | Re-check **±15 V**; **VR1** so **TP_OUT+**/**TP_OUT-** to **TP_SHUNT+**/**TP_SHUNT-** = **50–60 mV** (50–60 mA shunt) |

**Test points:** silkscreen uses **`+`** on half **A** (+ rail) and **`-`** on half **B** (- rail), e.g. **TP_VIN+** vs **TP_VIN-** (see [`LEON-FIRST-USE-MEASURING.md`](LEON-FIRST-USE-MEASURING.md)).

**Optional sanity check after step 4:** **TP_VIN+** / **TP_VIN-** vs **TP_GND1** (or **OUT GND**) ≈ **±18–22 V** unregulated per rail.

**Expected load:** Mercury ~**200 mA** per rail total (stereo) — one Placid HD-BP is adequate.

---

## 8. Troubleshooting

| Symptom | Likely cause |
|---------|----------------|
| No voltage on a rail | Bridge **A1** orientation, open **VR2**, wrong AC to **S1/S2** |
| Rail wrong sign | Swap which **secondary pair** goes to **S1** vs **S2** |
| Voltage low under load | **VR1** (CCS) too low — shunt supply starving |
| Oscillation / buzz | Bad **REF** orientation, uncoupled **QN3/QN5** or **QP3/QP5**, cold solder on **IC** area |
| One rail hot, other cold | Parts swapped between **A** and **B** halves |
| C1 gets hot | **Reverse polarity** — power off immediately |
| **R1 and R2 burn** (both halves) | **QN/QP power transistors swapped** (MJF122 in QP, MJF127 in QN) — repair checklist in [BUILD-LOG.md](BUILD-LOG.md) (2026-10-17) |
| CCS reads > ~300 mV at low variac voltage | Same as above, or VR1 preset wrong — stop and check §2.2 / §6.1 |

---

## 9. Build tips (practical)

- **Iron temperature:** 350–380 °C for leaded work; use flux on ground planes.  
- **Solder both sides of a joint** on power traces (R1/R2, C1, OUT).  
- **Work in good light** — silkscreen is dense; verify **A** vs **B** with the **C1** circle (right = **C1A**).  
- **Bag order:** Populate one entire half (**A**) as a dry run, then **B**, to build confidence.  
- **Photo your trimmer settings** or record **VR1/VR2** resistances once tuned — helps recovery after transport.  
- **Heat:** Shunt supplies run **warm**; airflow in the chassis is normal, not optional.

---

## 10. When this module is “done”

You are ready to move on in the main guide when:

- [ ] **±15.0 V** at **OUT** with **no load**, both rails  
- [ ] **~50–60 mA** shunt current per side at idle (**TP_OUT+**/**TP_OUT-** to **TP_SHUNT+**/**TP_SHUNT-**)  
- [ ] No oscillation (scope or amp idle test optional)  
- [ ] Heatsinks stable temperature after **10 minutes** idle  

Next: [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) — build **Centaur**, then **Mercury**, then connect **PWRL/PWRR**.
