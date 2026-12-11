# Buffalo + Mercury — step-by-step build guide

**Twisted Pear** Buffalo III SE Pro (ES9038PRO) + Mercury V1.1, Centaur 5 V, Placid HD-BP ±15 V, Amplimo **18011** / **28013**, **230 V EU**.

This is the **workshop document**: follow phases in order. Module detail lives in the hubs; input options in [S/PDIF & USB](inputs.md).

| Deep references | Use when |
|-----------------|----------|
| [Placid](modules/placid.md) | Populate ±15 V, TO-220 polarity, first power |
| [Centaur](modules/centaur.md) | 5 V bench trim |
| [Buffalo](modules/buffalo.md) | Pads, headers, Stage B |
| [Mercury](modules/mercury.md) | 60.4 Ω, stack |
| [DIP switches](reference/dip-switches.md) | SW1 / SW2 |
| [S/PDIF & USB](inputs.md) | Coax, USB, Pi, Ian Canada |
| [System wiring diagram](diagrams/system-wiring.html) | Browser SVG |

**Mains (this guide):** Netherlands / EU — **230 V, 50 Hz**. Amplimo primaries are a single **230 V** winding (two white leads).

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

### What each block does

| Module | Purpose |
|--------|---------|
| **IEC + fuse + switch** | Safe 230 V entry; PE bonds to chassis |
| **18011 (2×9 V)** | AC for Centaur (one winding); spare for future USB/FifoPi 3.3 V |
| **28013 (2×15 V)** | AC for Placid bipolar halves |
| **Centaur** | Series-regulated ~5 V → Buffalo **VD** (feeds Tridents / AVCC) |
| **Placid HD-BP** | Shunt-regulated **+15 / GND / −15** → Mercury |
| **Buffalo** | ES9038PRO DAC + on-board firmware + Trident/AVCC |
| **Mercury** | Current → voltage (I/V), mute relay, balanced/SE outs |

---

## 2. Resolved choices (read before soldering)

### Mercury gain — ES9038PRO

| Value | Use |
|-------|-----|
| **60.4 Ω** | **Install** at every **R1** / **R2** (ES9038PRO) |
| 243 / 499 Ω | Other ESS parts — **do not** use on ES9038PRO |

Also install kit **2.2 nF** at **CF1_L / CF1_R** and relay **K1** per silkscreen.

### Centaur target

**5.0–5.10 V** preferred; do **not** exceed **~5.25 V** (Trident SR inputs ≤ **5 V**).

### Accessory bag (typical)

Pot + ADC harness (digital volume on **PB4**), Trident heatsinks + thermal tape, green terminals, optional fixed **R2** set resistor for the supply once trimmed. Confirm labels before soldering fixed resistors — Centaur “R2 fixed” is **not** Mercury R1/R2.

---

## 3. Build order

1. Placid — bench ±15 V  
2. Centaur — bench 5 V  
3. Mercury — through-hole  
4. Buffalo — terminals, pot, DIP  
5. Chassis — IEC, trafos, star ground  
6. DC wiring  
7. Stack DAC on Mercury  
8. S/PDIF + outputs  
9. Staged power-up (§10)

---

## 4. Placid HD-BP 2.1

Detail: [modules/placid.md](modules/placid.md). Follow Leon [Placid HD 2.1 guide](leonvb-Placid_HD_2.1_Guide_V1.0.pdf) (local PDF on the published site).

- Populate shortest → tallest; thermally couple matched pairs before soldering.
- **TO-220:** **MJF127 (PNP) → QP1/QP2**, **MJF122 (NPN) → QN1/QN2**. Same pinout footprint — **wrong part in the wrong footprint burns sense resistors**.
- Side **A** / **B** = + / − rails. Observe electrolytic polarity.

**First power (no Mercury):**

1. VR1 (current) ~**500 Ω** on outer VR1 pads (safe start).  
2. VR2 (voltage) ~**1 kΩ** on outer VR2 pads; trim to **15 V** live.  
3. One half at a time; prefer **variac + dim-bulb**.  
4. Set **±15.0 V** at OUT; shunt ~**50–60 mA**/side (TP_OUT vs TP_SHUNT: mV ≈ mA).

---

## 5. Transformers — Amplimo (230 V EU)

### Primary

Both **18011** and **28013**: two **white** leads → **L** / **N** via fused switched IEC. Bond chassis to **PE**.

Suggested fusing: **T160 mA** (18011) / **T250 mA** (28013), or one shared **T250 mA** if both on one inlet.

### Secondaries

| Trafo | Winding (datasheet colours) | Feeds |
|-------|----------------------------|--------|
| **18011** | Black/Red **or** Orange/Yellow — **one** pair | Centaur AC |
| **18011** | Other pair | Tape unused, or later USB / FifoPi 3.3 V |
| **28013** | Black/Red → Placid **S1**; Orange/Yellow → **S2** | + / − halves |

