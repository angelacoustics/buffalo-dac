# Mercury — Stage C bring-up (after Placid Phase 8)

**Up:** [MERCURY-ASSEMBLY.md](MERCURY-ASSEMBLY.md) · [BUILD-LOG.md](BUILD-LOG.md) · [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md) · [System guide §9–10](../BUFFALO-MERCURY-BUILD.md)

**This build (2026-11-08):** Placid **±15** with Mercury **PASS** (**CCS 220 mA**, shunt **55 mV**). Buffalo **VD** Step **5** **PASS**. **Next:** [BENCH-SEQUENCE Step 6](BENCH-SEQUENCE-AFTER-PHASE-8.md) stack, then **S/PDIF** below.

---

## Prerequisites

- [x] Placid **±15 V** with Mercury on **PWR** (**2026-11-08**) — [MERCURY-STAGE-C-STEP4-CCS-TRIM.md](MERCURY-STAGE-C-STEP4-CCS-TRIM.md)
- [x] Centaur **5.00 V** bench OK (**2026-10-14**); Buffalo **VD** exercised (**2026-11-08**)
- [x] **18011** secondaries **not** on Placid (**28013** only)
- [x] Mercury through-hole populate (**2026-10-14**)
- [x] **R1/R2 = 60.4 Ω** (ES9038PRO)

---

## Wiring (Placid → Mercury)

From [BUFFALO-MERCURY-BUILD.md §9.1](../BUFFALO-MERCURY-BUILD.md):

| From Placid **OUT** | To Mercury | Notes |
|---------------------|------------|--------|
| **+** (right screw) | **PWRL** and **PWRR** **+** inputs | Same **+15 V** rail to both I/V blocks |
| **GND** (centre) | Mercury **GND** (centre of each **PWR** block) | Tie to chassis **star** first |
| **−** (left screw) | **PWRL** and **PWRR** **−** inputs | |

**Sequence:**

1. Connect all **GND** at star (chassis or bench star).
2. Confirm Placid **±15 V** stable **without** Mercury.
3. Connect **±15 V** and **GND** to Mercury **PWR** headers.
4. When mechanical fit is ready, **assemble the stack: Buffalo on Mercury** (female **1×3** on Buffalo bottom → male **IN_L** / **IN_R** on Mercury). Full order without S/PDIF: [BENCH-SEQUENCE-AFTER-PHASE-8.md](BENCH-SEQUENCE-AFTER-PHASE-8.md).

**Reference draw:** ~**200 mA per rail** total (~**100 mA** per channel) — Placid shunt/CCS should remain in Leon band after load; if **±15 V** collapses, check CCS trim and shorts on Mercury.

---

## Stage A — Placid only (repeat if needed)

- [x] **OUT+** **+15.0 V** · **OUT−** **−15.0 V** vs GND (**2026-11-06** Step **3**)
- [x] Shunt **50–60 mV** under Mercury load (**2026-11-08** — **55 mV**)
- [ ] Re-check after **Step 6** stack if **VD** shifts idle

---

## Stage B — Buffalo digital (Mercury unpowered or ±15 off)

Per [BUFFALO-MERCURY-BUILD.md §10 Stage B](../BUFFALO-MERCURY-BUILD.md):

- [x] **Centaur → Buffalo VD/GND** only — **2026-11-08** Step **5** (Trident barely warm)
- [ ] Trident pin voltages in log (optional DMM paste)
- [ ] **LOCK** behaviour when S/PDIF applied (later)

---

## Stage C — Full system

Per [BUFFALO-MERCURY-BUILD.md §10 Stage C](../BUFFALO-MERCURY-BUILD.md):

1. [ ] Mount **Buffalo on Mercury** (stack seated); apply **±15 V** from Placid.
2. [ ] Measure **±15 V** at Mercury **PWR** pins under idle load (with stack powered if you are testing the full assembly).
3. [ ] Apply **S/PDIF** (44.1 kHz source).
4. [ ] **LOCK** solid; wait for output relay.
5. [ ] **No DC** on SE outputs (scope/DMM).
6. [ ] Balanced output level sane (~**2 V RMS** order); if wrong, confirm **60.4 Ω** at Mercury **R1/R2**.

---

## Abort

- Variac **0** / mains off if **±15 V** runaway, smoke, or hot Placid **R1** / TO-220.
- Disconnect Mercury **±15** first if fault is isolated to I/V stack.

---

## Log paste (Mercury BUILD-LOG / HANDOFF)

```text
Mercury Stage C (YYYY-MM-DD)
  Placid OUT+ ___ V  OUT- ___ V  (under Mercury load)
  Shunt + ___ mV  Shunt - ___ mV
  LOCK with S/PDIF: Y/N
  DC on SE: ___ mV
  Notes:
  PASS: Y/N
```
