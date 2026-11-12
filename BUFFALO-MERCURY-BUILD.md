# Twisted Pear Buffalo III SE Pro + Mercury — Complete build guide

**Up:** [`README.md`](README.md) · **Handoff:** [`HANDOFF.md`](HANDOFF.md) · **Modules:** [Placid](placid-hd-bp-build/README.md) · [Centaur](centaur-build/README.md) · [Buffalo](buffalo-build/README.md) · [Mercury](mercury-build/README.md)

**Your configuration:** ES9038PRO · Mercury V1.1 I/V · Centaur (5 V) · Placid HD-BP 2.1 (±15 V) · Amplimo **18011** (2×9 V, 30 VA) · Amplimo **28013** (2×15 V, 50 VA) · **coax S/PDIF** (default) · optional **USB → I²S** add-on — [§1.3](#13-optional-usb-input-i2s-serial) · single chassis.

**Project materials** (photos, PDFs, links): see [`README.md`](README.md) in this folder — `photos/`, `docs/`, `references/`.

Official references (read alongside this guide):

- [Buffalo III SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)
- Placid HD 2.1 guide — local: [`docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf`](docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf)
- Buffalo III integration — local: [`docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf`](docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf)
- First module tips — local: [`docs/leonvb-Building_your_first_module_V1.1.pdf`](docs/leonvb-Building_your_first_module_V1.1.pdf)
- [Legato manual](http://www.twistedpearaudio.com/docs/linestages/legato_user_manual_1.0.2.pdf) (online; general TPA populate order)
- Buffalo **DIP switches (SW1 / SW2):** [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md)
- More links: [`references/OFFICIAL-LINKS.md`](references/OFFICIAL-LINKS.md)
- Forum build inspiration: [My Buffalo III ES9018 build](http://www.twistedpearaudio.com/forum/posts/t4080-My-Buffalo-III-ES9018-build) (layout only; your boards are newer)

---

## 1. System block diagram

```mermaid
flowchart TB
  subgraph mains [Mains 230V]
    IEC[IEC inlet fuse switch]
  end
  subgraph xfmr [Transformers]
    T9[Amplimo 18011 2x9V]
    T15[Amplimo 28013 2x15V]
  end
  subgraph psu [Power supplies]
    Centaur[Centaur 5V]
    PlacidBP[Placid HD-BP plus minus 15V]
  end
  subgraph digital [Digital]
    B3[Buffalo III SE Pro ES9038]
    Trident[Trident SR x3 AVCC SR]
  end
  subgraph analog [Analog]
    Merc[Mercury V1.1]
    Out[XLR and RCA]
  end
  SPDIF[Coax SPDIF in]
  USBopt["USB I2S optional"]
  IEC --> T9
  IEC --> T15
  T9 --> Centaur
  T15 --> PlacidBP
  Centaur -->|VD 5V| B3
  PlacidBP -->|PWRL PWRR| Merc
  B3 -->|stacked I/V headers| Merc
  Merc --> Out
  SPDIF --> B3
  USBopt -.->|DCK D1 D2| B3
```

### 1.1 Modules in the block diagram — what each one does

#### Mains and safety

| Module | Purpose |
|--------|---------|
| **IEC inlet, fuse, and switch** | Brings **230 V AC** into the chassis safely. The **fuse** protects against faults; the **switch** lets you power the DAC off without unplugging. The **IEC shell** should bond to **chassis earth (PE)** so the metal case stays at safety potential. |

#### Transformers (AC only — not connected to signal)

| Module | Purpose |
|--------|---------|
| **Amplimo 18011** (30 VA, **2×9 V**) | Steps mains down to low-voltage **AC** for the **digital** supply chain. One **9 V** secondary feeds the **Centaur**; the other winding stays unused in this build (or reserved for a future USB/aux supply). |
| **Amplimo 28013** (50 VA, **2×15 V**) | Steps mains down for the **analog** supply. Its **two 15 V** secondaries feed the **Placid HD-BP** as a bipolar source (one winding for the positive rectifier half, one for the negative). |

#### Power supply boards (AC → clean DC)

| Module | Purpose |
|--------|---------|
| **Centaur** | **Series-regulated ~5 V** supply sized for the higher current of **ES9038** Buffalo builds. It replaces an older **Placid HD** on many Pro kits. Output powers the Buffalo **VD** input, which in turn feeds all on-board **Trident SR** and **AVCC SR** modules. Quiet, stable **5 V** here reduces digital noise on the DAC chip. |
| **Placid HD-BP 2.1** | **Bipolar shunt-regulated** supply: **+15 V**, **GND**, and **−15 V** from one board. Shunt regulation trades efficiency for very low noise and stiff regulation — ideal for analog op-amp stages. Powers **Mercury** (`PWRL` and `PWRR`). |

#### Digital section (on and around the Buffalo board)

| Module | Purpose |
|--------|---------|
| **Buffalo III SE Pro** | Main **DAC module** built around the **ES9038PRO**. Accepts **S/PDIF** (and I²S on other pins if you add them later). The chip converts digital audio to **balanced current** on its output pins; it does **not** drive speakers or line level by itself — it needs an **I/V stage** (Mercury). Includes **on-board firmware** (DIP switches), **Crystek 100 MHz clock**, and headers for power, inputs, and stacking to Mercury. |
| **Trident SR** (×3, on your board) | Small **series shunt regulators** that create the DAC’s local rails from **VD (~5 V)**: typically **~3.3 V** for **DVCC** and **VDD_XO**, and **~1.2–1.3 V** for **VDD** (DAC core). Each rail is regulated right at the chip for lower noise than one big off-board regulator. |
| **AVCC SR** | Dedicated **ultra-low-noise** regulator(s) for the DAC’s **analog reference (AVCC)** — left and right (**AVCC_L / AVCC_R**). Clean AVCC is critical for THD and channel separation; this module sits over the DAC for short, low-impedance paths. |

#### Analog section

| Module | Purpose |
|--------|---------|
| **Mercury V1.1** | **Current-to-voltage (I/V) output stage** designed for high-output ESS chips (especially **9038**). It converts the DAC’s output **current** into **voltage**, applies a **low-pass filter**, drives **balanced** outputs, and includes **balanced-to-single-ended** conversion with a **relay** to avoid turn-on/off thumps. Stacks under the Buffalo via pin headers so analog connections stay short. |
| **XLR and RCA** | **Outputs to your system.** **XLR** carries Mercury’s **balanced** line level (best noise rejection). **RCA** uses Mercury’s **single-ended** tap (often via the relay-muted SE path) for consumer preamps or amps with unbalanced inputs. |

#### Input (not in the “digital” box on the diagram, but part of the system)

| Module | Purpose |
|--------|---------|
| **Coax S/PDIF in** | **Default digital input** in this build plan. **75 Ω** coax to the Buffalo **SPDIF** pin (on-board comparator → ES9038). |
| **USB → I²S (optional)** | **Not on the Buffalo PCB.** Add a separate **USB-to-serial** interface (e.g. **Amanero** alone, or **Amanero + Hermes + Cronus**) and wire **DCK / D1 / D2 / GND** to the Buffalo. See [§1.3](#13-optional-usb-input-i2s-serial) and [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md). |

**How they work together:** Mains → transformers → **Centaur** (digital juice) and **Placid** (analog juice) run in parallel. **S/PDIF** tells the **Buffalo/ES9038** what to play; **Trident** and **AVCC** keep the chip’s supplies clean; **Mercury** turns chip current into listenable line level on **XLR/RCA**.

**Signal path:** Coax S/PDIF → Buffalo (on-board comparator) → ES9038PRO current outputs → Mercury (I/V + filter + bal/SE + relay) → XLR balanced and/or RCA single-ended.

**Ground:** One **star ground** in the chassis (earth bolt + DC ground bus). Keep AC wiring twisted and away from signal and I²S/S/PDIF leads.

### 1.2 Wiring diagram — connections, wire types, connector positions

**Open the diagram (recommended):** in Explorer, open [`diagrams/system-wiring.html`](diagrams/system-wiring.html) with your browser (Chrome/Edge). The diagram is **embedded** in that file so it does not depend on a separate image load.  
**Vector source:** [`diagrams/system-wiring.svg`](diagrams/system-wiring.svg) (edit this file; then run `node diagrams/build-html.js` to refresh the HTML).

Markdown preview often **does not show** [`diagrams/system-wiring.svg`](diagrams/system-wiring.svg). Use the HTML file above instead of clicking the preview image.

**[Open system wiring diagram (HTML)](diagrams/system-wiring.html)**

Each board is drawn as a **top view** with its connectors at the positions given in the module guides. Items marked **\*** are not confirmed on your silkscreen yet.

| # | From (board · position) | To (board · position) | Wire type |
|---|-------------------------|-----------------------|-----------|
| 1 | IEC **L** / **N** (rear panel) | **18011** and **28013** primaries (2× white each) | 230 V AC mains, twisted; fuse in **L** (§5.1) |
| 2 | IEC **PE** | Chassis **star ground** | Green/yellow earth |
| 3 | **18011** Black + Red | **Centaur AC IN** · 2-pin green, bridge end (top) | 9 V AC twisted pair; Orange/Yellow taped |
| 4 | **28013** Red + Yellow | **Placid S1A / S1B** · top, above **right** half (A) | 15 V AC twisted pair → **+15 V** |
| 5 | **28013** Blue + Grey | **Placid S2A / S2B** · top, above **left** half (B) | 15 V AC twisted pair → **−15 V** |
| 6 | **Centaur DC_OUT +** / **GND** · output end | **Buffalo VD / GND** · 2-pin green, bottom-left\* | Short heavy DC pair; GND also to star |
| 7 | **Placid OUT − / GND / +** · bottom | **Mercury PWRL** and **PWRR** · left edge | **Three** wires (+15 V, GND, −15 V) to **each** block (same rails; fan from one OUT or parallel jumpers); **GND** also ties to **star** |
| 8 | RCA coax in | **Buffalo SPDIF** + **GND** pads · top edge, left | 75 Ω coax, &lt;15 cm |
| 9 | **Buffalo 03 / 04** · underside, female 1×3 | **Mercury IN_L / IN_R** · centre, male 1×3 | Direct header stack (no wires) |
| 10 | **Mercury OUT_L / OUT_R** · top / bottom edge\* | XLR L / R | Balanced line: **+** → pin 2, **−** → pin 3; pin 1 → chassis star |
| 11 | **Mercury X1 / X2** (if fitted) | RCA out L / R\* | Single-ended line (optional) |
| 12 | **Buffalo LOCK / A_MUTE** · right edge | Front-panel LEDs | Thin hookup wire, LED polarity |
| 13 | Volume pot | **Buffalo ADC** header\* (PB4 / 3.3 V / GND) | 3-wire pot harness |
| 14† | Rear **USB** jack | USB interface board | USB data cable |
| 15† | Interface **BCLK / LRCK / DATA / GND** | Buffalo **DCK / D1 / D2 / GND** · top or **DIN** | Short twisted signal wires |
| 16† | **18011** 2nd winding or USB **VBUS** | Interface **+5 V / GND** (if needed) | Not from **Centaur** |

†Rows 14–16 only if you add USB per [§1.3](#13-optional-usb-input-i2s-serial).

**Verify before soldering:** Buffalo **VD/GND** location and **+/−**; **ADC** header position; which Mercury edge carries **OUT_L** vs **OUT_R**; **X1/X2** channel; pin order on every terminal. If Placid **OUT** shows the wrong sign, swap the two **28013** pairs between **S1** and **S2** (§5.2).

**Optional USB input** is shown on the same diagram as a **dashed** block (not in your kit BOM). Details: [§1.3](#13-optional-usb-input-i2s-serial).

### 1.3 Optional USB input (I2S serial)

The Buffalo III SE Pro has **no USB port**. USB playback means adding a **USB → I²S (serial PCM/DSD)** board and selecting **serial input** in firmware. **Centaur, Placid, Mercury, and the stack are unchanged.**

**Deep dive (coax vs USB, Amanero / Hermes / Cronus, Audiophonics Ian Canada alternative, Raspberry Pi / Volumio host, bring-up):** [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) · [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) · Pi streamer: [`§ Pi`](references/OPTIONAL-USB-INPUT.md#connecting-a-raspberry-pi-volumio-to-the-dac) · **cheap Pi → coax:** [`Digipi+ PRO`](references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif).

```mermaid
flowchart LR
  PC[PC USB]
  USBIF[USB to I2S interface]
  BUF[Buffalo DCK D1 D2 GND]
  PC --> USBIF
  USBIF -->|short twisted pairs| BUF
```

#### Twisted Pear digital front-end (optional)

Many builders keep **coax S/PDIF** as in [§9.2](#92-coax-spdif-consumer). When the source is a **PC**, a common upgrade path is:

| Stage | Module | Role |
|-------|--------|------|
| USB host → serial | **Amanero** (Combo384 class) | USB audio → **BCLK / LRCK / DATA** |
| Isolation | **Hermes-Amanero** (optional) | Galvanic isolation — blocks PC ground noise |
| Timing | **Cronus** (optional) | Low-jitter **master clocks**; Amanero in **slave** mode |

**Minimum:** Amanero → Buffalo **DCK / D1 / D2 / GND**. **Full stack:** PC → Amanero → Hermes → Cronus → same Buffalo pads (short I²S). Isolation and reclocking live in the USB chain; they do not replace Centaur or change Mercury wiring.

```mermaid
flowchart TB
  PC[Computer USB]
  AM[Amanero]
  HE[Hermes optional]
  CR[Cronus optional]
  BUF[Buffalo serial pads]
  PC --> AM
  AM --> HE
  HE --> CR
  CR -->|DCK D1 D2 GND| BUF
```

With **Cronus**, plan for **Amanero slave firmware** and possibly external **MCK** — start with simple USB + on-board Buffalo clock first; details in [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md).

**Audiophonics path:** if Hermes/Cronus are unavailable, use **Amanero + Ian Canada BridgePi + FifoPi** instead — details in [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md). **Two chassis** (Pi streamer + DAC) and **18011/28013** layout for that stack: [Ian Canada — two housings](references/USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path).

#### What to buy (not in your current kit)

| Item | Role |
|------|------|
| **USB interface** | Converts USB audio to **BCLK (DCK)**, **LRCK (D1)**, **DATA (D2)**. Common: **Amanero** combo384; TPA builds often use **Amanero + Hermes + Cronus** (reclocking). |
| **~5 V for the interface** | **Do not** steal from **Centaur** (that rail is Buffalo **VD**). **Ian Canada + Pi in second chassis:** Amanero from **USB VBUS** (Pi/PC); **18011** spare → **FifoPi J5 3.3 V** only — see [two housings](references/USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path). Single-box or PC-only: optional **5 V** from spare 9 V winding if not using **VBUS**. |
| **Chassis USB jack** | Rear **USB-B** (or USB-C adapter) to the interface board, mounted **near the Buffalo**. |

Confirm pin names and **I²S format** (standard I²S vs left-justified) in the interface manual. Match **SW1-2/3** on the Buffalo to that format ([firmware table](https://github.com/twistedpearaudio/Buffalo-III-SE-Pro-On-Board-Firmware)).

#### Buffalo wiring (serial)

Top-edge pads (or **DIN** terminal on the **bottom** if you use screw terminals — see [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)):

| Buffalo | Connect to USB interface |
|---------|---------------------------|
| **DCK** | Bit clock (BCLK) |
| **D1** | LRCK / frame clock (PCM) |
| **D2** | Serial data |
| **GND** | Signal return (star-ground strategy same as S/PDIF) |
| **SPDIF** | Leave unused when using serial |

Keep leads **short** (&lt;15 cm), twisted where possible, and **away from toroids and mains**.

#### Firmware DIP switches (standard stereo firmware)

Summary only — full **SW1** / **SW2** tables, filter names, and DPLL encoding: [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md).

| Switch | Coax S/PDIF (this build) | USB / I²S serial |
|--------|--------------------------|------------------|
| **SW1-1** | **ON** = S/PDIF | **OFF** = **SERIAL** (PCM/DSD) |
| **SW1-2 / SW1-3** | (ignored for S/PDIF) | **ON / ON** = **I²S** (typical; match interface) |
| **SW1-4 / SW1-5** | (ignored for S/PDIF) | Word length — often **ON / ON** = 32-bit |
| **SW1-6–8** | Filter selection | Same as S/PDIF path |
| **SW2** | Factory defaults OK for coax | Automute, OSF, IIR/DPLL — see reference doc |

Power-cycle after changing switches. Use **LOCK** LED and listening tests from a PC USB source.

#### Clocking (default vs advanced)

- **Default (recommended first):** Buffalo keeps the **on-board 100 MHz Crystek** clock; interface supplies **BCLK/LRCK/DATA**; **SW1-1 OFF** for serial. No change to Trident wiring.
- **Advanced:** External **master clock (MCK)** into the Buffalo — manual requires **omitting VDD_XO** to the on-board clock regulator. Used with **Cronus**-class reclocker setups; follow TPA forum notes for your exact interface firmware (e.g. Amanero **slave** firmware when Cronus is clock master).

#### Dual inputs (coax + USB)

You may wire **both** coax **SPDIF** and **USB/I²S** to the Buffalo. Use **only one source at a time** and flip **SW1-1** (S/PDIF vs serial) when switching.

Wiring table rows **14–16†** in [§1.2](#12-wiring-diagram--connections-wire-types-connector-positions) and the **dashed purple** paths on [diagrams/system-wiring.html](diagrams/system-wiring.html).

Full signal steps: [§9.4](#94-optional-usb--i2s-serial-input). Module prep: [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md) §3.1 (DCK/D1/D2 pads).

---

## 2. Resolved unknowns (read before soldering)

### 2.1 Mercury gain resistors (ES9038PRO)

Your DAC is **ES9038PRO** (four parallel DAC sections per channel → much higher output current than ES9028). Mercury kits ship several **R1/R2** transimpedance values on tape.

| Resistor value in kit | Typical use |
|----------------------|-------------|
| **60.4 Ω** | **ES9038PRO** (your chip) — install at **every** silkscreen **R1** and **R2** position per channel (match bag label to PCB) |
| 243 Ω | ES9028PRO / lower-current ESS |
| 121 Ω | Alternate / fine-tune (only if 60.4 Ω gives wrong level — verify with TPA if needed) |
| 499 Ω | Legacy / other ESS parts — **do not use** on ES9038PRO |

**Action:** Solder only the **60.4 Ω** strips to **R1_***, **R2_*** pads. Bag the unused values for spares.

**CF1:** Install supplied **2.2 nF** WIMA caps at **CF1_L** and **CF1_R** (and any second CF positions in the kit). Russ White described optional **~20 kHz / ~30 kHz** filter corners; if your PCB has a jumper or alternate cap sites, leave default kit parts unless you have the Mercury manual.

**Relay K1:** DPDT for bal/SE mute — follow silkscreen pin 1 / coil polarity; omit only if you will never use single-ended output (not recommended).

### 2.2 Centaur (5 V for Buffalo)

**Step-by-step populate and bench test:** [`centaur-build/CENTAUR-ASSEMBLY.md`](centaur-build/CENTAUR-ASSEMBLY.md).

- **Role:** High-current **~5 V** supply for Buffalo **VD** (all Trident SR and AVCC SR inputs are fed from **VD** on this board).
- **Input:** One secondary of **18011** (see §5). Left green terminal = **AC** from transformer (after fuse; often via bridge on board).
- **Output:** Right green terminal = regulated **DC** (typically **+** and **−** or **VOUT** and **GND** — measure with meter before connecting DAC).
- **Target voltage:** **5.0–5.25 V DC** at no load, then **5.0 V** under Buffalo load ([BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html): do **not** exceed **5 V** at Trident SR inputs when using stock modules).
- **Current budget:** Plan **~500 mA** for ES9038PRO digital + regulators (Centaur was introduced for higher current than Placid HD).

**Verify on your bench:** Transformer only → Centaur → meter on output. Adjust onboard trim (if present) to **5.00–5.10 V** before connecting Buffalo.

### 2.3 Accessory bag (separate zip bag)

![Accessory bag contents](photos/10-accessory-bag-pot-heatsinks-r2.jpg)

This bag is **not** the Mercury or Placid through-hole parts. It is **Buffalo / Centaur support hardware** and optional **fixed-voltage** parts for a power supply.

| Item in bag | Purpose |
|-------------|---------|
| **Potentiometer + 3-wire harness** | **Digital volume** for the Buffalo. Plug onto the **ADC** header: wiper → **PB4**, ends → **3.3 V** and **GND** (see [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)). The pot does not sit in the analog signal path — firmware sets the ES9038 volume over I²C. For always full scale, jumper **3.3 V → PB4** and skip the pot. |
| **3× small heatsinks + screws/nuts** | Clip-on cooling for **hot regulators** (typically the **Trident SR** modules on the Buffalo; the **1.3 V** Trident runs warmest on ES9038 builds). |
| **Thermal tape** | Mount heatsinks where you cannot bolt to a tab — conducts heat, keeps the device electrically isolated. |
| **Green 4-position terminal block** | Solder-in **screw terminal** for chassis wiring (power or I/O — match an empty **4-pin** footprint on your boards). |
| **Resistor on label “R2 … Fixed … 732 Ω”** | **Fixed output-voltage set** resistor: replaces a **trimmer** on the supply PCB once you have tuned the voltage with a meter. Solder at **R2** only on the board named on the label; **omit the trimmer** when using the fixed part. |
| **Two resistors on tape (pair)** | **Matched pair** for a **bipolar** supply (one value per rail, e.g. Placid **A** / **B** sides). Install only if your Placid kit calls for fixed resistors instead of **VR2** trims. |

**Before soldering the 732 Ω (or any “R2 fixed” part):**

1. Read the **full** label — confirm **which module** (usually **Centaur** for **5 V** in this build, not Mercury **R1/R2** transimpedance).
2. Find an empty **R2** (or **VR2** alternate pads) on that PCB and compare with the [Placid HD 2.1 guide](docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) fixed-value table (for Placid HD, **~402 Ω** → **15 V**, **~2 kΩ** → **5 V** with the stock reference — **732 Ω is not** the Placid HD 5 V value).
3. **First bring-up:** use the **trimmers**, measure **5.0 V** (Centaur) and **±15 V** (Placid), then swap in a fixed resistor only if it matches the measured trim value.

The smaller Buffalo bag in photo `06-buffalo-misc-bag-pot-terminals.jpg` may duplicate the pot/terminals; use **one** pot for volume and keep spares in the parts box.

---

## 3. Build order (recommended)

1. Placid HD-BP (analog supply) — bench test ±15 V  
2. Centaur — bench test 5 V  
3. Mercury — populate through-hole  
4. Buffalo — headers, terminals, LEDs, pot  
5. Chassis — mains, transformers, star ground  
6. DC wiring — supplies to boards  
7. Stack DAC on Mercury — signal + mechanical standoffs  
8. S/PDIF + outputs  
9. Staged power-up (§9)

---

## 4. Placid HD-BP 2.1 — populate and adjust

**Detailed step-by-step (your kit photos, designator table, bench test):** [`placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md).

Follow [Placid HD 2.1 guide](http://www.twistedpearaudio.com/docs/community_docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf).

### 4.1 Assembly

- Populate **shortest → tallest**: resistors, small caps, ICs (if not pre-mounted), **thermally couple** QN3/QN5 and QP3/QP5 pairs before soldering.
- Mount **TO-220** transistors on heatsinks with thin thermal paste, then solder. **MJF127 (PNP) → QP1/QP2**, **MJF122 (NPN) → QN1/QN2** — same pinout, so they fit either footprint; swapping them burned R1/R2 on 2026-10-17 ([`placid-hd-bp-build/BUILD-LOG.md`](placid-hd-bp-build/BUILD-LOG.md)).
- **Side A / Side B:** Parts labeled **A** vs **B** are mirror halves (+ and − rails).
- Large electrolytics **C1A/C1B**: observe **+** polarity on silkscreen.

### 4.2 First power-up (no load)

1. **VR1A/VR1B** (current): ~**500 Ω** on the **outer two pads of the VR1 footprint** (safe start). Not the R1 pads — **R1** is the 1 Ω CCS sense resistor.  
2. **VR2A/VR2B** (voltage): ~**1 kΩ** on the **outer two pads of the VR2 footprint** (then tune to **15 V** live); fixed **~402 Ω** only if replacing **VR2** later.  
3. Connect **28013** secondaries (§5.4) — **no DC load** yet. First power: **one half at a time**.  
4. **Bench:** apply mains through an **isolated variac** plus a **dim-bulb** (or primary ammeter) on the **28013** primary, raising in steps and watching **TP_VIN ↔ TP_CCS** (abort > ~300 mV) ([`placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) §6.3). **Chassis:** fused IEC (§5.1).  
5. Set **+15 V** and **−15 V** at **OUT** (`−` · `GND` · `+`).  
6. Adjust **VR1A/VR1B** for **~50–60 mA** shunt current per side (measure per guide: TP_OUT vs TP_SHUNT, mV = mA).  
7. Power off → connect Mercury **PWRL** and **PWRR** later (§7).

**Mercury draw (reference):** ~**100 mA** per rail per channel → **~200 mA** per rail total; one Placid HD-BP is sufficient ([diyAudio Mercury thread](https://www.diyaudio.com/community/threads/introducing-mercury-achieving-escape-velocity.314401/)).

---

## 5. Transformers — Amplimo wiring (230 V EU)

### 5.1 Primary (both types)

Amplimo **18011** and **28013** use **one** 230 V primary (two **white** leads):

- Connect both whites to **L** and **N** through your **fused switched IEC** (recommended: **0.25 A** slow-blow for 28013, **0.16 A** for 18011 — or one **0.25 A** if both run from same inlet).

**Earth:** Bond **chassis** to **PE** at the IEC. Do not tie chassis to DC ground except at the **star point** you choose (usually one bolt near Placid/Centaur).

### 5.2 Secondary colours (Amplimo standard vs your harness)

Leon / datasheet naming:

| Winding | Wire colours (Amplimo table) |
|---------|------------------------------|
| Secondary 1 | **Black**, **Red** |
| Secondary 2 | **Orange**, **Yellow** |

**Your physical 28013** (see [`placid-hd-bp-build/photos/11-placid-28013-wiring.jpg`](placid-hd-bp-build/photos/11-placid-28013-wiring.jpg)) uses **Blue/Grey** and **Red/Yellow** pairs — same **2×15 V AC** windings. **Your wired build:**

| Your pair | Placid pads | Rail |
|-----------|-------------|------|
| **Red** + **Yellow** | **S1A** / **S1B** | **+15 V** |
| **Blue** + **Grey** | **S2A** / **S2B** | **−15 V** |

Leon colour names differ; swap the **two pairs** at **S1/S2** only if **+** and **−** are reversed at **OUT**. Full notes: [`placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) §5.

### 5.3 Centaur ← **18011** (2×9 V)

Use **one** 9 V secondary for Centaur AC input:

- Example: **Black** → AC1, **Red** → AC2 (polarity of AC does not matter).

**Leave the Orange/Yellow winding unused** (tape ends) **or** use for a future USB/aux supply — do **not** parallel with 28013 secondaries.

### 5.4 Placid HD-BP ← **28013** (2×15 V)

Leon / TPA (Amplimo wire names):

- **Black/Red** secondary → **S1A/S1B** (+ half).  
- **Orange/Yellow** secondary → **S2A/S2B** (− half).

**Your harness** (§5.2 table): **Red/Yellow → S1**, **Blue/Grey → S2**. Pads: `S1A`, `S1B`, `S2A`, `S2B` on the **Placid HD-BP** silkscreen.

---

## 6. Mercury V1.1 — populate

**Step-by-step (your kit photos, bag allocation, build order):** [`mercury-build/MERCURY-ASSEMBLY.md`](mercury-build/MERCURY-ASSEMBLY.md).

SMD (LME49600, etc.) is already done.

| Part | Location | Notes |
|------|----------|--------|
| 60.4 Ω | R1/R2 (L and R) | ES9038PRO |
| 2.2 nF WIMA | CF1_L, CF1_R | Film caps |
| 330 µF 25 V | CD1–CD4 | Electrolytic **+** to **+** |
| DPDT relay | K1 | Orientation per silkscreen |
| Pin headers | IN_L, IN_R, KL1_L, KL1_R | Long male pins **up** toward DAC |
| Screw terminals | PWRL, PWRR, OUT_L, OUT_R | Last, for chassis wiring |

**Power terminals:**

- **PWRL** / **PWRR**: Each accepts **+15 V**, **GND**, **−15 V** (three-point blocks). You can feed **one** Placid HD-BP **OUT** to **both** PWRL and PWRR for stereo (Russ: single Placid HD-BP is OK), or run separate wiring for star grounding.

**Outputs:**

- **OUT_L** / **OUT_R**: Balanced **−**, **GND**, **+** and single-ended tap (if populated).

---

## 7. Buffalo III SE Pro — prepare (already mostly built)

**Step-by-step (your board photo, Stage B bench test):** [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md).

Your photo shows **Trident SR** (3.3 V, 3.3 V, 1.3 V) and **AVCC SR** installed.

### 7.1 Solder (Buffalo-related bags)

See **§2.3** for the **separate accessory zip bag** (pot, heatsinks, R2 fixed resistor). Typical Buffalo items:

| Item | Where | Notes |
|------|--------|--------|
| Green terminal block | **VD/GND** power | Main **5 V** from Centaur |
| Green terminal block | **DIN** digital | Mount on **bottom** if using top u.FL ([manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html)) |
| **Female** 1×3 headers | Bottom, positions **03** and **04** (I/V stack) | For Mercury |
| **Male** long headers | Mercury **IN_L/R** | Stack height as needed |
| Lock / Mute LEDs | LOCK, A_MUTE | To front panel |
| 10 kΩ pot + wire | **ADC**: wiper → **PB4**, ends → **3.3 V** / **GND** | Volume; or jumper **3.3 V → PB4** for fixed full scale |
| 5-pin terminal (if used) | As silkscreen | Extra I/O |

### 7.2 Do not power Tridents above 5 V

Centaur **must** be adjusted so **VD** is **≤ 5.25 V**, preferably **5.0 V** with Trident SR.

### 7.3 Stack mechanics

- **Female on DAC bottom**, **male on Mercury top** — easier to change stack height later.  
- Use supplied **standoffs** so Mercury clears chassis; keep analog wires **short**.

### 7.4 DIP switches (SW1 / SW2)

On-board firmware reads **SW1** and **SW2** at power-up. For this coax build: **SW1-1 ON** (S/PDIF), pick filters on **SW1-6…8**, leave **SW2** at factory defaults unless you are debugging lock.

**Complete documentation:** [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md) · assembly checklist: [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md) §8.

---

## 8. Chassis layout (single box)

Suggested zones (noise reduction):

```
[ Rear: IEC + fuse + switch ]
[ Corner: 28013 ]     [ Corner: 18011 ]
[ Centaur ]           [ Placid HD-BP ]
[ Buffalo + AVCC on Mercury stack — center, away from toroids ]
[ Front: RCA coax in (and/or rear USB if §1.3), XLR/RCA out, LEDs, volume ]
```

- **Twist** all transformer leads.  
- **≥10 mm** clearance (or double insulation) from mains to chassis.  
- **Fuse** always in line with **L** (hot).

---

## 9. DC and signal wiring

### 9.1 DC distribution

| From | To | Wire |
|------|-----|------|
| Centaur **+** | Buffalo **VD** | Heavy gauge, short |
| Centaur **−** | Buffalo **GND** + star ground |
| Placid **+** | Mercury **PWRL** and **PWRR** **+** | |
| Placid **GND** | Mercury center **GND** | |
| Placid **−** | Mercury **−** inputs | |

**Sequence:** Connect all **GND** at star first; then **+5 V**; then **±15 V** with Mercury **disconnected** until Placid is trimmed; then connect Mercury.

### 9.2 Coax S/PDIF (consumer)

From rear **RCA** (coax):

| RCA | Buffalo DIN (use bottom terminal block) |
|-----|----------------------------------------|
| Center | **SPDIF** |
| Shield | **GND** |

Use **75 Ω** coax; keep lead **&lt;15 cm** inside chassis if possible.

**DIP switches:** **SW1-1 ON** for coax; filters on **SW1-6…8** — see [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md).

**Cheap network source:** Raspberry Pi + Audiophonics **Digipi+ PRO** (coax RCA) → same **SPDIF** / **GND** pads — [`references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif`](references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif).

### 9.3 Outputs

| Mercury | Connector |
|---------|-----------|
| OUT_L **+** / **−** | XLR L pin 2 / 3 (pin 1 = chassis ground at star) |
| OUT_R **+** / **−** | XLR R |
| SE taps (if wired) | RCA to preamp |

### 9.4 Optional USB / I2S (serial) input

See [§1.3](#13-optional-usb-input-i2s-serial) for BOM and DIP settings. Wiring summary:

| USB interface signal | Buffalo pad (top edge) |
|----------------------|-------------------------|
| BCLK | **DCK** |
| LRCK | **D1** |
| DATA | **D2** |
| GND | **GND** (adjacent digital pads) |

With USB active: **SW1-1 OFF** (serial), set **SW1-2/3** for **I²S**, configure **SW2** per firmware. Stage B/C **LOCK** tests use USB playback instead of coax when serial is selected.

---

## 10. Staged power-up and checks

**This build (2026-11-08):** Stage **A** partial (Placid **±15** + under-load CCS **220 mA** / shunt **55 mV**; Centaur **5.00 V**). Stage **B** **PASS** ([BENCH-SEQUENCE Step 5](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md)). Stage **C** after [Step 6](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) stack + **S/PDIF**. Detail: [`HANDOFF.md`](HANDOFF.md).

### Stage A — Supplies only

1. **Placid:** ±15 V, shunt current OK, no oscillation.  
2. **Centaur:** 5.0–5.25 V, no load.  
3. Repeat under **dummy load** (optional 10 Ω / 5 W on Centaur) if you want margin test.

### Stage B — Buffalo only

1. Connect **Centaur → VD/GND** only (Mercury **unstacked** or **±15 V off**).  
2. Power on: measure Trident **OUT** pins (~**3.3 V**, ~**1.25–1.35 V** on 1.3 V Trident).  
3. **LOCK** LED should behave per firmware when valid S/PDIF applied later.

### Stage C — Full system

1. Stack Mercury; apply **±15 V**.  
2. Apply S/PDIF (44.1 kHz CD or streamer).  
3. **LOCK** solid; **no DC** on SE outputs (relay may delay — wait ~seconds).  
4. Balanced output: typical **~2 V RMS** order (depends on filter/volume); if clipping or very low, confirm **60.4 Ω** at R1/R2.

### ES9038 filter DIP (SW1 positions 6–8)

Filter map and listening notes: [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md#sw1-positions-68-filter-selection). Common trials: **ON, ON, ON** (fast linear) or **ON, ON, OFF** (apodizing fast, linear phase).

---

## 11. Safety checklist

- Mains wiring fused and insulated  
- Verify **no** AC on DC terminals before load connection  
- **ESD:** touch ground before handling DAC/Mercury  
- First tests: **volume down** on downstream amp  
- Heat: Placid/Centaur heatsinks run **warm/hot** — normal for shunt supplies

---

## 12. Parts ↔ transformer map (quick)

| Amplimo | VA | Secondary | Powers |
|---------|-----|-----------|--------|
| **18011** | 30 | 2×9 V | **Centaur** → Buffalo **5 V** |
| **28013** | 50 | 2×15 V | **Placid HD-BP** → Mercury **±15 V** |

---

## 13. When something is wrong

| Symptom | Check |
|---------|--------|
| No lock | S/PDIF wiring, 75 Ω termination, source output level; or USB path: **SW1-1 OFF**, I²S format **SW1-2/3**, interface powered and playing |
| One channel low | Mercury relay, R1/R2 value, stack headers seated |
| ±15 V collapses | Placid CCS too low, short on Mercury |
| 5 V sag / heat | Centaur current, ES9038 sample rate, short on Buffalo |
| Hum | Star ground, coax shield only at one end (usually RCA end) |

Support: [Twisted Pear forum](http://www.twistedpearaudio.com/forum/) · **feedback@twistedpearaudio.com**

---

*Document generated for Jan Herman’s TPA Buffalo / Mercury build. Chip confirmed: **ES9038PRO**.*
