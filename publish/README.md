# Buffalo III SE Pro + Mercury DAC

**DIY build guide** for a Twisted Pear Audio stack: **Buffalo III SE Pro** (ES9038PRO) + **Mercury V1.1** I/V, powered by **Centaur** (5 V) and **Placid HD-BP** (±15 V), with Amplimo toroids for **230 V EU**.

This site is a **manual and reference** for builders. It covers assembly order, wiring, staged bring-up, **coax S/PDIF**, and optional **USB → I²S** (Twisted Pear Hermes/Cronus or Ian Canada via Audiophonics).

---

## System at a glance

```
  IEC (fused) ──► Amplimo 18011 (2×9 V)  ──► Centaur 5 V ──► Buffalo VD
              └──► Amplimo 28013 (2×15 V) ──► Placid ±15 V ──► Mercury PWRL/PWRR

  Digital in: coax S/PDIF (default)  and/or  USB → I²S (optional)
                    │                              │
                    └──────────► Buffalo ES9038 ◄──┘
                                      │ stacked headers
                                   Mercury I/V
                                      │
                                 XLR / RCA out
```

| Block | Part | Power |
|-------|------|--------|
| DAC | Buffalo III SE Pro, ES9038PRO, Trident SR ×3, AVCC SR | **VD** from Centaur |
| I/V | Mercury V1.1 | **±15 V** from Placid HD-BP |
| Digital PSU | Centaur | Amplimo **18011** (30 VA, 2×9 V) — one winding |
| Analog PSU | Placid HD-BP 2.1 | Amplimo **28013** (50 VA, 2×15 V) |
| Input | Coax S/PDIF default; optional USB → I²S | See [S/PDIF & USB](inputs.md) |

**Key targets:** Centaur **5.0–5.10 V** (Trident inputs ≤5 V). Placid **±15.0 V**, shunt ~**50–60 mA**/rail idle. Mercury **R1/R2 = 60.4 Ω** for ES9038PRO.

---

## Start here

| Page | Use when |
|------|----------|
| **[Build guide](BUILD.md)** | Workshop sequence — populate, wire, staged power-up |
| **[S/PDIF & USB](inputs.md)** | Coax, Digipi, Amanero / Hermes / Cronus, Ian Canada |
| **[Pi streamer housing](pi-streamer.md)** | Second chassis, trafo, linear PSU Options A/B, Digipi or USB host |
| **[DIP switches](reference/dip-switches.md)** | SW1 / SW2 presets and firmware tables |
| **[Ian Canada USB](reference/ian-canada-usb.md)** | Audiophonics stack, two chassis, BOM |
| **[Links & manuals](reference/links.md)** | Official docs and local PDFs |

### Module hubs

| Module | Hub |
|--------|-----|
| [Placid HD-BP](modules/placid.md) | Analog ±15 V shunt supply |
| [Centaur](modules/centaur.md) | Digital 5 V series supply |
| [Buffalo III SE Pro](modules/buffalo.md) | DAC prep, pads, Stage B |
| [Mercury V1.1](modules/mercury.md) | I/V populate, 60.4 Ω, stack |

**Interactive wiring diagram:** open [diagrams/system-wiring.html](diagrams/system-wiring.html) in a browser.

---

## Recommended build order

1. Placid HD-BP — populate → bench **±15 V** (no Mercury)  
2. Centaur — populate → bench **5 V** (no Buffalo)  
3. Mercury — through-hole (60.4 Ω, headers, terminals)  
4. Buffalo — terminals, pot/LEDs, DIP for coax  
5. Chassis — IEC, transformers, star ground  
6. DC wiring — supplies to boards  
7. Stack Buffalo on Mercury  
8. S/PDIF + outputs  
9. Staged power-up ([Build guide §10](BUILD.md#10-staged-power-up-and-checks))

---

## Safety

Mains wiring is lethal. Use a **fused IEC**, earth the chassis, and prefer a **variac + dim-bulb** for first Placid bring-up. Discharge electrolytics before probing. First listening tests: **volume down** on the amp.

---

## Vendor manuals (on this site)

Local PDFs in `docs/` when published: Leon Placid guide, Buffalo integration guide, Amplimo datasheets, Ian Canada / Amanero USB manuals — see [Links](reference/links.md).
