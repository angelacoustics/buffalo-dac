# Centaur — assembly, placement, and bench test

**Up:** [`../README.md`](../README.md) · [Centaur package](README.md) · [System guide](../BUFFALO-MERCURY-BUILD.md) · [Buffalo](../buffalo-build/BUFFALO-ASSEMBLY.md)

**Board:** Twisted Pear **Centaur** (PCB **Rev 1.0.0**)  
**Role:** **High-current series-regulated ~5 V DC** for Buffalo **VD** (feeds all on-board **Trident SR** and **AVCC SR** inputs).  
**Not** a shunt supply like Placid HD — there is **no** shunt-current trim; you set **output voltage** only.

**Your target:** **5.00–5.10 V** at the DC output with no load, then **≤ 5.25 V** (stay **≤ 5.0 V** at Trident inputs per [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)).  
**Transformer:** one **9 V AC** secondary from Amplimo **18011** (§5.3 in main guide).

![Bare PCB](photos/01-pcb-bare-rev-1.0.0.png)

---

## 1. PCB tour (top → bottom)

| Zone | What goes here | Notes |
|------|----------------|--------|
| **Top** | **Bridge rectifier** (square **KBP**-style or 4 diodes), **C1** (small film / small electrolytic) | AC from transformer lands here first |
| **Upper center** | Medium **electrolytic** (input / ripple cap) | **+** to silkscreen **+** |
| **Left & right edges (middle)** | **TO-220** on **heatsink** | Main **series regulator** (3 A class part, e.g. **LT1085** family). Kit uses **one** large heatsink; bolt tab **before** soldering |
| **Center** | **R1–R4**, **Q1/Q2** (TO-92), **VR1** (blue multi-turn) | **VR1** = voltage adjust (silk may say **V-ADJ** on close-ups) |
| **Lower half** | **C3** — **large** snap-in / radial electrolytic | Main reservoir; highest charge — solder **last** among caps |
| **Near bridge** | Smaller **electrolytic** + **red film** parts (if in kit) | Output / HF bypass around regulator |
| **AC connection** | **Green 2-pin** terminal **or** solder pads at **AC IN** | See §3 — your in-progress photo has **one** terminal fitted |
| **DC connection** | **Green 2-pin** **DC_OUT** (**+** and **GND**) | To Buffalo **VD** / **GND** later |

![Reference assembled](photos/05-reference-fully-assembled.jpg)

**Reference layout (fully built):** **AC** terminal toward the **transformer** side; **DC** terminal toward the **output** side; large cap + heatsink between them.

---

## 2. Kit inventory (use bag labels → silkscreen)

There is **no** public Centaur BOM in the TPA docs set. Every part is labeled to match the PCB (**R10**, **C3**, **Q1**, …). Lay parts on the board **without soldering** once to confirm fit.

### Typical Centaur kit (check your bags)

| Type | PCB names (examples) | Your photos / notes |
|------|----------------------|---------------------|
| **Resistors** | **R1–R13** (strips often **R10 R11 R12…**) | Blue ¼ W metal film — one value per labeled strip |
| **Bridge** | **A1** or diode cluster at top | **KBP201G** class 100 V / 2 A |
| **Small cap** | **C1** | Blue **film** near AC (assembled reference) |
| **Electrolytics** | **C2**, **C3**, output cap | Large **C3** (often **10 000–15 000 µF**, 35–40 V range in TPA kits); smaller cap by heatsink (**25 V** typical) |
| **Trimmer** | **VR1** | Blue **multi-turn** at **V-ADJ** |
| **Regulator** | **U1** / **Q** at heatsink | **TO-220** tab to heatsink, thin thermal paste |
| **Small transistors** | **Q1**, **Q2** | **TO-92** — match flat side to silkscreen |
| **Terminals** | **AC IN**, **DC_OUT** | **2-pin green** blocks × **2** |
| **Hardware** | Corner holes | Screws / standoffs (may be in [`../photos/10-accessory-bag…`](../photos/10-accessory-bag-pot-heatsinks-r2.jpg)) |

![Parts during build](photos/02-build-in-progress.jpg)

**If a value is unclear:** measure the resistor or read the cap body; do not substitute unless the footprint and voltage rating match.

---

## 3. Screw terminals and misc bags

Full TPA Centaur kits usually include **two** green **2-position** blocks (**AC** + **DC**).

| Source | Terminals |
|--------|-----------|
| **Centaur kit** | Should be **2×** 2-pin green — your **in-progress** shot shows **one** fitted; install the **second** from the Centaur bag if it is still there |
| **`06-buffalo-misc-bag` / `10-accessory-bag`** | Blocks are **primarily for Buffalo** (VD/DIN). Only use for Centaur if you have **spares** after the DAC |

