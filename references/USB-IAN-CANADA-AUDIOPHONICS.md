# USB front-end via Audiophonics (Ian Canada alternative)

**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) · **USB overview:** [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) · **Two chassis / trafo map:** [§ below](#two-housings-and-transformer-layout-ian-canada-path) · **Deferred checklist:** [`DEFERRED-USB-PI-ASSEMBLY-PLAN.md`](DEFERRED-USB-PI-ASSEMBLY-PLAN.md) · **DIP switches:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) · **Wiring:** [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial)

This page is for builders who want the same **USB → isolation → reclock → Buffalo I²S** chain as **Amanero → Hermes → Cronus**, but need parts that are **orderable from Audiophonics**. Hermes and Cronus (Twisted Pear) are **not** sold there; Amanero modules are.

**Different stack (Pi 3B + FifoPi Q3 on GPIO, U.FL to Buffalo, streamer-side power):** [`FIFOPI-Q3-PI3B-BUFFALO.md`](FIFOPI-Q3-PI3B-BUFFALO.md) — **not** UTS, **not** this Amanero + BridgePi + Q7 two-box USB plan.

For the Twisted Pear stack and shared Buffalo bring-up rules, see [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md).

---

## Purpose

The Buffalo III SE Pro has **no USB port**. A separate USB → I²S front-end still ends at **DCK / D1 / D2 / GND**. Galvanic isolation and reclocking live in that front-end — not on the Buffalo PCB.

**Ian Canada** boards (HAT-style stack) are a widely used DIY path that combines isolation and FIFO reclocking. Audiophonics stocks that ecosystem alongside Amanero.

**Out of scope here:** driving an *external* DAC over HDMI (Ian Canada HdmiPi). This build’s target is the **on-board Buffalo** via short I²S wiring.

---

## What Audiophonics stocks (vs Twisted Pear stack)

| Part | Role | At Audiophonics |
|------|------|-----------------|
| **Amanero** Combo384 / Combo384SE / Combo768 | USB → I²S / DSD | **Yes** (official Amanero dealer) |
| **Hermes-Amanero** | Galvanic isolation | **No** |
| **Cronus** | Master clocks / reclocking | **No** |
| **Ian Canada BridgePi** | Physical bridge so Amanero mates to the Ian Canada stack | **Yes** |
| **Ian Canada FifoPi** (e.g. Q7 III, FifoPiMa) | Isolation + FIFO reclocking (swappable clocks) | **Yes** |

Shop entry points:

- [Audiophonics — Amanero](https://www.audiophonics.fr/en/194_amanero)
- [Audiophonics — Ian Canada](https://www.audiophonics.fr/en/227_ian-canada)

---

## Equivalence: Twisted Pear → Ian Canada

| Twisted Pear | Ian Canada path (Audiophonics) | Function |
|--------------|--------------------------------|----------|
| **Amanero** Combo384 | **Amanero** Combo384 + **BridgePi** | USB → I²S; BridgePi adapts Amanero onto the HAT stack |
| **Hermes** | **FifoPi** (built-in isolator) | Galvanic isolation from the USB/PC domain |
| **Cronus** | **FifoPi** (FIFO + reclock) | Buffer and reclock with swappable low-phase-noise oscillators |

FifoPi replaces **Hermes and Cronus together** on one module. Interconnects are GPIO/HAT pins rather than loose jumper harnesses between isolator and reclocker.

### Firmware and clocks (FifoPi path)

Unlike **Cronus**, **FifoPi** reclocks inside its **FIFO** — timing is not “Cronus master, Amanero slave.” Do **not** flash **Cronus-style Amanero slave** firmware for this path. Use Amanero firmware exactly as **Ian Canada** and **BridgePi / FifoPi** product documentation specify.

For **first bring-up**, leave **FifoPi MCLK** unconnected to the Buffalo; use serial **DCK / D1 / D2** only. The Buffalo keeps its **on-board 100 MHz Crystek** (same default as the simple USB path in [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md)).

---

## Recommended stack (this Buffalo build)

```
[ Computer / streamer ]
          │  USB
          ▼
┌──────────────────┐
│     Amanero      │  USB in → I²S/DSD
└──────────────────┘
          │  BridgePi adapter
          ▼
┌──────────────────┐
│     BridgePi     │  Amanero ↔ Ian Canada GPIO
└──────────────────┘
          │  HAT stack
          ▼
┌──────────────────┐
│  FifoPi Q7 III   │  Isolation + FIFO reclock (primary pick)
└──────────────────┘
          │  short I²S (U.FL or twisted pairs)
          ▼
   [ Buffalo DCK / D1 / D2 / GND ]
```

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

**Primary reclocker:** FifoPi **Q7 III** (top-tier model isolator + reclock).  
**Budget option:** **FifoPiMa** (more compact / lower cost; still isolation + reclock in the Ian Canada sense — confirm current product notes on the shop page before ordering).

Keep the Buffalo **on-board 100 MHz Crystek** and serial input via **DCK/D1/D2** for first bring-up. Do not start with external MCK / VDD_XO changes.

---

## Two housings and transformer layout (Ian Canada path)

Recommended for this project: **DAC in one chassis**, **Raspberry Pi streamer in another**. The Pi **does not** use the DAC’s **18011** spare winding — it gets its **own** 30 VA transformer (see [`OPTIONAL-USB-INPUT.md` — Pi PSU](OPTIONAL-USB-INPUT.md#improving-pi-power--options-a-and-b-pi-3)).

**Between boxes:** one **USB** cable (data + **VBUS** for Amanero); **Ethernet** from the Pi to your LAN/NAS.

```mermaid
flowchart TB
  subgraph streamerBox [Streamer housing]
    TX2[18011 or R-core 30VA paralleled 9V]
    PSU2[5V linear 2.5A+]
    Pi2[Pi Volumio]
    TX2 --> PSU2 --> Pi2
  end

  subgraph dacBox [DAC housing]
    T180[Amplimo 18011]
    T280[Amplimo 28013]
    W1[Black Red to Centaur]
    W2[Orange Yellow to 3V3 reg]
    Cen[Centaur]
    Plac[Placid HD-BP]
    REG33[3.3V fast LDO]
    AM[Amanero]
    BP[BridgePi]
    FP[FifoPi Q7 III]
    B[Buffalo]
    M[Mercury]
    T180 --> W1 --> Cen --> B
    T180 --> W2 --> REG33 --> J5[FifoPi J5]
    T280 --> Plac --> M
    AM --> BP --> FP --> B
    B --- M
  end

  Pi2 -->|USB rear panel| AM
```

### What lives in each chassis

| DAC housing | Streamer housing |
|-------------|------------------|
| **18011** + **28013**, IEC/fuse/switch, chassis earth | **Separate** **18011** or **R-core 30 VA 2×9 V** (both 9 V **paralleled** for Pi only) |
| **Centaur** → Buffalo **VD** | **5 V linear** (LT1084 / S4-HP — Options A/B) → Pi |
| **Placid HD-BP** → Mercury **±15 V** | **Raspberry Pi** + Volumio/moOde; **Ethernet** |
| **Buffalo + Mercury** stack | **No** Amanero, BridgePi, or FifoPi |
| **Amanero + BridgePi + FifoPi** (Pi-free stack, near Buffalo) | **No** Digipi HAT on USB path |
| Coax **SPDIF** in; rear **USB-B** to Amanero; XLR/RCA out | USB **A** → short cable → DAC rear **USB-B** |

**Coax-only streamer alternative:** put **Digipi+ PRO** on the Pi; run **75 Ω coax** to Buffalo **SPDIF** instead of USB — no Ian Canada stack in the DAC box ([`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif)).

### DAC chassis — physical zones (toroids + Ian Canada stack)

Mains transformers stay in the **corners**; stack **Amanero → BridgePi → FifoPi** next to Buffalo ([§8 chassis](../BUFFALO-MERCURY-BUILD.md#8-chassis-layout-single-box)).

```
┌──────────────────────────────────────────────────────────────────────────┐
│  DAC CHASSIS (rear: IEC, fuse, switch; USB-B jack → Amanero USB)         │
│                                                                          │
│  [ 28013 ]                         [ 18011 ]                             │
│     │                                  ├─ Black/Red ──► Centaur ──► VD   │
│     └──► Placid ±15 ──► Mercury         └─ Orange/Yellow ──► bridge      │
│                                                    └──► 3.3 V ──► J5     │
│                                                                          │
│         [ Amanero ─ BridgePi ─ FifoPi Q7 ]  ← 13 mm standoffs            │
│              │ U.FL / short wires to DCK D1 D2 GND                         │
│         [ Buffalo on Mercury — center, away from toroids ]               │
└──────────────────────────────────────────────────────────────────────────┘
          ▲
          │ USB (power + data from streamer box — not from DAC 18011)
```

### Amplimo 18011 in the DAC — both secondaries

| Winding (your kit colours) | Feeds | Ian Canada stack |
|----------------------------|--------|------------------|
| **Black + Red** (9 V AC) | **Centaur** → Buffalo **VD** | — |
| **Orange + Yellow** (9 V AC, spare) | Rectifier → **3.3 V** regulator → **FifoPi J5** (clean; fast start-up, ≥200 mA) | **Only J5** ties to this trafo in the default **two-box** plan |
| — | **Amanero ~5 V** | **Not** from DAC 18011 — **USB VBUS** from Pi/PC via rear **USB-B** |
| — | **BridgePi** | **No supply** (adapter only) |

```mermaid
flowchart LR
  subgraph TX9 [DAC Amplimo 18011]
    SEC1[Black Red 9V AC]
    SEC2[Orange Yellow 9V AC]
  end
  SEC1 --> Centaur[Centaur]
  Centaur --> VD[Buffalo VD]
  SEC2 --> RECT[Bridge caps fuse]
  RECT --> R33[3.3V regulator]
  R33 --> J5[FifoPi J5 clean]
  USBc[Streamer USB cable] --> VBUS[Amanero VBUS]
  VBUS --> AM[Amanero]
```

**28013** in the same box feeds **Placid only** — it does not power the USB stack.

### Ian Canada modules — who needs which rail

| Module | Voltage | DAC **18011** | DAC **28013** | Streamer (USB) |
|--------|---------|---------------|---------------|----------------|
| Centaur / Buffalo | ~5 V **VD** | **Black/Red** winding | — | — |
| Mercury | ±15 V | — | **28013** | — |
| BridgePi | — | — | — | — |
| Amanero Combo384 | ~5 V **VBUS** | — (default) | — | **Yes** — USB from Pi/PC |
| FifoPi Q7 III **J5** | **3.3 V** clean | **Orange/Yellow** → reg | — | — |

**Optional (not default):** regulate **5 V** for Amanero from **Orange/Yellow** when the host cannot supply stable **VBUS** (e.g. desktop PC only). Keep **dirty** (Amanero) and **clean** (J5) regulators and grounds per Ian Canada — do not defeat FifoPi isolation ([Power](#power-do-not-load-centaur) below).

---

## BOM and ballpark prices (incl. VAT)

**Ballpark prices compiled 2026-10-15** — not live-checked against the shop; **always verify on the Audiophonics product page** before ordering.

### Base stack (replaces Amanero + Hermes + Cronus)

| Item | Approx. EUR | Notes |
|------|-------------|--------|
| Amanero Combo384 | ~€75 | Or Combo384SE / Combo768 if you prefer those SKUs |
| Ian Canada BridgePi | ~€37 | Required to mate Amanero to the stack |
| Ian Canada FifoPi Q7 III | ~€265 | Isolator + reclocker |
| **Base total (Q7 III)** | **~€377** | |

### Cheaper reclocker option

| Swap | Approx. EUR | New base total |
|------|-------------|----------------|
| FifoPiMa instead of Q7 III | ~€129 | **~€241** |

### Not in the Buffalo BOM

| Item | Approx. EUR | When needed |
|------|-------------|-------------|
| Ian Canada HdmiPi Pro III | ~€179 | Only if sending I²S-over-HDMI to a **separate** DAC — **not** for this Mercury/Buffalo chassis path |

---

## Wiring to the Buffalo

Same pad map as the TPA USB path:

| Front-end signal (typical) | Buffalo pad (top edge) |
|----------------------------|-------------------------|
| BCLK | **DCK** |
| LRCK / WS | **D1** |
| DATA | **D2** |
| GND | **GND** |

**FifoPi Q7 III (U.FL outputs)** — same signals, named on the board:

| FifoPi connector | Signal | Buffalo pad |
|------------------|--------|-------------|
| **J8** | SCK (BCLK) | **DCK** |
| **J9** | LRCK | **D1** |
| **J10** | SD (DATA) | **D2** |
| Cable shield / clean return | GND | **GND** |
| **J6** / **J11** MCLK | *(optional)* | Leave open for first bring-up |

Prefer **short** runs (<15 cm): U.FL coax jumpers from FifoPi where the board provides them, or twisted pairs. Mount the stack **near the Buffalo**. Keep leads away from toroids and mains.

Firmware: **SW1-1 OFF** (serial), **SW1-2/3** for **I²S**, **SW2** per [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md). Match Amanero/FifoPi documentation for format.

You may still wire coax **SPDIF** as well; drive **only one** source at a time and select with **SW1-1**.

Chassis: rear **USB-B** (or USB-C adapter) to the Amanero; see wiring rows **14–16†** in [§1.2](../BUFFALO-MERCURY-BUILD.md#12-wiring-diagram--connections-wire-types-connector-positions).

---

## Power (do not load Centaur)

Centaur output is **Buffalo VD only**. Do **not** power the Amanero / BridgePi / FifoPi stack from Centaur.

**Two-box default (recommended):**

| Rail | Source |
|------|--------|
| Buffalo **VD** | **Centaur** ← **18011** Black/Red |
| **FifoPi J5** (3.3 V clean) | **18011** Orange/Yellow → rectifier → **fast-start** 3.3 V regulator |
| **Amanero** (~5 V) | **USB VBUS** through rear panel from the **streamer** (or PC) — **not** the DAC’s spare winding |
| **Pi** 5 V | **Own** transformer in the streamer box — [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md#improving-pi-power--options-a-and-b-pi-3) |

The **Q7 III** manual specifies **J5**: 3.3 V DC, **≥200 mA** minimum (more if you use heavy clocks); avoid slow soft-start regulators that miss FifoPi power-up timing.

**Isolation warning:** Keep the **isolator’s USB / Amanero (input) side** and the **FifoPi clock / I²S output → Buffalo side** on **separate supplies and separate grounds**. A shared supply or common ground between those domains can **bypass galvanic isolation**. Use the FifoPi manual’s rail map (input vs output side of the isolator) when wiring PSUs.

**DoP (ES9038):** If you play DoP, consider **disabling** FifoPi’s hardware DoP decoder so the Buffalo’s built-in path is used — see FifoPi Q7 manual §H / MonitorPi settings.

Full trafo and chassis map: [Two housings](#two-housings-and-transformer-layout-ian-canada-path) above.

---

## Bring-up order

1. Finish **coax S/PDIF** bring-up first ([§9.2](../BUFFALO-MERCURY-BUILD.md#92-coax-spdif-consumer), Stage B/C) so Buffalo + Mercury are known-good.  
2. Optional: prove **Amanero alone** → Buffalo **DCK/D1/D2** before adding BridgePi/FifoPi.  
3. Add BridgePi + FifoPi; set **SW1-1 OFF**, I²S on **SW1-2/3**.  
4. Confirm **LOCK** at 44.1 / 48 kHz from a known USB host before chasing DSD or extreme PCM rates.  
5. Only then experiment with clock upgrades on the FifoPi or advanced Buffalo MCK schemes.

---

## Further reading

| Topic | Link |
|-------|------|
| Audiophonics — Amanero | https://www.audiophonics.fr/en/194_amanero |
| Audiophonics — Combo384 | https://www.audiophonics.fr/en/interface-modules/amanero-combo384-digital-interface-usb-384khz-to-i2s-dsd-p-7403.html |
| Audiophonics — BridgePi | https://www.audiophonics.fr/en/diy-kits-and-boards/ian-canada-bridgepi-p-14709.html |
| Audiophonics — FifoPi Q7 III | https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q7-iii-p-18656.html |
| Audiophonics — Ian Canada brand | https://www.audiophonics.fr/en/227_ian-canada |
| Ian Canada — FifoPi Q7 (vendor) | https://iancanada.ca/products/1d-fifopi-q7-flagship-i2s-dsd-dop-fifo-with-isolator-re-clocker-and-low-phase-noise-xos |
| TPA Cronus overview (comparison) | https://twistedpearaudio.github.io/blog/docs_cronus/overview.html |
| This repo — USB overview | [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) |
| Local manuals | [`../docs/IanCanada-FifoPi-Q7-III-manual.pdf`](../docs/IanCanada-FifoPi-Q7-III-manual.pdf) · [`../docs/IanCanada-BridgePi-users-manual.pdf`](../docs/IanCanada-BridgePi-users-manual.pdf) · [`../docs/Amanero-combo384-datasheet-D.pdf`](../docs/Amanero-combo384-datasheet-D.pdf) |
| More URLs | [`OFFICIAL-LINKS.md`](OFFICIAL-LINKS.md) |
