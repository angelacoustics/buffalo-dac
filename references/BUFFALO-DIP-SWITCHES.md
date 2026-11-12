# Buffalo III SE Pro — DIP switches (SW1 / SW2)

**Up:** [`../README.md`](../README.md) · **System guide:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) · **Buffalo assembly:** [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md)

The Buffalo **SE Pro** configures the **ES9038** through **on-board firmware** (ATtiny85). Two **8-position DIP** blocks on the top of the board — **SW1** and **SW2** — are read at power-up. There is no front-panel menu: set switches, **power-cycle**, then check **LOCK** and listen.

**Authoritative source (updates):** [Buffalo III SE Pro on-board firmware](https://github.com/twistedpearaudio/Buffalo-III-SE-Pro-On-Board-Firmware) README.

---

## How ON and OFF work

Switches connect firmware GPIO to **GND** with weak pull-ups:

| Position | Electrical | Logic |
|----------|------------|--------|
| **OFF** | Open (not pressed toward ON) | **1** |
| **ON** | Closed to **GND** | **0** |

Silkscreen **ON** = switch lever toward the **ON** label (same convention as the GitHub tables below).

**After any change:** turn **off** mains (or disconnect **VD**), wait a few seconds, power on again. Hot-swapping switches while powered is not recommended.

**Reading the photos:** **SW1** has position numbers on the **left** and **ON** on the **right** (lever toward **ON** = **ON**). **SW2** has **ON** on the **left** and numbers on the **right** (lever toward **ON** = **ON**). The two blocks are rotated differently on the PCB — always use the silkscreen **ON** arrow, not “up/down” in the photo.

---

## Your board — photographed settings (2026-10-15)

Assembled Buffalo III SE Pro in [`buffalo-build/photos/`](../buffalo-build/photos/).

### SW1

![SW1 on your Buffalo](../buffalo-build/photos/06-sw1-dip-switch.jpg)

| Pos | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----|---|---|---|---|---|---|---|---|
| **Setting** | **ON** | **ON** | OFF | OFF | OFF | OFF | OFF | OFF |

| Group | Meaning for this photo |
|-------|-------------------------|
| **SW1-1 ON** | **S/PDIF** input — correct for **coax** in this build |
| **SW1-2 / SW1-3** | ON / OFF — ignored while **SW1-1** is S/PDIF (would select **I²S** on a serial path) |
| **SW1-4 / SW1-5** | OFF / OFF — ignored for S/PDIF |
| **SW1-6 … SW1-8** | all **OFF** → **Brickwall** filter (firmware table) |

**Suggestion:** For a gentler default sound on coax, try **SW1-6…8** = **ON, ON, ON** (fast roll-off, linear phase) or **ON, ON, OFF** (apodizing fast, linear phase), keep **SW1-1** **ON**, then power-cycle.

### SW2

![SW2 on your Buffalo](../buffalo-build/photos/07-sw2-dip-switch.jpg)

| Pos | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----|---|---|---|---|---|---|---|---|
| **Setting** | OFF | OFF | **ON** | **ON** | OFF | OFF | OFF | OFF |

| Group | Meaning for this photo |
|-------|-------------------------|
| **SW2-1 OFF** | Automute **enabled** |
| **SW2-2 OFF** | OSF **disabled** |
| **SW2-3 / SW2-4** | **ON / ON** | IIR bandwidth **47.44 kHz** (@ 44.1 kHz) |
| **SW2-5 … SW2-8** | all **OFF** | DPLL code **1111** (widest — not the firmware **default** `0000`) |

**Suggestion:** If coax **LOCK** is solid, you can leave **SW2** as-is. If lock is marginal, try DPLL **default**: **SW2-5…8** all **ON** (`0000`), power-cycle, and re-test.

---

## Quick presets (this project)

### Coax S/PDIF only (default build)

| Block | Setting | Notes |
|-------|---------|--------|
| **SW1-1** | **ON** | **S/PDIF** input (not serial) |
| **SW1-2 … SW1-5** | Factory / all **ON** is fine | Ignored when **SW1-1** is S/PDIF |
| **SW1-6 … SW1-8** | See [filter table](#sw1-positions-68-filter-selection) | Start with **ON, ON, ON** (fast roll-off, linear phase) or try **ON, ON, OFF** (apodizing fast, linear phase) |
| **SW2** | Factory defaults (often all **OFF**) | Mostly relevant to **serial** input; safe to leave for coax-only |

### USB / I²S serial (optional add-on)

See also [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) and main guide [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial).

| Block | Setting | Notes |
|-------|---------|--------|
| **SW1-1** | **OFF** | **SERIAL** (PCM/DSD on **DCK / D1 / D2**) |
| **SW1-2 / SW1-3** | **ON / ON** | **I²S** (typical for Amanero-class interfaces — match your USB board) |
| **SW1-4 / SW1-5** | **ON / ON** | **32-bit** word length (common) |
| **SW1-6 … SW1-8** | Same as coax | Filter applies to both paths |
| **SW2** | Per table below | Automute, OSF, IIR bandwidth, DPLL — tune if lock or glitches |

### Dual wiring (coax + USB)

You may wire **both** **SPDIF** and **DCK/D1/D2**, but drive **only one source at a time**. Toggle **SW1-1** (**ON** = coax, **OFF** = serial) when switching inputs.

---

## SW1 — full table (firmware)

### SW1 position 1 — input select

| SW1-1 | **ON** | **OFF** |
|-------|--------|---------|
| Input | **S/PDIF** (coax / DIN / top **SPDIF** pad) | **SERIAL** (PCM/DSD on **DCK**, **D1**, **D2**) |

### SW1 positions 2–3 — PCM format (serial only)

| SW1-2 | SW1-3 | Format |
|-------|-------|--------|
| ON | ON | **I²S** |
| OFF | ON | **LJ** (left-justified) |
| ON | OFF | **I²S** |
| OFF | OFF | **RJ** (right-justified) |

Match the USB/I²S interface documentation. Wrong format → no **LOCK** or garbage audio.

### SW1 positions 4–5 — PCM word length (serial only)

| SW1-4 | SW1-5 | Length |
|-------|-------|--------|
| ON | ON | **32-bit** |
| OFF | ON | **24-bit** |
| ON | OFF | **16-bit** |
| OFF | OFF | **32-bit** |

### SW1 positions 6–8 — filter selection

Applies to **both** S/PDIF and serial paths.

| SW1-6 | SW1-7 | SW1-8 | ES9038 filter (firmware name) |
|-------|-------|-------|--------------------------------|
| ON | ON | ON | Fast roll-off, **linear** phase |
| OFF | ON | ON | Slow roll-off, linear phase |
| ON | OFF | ON | Fast roll-off, **minimum** phase |
| OFF | OFF | ON | Slow roll-off, minimum phase |
| ON | ON | OFF | Apodizing fast roll-off, linear phase |
| OFF | ON | OFF | *Reserved* |
| ON | OFF | OFF | Hybrid fast roll-off, minimum phase |
| OFF | OFF | OFF | Brickwall |

**Listening tip:** filters are subjective. Many builders try **fast minimum phase** (**ON, OFF, ON**) or **apodizing** (**ON, ON, OFF**) first; use the same test track when comparing.

---

## SW2 — full table (firmware)

Most **SW2** positions matter when **SW1-1** is **OFF** (serial). They still change chip behavior (automute, OSF, DPLL) when using S/PDIF if you move them from factory defaults.

### SW2 position 1 — automute

| SW2-1 | **ON** | **OFF** |
|-------|--------|---------|
| Automute | **DISABLE** | **ENABLE** |

### SW2 position 2 — OSF (oversampling filter)

| SW2-2 | **ON** | **OFF** |
|-------|--------|---------|
| OSF | **ENABLED** | **DISABLED** |

### SW2 positions 3–4 — IIR filter bandwidth (@ 44.1 kHz)

| SW2-3 | SW2-4 | Bandwidth |
|-------|-------|-----------|
| ON | ON | 47.44 kHz |
| OFF | ON | 50 kHz |
| ON | OFF | 60 kHz |
| OFF | OFF | 70 kHz |

### SW2 positions 5–8 — 4-bit DPLL bandwidth

**SW2-5** is the **low** bit; **SW2-8** is the **high** bit. Encoding: **ON = 0**, **OFF = 1**.

| Binary (5→8) | Meaning |
|--------------|---------|
| `0000` | Default |
| `0001` | Lowest bandwidth |
| … | … |
| `1111` | Highest bandwidth |

Use DPLL tweaks mainly if S/PDIF **LOCK** is flaky on a marginal source; start at **default** (all **ON** on positions 5–8 = `0000`).

---

## Location on the board

**SW1** and **SW2** sit on the **top** of the Buffalo PCB near the **ATtiny85** firmware MCU (see [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md) §3.3). Accessible after the board is mounted if you leave a little clearance above the DAC.

---

## Troubleshooting

| Symptom | DIP-related checks |
|---------|-------------------|
| No **LOCK** on coax | **SW1-1** **ON**; coax wiring and 75 Ω path; try DPLL default on **SW2-5…8** |
| No **LOCK** on USB | **SW1-1** **OFF**; **SW1-2/3** match interface (**I²S** vs LJ/RJ); interface powered and playing |
| Lock but wrong / thin sound | Serial **word length** **SW1-4/5**; filter **SW1-6…8** |
| Output mutes unexpectedly | **SW2-1** automute (**OFF** = enable automute per table) |

More system checks: [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) §13.

---

## Related docs

| Document | Section |
|----------|---------|
| [BIII SE Pro manual](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html) | Hardware overview, **VD**, DIN, ADC volume |
| [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) | USB stack and serial wiring |
| [`OFFICIAL-LINKS.md`](OFFICIAL-LINKS.md) | Firmware GitHub URL |
