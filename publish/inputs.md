# Digital inputs — coax S/PDIF and optional USB

← [Home](README.md) · [Build guide](BUILD.md) · [DIP switches](reference/dip-switches.md) · [Ian Canada detail](reference/ian-canada-usb.md)

Default for this build: **75 Ω coax S/PDIF**. USB is optional — Centaur, Placid, Mercury, and the Buffalo stack stay the same; only how audio reaches the ES9038 changes.

---

## Coax vs USB at a glance

| | **Coax S/PDIF (default)** | **USB → I²S serial (optional)** |
|--|---------------------------|----------------------------------|
| **Source** | Streamer, CD transport, TV, **Pi + Digipi HAT** | PC, Mac, Raspberry Pi (USB host) |
| **Buffalo pads** | **SPDIF** + **GND** | **DCK**, **D1**, **D2**, **GND** |
| **Extra hardware** | RCA + 75 Ω coax | USB interface board(s) + rear USB jack |
| **Firmware** | **SW1-1 ON** | **SW1-1 OFF**; set I²S on **SW1-2/3** |
| **Interface power** | — | **Not** from Centaur |

You may wire **both** and switch with **SW1-1**, but drive **only one source at a time**.

---

## Coax S/PDIF (consumer)

| RCA | Buffalo |
|-----|---------|
| Center | **SPDIF** |
| Shield | **GND** |

Keep the chassis run short. Power-cycle after DIP changes. Bring up with a known-good coax source before adding USB.

### Cheap alternative: Pi + Digipi+ PRO → coax

```
[ Raspberry Pi + Volumio / moOde ]
          │  I²S (on HAT)
          ▼
┌──────────────────┐
│  Digipi+ PRO     │  WM8804 → coax RCA
└──────────────────┘
          │  75 Ω coax
          ▼
   [ Buffalo SPDIF + GND ]     SW1-1 ON
```

