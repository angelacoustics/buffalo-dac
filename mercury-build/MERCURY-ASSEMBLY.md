# Mercury V1.1 — assembly and kit inventory

**Up:** [`../README.md`](../README.md) · [Mercury package](README.md) · [System guide](../BUFFALO-MERCURY-BUILD.md) · [Placid ±15 V](../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md)

**Board:** Twisted Pear **Mercury V1.1** (Russ White)  
**Role:** I/V + filter + balanced outputs for **ES9038PRO** (stacks under Buffalo)  
**Analog PSU:** **Placid HD-BP** **±15 V** → **PWRL** / **PWRR** (one Placid is enough for stereo). **Bring-up:** [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) after Placid Phase 8.

![PCB top — SMD done](photos/04-pcb-top-smd-populated.jpg)

---

## 1. PCB tour (your board)

| Area | Silkscreen | Notes |
|------|------------|--------|
| Left edge | **PWRL**, **PWRR** | Each **+15 V**, **GND**, **−15 V** (3-pin terminals last) |
| Center | **IN_L**, **IN_R** | **Male** long pins **up** toward Buffalo stack |
| Top / bottom | **OUT_L**, **OUT_R** | Balanced **−**, **GND**, **+** (and SE tap if used) |
| SMD | **LME49600** (×4), op-amps | Already soldered — do not reflow unless repair |

Large **CO** footprints (corners) take **CD1–CD4** electrolytics after smaller passives.

---

## 2. Kit bags (your photos)

### 2.1 Through-hole electronics — `01-kit-passives…`

![Passives and relay](photos/01-kit-passives-relay-r1r2-cf-cd.jpg)

| Kit label | Value | PCB | ES9038PRO build |
|-----------|-------|-----|-----------------|
| **R1, R2 (1/2)** | **60.4 Ω** | **R1_***, **R2_*** L/R | **Install** |
| R1, R2 (1/2) | 243 Ω | — | Spare (9028-class) |
| R1, R2 (1/2) | 121 Ω | — | Spare |
| R1, R2 (1/2) | 499 Ω | — | Spare — **do not** use on 9038 |
| **CF1_1, CF1_2** | **2.2 nF** WIMA MKP | **CF1_L**, **CF1_R** | Install |
| **CF2A1, CF2A2** | **1 nF** MKP | **CF2** positions per silk | Install if footprint matches |
| **CD1–CD4** | **330 µF 25 V** low-ESR | **CD1–CD4** | **+** to **+** |
| **K1_1/2** | **G5V-2** or **G6K-2P** 24 V **DPDT** | **K1_*** | Bal/SE relay — stripe/notch aligned per silk |

### 2.2 Hardware bag A — `02-kit-hardware…`

![Terminals, headers, standoffs](photos/02-kit-hardware-terminals-headers-standoffs.jpg)

| Contents | Typical use on **Mercury** |
|----------|----------------------------|
| **6-pos** + **3-pos** ×2 + **2-pos** ×2 green terminals | **PWRL** / **PWRR** (**3-pos** each), **OUT_L** / **OUT_R** (**3-pos**), spare **2-pos** |
| Pin **header** strips | **IN_L/R**, **KL1***, stack pins |
| **Standoffs** + screws | Mount Mercury / stack height |

### 2.3 Hardware bag B — `03-kit-hardware-thermal…`

![Thermal paste, terminals, standoffs](photos/03-kit-hardware-thermal-terminals-standoffs.jpg)

| Contents | Likely use in **your** full kit |
|----------|----------------------------------|
| **Halnziye thermal compound** | **Placid HD-BP** — TO-220 on heatsinks ([Leon guide](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) § TO-220). **Not** required for Mercury populate. |
| **4-pos** + **3-pos** green terminal | **Shared:** optional **Placid OUT (−/GND/+)** **3-pos**; **4-pos** only if still needed for **Buffalo** after [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md) / Centaur |
| Standoffs + screws | Any module (Buffalo, Mercury, Placid, Centaur) |

