# Centaur — build log

**Up:** [`README.md`](README.md) · [Assembly](CENTAUR-ASSEMBLY.md) · [Handoff](../HANDOFF.md)

Chronological notes for **this** chassis build (Rev **1.0.0** PCB).

---

## 2026-10-14 — Bench test passed (no load)

| Item | Status |
|------|--------|
| PCB populated | **Done** (bridge, heatsink/regulator, **VR1**, **C3**, AC + DC terminals) |
| Transformer | Amplimo **18011** — **one** 9 V AC secondary → **AC IN** (other secondary taped/unused per [main guide §5.3](../BUFFALO-MERCURY-BUILD.md)) |
| Mains bring-up | **18011** primary via **variac** (~230 V EU); **28013** not used for this test |
| Load | **None** (Buffalo **VD** not connected) |
| Measurement | **DC V** on **DC_OUT** (+ to +, − to GND) |
| Result | **5.00 V DC** — within target **5.00–5.10 V** ([assembly §7](CENTAUR-ASSEMBLY.md)) |

![Bench test 5.00 V DC at DC_OUT](photos/06-bench-test-5v00-dc-out.jpg)

**Meter:** Fluke **17B+**, **DC V**, auto range.

### Not done yet (Centaur)

- [ ] Optional **~10 Ω / 5 W** load test (§7 step 4) — voltage should stay **5.0–5.25 V**
- [x] **VD** / **GND** → Buffalo — exercised [**BENCH-SEQUENCE Step 5**](../mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) **2026-11-08** (all well; Trident barely warm; **Mercury ±15** off for that step)
- [ ] Idle run with Buffalo + Mercury + Placid stacked (Step **6**)
- [ ] Optional fixed **732 Ω** trim substitute — only after full label check and **VR1** resistance recorded at **5.00 V**

### Related PSU status

- **Placid HD-BP** — **28013** OK; **±15 V** with Mercury **2026-11-08** ([Placid BUILD-LOG](../placid-hd-bp-build/BUILD-LOG.md)).

---

## Reference

| Document | Use |
|----------|-----|
| [CENTAUR-ASSEMBLY.md](CENTAUR-ASSEMBLY.md) | Populate order, **VR1** preset, troubleshooting |
| [photos/README.md](photos/README.md) | PCB and bench photo index |
