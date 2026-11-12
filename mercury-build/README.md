# Mercury V1.1 — build package

**Up:** [`../README.md`](../README.md) · **System guide:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md)

**Current-to-voltage (I/V)** stage for **Buffalo III SE Pro** / **ES9038PRO**. SMD (**LME49600**, etc.) is pre-populated; you install through-hole parts from the kit bags, then mount **Buffalo on top** of Mercury.

| Document | Purpose |
|----------|---------|
| **[MERCURY-ASSEMBLY.md](MERCURY-ASSEMBLY.md)** | Kit inventory (your photos), **60.4 Ω** R1/R2, build order, Placid **±15 V**, stack to Buffalo |
| **[BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md)** | **Step 6** next — Steps **1–5** **PASS** **2026-11-08** |
| **[MERCURY-STAGE-C-STEP4-CCS-TRIM.md](MERCURY-STAGE-C-STEP4-CCS-TRIM.md)** | **Step 4 CCS trim:** dummy **220 Ω** loads → Leon 9–10 under load before full Mercury **±15** |
| **[MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md)** | After Placid Phase 8: ±15 V wiring, stack, S/PDIF bring-up |
| **[BUILD-LOG.md](BUILD-LOG.md)** | Dated populate notes and bench-test checklist |
| [`photos/`](photos/) | PCB + kit bags + **05** assembled top |

**Power:** **±15 V** from Placid → **PWRL** / **PWRR** — trimmed **2026-11-08** (**CCS 220 mA**, shunt **55 mV**).

**Bench:** Steps **1–5** PASS · **Step 6** stack next → [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md).

**Stack:** Buffalo mounts **on** Mercury ([§5 assembly](MERCURY-ASSEMBLY.md#5-stack-to-buffalo)).

**Gain (your DAC):** solder **60.4 Ω** only at **R1** / **R2** (bag the 243 Ω, 121 Ω, 499 Ω strips as spares).