Some 28013 harnesses use **Red/Yellow** and **Blue/Grey** pairs — same idea: one pair per Placid AC input. If OUT polarity is reversed, swap the two pairs at S1/S2.

---

## 6. Mercury V1.1

Detail: [modules/mercury.md](modules/mercury.md).

| Part | Notes |
|------|--------|
| **60.4 Ω** R1/R2 | ES9038PRO |
| 2.2 nF CF1 | Film |
| 330 µF CD1–CD4 | Observe + |
| K1 relay | Silkscreen pin 1 |
| Headers | Male up toward DAC |
| PWRL / PWRR | +15 / GND / −15 each |
| OUT_L / OUT_R | Balanced − / GND / + |

One Placid can feed both PWRL and PWRR (~200 mA/rail stereo draw is typical).

---

## 7. Buffalo III SE Pro

Detail: [modules/buffalo.md](modules/buffalo.md). Official: [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html).

| Item | Notes |
|------|--------|
| Green terminal | **VD / GND** from Centaur |
| Female headers | Bottom I/V stack |
| LOCK / A_MUTE | Front LEDs |
| ADC pot | Wiper → **PB4**; or jumper 3.3 V → PB4 for full scale |
| **SW1-1 ON** | Coax S/PDIF (default) |

Do not power Tridents above **5 V** at **VD**.

---

## 8. Chassis layout (single box)

```
[ Rear: IEC + fuse + switch ]
[ Corner: 28013 ]     [ Corner: 18011 ]
[ Centaur ]           [ Placid HD-BP ]
[ Buffalo + Mercury stack — center, away from toroids ]
[ Front/rear: coax in, optional USB, XLR/RCA out, LEDs, volume ]
```

Twist transformer leads. Keep ≥10 mm clearance (or double insulation) from mains. Fuse in **L**.

---

## 9. DC and signal wiring

### DC

| From | To |
|------|-----|
| Centaur + | Buffalo **VD** |
| Centaur − | Buffalo **GND** + star |
| Placid + / GND / − | Mercury **PWRL** and **PWRR** |

Connect star **GND** first; trim supplies before loading.

### Coax S/PDIF

| RCA | Buffalo |
|-----|---------|
| Center | **SPDIF** |
| Shield | **GND** |

**75 Ω** coax; keep chassis run short. **SW1-1 ON**.

Cheap streamer: Pi + Digipi+ PRO → same pads — [inputs](inputs.md) · build the Pi box — [Pi streamer housing](pi-streamer.md).

### Outputs

Mercury **OUT_L/R** → XLR (pin 2 +, pin 3 −, pin 1 chassis/star). SE taps → RCA if used.

### Optional USB / I²S

| Interface | Buffalo |
|-----------|---------|
| BCLK | **DCK** |
| LRCK | **D1** |
| DATA | **D2** |
| GND | **GND** |

**SW1-1 OFF** for serial. Full paths: [inputs.md](inputs.md).

---

## 10. Staged power-up and checks

### Stage A — Supplies only

1. Placid ±15 V, shunt OK, no oscillation.  
2. Centaur 5.0–5.25 V no load.  

### Stage B — Buffalo only

1. Centaur → **VD/GND**; Mercury unstacked or ±15 off.  
2. Check Trident outs (~3.3 V, ~1.3 V).  
3. Later: **LOCK** with valid digital input.

### Stage C — Full system

1. Stack Mercury; apply ±15 V.  
2. Apply S/PDIF (or USB with correct DIP).  
3. **LOCK** solid; no DC on SE outs after mute delay.  
4. Confirm **60.4 Ω** if level is wrong.

Filter experiments: [DIP switches](reference/dip-switches.md#sw1-positions-68-filter-selection).

---

## 11. Safety checklist

- Mains fused and insulated; PE to chassis  
- No AC on DC terminals before load  
- ESD care on DAC/Mercury  
- First listen: amp volume down  
- Heatsinks warm/hot on shunt supplies is normal  

---

## 12. Parts ↔ transformer map

| Amplimo | Secondary | Powers |
|---------|-----------|--------|
| **18011** 30 VA | 2×9 V | Centaur → Buffalo 5 V |
| **28013** 50 VA | 2×15 V | Placid → Mercury ±15 V |

---

## 13. When something is wrong

| Symptom | Check |
|---------|--------|
| No LOCK | Coax 75 Ω / wiring; or USB: SW1-1 OFF, I²S SW1-2/3, interface powered |
| One channel low | Relay, R1/R2, stack headers |
| ±15 V collapses | Placid CCS too low; Mercury short |
| 5 V sag / heat | Centaur current; Buffalo short |
| Hum | Star ground; coax shield strategy |

Support: [Twisted Pear forum](http://www.twistedpearaudio.com/forum/) · feedback@twistedpearaudio.com
