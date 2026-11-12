# Placid HD-BP 2.1 — build package

**Up:** [`../README.md`](../README.md) · **System guide:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md)

Step-by-step population and bench test for your **±15 V** analog supply (Mercury).

| Document | Purpose |
|----------|---------|
| **[PLACID-HD-BP-ASSEMBLY.md](PLACID-HD-BP-ASSEMBLY.md)** | What goes where on the PCB, build order, tips, testing |
| **[LEON-FIRST-USE-MEASURING.md](LEON-FIRST-USE-MEASURING.md)** | Leon steps 1–10: DMM probes, **mV = mA**, ±15 V trim |
| **[BUILD-LOG.md](BUILD-LOG.md)** | Bench status — repair history + variac log |
| **[PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md)** | Root-cause analysis, condemn criteria (half A/B) |
| **[PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md)** | Variac Phases **7→6→8** (**done** 2026-11-05) |
| **[../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md](../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md)** | **System bench now** (Step **6** stack) |
| **[PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md)** | Off-mains debug history (§3.2d PASS 2026-11-04) |
| **[PLACID-SESSION4-3.2e-OPERATOR.md](PLACID-SESSION4-3.2e-OPERATOR.md)** | §3.2f operator card (**R0–R5**) |
| **[PLACID-SESSION4-3.2f-BENCH-SHEET.md](PLACID-SESSION4-3.2f-BENCH-SHEET.md)** | **Active at bench:** R1→§3.2d paste blocks + decision tables |
| **[PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md)** | Phases 1–8, abort card, variac tables |
| **[PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md)** | Variac probe tables (use with Session 5) |
| **[MJF122-MJF127-PINOUT.md](MJF122-MJF127-PINOUT.md)** | TO-220 B/C/E pinout, CCS vs shunt role per designator, Ω + powered reference |
| [`../docs/onsemi-MJF122-MJF127-datasheet.pdf`](../docs/onsemi-MJF122-MJF127-datasheet.pdf) | onsemi MJF122/MJF127 datasheet (Rev. 8) |
| [`photos/`](photos/) | Your kit photos (PCB + parts) |
| [`../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf`](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) | Leon van Bommel guide (official community reference) |
| [`../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md`](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md) | QP1/QP2/QN1/QN2 removal, diode tests (done) |
| [`../docs/superpowers/plans/2026-10-17-placid-refit-variac-bringup.md`](../docs/superpowers/plans/2026-10-17-placid-refit-variac-bringup.md) | **Active:** new R1/R2, refit A–D, dim-bulb variac, Leon ±15 V |

**Target for this board:** **+15.0 V**, **GND**, **−15.0 V** at **OUT** — no-load Phase **8** **2026-11-05**; under Mercury **CCS 220 mA / shunt 55 mV** **2026-11-08** ([Mercury BUILD-LOG](../mercury-build/BUILD-LOG.md)).
