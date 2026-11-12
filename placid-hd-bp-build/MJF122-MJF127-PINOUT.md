# MJF122 / MJF127 — pinout and Placid mapping

**Up:** [README.md](README.md) · **Datasheet:** [`../docs/onsemi-MJF122-MJF127-datasheet.pdf`](../docs/onsemi-MJF122-MJF127-datasheet.pdf) (onsemi MJF122/D Rev. 8, May 2024) · **Log:** [BUILD-LOG.md §3.2f](BUILD-LOG.md)

---

## Package pins (datasheet: TO-220 FullPak, case 221D, **Style 2**)

Print side facing you, legs down, left → right:

| Leg | Pin | MJF122 (NPN) | MJF127 (PNP) |
|-----|-----|--------------|--------------|
| **Left** | 1 | **Base** | **Base** |
| **Middle** | 2 | **Collector** | **Collector** |
| **Right** | 3 | **Emitter** | **Emitter** |

- Same pinout for both types, so they fit either footprint (cause of the 2026-10-17 burn). **QN = MJF122**, **QP = MJF127**.
- **Fully isolated** package: the metal-free back/tab is **not** the collector (unlike TIP122/TIP127). No insulating washer needed.
- Internal Darlington (datasheet Fig. 13): **≈ 8 kΩ** base → driver emitter, **≈ 120 Ω** output base → emitter. Two B–E junctions in series → **V_BE(on) ≈ 1.1–1.4 V** at Placid currents (datasheet max 2.5 V at 3 A).
- Ratings that matter here: V_CEO 100 V · I_C 5 A · P_D 2 W free-air / 30 W on heatsink · h_FE ≥ 1000 @ 0.5 A.

---

## Placid HD-BP 2.1 — role of each TO-220 (measured 2026-11-04)

Roles proven by power-off leg Ω map (BUILD-LOG §3.2f). **§1.2b (2026-10-28) had CCS/shunt reversed.**

| Designator | Half | Type | Role | Base (L) | Collector (M) | Emitter (R) |
|------------|------|------|------|----------|---------------|-------------|
| **QN1** | + A | MJF122 | **CCS** | driver QP3/QP5 | **TP_CCS+** → R1A 1 Ω → TP_VIN+ | **OUT+** |
| **QN2** | + A | MJF122 | **Shunt** | driver QP4 | **OUT+** | → R2A 1 Ω → GND (TP_SHUNT+) |
| **QP1** | − B | MJF127 | **CCS** | driver QN3/QN5 | **TP_CCS−** → R1B 1 Ω → TP_VIN− | **OUT−** |
| **QP2** | − B | MJF127 | **Shunt** | driver QN4 | **OUT−** | → R2B 1 Ω → GND (TP_SHUNT−) |

### Power-off Ω reference (200 Ω range, leads 0.3 Ω, lower of both polarities)

| Pair | QN1 (A, good) | QP1 (B) after reflow | QN2 (A) | QP2 (B) |
|------|---------------|----------------------|---------|---------|
| C (M) ↔ TP_CCS | **0.2 Ω** | 0.8 Ω | MΩ | MΩ |
| E (R) ↔ TP_OUT | **0.2 Ω** | 0.2 Ω | 2.9k | 2.6k |
| C (M) ↔ TP_OUT | 2.7k | 1.4k* | **1.2 Ω** | **1.2 Ω** |
| B (L) ↔ TP_CCS | 2.8k | 2.8k | MΩ | MΩ |
| L ↔ M / L ↔ R / M ↔ R | 2.8k / 0.4k / 2.8k | 2.7k / 0.4k / 2.7k | 3.3k / 0.4k / 2.9k | 3.2k / 0.44k / 2.9k |

\* pre-reflow value.

### Powered expectations (bench injection, unloaded, VR2 ~1 kΩ)

| Part | B → E (L–R) | C → E (M–R) | Current |
|------|-------------|-------------|---------|
| **QN1** CCS (+ inj, VIN+ 20 V) | **≈ +1.2 V** | ≈ +12.5 V (VIN+ − OUT+) | = CCS (TP_VIN+→TP_CCS+ mV = mA) |
| **QP1** CCS (− inj, VIN− −20 V) | **≈ −1.2 V** | ≈ −12.5 V | = CCS |
| **QN2** shunt | ≈ +1.2 V | ≈ +7.5 V (OUT+ − GND) | ≈ CCS (unloaded) |
| **QP2** shunt | ≈ −1.2 V | ≈ −7.5 V | ≈ CCS (unloaded) |

**Read:** CCS device with **|V_BE| ≈ 0** → no base drive (driver / base joint). **|V_BE| ≈ 1.2 V** but **no current** → collector/emitter path open or device dead. **V_CE ≈ 0** with OUT at 0 → nothing to regulate against (check emitter → OUT link).

**2026-11-04 repair (half B):** open PCB net **QN3 collector → QP1 base** — permanent **insulated jumper** (Ω **0.3**). §3.2d PASS: **42 mA CCS**, **OUT− −7.41 V**.
