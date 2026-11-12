# Buffalo III SE Pro — build package

**Up:** [`../README.md`](../README.md) · **System guide:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md)

**Digital DAC module** (ES9038PRO) with on-board **Trident SR** and **AVCC SR**. Powers from **Centaur ~5 V** on **VD**; stacks to **Mercury** for I/V and outputs.

| Document | Purpose |
|----------|---------|
| **[BUFFALO-ASSEMBLY.md](BUFFALO-ASSEMBLY.md)** | Remaining through-hole work, terminals, stack headers, pot/LEDs, **DIP switches** (§8), Centaur bench test (Stage B), S/PDIF prep |
| **[../references/BUFFALO-DIP-SWITCHES.md](../references/BUFFALO-DIP-SWITCHES.md)** | **SW1 / SW2** tables (coax vs USB, filters, DPLL) |
| [`photos/`](photos/) | Photo index (kit images live in [`../photos/`](../photos/)) |
| [`../docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf`](../docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf) | Stacking, power, and system integration |
| [BIII SE Pro manual (online)](https://twistedpearaudio.github.io/blog/docs_b3sepro/manual.html) | VD limits, DIN, ADC volume, u.FL options |

**Your build:** ES9038PRO · coax **S/PDIF** only · **Centaur** on **VD** (not Placid HD for digital).

**Bench:** **Stage B** via [BENCH-SEQUENCE Step 5](../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) **PASS** **2026-11-08**. **Stack (Step 6)** not logged yet.

**Target for this board:** **5.0–5.10 V** at **VD** vs **GND** (never **> 5.25 V** at **VD**; Trident SR inputs **≤ 5 V**).
