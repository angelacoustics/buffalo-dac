# Placid HD-BP 2.1 — analog ±15 V

← [Home](../README.md) · [Build guide](../BUILD.md) · [Mercury](mercury.md)

**Role:** Bipolar **shunt** regulator → Mercury **PWRL** / **PWRR**.  
**Transformer:** Amplimo **28013** (2×15 V).  
**Target:** **±15.0 V**; shunt ~**50–60 mA** per rail at idle.  
**Manual:** [Leon Placid HD 2.1](../leonvb-Placid_HD_2.1_Guide_V1.0.pdf) · [onsemi MJF122/127](../onsemi-MJF122-MJF127-datasheet.pdf)

![PCB top](../placid-hd-bp-build/photos/04-pcb-top-unpopulated.jpg)

---

## A vs B halves

| Half | Side | AC pads | Rail | OUT |
|------|------|---------|------|-----|
| **A** | Right (`…A`) | **S1A / S1B** | **+15 V** | **+** |
| **B** | Left (`…B`) | **S2A / S2B** | **−15 V** | **−** |

**GND** at OUT is common. SMD op-amps are usually already fitted.

---

## Critical: TO-220 polarity

| Part | Type | Designators |
|------|------|-------------|
| **MJF127** | PNP | **QP1**, **QP2** |
| **MJF122** | NPN | **QN1**, **QN2** |

Same TO-220 pinout — they physically fit either footprint. **Wrong device in the wrong pads will burn R1/R2 sense resistors.** Use heatsinks + thin thermal paste; bolt before soldering when the kit expects it.

---

## Populate order (summary)

1. Resistors, small films, trimmers (VR1 = current, VR2 = voltage).  
2. Thermally couple matched pairs (e.g. QN3/QN5, QP3/QP5) before soldering.  
3. TO-220s on heatsinks.  
4. Large electrolytics **C1A/C1B** last among caps — observe **+**.  
5. Wire AC to **S1** / **S2**; OUT to Mercury later.

Kit bags often omit screw terminal blocks — solder flying leads to pads or buy 5.08 mm terminals.

---

## First power (no Mercury)

1. VR1 ~**500 Ω** on outer VR1 pads (safe CCS start).  
2. VR2 ~**1 kΩ** on outer VR2 pads; trim to 15 V live.  
3. One half at a time. Prefer **isolated variac + dim-bulb**.  
4. Abort if CCS sense (**TP_VIN ↔ TP_CCS**) exceeds ~**300 mV** early in ramp.  
5. Set ±15.0 V at OUT; adjust VR1 for ~50–60 mA shunt (TP_OUT vs TP_SHUNT: **mV ≈ mA**).

Then power off before connecting Mercury.

---

## Transformer colours

Datasheet: Black/Red → S1 (+ half), Orange/Yellow → S2 (− half). Some harnesses use Red/Yellow and Blue/Grey — one pair per S1/S2. Swap pairs only if OUT polarity is reversed.

![Example wiring](../placid-hd-bp-build/photos/11-placid-28013-wiring.jpg)