**No second block?** Bench-test with **tinned wire** on the **AC** and **DC** solder pads (same electrical points as the screw terminals).

---

## 4. Build order

Work **shortest → tallest**. **Regulator on heatsink** before soldering its legs.

1. **Resistors** **R1–R13** (all values from labeled strips).
2. **Bridge** at AC input — **~** to AC pads, **+** toward **+** DC rail / **C3** side.
3. **TO-92** **Q1**, **Q2** — orientation per silkscreen flat face.
4. **Film cap C1** and any **small ceramics**.
5. **VR1** — leave adjustment accessible; preset before mains (§6).
6. **Mount TO-220 regulator** on heatsink (paste + screw), then solder to PCB.
7. **Medium / output electrolytics** (not the largest yet if awkward) — polarity **+**.
8. **Green terminals** (if used) — AC and DC, openings facing chassis edge.
9. **C3** (largest reservoir) **last** — confirm **+**; support heavy cap while soldering.

---

## 5. Polarity and orientation cheatsheet

| Part | Rule |
|------|------|
| Electrolytics | Long lead / no stripe = **+** unless silk says otherwise; stripe = **−** |
| Bridge | **~** = AC; **+** = positive DC bus |
| TO-220 regulator | Tab to heatsink; pin order per silkscreen (do not swap with TO-92) |
| TO-92 | Flat face matches PCB print |

---

## 6. Before first power-on

### 6.1 Preset **VR1** (voltage adjust)

Centaur is **series** regulated: you are **not** setting shunt current like Placid.

1. **Do not** connect Buffalo yet.  
2. With **no AC** applied, set **VR1** to the position that gives **minimum** output (on most TPA builds this is **lowest** resistance on the adjust network — start **~1 kΩ** across the trim pads if you can measure, or turn **VR1** to the **safe / low-voltage** end per silkscreen arrow if printed).  
3. If you later install the accessory-bag **732 Ω “R2 – 5 V fixed”** part, do so **only** after you have trimmed **5.0 V** with **VR1** and measured the required fixed value — and **only** if the label names **Centaur** / **5 V** and the footprint is **VR1/R2**, not Mercury **R1/R2**.

### 6.2 Wiring **18011** (one 9 V winding)

- **Black** and **Red** (one secondary) → **AC IN** (either pin order).  
- **Orange / Yellow** → **insulate and tape** (unused in this build).  
- **Fuse** mains (**~0.16–0.25 A** slow) before first test.

---

## 7. Bench test (no Buffalo load)

1. **Meter** on **DC_OUT**: **+** to **+**, **−** to **GND**.  
2. Apply **AC**. Output should rise smoothly — if it shoots high, **power off** and recheck **VR1** / regulator orientation.  
3. Adjust **VR1** for **5.00–5.10 V** **no load**.  
4. Optional: **10 Ω / 5 W** dummy load (~0.5 A) — voltage should stay **5.0–5.25 V**; heatsink gets warm.  
5. Power off → wire **short, heavy** leads to Buffalo **VD** / **GND** → repeat under idle DAC current.

**Current budget:** plan **~500 mA** for ES9038PRO + Tridents ([TPA forum: Centaur = more current than Placid HD](http://twistedpearaudio.com/forum/posts/m26292-placid-hd)).

### Troubleshooting

| Symptom | Check |
|---------|--------|
| No output | AC wiring, fuse, bridge orientation, regulator pins |
| Output > 5.25 V | **VR1**, wrong regulator, feedback resistors |
| Hum / buzz | Bad solder on **C3** or bridge, loose AC terminal |
| Regulator very hot | Short on output, or output cap missing / reversed |
| Sag under Buffalo | Undersized transformer winding, long thin wires — shorten **VD** leads |

---

## 8. Done when

- [x] **5.0–5.10 V** at **DC_OUT**, no load — **5.00 V** on **2026-10-14** ([`BUILD-LOG.md`](BUILD-LOG.md), photo `photos/06-bench-test-5v00-dc-out.jpg`)  
- [ ] Stable under Buffalo idle (Mercury **±15 V** can stay off for first DAC test)  
- [ ] Heatsink warm but not scorching at idle  
- [ ] **AC** and **DC** terminals (or wires) strain-free and polarized  

Next: finish Placid **±15 V** when replacement **28013** is installed ([`../placid-hd-bp-build/BUILD-LOG.md`](../placid-hd-bp-build/BUILD-LOG.md)), then [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §10 bring-up.
