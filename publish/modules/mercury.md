# Mercury V1.1 — I/V stage

← [Home](../README.md) · [Build guide](../BUILD.md) · [Placid](placid.md) · [Buffalo](buffalo.md)

**Role:** Current-to-voltage conversion, mute relay, balanced/SE outputs for **ES9038PRO**.  
**Power:** Placid HD-BP **±15 V** → **PWRL** / **PWRR** (one Placid is enough for stereo).

![PCB — SMD done](../mercury-build/photos/04-pcb-top-smd-populated.jpg)

---

## PCB tour

| Area | Silkscreen | Notes |
|------|------------|--------|
| Left | **PWRL**, **PWRR** | Each +15 / GND / −15 |
| Center | **IN_L**, **IN_R** | Male long pins **up** toward Buffalo |
| Edges | **OUT_L**, **OUT_R** | Balanced − / GND / + |
| SMD | LME49600 etc. | Usually already soldered |

---

## Through-hole — ES9038PRO

| Part | Value | Action |
|------|-------|--------|
| **R1 / R2** (all) | **60.4 Ω** | **Install** |
| Other R1/R2 tapes (243 / 499 Ω…) | — | Spares — **do not** use on 9038 |
| **CF1** | 2.2 nF WIMA | Install |
| **CD1–CD4** | 330 µF 25 V | Observe + |
| **K1** | DPDT relay | Silkscreen orientation |
| Headers | IN / KL | Male toward DAC |
| Terminals | PWR / OUT | Last |

![Passives kit](../mercury-build/photos/01-kit-passives-relay-r1r2-cf-cd.jpg)

---

## Stack and power

- Female headers on Buffalo bottom, male on Mercury top.  
- Standoffs for clearance.  
- Feed both PWRL and PWRR from one Placid OUT (or separate star runs).  
- Typical draw ~100 mA/rail/channel → ~200 mA/rail stereo.

Bring-up only after Placid and Centaur are trimmed ([Build guide §10](../BUILD.md#10-staged-power-up-and-checks)).
