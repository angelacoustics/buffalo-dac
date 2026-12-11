# Pi 3B + FifoPi Q3 → Buffalo III SE Pro (GPIO + U.FL)

← [Home](../README.md) · [S/PDIF & USB](../inputs.md) · [Ian Canada Q7 + USB](ian-canada-usb.md) · [Pi streamer](../pi-streamer.md) · [DIP switches](dip-switches.md)

**Ian Canada manual (v3.2, Sep 2020):** [FifoPi Q3 Ultimate PDF](../IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf) · [FifoPi comparison PDF](../IanCanada-FifoPi-Comparison.pdf) · [GitHub source](https://github.com/iancanada/DocumentDownload/tree/master/FifoPi/FifoPiQ3)

---

## Build

Q3 stays in the **streamer** box, stacked on the Pi. The DAC box is Buffalo and Mercury only. **J5** is a separate clean 3.3 V rail — not the LT1075 that feeds **J3**.

```mermaid
flowchart TB
  Pi[Pi 3B I2S]
  Q3[FifoPi Q3 on GPIO]
  BUF[Buffalo DCK D1 D2 GND]
  Pi -->|40-pin GPIO| Q3
  Q3 -->|U.FL J8 J9 J10| BUF
```

```mermaid
flowchart TB
  subgraph streamerBox [Streamer housing]
    TX[9V trafo] --> BUCK[LT1075 5V dirty] --> J3[Q3 J3]
    CLN[3.3V clean] --> J5[Q3 J5]
    J3 --> STACK[Pi 3B plus Q3 on GPIO]
    J5 --> STACK
  end
  subgraph dacBox [DAC housing]
    T180[Amplimo 18011] --> Cen[Centaur] --> B[Buffalo]
    T280[Amplimo 28013] --> Plac[Placid HD-BP] --> M[Mercury]
    B --- M
  end
  STACK -->|U.FL SCK LRCK SD GND| B
```

```
┌──────────────────────────────────────────────────────────────────────────┐
│  STREAMER CHASSIS                                                         │
│  [ 9 V trafo ] → LT1075 5 V → Q3 J3 → Pi 3B                               │
│  [ 3.3 V clean ] → Q3 J5                     not from the LT1075          │
│  [ Pi 3B + FifoPi Q3 on the 40-pin GPIO ]                                 │
│       U.FL  J8 SCK   J9 LRCK   J10 SD   shields GND  →  DAC               │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  DAC CHASSIS                                                              │
│  [ 28013 ] → Placid → Mercury       [ 18011 ] → Centaur → Buffalo VD     │
│  U.FL in → DCK   D1   D2   GND          MCLK from Q3 left open            │
│  [ Buffalo on Mercury — center ]                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## UTS vs GPIO

**UTS** is between **Ian Canada boards**, not Pi → FifoPi. **Pi 3B + Q3** = **40-pin GPIO** (stack or ≤15 cm ribbon). **Q3 → Buffalo** = **U.FL** (**J8–J10**), not UTS.

| Q3 vs Q7 (comparison manual) | Q3 | Q7 III |
|--------------------------------|-----|--------|
| PCM / DSD | 768 kHz / DSD1024 | 768 kHz / DSD1024 |
| Isolator | Built-in | Built-in |
| Pi driver | **None** (transparent) | **None** (transparent) |
| MonitorPi control | Display only | Full control |
| UTS / ReceiverPi | USB path option | Yes |

---

## Quick-start (Ian Canada §E) — Pi 3B only

1. Stack Q3 on Pi (**11 mm** standoffs). **No** DAC HAT on top — Buffalo is **external**.
2. **J5** ← **3.3 V** clean (≥200 mA; LiFePO4 / ultracap preferred).
3. **J3** ← **5 V** ≥2 A **or** Pi micro-USB — **one method only** (GPIO back-feed recommended).
4. Volumio/moOde: **Generic I2S** or **HiFiBerry DAC+ Pro**; bit-perfect.
5. **U.FL** → Buffalo **DCK / D1 / D2 / GND**; **SW1-1 OFF** on Buffalo.
6. Watch Q3 **D1 LOCK** and Buffalo **LOCK** before high rates / DSD.

---

## U.FL → Buffalo pads

| Q3 (manual §F) | Signal | Buffalo |
|----------------|--------|---------|
| **J8** | SCK | **DCK** |
| **J9** | LRCK or D1 (DSD) | **D1** |
| **J10** | SD or D2 (DSD) | **D2** |
| Coax shields | GND | **GND** |
| **J6, J11** MCLK | Master clock | **Open** (async ES9038 + on-board 100 MHz) |

Leads **≤10–15 cm**; shields to Buffalo **G** next to serial pads.

---

## GPIO audio (manual §F, connector J1)

| Pin | Q3 (from Pi) | Pi 3B |
|-----|--------------|-------|
| 12 | SCK in | Pin 12, GPIO 18 |
| 35 | LRCK in | Pin 35, GPIO 19 |
| 40 | SD in | Pin 40, GPIO 21 |

**J2:** non-isolated GPIO (MonitorPi optional). **J7:** isolated HAT GPIO — unused with external Buffalo.

---

## Q3 jumper S1 (bottom) — ES9038PRO

| S1 | Default | Buffalo |
|----|---------|---------|
| **1 DoP** | OFF = FifoPi decodes DoP | **ON** to disable FifoPi DoP → use **ES9038 internal DoP** (manual §G) |
| **2 16→32 bit** | OFF | Leave **OFF** for 9038 32-bit I²S |

---

## Power (manual §F + streamer Option C)

Dirty 5 V only. **J5** is not on this chain.

```mermaid
flowchart LR
  TX[9V AC 4.4A] --> BR[Schottky bridge]
  BR --> C1[10 to 22 mF about 12V]
  C1 --> REG[LT1075 5V buck]
  REG --> LC[10 to 22 uH plus 470 to 1000 uF]
  LC --> F2[F2 T3.15A]
  F2 --> J3[Q3 J3]
  J3 --> Pi[Pi 3B GPIO]
```

Wiring drawing: [Option C — LT1075 to J3](../diagrams/pi3-lt1075.html) ([SVG](../diagrams/pi3-lt1075.svg)).

| Rail | Spec | Source |
|------|------|--------|
| **J5** | 3.3 V, ≥200 mA, fast start; ~100 mA typ @ 45/49 MHz XOs | Clean supply in **streamer** — **not** LT1075 |
| **J3** | 5 V, ≥2 A, **correct polarity** | LT1075 buck or linear — [Pi streamer § Option C](../pi-streamer.md) |
| Buffalo **VD** | ~5 V | DAC **Centaur** only |

Ian Canada Q3 v3.2: clean side **LDOs removed** — battery/ultracap can connect **direct** to **J5**.

---

## LEDs (manual §H)

| LED | Lit = |
|-----|--------|
| **D1** | FifoPi **LOCK** |
| **D2** | FIFO **empty** (troubleshoot) |
| **D5–D7** | Input PCM / DSD / DoP |
| **D8–D9** | XO2 / XO1 is MCLK |

---

## Clocks (manual §I)

Use **XO1** and/or **XO2** (3.3 V DIP or SMT on adapter). Minimum one XO; two XOs must be from **different** 44.1 vs 48 MHz **groups**. Stock XOs are for bring-up; upgrade for serious use. **Warm up** XOs before judging sound.

---

## Pi software

No FifoPi kernel driver. Disable resampling and software volume. Coordinate **DoP** with **S1-1**.

---

## Bring-up

1. Coax Buffalo proven (**SW1-1 ON**).  
2. Streamer: **J5** 3.3 V, **J3** 5 V, Q3 stacked, **D1 LOCK** at 44.1/48 kHz.  
3. U.FL to Buffalo, **SW1-1 OFF**, confirm **LOCK**.  

**Risks:** shared J3/J5 PSU, J3 polarity, slow J5 soft-start, Buffalo **SW1-2/3** I²S mismatch, wrong **S1-1** for DoP.