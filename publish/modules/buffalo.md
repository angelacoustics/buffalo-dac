# Buffalo III SE Pro — DAC module

← [Home](../README.md) · [Build guide](../BUILD.md) · [DIP switches](../reference/dip-switches.md) · [Inputs](../inputs.md)

**Board:** Twisted Pear **Buffalo III SE Pro**, **ES9038PRO**.  
**Digital PSU:** Centaur → **VD / GND**.  
**I/V:** Mercury stacks underneath.  
**Manual:** [BIII SE Pro](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html) · [Integration guide PDF](../Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf)

![Assembled top](../buffalo-build/photos/01-buffalo-iii-se-pro-assembled.jpg)

---

## Daughterboards

| Module | Count | Role |
|--------|-------|------|
| **Trident-SR** | 3 | Local rails from VD (~3.3 / ~3.3 / ~1.3 V) |
| **AVCC SR** | 1 | Analog reference AVCC_L / AVCC_R |

Accessory-bag heatsinks are for the **three Tridents**, not AVCC (unless TPA docs say otherwise).

![Trident close-up](../buffalo-build/photos/05-trident-sr-v20-1p3-closeup.jpg)

---

## Digital input pads (top edge)

| Pad | Coax | USB / I²S |
|-----|------|-----------|
| **SPDIF** | RCA center | Leave open or dual-wire |
| **GND** | RCA shield | Signal return |
| **DCK** | — | BCLK |
| **D1** | — | LRCK |
| **D2** | — | DATA |

Optional: green **DIN** terminal on the **bottom** for chassis wiring. Details: [inputs](../inputs.md).

---

## Prep checklist

| Item | Notes |
|------|--------|
| Green **VD/GND** terminal | From Centaur |
| Female stack headers | Bottom → Mercury male pins |
| LOCK / A_MUTE | Front LEDs |
| ADC pot | Wiper → **PB4**; or jumper 3.3 V → PB4 for full scale |
| Trident heatsinks | Thermal tape / clips |

**VD must stay ≤ ~5 V** at Trident inputs.

![Bottom headers](../buffalo-build/photos/02-buffalo-bottom-headers-standoffs.jpg)

---

## DIP switches (quick)

Default coax: **SW1-1 ON**. USB serial: **SW1-1 OFF**, I²S on SW1-2/3. Full tables: [DIP switches](../reference/dip-switches.md).

Example coax-friendly filter start: SW1-6…8 **ON, ON, ON** (fast linear) or **ON, ON, OFF** (apodizing). Power-cycle after changes.

---

## Stage B — Buffalo only

1. Centaur trimmed; connect **VD/GND** only.  
2. Mercury unstacked or ±15 off.  
3. Power on; measure Trident outs (~3.3 V, ~1.3 V).  
4. Apply S/PDIF (or USB with correct DIP); confirm **LOCK**.

Then proceed to stack Mercury (Stage C in the [Build guide](../BUILD.md#10-staged-power-up-and-checks)).
