# Optional USB input (instead of coax S/PDIF)

**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) · **DIP switches:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) · **Wiring:** [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) · **Buffalo pads:** [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md) §3.1 · **Audiophonics / Ian Canada:** [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)

This build guide assumes **75 Ω coax S/PDIF** as the default digital input. USB is **optional**: nothing in your Centaur / Placid / Mercury / Buffalo stack changes except how digital audio reaches the ES9038.

---

## Coax vs USB at a glance

| | **Coax S/PDIF (default)** | **USB → I²S serial (optional)** |
|--|---------------------------|----------------------------------|
| **Source** | Streamer, CD transport, TV, **Raspberry Pi + Digipi HAT** (cheap; [§ Pi coax](#cheap-alternative-pi--digipi-pro--coax-spdif)) | PC, Mac, Raspberry Pi (USB host), etc. |
| **Buffalo connection** | **SPDIF** + **GND** pads | **DCK**, **D1**, **D2**, **GND** |
| **Extra hardware** | RCA + **75 Ω** coax (or Pi HAT with coax out) | USB interface board(s) + rear USB jack |
| **Firmware** | **SW1-1 ON** (S/PDIF) | **SW1-1 OFF** (serial); set I²S on **SW1-2/3** |
| **Power for interface** | — | **Not** from Centaur; see [§1.3 power](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) |

You can wire **both** coax and USB to the Buffalo and switch with **SW1-1**, but drive **only one source at a time**.

---

## Where USB fits in *your* system

The Buffalo III SE Pro has **no USB port**. A separate **USB → I²S (PCM/DSD)** front-end sits beside the Buffalo (often stacked above or behind it in the chassis). Its job ends at the same digital pins the manual labels **DCK / D1 / D2** — the ES9038 still does D/A conversion; Mercury still does I/V.

```
[ Computer / streamer ]
          │  USB cable
          ▼
┌──────────────────┐
│  USB interface   │  e.g. Amanero Combo384 (see stack below)
└──────────────────┘
          │  short I²S wires (or header stack)
          ▼
┌──────────────────┐
│ Buffalo III SE   │  DCK · D1 · D2 · GND  (not SPDIF)
│ Pro + ES9038     │
└──────────────────┘
          │  stacked headers
          ▼
      [ Mercury → outputs ]
```

**Galvanic isolation and reclocking** are properties of the **USB interface**, not the Buffalo PCB. That is why Twisted Pear sells **Hermes** and **Cronus** as add-ons around a common **Amanero** module.

---

## Twisted Pear stack: Amanero → Hermes → Cronus

High-end DIY builds often use three TPA boards in series. Data flows **down** the stack toward the DAC; in a **Cronus** setup, **timing authority** flows **up** from Cronus to the Amanero (slave mode).

```
[ Computer / streamer ]
          │  USB
          ▼
┌──────────────────┐
│     Amanero      │  USB in → I²S/DSD out (noisy PC ground still present)
└──────────────────┘
          │  mates via headers
          ▼
┌──────────────────┐
│  Hermes-Amanero  │  Galvanic isolation — breaks ground loops / PC noise
└──────────────────┘
          │
          ▼
┌──────────────────┐
│     Cronus       │  Master clocks — reclocks; Amanero runs as clock slave
└──────────────────┘
          │  clean BCLK / LRCK / DATA (+ optional MCK — advanced)
          ▼
   [ Buffalo DCK / D1 / D2 ]
```

### 1. Amanero — USB digital source

The **Amanero Combo384** (or similar) receives USB audio from a PC and outputs a **serial PCM or DSD** stream on **BCLK**, **LRCK**, and **DATA**. Stock USB modules use the PC’s noisy environment and modest on-board oscillators; that is acceptable for a first USB try, but it is why many Buffalo builders add Hermes and Cronus.

**Simpler path:** Amanero **alone** → wire **BCLK/LRCK/DATA/GND** to Buffalo **DCK/D1/D2/GND**. Match I²S format to Buffalo DIP switches ([firmware table](https://github.com/twistedpearaudio/Buffalo-III-SE-Pro-On-Board-Firmware)).

### 2. Hermes — galvanic isolation

**Hermes-Amanero** is a daughterboard that stacks on the Amanero. High-speed isolators split the **electrical** connection while passing the digital bitstream (light/magnetic coupling). Ground hum and motherboard noise from the USB host should not propagate on a shared ground into the DAC chassis the way they can on a direct wire.

- Docs: [Hermes BBB overview](https://twistedpearaudio.github.io/blog/docs_hermes_bbb/overview.html)
- Community intro: [diyAudio — Hermes-Amanero](https://www.diyaudio.com/community/threads/introducing-the-hermes-amanero.272494/)

### 3. Cronus — master clock / reclocking

**Cronus** holds **low-phase-noise** crystal oscillators (often upgraded, e.g. Crystek). Normally the USB interface is clock **master** and everything else follows. With Cronus, the relationship **flips**: Cronus is **master**, and the Amanero is configured for **slave** operation so bit timing is dictated by Cronus clocks, not the PC or the Amanero’s stock oscillators.

- Docs: [Cronus overview](https://twistedpearaudio.github.io/blog/docs_cronus/overview.html)
- Forum: [Cronus + Hermes + Amanero connection notes](http://www.twistedpearaudio.com/forum/posts/t3723-cronos-hermes-amanero)

**Buffalo-specific clocking (advanced):** Some Cronus + Buffalo combinations use an external **master clock (MCK)** into the Buffalo and may require **not** feeding the on-board **VDD_XO** regulator (see [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html) and TPA forum threads for your firmware). Start with the **default** path: Buffalo keeps its **on-board 100 MHz Crystek**, serial input via **DCK/D1/D2**, **SW1-1 OFF** — then only move to MCK/slave firmware after coax or simple USB works.

**Amanero firmware:** When Cronus is clock master, the Amanero typically needs **slave** firmware (community builds often mention names like **Slave_For_1080** for a given Cronus revision). Flash only from instructions that match **your** Hermes/Cronus/Amanero revision; wrong firmware = no lock or wrong rates.

---

## Audiophonics alternative (Ian Canada)

Audiophonics sells **Amanero** USB modules but **not** Twisted Pear **Hermes** or **Cronus**. If you want isolation and reclocking from that shop, the usual DIY path is the **Ian Canada** HAT stack: **BridgePi** mates an Amanero to a **FifoPi**, which provides galvanic isolation and FIFO reclocking on one board (swappable clocks).

| Twisted Pear | Ian Canada (Audiophonics) | Role |
|--------------|---------------------------|------|
| Amanero | Amanero + BridgePi | USB → I²S |
| Hermes | FifoPi (isolator) | Galvanic isolation |
| Cronus | FifoPi (FIFO / reclock) | Reclocking |

This does **not** change Buffalo wiring: still **DCK / D1 / D2 / GND**, same DIP rules below. Full BOM, ballpark prices, power notes, and bring-up: [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md).

---

## Two housings — what goes where

Use **two chassis** when the Pi is a **USB host** into an **Ian Canada** stack (Amanero + BridgePi + FifoPi) inside the DAC. That keeps the DAC **18011** spare winding for **FifoPi J5 (3.3 V)** and the streamer on its **own** transformer.

| | **DAC housing** | **Streamer housing** |
|--|-----------------|----------------------|
| **Transformers** | Kit **18011** + **28013** | **+1×** **18011** or R-core **30 VA 2×9 V** (parallel 9 V → Pi 5 V only) |
| **Boards** | Centaur, Placid, Buffalo, Mercury, **Amanero, BridgePi, FifoPi** | Pi, 5 V PSU PCB — **no** Ian Canada boards |
| **Link to other box** | Rear **USB-B** ← streamer USB; or **coax** from Digipi path | USB cable to DAC; **Ethernet** to LAN |

```mermaid
flowchart LR
  subgraph H2 [Streamer]
    T2[Trafo 30VA]
    P5[5V linear]
    Pi[Pi]
    T2 --> P5 --> Pi
  end
  subgraph H1 [DAC]
    T9[18011]
    T15[28013]
    Stack[Amanero BridgePi FifoPi]
    DAC[Buffalo Mercury]
    T9 --> Centaur[Centaur]
    T9 --> J5[FifoPi 3V3]
    T15 --> Placid[Placid]
    Pi -->|USB| Stack --> DAC
    Centaur --> DAC
    Placid --> DAC
  end
```

**Ian Canada power detail** (which 18011 winding feeds what, U.FL → Buffalo, chassis ASCII map): [`USB-IAN-CANADA-AUDIOPHONICS.md` — Two housings](USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path). **Deferred step-by-step:** [`DEFERRED-USB-PI-ASSEMBLY-PLAN.md`](DEFERRED-USB-PI-ASSEMBLY-PLAN.md).

**Count:** three mains transformers total — two already in the DAC kit (**18011** + **28013**) plus one for the Pi streamer.

---

## Connecting a Raspberry Pi (Volumio) to the DAC

Two architectures match this Buffalo build. Pick **one** (or keep coax from the Pi and USB from a PC on dual-wired Buffalo pads, switching with **SW1-1**).

| Path | Cost (ballpark) | Buffalo pads | **SW1-1** | When to use |
|------|-----------------|--------------|-----------|-------------|
| **[Cheap: Pi + Digipi → coax](#cheap-alternative-pi--digipi-pro--coax-spdif)** | ~€25 HAT + Pi PSU | **SPDIF** + **GND** | **ON** (S/PDIF) | Default **coax** build; no Amanero in the chassis |
| **[USB → I²S](#usb--i²s-path-pi-as-usb-host)** | Amanero (+ Hermes/Cronus or Ian Canada stack) | **DCK / D1 / D2 / GND** | **OFF** (serial) | Isolation/reclock in the DAC box; DSD / highest-end USB path |

---

### Cheap alternative: Pi + Digipi+ PRO → coax S/PDIF

For this project’s **default coax input**, a **Raspberry Pi** with an Audiophonics **Digipi+ PRO** (WM8804) is a simple **budget streamer**: Pi I²S → HAT → **consumer S/PDIF** on the yellow **RCA coax** (Toslink optional). No USB front-end, no Buffalo serial wiring, no **SW1** change from the coax preset in [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md).

```
[ Raspberry Pi + Volumio / moOde ]
          │  I²S (on HAT)
          ▼
┌──────────────────┐
│  Digipi+ PRO     │  WM8804 → coax RCA (+ optical)
└──────────────────┘
          │  75 Ω coax (<15 cm in chassis if possible)
          ▼
   [ Buffalo SPDIF + GND ]     SW1-1 ON
```

| Item | Notes |
|------|--------|
| **Product** | Audiophonics [**Digipi+ PRO**](https://www.audiophonics.fr/en/dac-and-interface-modules/audiophonics-digipi-pro-digital-interface-wm8804-for-raspberry-pi-p-12150.html) (ref. **12150**, WM8804, ~€22) — coax + Toslink, PCM to **192 kHz / 24-bit** |
| **Premium coax HAT** | [**Digipi+ AES / TCXO**](https://www.audiophonics.fr/en/dac-and-interface-modules/audiophonics-digipi-aes-toslink-tcxo-digital-interface-aes-ebu-for-raspberry-pi-p-13316.html) (ref. **13316**, ~€50) — AES/EBU, tighter clocking; still lands on **SPDIF** pad if you use coax |
| **Wiring** | **Coax centre** → Buffalo **SPDIF**; **shield** → **GND** (same star-ground approach as [§9.2](../BUFFALO-MERCURY-BUILD.md#92-coax-spdif-consumer)). Rear-panel RCA → short **75 Ω** run to pads is fine |
| **Firmware** | **SW1-1 ON** (S/PDIF). Bring up **coax** with another source first ([Stage B/C](../BUFFALO-MERCURY-BUILD.md#10-staged-bring-up)) |
| **Pi software** | **Volumio:** I²S driver **HiFiBerry Digi+ Pro** (per Audiophonics). **moOde:** same named device; reboot after selecting I²S output |
| **Pi hardware** | Audiophonics lists **Pi 2 / 3 / Pi 4 rev 1.4** — **not Pi 4 rev 1.5**; check your board revision |
| **Pi power** | Own linear PSU — [Options A / B](#improving-pi-power--options-a-and-b-pi-3) below. **Do not** feed the Pi from **Centaur** |

**Expectations:** The Buffalo reclocks S/PDIF with its on-board clock and DPLL; this path is normal for a DIY streamer but will not match a dedicated transport or a **Pi → USB → Hermes/Cronus** stack. For most listening it is a practical **cheap alternative** to adding USB/I²S hardware inside the DAC chassis.

---

### USB → I²S path (Pi as USB host)

Use the Pi as a **USB audio host** into the chassis front-end (Amanero alone, or Amanero + Hermes/Cronus, or Amanero + BridgePi + FifoPi). Do **not** use a Digipi / SPDIF HAT for **this** path — those feed **coax/AES**, which is the [coax section](#cheap-alternative-pi--digipi-pro--coax-spdif) above, not USB → I²S.

```
[ Raspberry Pi + Volumio ]
          │  short USB cable
          ▼
┌──────────────────┐
│  USB front-end   │  Amanero (+ isolation / reclock if fitted)
└──────────────────┘
          │  short I²S
          ▼
   [ Buffalo DCK / D1 / D2 / GND ]
```

### Why power is the remaining Pi upgrade

On this **USB → Amanero** path, the Pi only has to be a **stable, bit-perfect USB host**. Isolation and reclocking belong in the **chassis** front-end (Hermes/Cronus or FifoPi), not on the Pi — so Digipi / TransportPi / Pi TCXO HATs do **not** help here.

Once these are already done, further Pi tweaks have little leverage:

| Already checked | What it covers |
|-----------------|----------------|
| **Wired Ethernet** | Stable network; Wi‑Fi/Bluetooth noise and dropouts avoided |
| **Short good USB cable** | Clean host→Amanero link; no hub in that path |
| **Bit-perfect Volumio** | Mixer **None**, correct USB output, no unwanted resampling |

That leaves **Pi power supply quality** as the useful remaining host-side improvement: fewer undervoltage glitches, cleaner USB PHY behaviour, less junk on the cable the FifoPi/Hermes then isolates. Prefer NAS / Ethernet library storage; avoid a USB HDD on the Pi.

### Improving Pi power — Options A and B (Pi 3)

This build documents **two full-linear paths** that share the same transformer and chassis work. Pick **A** (hand-build the regulator stage) or **B** (buy that stage as a prefab PCB). Do **not** power the Pi from **Centaur**, and do **not** use the Buffalo **18011** spare winding for the Pi (that winding is reserved for the **Amanero / FifoPi** side in [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial)).

**Target:** **5 V / ≥2.5 A** at the Pi 3 (set **~5.1 V** under load). Diagrams (separate pages): [`../diagrams/pi3-linear-psu.html`](../diagrams/pi3-linear-psu.html) index · [**Option A**](../diagrams/pi3-linear-psu-a.html) · [**Option B**](../diagrams/pi3-linear-psu-b.html).

```
                    ┌── Option A: bridge + C1 + LM1084 (discrete)
230 V → F1 → 18011 ─┤
 (2×9 V parallel)   └── Option B: prefab LT1084 (or S4-HP) PCB
                                    │
                                    ▼
                         F2 → short cable → Pi 3
```

#### Shared parts (A and B)

| Item | Spec |
|------|------|
| IEC inlet + switch + earth | Alu box; PE to chassis |
| Primary fuse **F1** | **T160 mA** (Amplimo 18011 sheet) |
| Transformer | Amplimo **18011** **or** Audiophonics [**R-CORE 30VA 2×9V**](https://www.audiophonics.fr/en/r-core-transformers/r-core-transformer-30va-2x9v-p-8541.html) — **parallel** the two 9 V windings |
| Output fuse **F2** | **T3.15 A** on +5 V |
| Cable to Pi | Short, thick → micro-USB (or fused GPIO 5V/GND) |

#### Option A — discrete regulator stage

Build bridge + reservoir + LM1084 yourself. Wiring diagram: [`../diagrams/pi3-linear-psu-a.html`](../diagrams/pi3-linear-psu-a.html) · [`../diagrams/pi3-linear-psu-a.svg`](../diagrams/pi3-linear-psu-a.svg).

| Extra parts | Spec |
|-------------|------|
| Bridge | KBPC5010 or 4× Schottky ≥5 A |
| C1 | **10 000 µF / 25 V** + 100 nF |
| Regulator | **LM1084-ADJ** or **LT1084-ADJ**, large heatsink (~8–12 W) |
| Set resistors | e.g. R1 **240 Ω**, R2 **750 Ω** → ~5.15 V (trim OK) |
| Cout | 100–470 µF + 100 nF at OUT |

#### Option B — prefab PCB (same TX, less soldering)

Parallel 9 V AC → board **AC** in → set pot to **~5.1 V** → F2 → Pi. The board replaces bridge + C1 + regulator + heatsink from Option A. Wiring diagram: [`../diagrams/pi3-linear-psu-b.html`](../diagrams/pi3-linear-psu-b.html) · [`../diagrams/pi3-linear-psu-b.svg`](../diagrams/pi3-linear-psu-b.svg).

| Prefab (Audiophonics) | Notes for Pi 3 |
|-----------------------|----------------|
| [**LT1084 module**](https://www.audiophonics.fr/en/diy-kits-and-boards/linear-power-supply-module-dc-with-heat-slug-lt1084-12v-195v-25a-p-11645.html) (~1.2–19.5 V, **2.5 A**) | **Primary Option B** — closest match to A; enough for Ethernet-only Pi 3 |
| [**PSU S4-HP**](https://www.audiophonics.fr/en/diy-kits-and-boards/audiophonics-psu-s4-hp-linear-power-supply-module-dc-micrel29752-p-10435.html) (Micrel, **5–12.5 V** with jumper off, up to ~7.5 A) | Higher-current successor to the discontinued **S3-LP**; set ~5.1 V from paralleled 9 V AC |

(**PSU S3-LP** is discontinued — do not order it; use **LT1084** or **S4-HP** instead.)

#### Skip for this USB path

| Product class | Why not |
|---------------|---------|
| Digipi / TransportPi / Pi TCXO HATs | SPDIF/AES — wrong architecture for Amanero USB |
| 3× LT3045 (~1.5 A) all-in-ones | Often too little current for Pi 3 |
| LHY ±5 V / 1 A | Bipolar and only 1 A |
| PI-SPC REG alone | Soft on/off; wants 7–12 V already, not mains→5 V |

### Out of scope here

- Full Volumio / moOde install, library layout, and NAS tuning  
- Feeding the Pi from the DAC chassis star or **Centaur**  
- Digipi setup beyond the [cheap coax summary](#cheap-alternative-pi--digipi-pro--coax-spdif) (see Audiophonics product page for spacers, IR, optional BNC)  

---

## Wiring to the Buffalo

| USB interface (typical names) | Buffalo pad (top edge) |
|-------------------------------|-------------------------|
| BCLK | **DCK** |
| LRCK / WS | **D1** |
| DATA | **D2** |
| GND | **GND** (same star-ground strategy as coax shield) |

Leave **SPDIF** unconnected when USB is the active input (or use dual wiring and select with **SW1-1**). Keep leads **short** (&lt;15 cm), twisted, and away from toroids and mains.

Chassis: rear **USB-B** (or USB-C adapter) to the interface; mount the stack **near the Buffalo** to shorten I²S runs. See wiring rows **14–16†** in [§1.2](../BUFFALO-MERCURY-BUILD.md#12-wiring-diagram--connections-wire-types-connector-positions) and the dashed paths on [`diagrams/system-wiring.html`](../diagrams/system-wiring.html).

---

## Power (do not load Centaur)

Centaur output is **Buffalo VD only** (~5 V for the DAC regulators). USB interface **+5 V** should come from:

- the **second 9 V winding** on the **18011** → small regulated **5 V** supply, or  
- **USB VBUS** only (if the board is designed for bus power and your noise budget allows it).

Add a dedicated supply if you run **Amanero + Hermes + Cronus** — expect higher current than a bare Amanero.

---

## Bring-up order

1. Complete **coax S/PDIF** bring-up first ([§9.2](../BUFFALO-MERCURY-BUILD.md#92-coax-spdif-consumer), Stage B/C in §10) so you know Buffalo + Mercury are healthy.  
2. Add USB hardware; set **SW1-1 OFF**, I²S on **SW1-2/3**, **SW2** per firmware.  
3. Confirm **LOCK** with a known USB source (44.1 kHz / 48 kHz) before chasing DSD or extreme PCM rates.  
4. Only then enable **Cronus slave** firmware and optional **MCK** if you are following a specific TPA forum recipe for your stack.

---

## Further reading

| Topic | Link |
|-------|------|
| Cronus overview | https://twistedpearaudio.github.io/blog/docs_cronus/overview.html |
| Hermes overview | https://twistedpearaudio.github.io/blog/docs_hermes_bbb/overview.html |
| Buffalo III + Amanero/Hermes/Cronus (community) | https://forum.polkaudio.com/discussion/171049/twisted-pear-amanero-hermes-cronus-update-for-buffalo-iii-dac |
| TPA forum — Buffalo + USB stack example | http://www.twistedpearaudio.com/forum/posts/t4026-Problem-playing-352-kHz-24-bit-files--Aries-Mini-streamer-Amanero-Hermes-Cronus-Buffalo-IIIPro-SE-28 |
| More links | [`OFFICIAL-LINKS.md`](OFFICIAL-LINKS.md) |
