# USB front-end via Audiophonics (Ian Canada)

← [Home](../README.md) · [Inputs overview](../inputs.md) · [DIP switches](dip-switches.md)

For builders who want **USB → isolation → reclock → Buffalo I²S** with parts orderable from **Audiophonics**. Twisted Pear Hermes/Cronus are not sold there; Amanero modules are.

Buffalo wiring is still **DCK / D1 / D2 / GND**. Out of scope: HDMI to an external DAC (HdmiPi).

**Vendor PDFs (this site):** [FifoPi Q7 III](../IanCanada-FifoPi-Q7-III-manual.pdf) · [BridgePi](../IanCanada-BridgePi-users-manual.pdf) · [Combo384 datasheet](../Amanero-combo384-datasheet-D.pdf) · [USB schematic](../Amanero-combo384-USB-section-schematic-B.pdf)

---

## What Audiophonics stocks

| Part | Role | At Audiophonics |
|------|------|-----------------|
| Amanero Combo384 / SE / 768 | USB → I²S / DSD | Yes |
| Hermes / Cronus | Isolation / reclock | **No** |
| Ian Canada **BridgePi** | Amanero ↔ HAT stack | Yes |
| Ian Canada **FifoPi** (Q7 III, FifoPiMa) | Isolation + FIFO reclock | Yes |

Shop: [Amanero](https://www.audiophonics.fr/en/194_amanero) · [Ian Canada](https://www.audiophonics.fr/en/227_ian-canada)

---

## Equivalence

| Twisted Pear | Ian Canada | Function |
|--------------|------------|----------|
| Amanero | Amanero + BridgePi | USB → I²S |
| Hermes | FifoPi isolator | Galvanic isolation |
| Cronus | FifoPi FIFO/reclock | Reclocking |

Do **not** use Cronus-style Amanero **slave** firmware on this path. Leave FifoPi **MCLK** off the Buffalo for first bring-up; keep the on-board Crystek.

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

**Primary:** FifoPi **Q7 III**. **Budget:** FifoPiMa (confirm current shop notes).

---

## Two housings and transformer layout

Recommended: **DAC chassis** + **Pi streamer chassis**. The Pi gets its **own** 30 VA transformer (see [Inputs — Pi PSU](../inputs.md#improving-pi-power--options-a-and-b)).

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
    Cen[Centaur]
    Plac[Placid HD-BP]
    REG33[3.3V fast LDO]
    AM[Amanero]
    BP[BridgePi]
    FP[FifoPi Q7 III]
    B[Buffalo]
    M[Mercury]
    T180 --> Cen --> B
    T180 --> REG33 --> J5[FifoPi J5]
    T280 --> Plac --> M
    AM --> BP --> FP --> B
    B --- M
  end
  Pi2 -->|USB rear panel| AM
```

### What lives where

| DAC housing | Streamer housing |
|-------------|------------------|
| 18011 + 28013, IEC, earth | Separate 18011 / R-core 30 VA (paralleled 9 V → Pi only) |
| Centaur → Buffalo VD | 5 V linear → Pi |
| Placid → Mercury ±15 V | Pi + Volumio/moOde; Ethernet |
| Buffalo + Mercury | No Ian Canada boards |
| Amanero + BridgePi + FifoPi near Buffalo | No Digipi on USB path |
| Coax SPDIF; rear USB-B; XLR/RCA | USB A → DAC USB-B |

**Coax-only alternative:** Digipi+ PRO on the Pi → 75 Ω to Buffalo SPDIF — no Ian Canada in the DAC ([Inputs](../inputs.md#cheap-alternative-pi--digipi-pro--coax-spdif)).

### DAC chassis zones

```
┌──────────────────────────────────────────────────────────────────────────┐
│  DAC CHASSIS (rear: IEC; USB-B → Amanero)                                │
│  [ 28013 ] → Placid → Mercury          [ 18011 ]                         │
│       Black/Red → Centaur → VD              Orange/Yellow → 3.3 V → J5   │
│         [ Amanero ─ BridgePi ─ FifoPi ]  → DCK D1 D2 GND                 │
│         [ Buffalo on Mercury — center ]                                  │
└──────────────────────────────────────────────────────────────────────────┘
```

### 18011 secondaries (DAC)

| Winding | Feeds |
|---------|--------|
| Black/Red | Centaur → Buffalo VD |
| Orange/Yellow | Rectifier → **3.3 V** → **FifoPi J5** |
| — | Amanero ~5 V from **USB VBUS** (streamer/PC) — not Centaur |
| BridgePi | No supply (adapter only) |

**28013** feeds Placid only.

---

## BOM (ballpark, verify on shop)

| Item | Approx. EUR |
|------|-------------|
| Amanero Combo384 | ~€75 |
| BridgePi | ~€37 |
| FifoPi Q7 III | ~€265 |
| **Base (Q7 III)** | **~€377** |
| FifoPiMa instead | ~€129 → base ~€241 |

HdmiPi is **not** needed for on-board Buffalo.

---

## Wiring to Buffalo

| Signal | Buffalo | FifoPi Q7 III |
|--------|---------|---------------|
| BCLK / SCK | **DCK** | **J8** |
| LRCK | **D1** | **J9** |
| DATA / SD | **D2** | **J10** |
| GND | **GND** | Shield / clean return |
| MCLK | — | Leave open first (**J6/J11**) |

**SW1-1 OFF**, I²S on SW1-2/3. Short U.FL or twisted pairs near Buffalo.

---

## Power — do not load Centaur

| Rail | Source (two-box default) |
|------|--------------------------|
| Buffalo VD | Centaur ← 18011 Black/Red |
| FifoPi J5 3.3 V | 18011 Orange/Yellow → fast-start ≥200 mA reg |
| Amanero ~5 V | USB VBUS from streamer |
| Pi 5 V | Own transformer in streamer box |

Keep USB/Amanero (dirty) and FifoPi output → Buffalo (clean) on **separate** supplies/grounds so isolation is not bypassed. For DoP, consider disabling FifoPi hardware DoP so the ES9038 path is used — see Q7 manual.

---

## Bring-up

1. Coax Stage B/C first.  
2. Optional: Amanero alone → Buffalo before BridgePi/FifoPi.  
3. Full stack; LOCK at 44.1 / 48 kHz.  
4. Then clock upgrades / advanced MCK.

Further: [Inputs](../inputs.md) · [Links](links.md)
