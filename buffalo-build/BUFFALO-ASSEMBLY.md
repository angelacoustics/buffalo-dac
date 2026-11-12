# Buffalo III SE Pro — assembly, prep, and bench test (Stage B)

**Up:** [`../README.md`](../README.md) · [Buffalo package](README.md) · [System guide](../BUFFALO-MERCURY-BUILD.md) · [Centaur](../centaur-build/CENTAUR-ASSEMBLY.md)

**Board:** Twisted Pear **Buffalo III SE Pro** with **ES9038PRO**  
**Your digital PSU:** **Centaur** → **VD** / **GND** (see [`../centaur-build/CENTAUR-ASSEMBLY.md`](../centaur-build/CENTAUR-ASSEMBLY.md))  
**Analog I/V:** **Mercury V1.1** stacks later — do **not** need Mercury powered for first Buffalo tests.

**References:**

- [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)
- Local: [`../docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf`](../docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf)
- Local: [`../docs/leonvb-Building_your_first_module_V1.1.pdf`](../docs/leonvb-Building_your_first_module_V1.1.pdf)
- DIP switches (**SW1** / **SW2**): [`../references/BUFFALO-DIP-SWITCHES.md`](../references/BUFFALO-DIP-SWITCHES.md) · upstream [firmware table](https://github.com/twistedpearaudio/Buffalo-III-SE-Pro-On-Board-Firmware)

![Buffalo assembled top](photos/01-buffalo-iii-se-pro-assembled.jpg)

![ES9038PRO](../photos/03-es9038pro-chip.jpg)

---

## 1. Daughterboards — Trident-SR vs AVCC SR (your kit photos)

Before modules are plugged into the Buffalo main PCB:

![Kit layout — Buffalo + regulators](photos/03-kit-buffalo-tridents-avcc-layout.jpg)

| Board | Silkscreen | Count | Voltage sticker (kit) | Plugs into Buffalo |
|-------|------------|-------|------------------------|---------------------|
| **Trident-SR** | `Trident-SR` **V-2.0** (small vertical PCB) | **3** | **3.3** (×2) + **1.2** or **1.3** (core) | **DVCC**, **VDD_XO**, **VDD** headers (~3.3 / ~3.3 / ~1.2–1.3 V) |
| **AVCC SR** | `AVCC SR` **V 1.0** (wider PCB, **two** identical channels) | **1** | (none) | **AVCC** header — **AVCC_L** / **AVCC_R** |

**Yes — the close-up is a Trident-SR:** small green module labeled **`Trident-SR` `V-2.0`**, pads **IN** / **GND** / **OUT** on the edge. Your sticker reads **1.3** (same role as the **1.2** sticker in the kit layout photo — both are the **low-voltage DAC core** Trident, not the 3.3 V ones).

![Trident-SR V-2.0 module (1.3 V)](photos/05-trident-sr-v20-1p3-closeup.jpg)

**Not Trident:** the **large horizontal** board in the layout photo is **AVCC SR** only (analog reference regulators). Do **not** put accessory-bag heatsinks on AVCC unless TPA docs say so — the **3× heatsinks** in [`10-accessory-bag`](../photos/10-accessory-bag-pot-heatsinks-r2.jpg) are for the **three Trident-SR** modules on the assembled Buffalo.

**Heatsink check:** on each **plugged-in Trident**, the sink mounts on the **hot tab / power device** on that small PCB (large black parts in the close-up), with clearance to the Buffalo main board and neighboring modules.

---

## 2. What is already on your PCB

Your photo shows the **SMD** work and regulator modules done:

| Module | Role |
|--------|------|
| **ES9038PRO** | DAC — high output **current** (needs Mercury **60.4 Ω** R1/R2) |
| **Trident SR** (×3) | Local rails from **VD**: ~**3.3 V** (×2) and ~**1.3 V** (core) |
| **AVCC SR** | Ultra-low-noise **AVCC_L / AVCC_R** for the chip |

**On your board (top side, photo):** **AVCC SR** (top), three **Trident-SR V-2.0** modules (stickers **3.3** / **3.3** / **1.3**), **Crystek CCHD-950X-25 100 MHz** clock, **ATtiny85** firmware MCU, **SW1** / **SW2**, **LOCK** / **A_MUTE** **2-pin green terminal** (right edge — fitted), **I²C** pads (left), **EXT_IO** **2×13** header (bottom), **green 2-pin** (bottom-left — usually **VD/GND**; confirm on silkscreen / [manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)).

**Bottom side (your photo):** Corner **standoffs** fitted; **through-hole headers soldered** (large **2×10** pattern for **EXT_IO**, smaller blocks for stack / service — consistent with **Mercury stack** prep done). **Remaining on the board itself:** **Trident heatsinks** (top), **ADC** pot or **PB4** jumper if not already on a header cluster, **LED** wires to **LOCK** / **A_MUTE**, and **chassis** wiring (**VD**, coax) — not visible from the PCB alone.

![Bottom — headers and standoffs](photos/02-buffalo-bottom-headers-standoffs.jpg)

---

## 3. PCB tour (your silkscreen)

![Top view — regulators and connectors](photos/01-buffalo-iii-se-pro-assembled.jpg)

### 3.1 Digital input (top edge — coax S/PDIF)

Solder pads left → right (your build uses **coax only**):

| Pad | Signal | Coax wiring |
|-----|--------|-------------|
| **SPDIF** | S/PDIF data | RCA **center** |
| **GND** | Return | RCA **shield** (star ground strategy — parent guide §9.2) |
| **DCK**, **D1**, **D2** | I²S / serial (optional USB input) | Leave open for coax-only; wire from USB interface if using [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) — stack options (Amanero / Hermes / Cronus): [`references/OPTIONAL-USB-INPUT.md`](../references/OPTIONAL-USB-INPUT.md) |

Optional: green **DIN** terminal on the **bottom** for chassis wiring if you prefer screw terminals over soldering the top pads ([manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html) u.FL / DIN options).

### 3.2 Power, stack, and service

| Location | Label | Purpose |
|----------|--------|---------|
| Bottom-left | **2-pin green** | **VD** + **GND** from **Centaur** (verify **+/−** on silkscreen before first power) |
| Bottom | **EXT_IO** | Expansion / extra I/O — leave unpopulated unless manual calls for a cable |
| **Bottom side** | Stack **03** / **04** | **Female** 1×3 → Mercury **IN_L** / **IN_R** |
| Left | **I²C** (`3.3V`, `GND`, `SDA`, `SCL`) | Optional external control — not required for S/PDIF listen |

### 3.3 Status and firmware

| Item | Notes |
|------|--------|
| **LOCK** / **A_MUTE** terminal (right) | Wire **front-panel LEDs** here (polarity per silkscreen); terminal is fitted — LEDs are not yet |
| **SW1** | Input source (**S/PDIF** vs serial), PCM format/length (serial), **ES9038 filters** — see [§8](#8-dip-switches-sw1--sw2) |
| **SW2** | Automute, OSF, IIR/DPLL (mainly serial) — coax: leave factory defaults |
| **ADC** header (see manual) | Digital volume pot or **3.3 V → PB4** jumper |

### 3.4 Regulator modules (already installed)

| Module | Sticker | Rail |
|--------|---------|------|
| Left **Trident-SR** | 3.3 | ~3.3 V local |
| Center **Trident-SR** | 3.3 | ~3.3 V local |
| Right **Trident-SR** | 1.3 | ~1.2–1.35 V DAC core |
| **AVCC SR** (top) | — | **AVCC_L** / **AVCC_R** |

**Critical limit:** **VD** must stay **≤ 5.25 V**; aim **5.00–5.10 V** loaded. Trident SR inputs are rated for **≤ 5 V** in the stock configuration — overdriving **VD** damages regulators or the DAC.

---

## 4. Kit bags (Buffalo only — not Placid / Mercury passives)

### 4.1 `06-buffalo-misc-bag` (reserve for this board)

![Buffalo misc bag](../photos/06-buffalo-misc-bag-pot-terminals.jpg)

Typical contents:

| Item | Install on Buffalo |
|------|---------------------|
| Green **terminal block** | **VD/GND** and/or **DIN** (match empty footprints on **your** silkscreen) |
| **Pot** + wire | **ADC** volume (§6) — or keep for spare if you jumper full scale |
| Pin **headers** | Stack and any remaining **1×N** positions per silkscreen |

### 4.2 `10-accessory-bag` (shared — split by function)

![Accessory bag](../photos/10-accessory-bag-pot-heatsinks-r2.jpg)

| Item | Buffalo | **Not** Buffalo |
|------|---------|------------------|
| **3× heatsinks** + screws + **thermal tape** | Clip/bolt to **Trident SR** tabs ( **1.3 V** runs hottest on ES9038 ) | — |
| **4-pos green terminal** | **VD/GND** or **DIN** if you still need a block | — |
| **Pot + harness** | **ADC** (use **one** pot total — misc bag may duplicate) | — |
| **732 Ω “R2 fixed”** | **Do not** install on Buffalo | **Centaur** 5 V trim substitute — see Centaur guide |
| Standoffs / screws | Mount Buffalo in chassis | Any module |

**Mercury R1/R2 (60.4 Ω)** come from the **Mercury** kit, not these bags.

### 4.3 Missing Trident heatsinks?

Kits ship **3× small sinks + screws + thermal tape** in the **separate accessory zip** ([`10-accessory-bag`](../photos/10-accessory-bag-pot-heatsinks-r2.jpg)) — not in the Mercury or Placid passive bags. If you truly have none:

1. **Search again:** Buffalo kit box, envelope with pot/heatsinks, packing peanuts; sinks are small and easy to miss.  
2. **Ask Twisted Pear:** **feedback@twistedpearaudio.com** — part description “Buffalo III SE Pro Trident SR heatsink kit (×3)” + order date.  
3. **Substitute (DIY):** **3×** low-profile **stick-on** or **clip-on** sinks on the **hot power parts** of each **Trident-SR** (see [`05-trident-sr-v20-1p3-closeup.jpg`](photos/05-trident-sr-v20-1p3-closeup.jpg)) using **thermal tape** or a **thin** paste layer. Keep fins clear of the Buffalo PCB and **AVCC SR**. Match height to your stack/chassis clearance.  
4. **Bring-up without sinks:** OK for **short** Stage B checks (**5 V**, minutes) if **1.3 V** Trident never gets **too hot to touch** and **VD** / Trident **OUT** voltages stay stable. **Not** OK for long listening — ES9038 **1.3 V** Trident runs hottest; unsinked parts can overheat or drift.

### 4.4 Third-party heatsinks (instead of TPA)

TPA does not publish a spare part number for the kit sinks. The **Trident-SR** card is a small shunt/series regulator PCB; the kit parts are **short finned sinks** + **thermal tape** (sometimes screw + nut) on the **hottest power package** on that module — see [`05-trident-sr-v20-1p3-closeup.jpg`](photos/05-trident-sr-v20-1p3-closeup.jpg). **AVCC SR** does not need one of these three.

**Before you buy:** with the module **unplugged**, note which part will get the sink (usually the **regulator IC / power tab**, not the large black **capacitors**). Measure **clearance** to the Buffalo main board and **AVCC SR** after plug-in; stay roughly **≤ 10–12 mm** fin height unless your stack has more air gap.

| Approach | When to use | Examples (search terms / lines) |
|----------|-------------|----------------------------------|
| **Adhesive finned sink** | Easiest; matches most TPA builds | **~14×14×10 mm** or **19×19×9.5 mm** **aluminum PCB heatsink** + **8810 thermal tape** or **0.5 mm thermal pad**. Brands: **Fischer SK 104** / **SK 579**, **Wakefield** small stick-on, **Aavid** (Penn) **7027/7028** series. |
| **SOT-223 clip sink** | If the hot part is **SOT-223** with a **tab** | **Aavid 576200-B00000-G** (or clone “SOT-223 heatsink clip”). Needs room for clip legs; do not short neighbors. |
| **Paste + small sink** | You already have **Halnziye** paste (Mercury bag `03`) | Thin paste, **light** pressure; **do not** over-torque screws on a daughterboard. Prefer tape if unsure. |

**Where to order (EU / NL-friendly):**

| Supplier | How to find parts |
|----------|-------------------|
| **[Mouser](https://www.mouser.com)** / **[DigiKey](https://www.digikey.com)** | Search `PCB heatsink adhesive`, `SOT-223 heatsink`, `thermal tape 8810`. Filter **in stock**; buy **3** identical sinks. |
| **[Farnell / element14](https://nl.farnell.com)** | Same keywords; good for Fischer / Wakefield in Europe. |
| **[RS Benelux](https://benl.rs-online.com)** | “Heatsink adhesive PCB”, 3M thermal tape. |
| **[Conrad](https://www.conrad.nl)** | “Koellichaam” + size; often smaller hobby sinks. |
| **Amazon / AliExpress** | “14mm aluminum heatsink thermal adhesive” — fine for **3×** sets; check height and tape quality. |

**diyAudio:** [Buffalo III-SE-Pro 9028/9038 thread](https://www.diyaudio.com/community/threads/introducing-the-buffalo-iii-se-pro-9028-9038.313476/) — ES9038 **~220 mA** on **VDD** explains why the **1.3 V** Trident needs the best sink contact; all three Tridents still benefit from cooling.

**Mounting rules:** **3×** sinks on **3× Trident-SR** only; thin interface; fins pointing into **open air** (not pressed against another PCB); re-check after install that **VD** is still **5.0–5.10 V** and nothing on the Trident module shorts to the Buffalo.

---

## 5. Build order (through-hole)

Work when **Centaur** is bench-tested (**5.0 V**, no load) but **before** you depend on listening tests.

1. **Trident heatsinks** — thin thermal interface; **1.3 V** Trident first; ensure no short to adjacent parts.  
2. **Female 1×3 headers** on **bottom** at stack positions **03** and **04** (I/V to Mercury).  
3. **VD/GND** — your **bottom-left 2-pin** block is the likely Centaur landing point; meter polarity before first **5 V**. Add a **bottom DIN** block only if you want screw terminals for digital instead of top **SPDIF** pads.  
4. **LOCK** / **A_MUTE** — solder LED leads to the **right-edge** terminal already fitted; check polarity on silkscreen.  
5. **ADC** pot **or** full-scale jumper (§6).  
6. **Mechanical** — standoffs in chassis; **do not** power until Centaur is wired to **VD/GND** only.  
7. **Later (system wiring):** coax to **DIN**, stack to Mercury, DIP switches ([§8](#8-dip-switches-sw1--sw2)).

**Do not** connect **Placid ±15 V** to Buffalo — analog rails go to **Mercury** only.

---

## 6. Digital volume (ADC pot)

The pot does **not** attenuate analog signal. Firmware reads the ADC and sets ES9038 digital volume.

| ADC pin | Connect to |
|---------|------------|
| **PB4** | Pot **wiper** |
| **3.3 V** | One pot end |
| **GND** | Other pot end |

**Fixed full scale (no pot):** jumper **3.3 V** to **PB4** (confirm against current manual diagram).

---

## 7. Stack mechanics (Mercury)

- **Female** headers on **Buffalo bottom**; **male** long pins on **Mercury** **IN_L** / **IN_R** pointing **up** toward the DAC.  
- Use supplied **standoffs** so the stack clears the chassis and headers seat fully.  
- First **Buffalo-only** bring-up: leave Mercury **unstacked** or keep **±15 V** off Mercury until Placid is trimmed ([`../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](../placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md)).

---

## 8. DIP switches (SW1 / SW2)

Full tables, coax vs USB presets, and troubleshooting: [`../references/BUFFALO-DIP-SWITCHES.md`](../references/BUFFALO-DIP-SWITCHES.md).

**Your board (photos 2026-10-15):** [`photos/06-sw1-dip-switch.jpg`](photos/06-sw1-dip-switch.jpg) · [`photos/07-sw2-dip-switch.jpg`](photos/07-sw2-dip-switch.jpg) — decoded in the reference doc [§ Your board](../references/BUFFALO-DIP-SWITCHES.md#your-board--photographed-settings-2026-10-15). Summary: **SW1-1 ON** (coax OK); **SW1-6…8** all OFF = **brickwall** filter (consider **ON, ON, ON**); **SW2-3/4 ON** = 47.44 kHz IIR; **SW2-5…8 OFF** = widest DPLL.

**Coax-only (target):**

| Switch | Set to | Purpose |
|--------|--------|---------|
| **SW1-1** | **ON** | **S/PDIF** input (top **SPDIF** pad or **DIN**) |
| **SW1-6 … SW1-8** | Start **ON, ON, ON** (fast linear) or try **ON, ON, OFF** (apodizing) | ES9038 digital filter |
| **SW2** | Factory (often all **OFF**) | Optional; mostly for **serial** path |

**Power-cycle** after changing any switch. With valid coax, **LOCK** should follow firmware behavior (§11).

**USB / I²S later:** **SW1-1 OFF**, **SW1-2/3 ON/ON** for typical **I²S**, configure **SW2** per the reference doc.

---

## 9. Centaur → Buffalo wiring

| Centaur **DC_OUT** | Buffalo |
|--------------------|---------|
| **+** | **VD** |
| **GND** | **GND** (and chassis **star** ground bus) |

- **Gauge:** short and heavy enough for **~500 mA** peaks (ES9038PRO + Tridents).  
- **Sequence:** tie **GND** at star first, then **VD**.  
- Re-check **5.0–5.10 V** at the **VD** terminal under Buffalo idle load.

---

## 10. S/PDIF (coax) — top pads or DIN

For consumer coax from a rear **RCA** → **top-edge** pads (§3.1):

| RCA | Buffalo pad |
|-----|-------------|
| Center | **SPDIF** |
| Shield | **GND** (adjacent **SPDIF** pad) |

Use **75 Ω** coax; keep internal run short. Shield bonding strategy: usually **one** end to star ground (often at RCA) — see parent guide §9.2.

**DIP switches:** set **SW1-1 ON** for coax before lock tests — see [§8](#8-dip-switches-sw1--sw2).

---

## 11. Bench test — Stage B (Buffalo only)

**Prerequisites:**

- [ ] **Centaur** at **5.00–5.10 V** ([`../centaur-build/CENTAUR-ASSEMBLY.md`](../centaur-build/CENTAUR-ASSEMBLY.md))  
- [ ] Mercury **not** on **±15 V** (unstacked or Placid off)  
- [ ] Downstream amp volume **low** if you probe outputs later  

**Steps:**

1. **DMM** on **VD** vs **GND** — confirm **5.0–5.25 V** before and after connect.  
2. Apply power. Measure Trident **OUT** pins (service / silk labels): expect ~**3.3 V** on 3.3 V Tridents and ~**1.25–1.35 V** on the **1.3 V** Trident.  
3. **Heat:** Trident tabs with heatsinks run **warm** — normal.  
4. Apply valid **S/PDIF** (after DIN wired): **LOCK** LED should indicate lock per firmware.  
5. **A_MUTE** behavior per firmware when signal absent/present.

**Not in Stage B:** balanced line level at Mercury outputs — that is Stage C ([`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §10).

---

## 12. Troubleshooting

| Symptom | Check |
|---------|--------|
| No **3.3 V** / **1.3 V** Trident outputs | **VD** present; wrong **VD** polarity; missing Trident module |
| **VD** reads high | **Centaur VR1**; never exceed **5.25 V** |
| **5 V** sags / Centaur hot | Short on Buffalo, bad solder on **VD** terminal, thin wire |
| No **LOCK** | **DIN** wiring, source output, 75 Ω path, **SW1** input select |
| One channel dead after stack | Mercury headers seated; Mercury **±15 V** (Stage C) |

---

## 13. When this module is “done”

- [ ] Heatsinks on all **Trident SR** modules that run hot in ES9038 builds  
- [ ] **VD/GND** terminal wired to **Centaur**; **5.0–5.10 V** at Buffalo under idle  
- [ ] Stack **female** headers on bottom; standoffs planned  
- [ ] **LOCK** / **A_MUTE** LEDs wired to **right** terminal  
- [ ] **ADC** pot or **3.3 V → PB4** jumper  
- [ ] Coax to **SPDIF** / **GND** (top) or **DIN**; **SW1** set for **S/PDIF**  
- [ ] Stage B voltages and **LOCK** with a coax source  

**Next:** [`../mercury-build/MERCURY-ASSEMBLY.md`](../mercury-build/MERCURY-ASSEMBLY.md) · stack · Stage C in [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §10.