| Item | Notes |
|------|--------|
| **Product** | Audiophonics [Digipi+ PRO](https://www.audiophonics.fr/en/dac-and-interface-modules/audiophonics-digipi-pro-digital-interface-wm8804-for-raspberry-pi-p-12150.html) (~€22) |
| **Firmware** | **SW1-1 ON** — same as any other coax source |
| **Pi software** | Volumio/moOde: I²S driver **HiFiBerry Digi+ Pro** |
| **Pi power** | Own linear PSU in a **second chassis** — [Pi streamer guide](pi-streamer.md) — **not** Centaur |
| **Wiring** | Coax centre → **SPDIF**, shield → **GND**; **75 Ω** cable |

This path does **not** need Amanero or Ian Canada boards inside the DAC.

---

## Where USB fits

The Buffalo has **no USB port**. A separate USB → I²S front-end ends at **DCK / D1 / D2 / GND**. Isolation and reclocking live in that front-end.

```
[ Computer / streamer ]
          │  USB
          ▼
┌──────────────────┐
│  USB interface   │  Amanero (+ isolation / reclock)
└──────────────────┘
          │  short I²S
          ▼
┌──────────────────┐
│ Buffalo + ES9038 │  DCK · D1 · D2 · GND
└──────────────────┘
          │
      [ Mercury → outs ]
```

---

## Twisted Pear stack: Amanero → Hermes → Cronus

| Stage | Module | Role |
|-------|--------|------|
| USB → serial | **Amanero** Combo384-class | BCLK / LRCK / DATA |
| Isolation | **Hermes-Amanero** (optional) | Breaks PC ground noise |
| Timing | **Cronus** (optional) | Master clocks; Amanero in **slave** mode |

**Minimum:** Amanero → Buffalo pads. **Full:** PC → Amanero → Hermes → Cronus → same pads.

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

With Cronus, plan for Amanero **slave** firmware. Start with simple USB + Buffalo on-board 100 MHz clock first.

**Docs:** [Hermes](https://twistedpearaudio.github.io/blog/docs_hermes_bbb/overview.html) · [Cronus](https://twistedpearaudio.github.io/blog/docs_cronus/overview.html)

---

## Pi 3B + FifoPi Q3 → Buffalo (GPIO, not UTS)

Neither **FifoPi Q3** nor **Pi 3B** has **UTS**. Stack Q3 on the **40-pin GPIO**, reclocks on the Pi, run **U.FL** between the **streamer chassis** and Buffalo **DCK / D1 / D2 / GND**. **J5** (3.3 V clean) and **J3** (5 V dirty — e.g. **LT1075** buck from a **9 V** trafo) live in the **streamer** box; the DAC **18011** spare is **not** used for FifoPi in this layout.

**Full guide:** [FifoPi Q3 + Pi 3B](reference/fifopi-q3-pi3b.md) · [Pi streamer PSU Option C](pi-streamer.md).

---

## Audiophonics / Ian Canada alternative

Audiophonics stocks **Amanero** but **not** Hermes/Cronus. Equivalent DIY path:

| Twisted Pear | Ian Canada | Role |
|--------------|------------|------|
| Amanero | Amanero + **BridgePi** | USB → I²S |
| Hermes | **FifoPi** isolator | Galvanic isolation |
| Cronus | **FifoPi** FIFO/reclock | Reclocking |

FifoPi replaces Hermes **and** Cronus on one module. Do **not** flash Cronus-style Amanero slave firmware for this path — follow Ian Canada docs.

**Full BOM, two-chassis layout, FifoPi J8–J10 wiring:** [Ian Canada USB](reference/ian-canada-usb.md).

```mermaid
flowchart TB
  PC[Computer USB]
  AM[Amanero]
  BR[BridgePi]
  FP[FifoPi Q7 III]
  BUF[Buffalo DCK D1 D2 GND]
  PC --> AM
  AM --> BR
  BR --> FP
  FP -->|short I2S| BUF
```

---

## Two housings (Pi USB host + Ian Canada in DAC)

| | **DAC housing** | **Streamer housing** |
|--|-----------------|----------------------|
| **Transformers** | Kit 18011 + 28013 | Separate 18011 or R-core 30 VA 2×9 V (paralleled → Pi 5 V) |
| **Boards** | Centaur, Placid, Buffalo, Mercury, **Amanero + BridgePi + FifoPi** | Pi + 5 V PSU only |
| **Link** | Rear USB-B ← streamer; optional coax | USB to DAC; Ethernet to LAN |

**18011 in the DAC:** Black/Red → Centaur; Orange/Yellow → 3.3 V reg → **FifoPi J5**. Amanero from **USB VBUS**. Never load Centaur for the USB stack.

**Build the streamer box:** full PSU, trafo, and layout — **[Pi streamer housing](pi-streamer.md)**.

Detail: [Ian Canada — two housings](reference/ian-canada-usb.md#two-housings-and-transformer-layout-ian-canada-path).

---

## Raspberry Pi as USB host (not Digipi)

```
[ Raspberry Pi + Volumio ]
          │  short USB cable
          ▼
┌──────────────────┐
│  USB front-end   │  Amanero (+ Hermes/Cronus or Ian Canada)
└──────────────────┘
          │
   [ Buffalo DCK / D1 / D2 / GND ]
```

Use wired Ethernet, bit-perfect USB output (mixer **None**), short USB cable. Digipi HATs are for the **coax** path above, not this path.

Power and mechanical build for the Pi enclosure: **[Pi streamer housing](pi-streamer.md)** (linear PSU, dedicated trafo, coax **or** USB host).

---

## Buffalo wiring (serial)

| Interface | Buffalo |
|-----------|---------|
| BCLK | **DCK** |
| LRCK / WS | **D1** |
| DATA | **D2** |
| GND | **GND** |

Leave **SPDIF** unused when serial is active (or dual-wire and select with SW1-1). Leads &lt;15 cm, twisted, away from toroids.

**DIP summary:** SW1-1 **OFF**; SW1-2/3 **ON/ON** = I²S (typical); filters on SW1-6…8 — [full tables](reference/dip-switches.md).

---

## Power (do not load Centaur)

Centaur is **Buffalo VD only**. USB interface 5 V from:

- second 9 V winding → small 5 V regulator, or  
- **USB VBUS** (common for Amanero from Pi/PC)

Ian Canada **FifoPi J5** wants clean **3.3 V** (≥200 mA, fast start) — see [Ian Canada USB](reference/ian-canada-usb.md).

---

## Bring-up order

1. Finish **coax** Stage B/C so Buffalo + Mercury are healthy.  
2. Add USB hardware; set serial DIP; confirm **LOCK** at 44.1 / 48 kHz.  
3. Only then enable Cronus slave firmware, FifoPi clock upgrades, or Buffalo MCK schemes.

---

## Further reading

| Topic | Link |
|-------|------|
| Pi streamer chassis + PSU | [pi-streamer.md](pi-streamer.md) |
| Ian Canada deep dive | [reference/ian-canada-usb.md](reference/ian-canada-usb.md) |
| DIP switches | [reference/dip-switches.md](reference/dip-switches.md) |
| Cronus / Hermes | TPA GitHub docs (links above) |
| Local Amanero / FifoPi PDFs | [Links](reference/links.md) |
