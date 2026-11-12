# Buffalo III SE Pro — DIP switches (SW1 / SW2)

← [Home](../README.md) · [Build](../BUILD.md) · [Inputs](../inputs.md) · [Buffalo](../modules/buffalo.md)

On-board firmware (ATtiny85) reads **SW1** and **SW2** at power-up. Set switches, **power-cycle**, then check **LOCK**.

**Upstream tables:** [Buffalo III SE Pro on-board firmware](https://github.com/twistedpearaudio/Buffalo-III-SE-Pro-On-Board-Firmware)

---

## How ON / OFF work

| Position | Electrical | Logic |
|----------|------------|--------|
| **OFF** | Open | **1** |
| **ON** | Closed to GND | **0** |

Use the silkscreen **ON** arrow — the two blocks are rotated differently on the PCB.

---

## Quick presets

### Coax S/PDIF (default)

| Block | Setting |
|-------|---------|
| **SW1-1** | **ON** (S/PDIF) |
| **SW1-2…5** | Ignored for S/PDIF |
| **SW1-6…8** | Filter — try **ON, ON, ON** (fast linear) or **ON, ON, OFF** (apodizing) |
| **SW2** | Factory defaults fine for coax |

### USB / I²S serial

| Block | Setting |
|-------|---------|
| **SW1-1** | **OFF** (serial) |
| **SW1-2 / 3** | **ON / ON** = **I²S** (typical Amanero) |
| **SW1-4 / 5** | **ON / ON** = 32-bit (common) |
| **SW1-6…8** | Same filters as coax |
| **SW2** | Automute, OSF, IIR, DPLL — tune if needed |

### Dual wiring

Wire both coax and I²S pads if desired; drive **one** source; toggle **SW1-1**.

---

## Example board (photo reference)

A typical assembled board set for coax + brickwall:

**SW1:** 1–2 **ON**, 3–8 **OFF** → S/PDIF, brickwall filter.  
**SW2:** 3–4 **ON**, rest **OFF**.

![SW1](../buffalo-build/photos/06-sw1-dip-switch.jpg)

![SW2](../buffalo-build/photos/07-sw2-dip-switch.jpg)

If LOCK is solid, leave SW2. If lock is marginal, try DPLL default: SW2-5…8 all **ON**.

---

## SW1 — full table

### Position 1 — input

| SW1-1 | ON | OFF |
|-------|----|-----|
| Input | **S/PDIF** | **SERIAL** (DCK/D1/D2) |

### Positions 2–3 — PCM format (serial only)

| SW1-2 | SW1-3 | Format |
|-------|-------|--------|
| ON | ON | **I²S** |
| OFF | ON | LJ |
| ON | OFF | I²S |
| OFF | OFF | RJ |

### Positions 4–5 — word length (serial only)

| SW1-4 | SW1-5 | Length |
|-------|-------|--------|
| ON | ON | 32-bit |
| OFF | ON | 24-bit |
| ON | OFF | 16-bit |
| OFF | OFF | 32-bit |

### Positions 6–8 — filter selection

| SW1-6 | SW1-7 | SW1-8 | Filter |
|-------|-------|-------|--------|
| ON | ON | ON | Fast roll-off, **linear** phase |
| OFF | ON | ON | Slow roll-off, linear |
| ON | OFF | ON | Fast roll-off, **minimum** phase |
| OFF | OFF | ON | Slow roll-off, minimum |
| ON | ON | OFF | Apodizing fast, linear |
| OFF | ON | OFF | Reserved |
| ON | OFF | OFF | Hybrid fast, minimum |
| OFF | OFF | OFF | Brickwall |

---

## SW2 — full table

### Position 1 — automute

| SW2-1 | ON | OFF |
|-------|----|-----|
| Automute | DISABLE | ENABLE |

### Position 2 — OSF

| SW2-2 | ON | OFF |
|-------|----|-----|
| OSF | ENABLED | DISABLED |

### Positions 3–4 — IIR bandwidth (@ 44.1 kHz)

| SW2-3 | SW2-4 | Bandwidth |
|-------|-------|-----------|
| ON | ON | 47.44 kHz |
| OFF | ON | 50 kHz |
| ON | OFF | 60 kHz |
| OFF | OFF | 70 kHz |

### Positions 5–8 — DPLL bandwidth

**ON = 0**, **OFF = 1**; SW2-5 = low bit. `0000` (all ON) = firmware default; `1111` (all OFF) = widest.

---

## Troubleshooting

| Symptom | Check |
|---------|--------|
| No LOCK (coax) | SW1-1 ON; 75 Ω path; DPLL default |
| No LOCK (USB) | SW1-1 OFF; SW1-2/3 match interface; interface playing |
| Thin / wrong sound | Word length SW1-4/5; filter SW1-6…8 |
| Unexpected mute | SW2-1 automute |