**Is bag `03` the “missing Placid bag”?**  
**No** — the **Placid electronic parts** bag is separate ([`../photos/04-placid-hd-bp-kit-parts.jpg`](../photos/04-placid-hd-bp-kit-parts.jpg): resistors, bridges, **15 000 µF**, transistors, **Placid heatsinks**. Leon’s full kit also lists **AC/OUT screw terminals**; your Placid **parts** bag omitted those. Bag **`03`** is best treated as **cross-kit hardware**: **thermal paste → Placid** when you mount **MJF127**; terminals/standoffs → **Mercury** and/or **optional Placid OUT**, not a replacement for the Placid passives bag.

Bag **`02`** is the main **Mercury/chassis** terminal + header set; bag **`03`** supplements with **paste** and extra blocks.

---

## 3. Build order

Work **shortest → tallest** on **Mercury only** (Buffalo can stay unstacked).

1. **60.4 Ω** at all **R1** / **R2** positions (L and R channels).  
2. **CF1** **2.2 nF** film caps; **CF2** **1 nF** if labeled on PCB.  
3. **Relay K1** — DPDT orientation per silkscreen (coil polarity matters).  
4. **330 µF** **CD1–CD4** — polarity **+**; support bodies while soldering.  
5. **Male** stack headers **IN_L**, **IN_R** (and **KL1** if in kit) — pins **up**.  
6. **Green terminals** last — **PWRL**, **PWRR**, **OUT_L**, **OUT_R** (from bag **02** first).  
7. Bench **±15 V** only after [`../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) is trimmed — **no** Buffalo **VD** required for a Mercury-only analog check.

### 3.1 Through-hole complete (your build — 2026-10-14)

![Through-hole populated — top](photos/05-through-hole-assembled.jpg)

Reference photo for **this** chassis: [`BUILD-LOG.md`](BUILD-LOG.md). Copy in project album: [`../photos/16-mercury-through-hole-assembled.jpg`](../photos/16-mercury-through-hole-assembled.jpg).

| Item | Check |
|------|--------|
| **R1 / R2** | **60.4 Ω** at all L/R sites |
| **CF1 / CF2** | Film caps at **CF1** / **CF2** silk |
| **K1_1**, **K1_2** | **G6K-2P** (or kit **G5V-2**); case stripe toward silk **notch** on **K1_*** box |
| **CD1–CD4** | **330 µF**; **+** to silk **+** |
| **IN_L**, **IN_R** | **1×3** male, plastic on top, pins **up** (mate Buffalo bottom **03** / **04**) |
| **Terminals** | **PWRL**, **PWRR**, **OUT_L**, **OUT_R** (+ **2-pos** SE if fitted at **X1** / **X2**) |
| **KL1_*** | Leave open unless your PCB has pads **and** you have a use for them |

---

## 4. Power wiring (preview)

| Placid **OUT** | Mercury |
|----------------|---------|
| **+** | **PWRL** and **PWRR** **+** |
| **GND** | Both center **GND** |
| **−** | Both **−** |

One Placid **OUT** to **both** **PWRL** and **PWRR** is normal for stereo.

---

## 5. Stack to Buffalo

- **Female** 1×3 on **Buffalo bottom** (**03** / **04**); **male** on Mercury **IN_L** / **IN_R**.  
- See [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md) and integration PDF in [`../docs/`](../docs/).

---

## 6. Done when

- [x] **60.4 Ω** at every **R1/R2** for ES9038PRO  
- [x] **CF1** (and **CF2** if fitted), **CD1–CD4**, **K1**  
- [x] Stack pins + chassis terminals  
- [ ] **±15 V** at **PWRL/PWRR** with Placid trimmed; no excessive heat  
- [ ] Stacked to Buffalo; Stage C in [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §10  

**Spares:** keep unused **R1/R2** values in the parts box; do not mix them onto the PCB.
