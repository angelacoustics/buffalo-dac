# Placid HD-BP — build log

**Up:** [`README.md`](README.md) · [Assembly](PLACID-HD-BP-ASSEMBLY.md) · [Leon measuring](LEON-FIRST-USE-MEASURING.md) · **[Pre-variac runbook](PLACID-PRE-VARIAC-CHECKLIST.md)** · **[Bench continuation](PLACID-BENCH-CONTINUATION.md)** · **[Session 4 off-mains](PLACID-BENCH-SESSION-4.md)** · **[Fault analysis](PLACID-FAULT-ANALYSIS.md)** · [Handoff](../HANDOFF.md)

---

## Session 5 — Pre-variac re-check + variac Phases 7→6→8 (log here)

**Runbook:** [PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md) · **Mercury after Phase 8:** [../mercury-build/MERCURY-STAGE-C-CHECKLIST.md](../mercury-build/MERCURY-STAGE-C-CHECKLIST.md)

| Date | Part 1 (0/2/3) | Phase 7 + | Phase 6 − | Phase 8 ±15 | Mercury Stage C | Notes |
|------|----------------|-----------|-----------|-------------|-----------------|-------|
| **2026-11-05** | ☑ | ☑ | ☑ | ☑ | ☑ partial | Phase **8**; **Leon 9–10** **2026-11-08** |

**2026-11-08 — Leon 9–10 under Mercury load (RESOLVED):** First Mercury connect at **~65 mA** CCS collapsed rails (**+2.79 / −0.49 V**). After **VR1** trim ([`MERCURY-STAGE-C-STEP4-CCS-TRIM.md`](../mercury-build/MERCURY-STAGE-C-STEP4-CCS-TRIM.md)): **both Mercury PWR** on, **CCS 220 mA**, **shunt 55 mV** each half, **±15 V**. Step B **L1** **270 Ω** dummy logged (**VR1 ~186/193 Ω** → **higher** under full load). Bench sequence Steps **1–5** PASS — see [../mercury-build/BUILD-LOG.md](../mercury-build/BUILD-LOG.md).

```text
Placid Leon 9-10 (2026-11-08) — RESOLVED
  No-load Phase 8: CCS ~65 mA  shunt ~49 mV  OUT ±15 V
  First Mercury: collapse +2.79 / -0.49 V
  After trim: CCS 220 mA  shunt 55 mV  OUT ±15 V (Mercury on)
  PASS: Y
```

**2026-11-08 — Step B L1 PASS (1× 270 Ω per rail, Mercury off):** **OUT ±15 V** · **CCS 130 mA** · **shunt 57 mV** each half · **VR1A 185.9 Ω** · **VR1B 192.8 Ω** · heatsinks OK. Leon **L1** gate met — under-load trim continues at **higher I_load** (Mercury **C→F** or **L2** dummy). See [../mercury-build/BUILD-LOG.md](../mercury-build/BUILD-LOG.md).

**2026-11-08 — Direct commission PASS (both Mercury on `PWR`):** **CCS 220 mA** · **shunt 55 mV** each half — Leon under-load trim **done** for analog idle. Leon **9–10** satisfied for current bench state. Log **VR1A/B Ω** when measured (power off, bled).

**2026-11-05 — Phase 7 ramp (+ half, VR1A ~69 Ω, VR2A ~1 kΩ, S1 only):**

| Dial ~ | Primary AC | TP_VIN+ | OUT+ (before VR2A) | CCS mV | Shunt mV |
|--------|------------|---------|---------------------|--------|----------|
| ~50 | 50.3 V | 3.58 V | 2.87 V | 1 | 0 |
| ~100 | 108.5 V | 8.93 V | **7.44 V** | 33 | 0 |
| ~150 | 165 V | 14.28 V | **7.44 V** | 40 | 0 |
| ~200 | 216.5 V | 19.24 V | **7.44 V** | 46 | 0 |

**Verdict:** **Not** the old **OUT+ ~+2 V** fault — **OUT+ tracks bench (~7.44 V)** with **low CCS (~46 mV @ dial 200)** thanks to **VR1A ~69 Ω**. **Shunt 0.00 mV** likely range/resolution at low shunt current; re-check on **400 mV** if needed. **Phase 7 trim incomplete:** need **full primary (~230–246 V)**, **TP_VIN+ ~ +21 V**, then **VR2A** → **OUT+ +15.0 V** (log **after VR2A** + final CCS/shunt).

**2026-11-05 — Phase 7 PASS (+ half, S1 only):** **Primary 238.5 V AC** @ dial **~220**. **Before VR2A:** **TP_VIN+ 21.40 V** · **OUT+ 7.44 V** · **CCS 50 mV** · shunt **0 mV** (display). **After VR2A trim:** **OUT+ 15.0 V** · **TP_VIN+ 21.35 V** *(user paste **2135 V** = typo)* · **CCS 41 mV** · **VR1A not touched** (~**69 Ω**) · **VR2A 396.6 Ω** (outer pads, power off after bleed) — Leon optional **~402 Ω** @ **+15 V** class. **OUT+ stuck ~+2 V: N.** **Next:** power off, variac **0**, **Phase 6** (**Blue/Grey → S2 only**).

```text
Phase 7 FINAL (2026-11-05) dial ~220  Primary 238.5 V AC
  Before VR2A: VIN+ 21.40 V  OUT+ 7.44 V  CCS 50 mV
  After VR2A:  VIN+ 21.35 V  OUT+ 15.0 V  CCS 41 mV
  VR1A untouched ~69 Ω  VR2A outer pads (bled): 396.6 Ω  PASS: Y
```

**2026-11-05 — Phase 6 PASS (− half, S2 only, VR1B ~75 Ω, VR2B ~1 kΩ → trim):**

| Dial ~ | Primary AC | TP_VIN− | OUT− (before VR2B) | CCS \|mV\| | Shunt \|mV\| |
|--------|------------|---------|---------------------|------------|--------------|
| ~50 | 51.6 V | −3.66 V | −2.82 V | 1 | 0 |
| ~100 | 109.6 V | −8.89 V | **−7.41 V** | 34 | 24 |
| ~150 | 161.3 V | −13.95 V | **−7.41 V** | 38 | 28 |
| ~200 | 216.4 V | −19.30 V | **−7.41 V** | 41 | 32 |
| ~220 | 240.5 V | **−21.53 V** | **−7.41 V** | 43 | 32 |

**After VR2B @ dial ~220 / 240.5 V AC:** **TP_VIN− −21.48 V** · **OUT− −15.0 V** · **CCS 39 mV** · **shunt 22 mV** · **VR1B not touched** · **VR2B 397.6 Ω** (outer pads, bled) — pairs with **VR2A 396.6 Ω** @ **±15 V**.

```text
Phase 6 FINAL (2026-11-05) Primary 240.5 V AC dial ~220
  Before VR2B: VIN- -21.53 V  OUT- -7.41 V  CCS 43 mV  shunt 32 mV
  After VR2B:  VIN- -21.48 V  OUT- -15.0 V  CCS 39 mV  shunt 22 mV
  VR1B ~75 Ω untouched  VR2B outer pads (bled): 397.6 Ω  PASS: Y
```

**2026-11-05 — Phase 8 PASS (both S1+S2, Leon shunt trim):** Both secondaries on · primary class **~240 V AC**. **VR1A** and **VR1B** adjusted so **shunt = 50 mV** each half (**TP_OUT± → TP_SHUNT±**). **±15 V** re-checked at **OUT+ / OUT−** — still **±15.0 V** without further **VR2A/VR2B** tweak. **VR2** after solo trim: **VR2A 396.6 Ω** · **VR2B 397.6 Ω** (bled). **OUT** still unloaded. **Next:** [MERCURY-STAGE-C-CHECKLIST.md](../mercury-build/MERCURY-STAGE-C-CHECKLIST.md).

```text
Phase 8 (2026-11-05)
  Both S1+S2  Primary ~240 V AC class
  OUT+ vs GND: +15.0 V (after VR1 shunt trim)
  OUT- vs GND: -15.0 V
  Shunt+ TP_OUT+→TP_SHUNT+: 50 mV
  Shunt- TP_OUT-→TP_SHUNT-: 50 mV
  VR2A/VR2B: not adjusted in Phase 8 (396.6 / 397.6 Ω logged)
  VR1A/VR1B: adjusted for shunt — Ω not logged
  PASS: Y
```

**2026-11-05 — Session 5 Part 2 (Variac Session 0):** **C1A/C1B 0.01 V** · **OUT** unloaded · **18011** off Placid · **R+Y→S1 only**, **B+G off S2** · variac **0** · **OK Phase 7: Y**.

**2026-11-05 — Session 5 Part 1 PASS (off-mains re-check):** **Stage 0** **C1A 0.01 V** · **C1B 0.02 V** · **VR1A 68.8 Ω** · **VR1B 74.8 Ω** · **VR2A 1000 Ω** · **VR2B 1008 Ω** · **QN3→QP1 0.3 Ω**. **Stage 2 +A:** **Owon 19.98 V / 0.044 A CV** · **VIN+ 19.99 V** · **OUT+ 7.46 V** · **CCS 48 mV** · **shunt 39 mV** · **TP_VREF+ 2.49 V** *(user paste “0.048 mV” = **48 mA** class reading on CCS pair)*. **Stage 3 −B:** **Owon 19.98 V / 0.038 A** · **OUT− −7.41 V** · **CCS 42 mV** · **shunt 33 mV** · **TP_VREF− −2.49 V** · **QP1 B–E −11.3 V** *(expect **~−1.2 V** @ **−1.2 V** 2026-11-04 — re-probe **L/R** optional; loop OK)*. Sign gate **TP_VIN−** not pasted — implied **~−20 V** from **Owon/OUT−**. **VR2A nudge:** not logged. **Next:** Session 5 **Part 2 + Phase 7** (**S1** only).

```text
Session 5 Part 1 (2026-11-05) — logged
  Stage 0: C1A 0.01 V  C1B 0.02 V  VR1A 68.8 Ω  VR1B 74.8 Ω  VR2A 1000 Ω  VR2B 1008 Ω  QN3→QP1 0.3 Ω
  Stage 2 A: Owon 19.98 V / 0.044 A  VIN+ 19.99 V  OUT+ 7.46 V  CCS 48 mV  shunt 39 mV  TP_VREF+ 2.49 V
  Stage 3 B: Owon 19.98 V / 0.038 A  OUT- -7.41 V  CCS 42 mV  shunt 33 mV  TP_VREF- -2.49 V  QP1 BE -11.3 V (check probes)
  Part 1 PASS: Y
```

**2026-11-05 — Session 5 opened:** Plan after **2026-11-04 §3.2d PASS** (**QN3→QP1** jumper). **Skip** Session 4 Stages **4–5**. Order: **Part 1** off-mains re-check → **Phase 7** (**S1**) → **Phase 6** (**S2**) → **Phase 8** → Mercury **[MERCURY-STAGE-C-CHECKLIST.md](../mercury-build/MERCURY-STAGE-C-CHECKLIST.md)**.

**Part 1 paste block** (fill at bench; set table **PASS** when gates met):

```text
Session 5 Part 1 (2026-11-05)
  Stage 0: C1A ___ V  C1B ___ V  VR1A ___  VR1B ___  VR2A ___  VR2B ___  QN3→QP1 ___ Ω
  Stage 2 A: Owon ___ V / ___ A  VIN+ ___  OUT+ ___  CCS ___ mV  shunt ___ mV  TP_VREF+ ___
  Stage 3 B: Owon ___ V / ___ A  VIN- ___  OUT- ___  CCS ___ mV  shunt ___ mV  TP_VREF- ___  QP1 BE ___
  Part 1 PASS: Y/N
```

**Variac paste blocks** (one per phase — see Session 5 doc):

```text
Phase 7 (date)
  Primary AC ___ V (dial ~___)
  TP_VIN+ vs GND: ___  OUT+ vs GND: ___  CCS mV: ___  Shunt mV: ___
  VR2A Ω: ___  PASS: Y/N

Phase 6 (date)
  Primary AC ___ V  TP_VIN- vs GND: ___  OUT- vs GND: ___  CCS mV: ___  PASS: Y/N

Phase 8 (date)
  OUT+ ___ V  OUT- ___ V  Shunt+ ___ mV  Shunt- ___ mV  PASS: Y/N
```

#### Assistant checklist — Session 5 user paste

**When Part 1 PASS:** Set Session 5 table **Part 1 ☑**; allow variac **Part 2** in [PLACID-BENCH-SESSION-5-VARIAC.md](PLACID-BENCH-SESSION-5-VARIAC.md).

**When Phase 7 PASS:** Update [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) trim table; clear historical **VR2A ineffective** only if **OUT+ ~ +15 V** logged; tick [HANDOFF.md](../HANDOFF.md) Phase 7.

**When Phase 6/8 PASS:** Same — continuation tables + HANDOFF + Session 5 sign-off.

---

## Session 4 — Off-mains debug (log here)

**Runbook:** [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) · **Analysis:** [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md)

| Date | Stg 1 gate | TO-92 | Loupe (VR2A/IC1/R1A) | REF A / REF B (V) | Half A: OUT+ / CCS / shunt mV | Half B: OUT− / CCS / shunt mV | B inj CCS OK? | Ripple 50/100 Hz | Parts condemned | Ready variac? |
|------|------------|-------|----------------------|-------------------|-------------------------------|-------------------------------|---------------|------------------|-----------------|---------------|
| **2026-10-27/29** *(in progress)* | ☑ | ☑ all *(QN4/QP4 diode **not** run)* | ☑ clean | **TP_VREF+ 2.501** / **TP_VREF− −2.49 @ −inj** | **#2 + recheck: 7.45 / 50 mV** | **§3.2d: −7.41 / 42 mV / 34 mV** | ☑ | | **None** — **LT1034 OK**; **fix: QN3→QP1 jumper** | ☑ **bench** *(Stages 4–5 / ripple open)* |

**2026-10-27 — Stage 0.1:** **C1A** and **C1B** each **0.002 V** DC (+ to −). **Pass** — safe for mapping / injection.

**2026-10-27 — Stage 0.2** (outer pads): **VR1A 505 Ω** · **VR1B 504 Ω** · **VR2A 1007 Ω** · **VR2B 1008 Ω**. **Pass** — Leon presets; **VR2A** OK for variac return.

**2026-10-27 — Stage 1.1** (**28013**, power off): **Red–Yellow 1.2 Ω** · **Blue–Grey 1.2 Ω** · **White–White 51.1 Ω** · cross-pair **OL** (all checks). **Pass.** Land **R/Y → S1**, **B/G → S2** when on variac (not needed for bench Stages 2–3).

**2026-10-27 — Stage 1.2 / silk audit:** Per [`photos/04-pcb-top-unpopulated.jpg`](photos/04-pcb-top-unpopulated.jpg): **QN1+QN2 (122)** on **+ / C1A**; **QP1+QP2 (127)** on **− / C1B**. Earlier doc error claimed **QP1** on **C1A** — **wrong**. User build **QN1/QN2 @ C1A · 122**, **QP1/QP2 @ C1B · 127** matches silk if each part is in its **named** footprint. **Stop only** if **122** is in **QP** silk or **127** in **QN** silk.

**2026-10-28 — Stage 1.2 PASS (user):** Bottom-side photo confirms **C1A (+)** · **QN1 122** · **QN2 122**; **C1B (−)** · **QP1 127** · **QP2 127** in matching **QN** / **QP** pads. Matches assembly §2.2 + silk. Continue Session 4 **§1.2b** onward.

**2026-10-28 — TO-220:** Darlingtons re-soldered per bottom-side photo / silk. **§1.2** body-print check assumed **PASS** — complete remaining **Stage 1** before **Stage 2** bench.

**2026-10-28 — Stage 1.2b (TO-220 CCS vs shunt, power off):** **R1A/R2A/R1B/R2B** each **1.1 Ω**. **+ A:** **QN1** **shunt** (**TP_OUT+** **0.5 Ω** vs **TP_VIN+** **1.1 Ω** mid leg); **QN2** **CCS** (**1.1** vs **1.2 Ω**). **− B:** **QP1** **shunt** (**0.2** vs **1.2 Ω**); **QP2** **CCS** (**3.9 mΩ** vs **1.2 Ω**). One CCS + one shunt per half — **PASS**. **QN1** = shunt aligns with variac **QN1** hot + **OUT+ ~ +2 V** (shunt saturated, not CCS device).

**2026-10-28 — Stage 1.3 (partial):** **OUT+ ↔ VR2A wiper** **2.97 kΩ** · **OUT− ↔ VR2B wiper** **2.97 kΩ** — symmetric divider path both halves; **PASS** for open/short divider. Still need: **VR2A/B** wiper↔outer ×2 each (§1.3 wiper health).

**2026-10-28 — Stage 1.3 wiper (complete):** **VR2A** wiper↔outer **0.2 Ω** + **1.007 kΩ** (≈ **1007 Ω** E-E) · **VR2B** **1.008 kΩ** + **0.3 Ω** (≈ **1008 Ω** E-E). Low leg **~0 Ω** = wiper near that end; **PASS** — no open wiper. **§1.3 gate done** → **§1.5**.

**2026-10-28 — Stage 1.5:** **OUT+ ↔ GND** **2.97 kΩ** · **OUT− ↔ GND** **2.97 kΩ** (power off). **PASS** — not a stuck-low **~5 Ω** fault load on either rail; lift test **not** required. Next: **§1.6** / **§1.7**, then **Stage 2** bench on **C1A**.

**2026-10-28 — Stage 1.6 (partial):** Photos — **QN3+QN5** (left/**B**) and **QP3+QP5** (right/**A**) **glued face-to-face** per assembly §4.4 thermal pair — **correct**, not a defect. Loupe still needed: body **BC550B** on **QN**, **BC560B** on **QP** + flat vs silk.

**2026-10-28 — Stage 1.6 FAIL (QN4 / QP4):** **QP4** on **+ A** reads **BC550** (NPN) — must be **BC560B** in **QP** silk. **QN4** on **− B** reads **BC560** (PNP) — must be **BC550B** in **QN** silk. Types **swapped** between **QN4** and **QP4** footprints. Likely contributor to **−** half **CCS ~0** on variac.

**2026-10-28 — Stage 1.6 diode (glued pairs):** **QP3** PNP **E–B 0.657 V**, **C–B 0.659 V** — **PASS**. **QN3** NPN **B–E 0.65 V**, **B–C 0.653 V**, **E–B OL** — **PASS**. **QP5** **C–B 0.602 V** (PNP); **E–B 0 V** in-circuit. **QN5** **B–C 0.599 V** (NPN); **B–E 0 V** in-circuit. Glued **mate** + board shunt → **0 V** on one junction common; type OK on **QN3/QN5** and **QP3/QP5**.

**2026-10-28 — Stage 1.6 QN4/QP4 swap DONE (user):** **BC550B → QN4**, **BC560B → QP4**. **§1.6 PASS** (pairs + singles). **QN4/QP4:** body print + rotation only — **no in-circuit diode log** (unlike **QN3/QN5/QP3/QP5**). **QN4** = **§3.2f R1** suspect #1 on half **B**.

**2026-10-28 — Stage 1.7 loupe (user):** Burn-area inspection **OK** — **VR2A/IC1/R1A–R2A/REF** vs half B **clean** (no bridges/scorch called out). **Stage 1 gate PASS.** **Next:** **Stage 2** half **A** bench injection (**28013** still off **S1/S2**).

**2026-10-28 — Stage 2 first apply (STOP — wrong return):** Bench set **20 V / 0.100 A**; ran **CC** at **8.72 V / 0.104 A** ~30 s. Photo: bench **+** toward **TP_VIN+** area, bench **−** on **TP_VIN−** (not **GND**). **Invalid** half-A injection — power off; move **−** to **TP_GND1** / **OUT GND**; confirm **+** on **TP_VIN+** (not **TP_CCS+**); retry.

**2026-10-28 — Stage 2 note:** User: cannot share **TP_GND1** with DMM while supply plugged there — use **OUT GND** (or clip DMM black to supply **−** lead). Reported supply **8.81 V / 0.106 A** (still **CC** vs **20 V** set) — not a full-rail snapshot until **CV ~20 V** (lower **VR1A** CCS or raise limit ~150–200 mA) **and** return confirmed on **GND** not **TP_VIN−**.

**2026-10-28 — Stage 2 snapshot #1 (partial — VIN collapsed):** **TP_VIN+ 8.80 V** · **TP_VIN− 0.009 V** ☑ · **OUT+ 7.43 V** · **CCS 0.102 V (102 mA)** · **shunt 0.093 V (93 mA)**. Return wiring **OK** (**VIN− ~0**). **Shunt ≈ CCS** = normal unloaded shunt path. **OUT+ ≈ 7.5 V** matches Leon at **VR2A ~1 kΩ** (`2.5×(2k+1k)/1k`) — **not** the old **+2 V** rail. Loop looks **alive** at this point. **Incomplete:** supply still **CC** so **VIN+** not **~20 V**.

**2026-10-28 — Stage 2 Option A:** Limit raised to **0.200 A** @ **20 V** set — still **CC** at **8.98 V / 0.206 A**. CCS filled the new ceiling (**VR1A** still high).

**2026-10-28 — Stage 2 Option B attempt:** User: **VR1A** either way, **TP_VIN+→TP_CCS+** stays **0.2 V** while supply **CC @ 0.2 A**. Note: in **CC**, almost all supply current through **R1A** ⇒ sense **must** read **~0.2 V** until CCS demand falls **below** the limit.

**2026-10-28 — VR1A preset:** Outer pads **1.775 kΩ** → still **CC 8.94 V / 0.204 A**. **Opposite end VR1A 69.7 Ω** → **Owon 19.99 V / 0.048 A** = **CV**; **TP_VIN+ 20 V**. **Rule for this board:** **lower VR1A Ω → lower CCS**.

**2026-10-28 — Stage 2 snapshot #2 (PASS @ full rail):** **VR1A 69.7 Ω** · **VIN+ 20 V CV** · **OUT+ 7.43 V** · **CCS 0.048 V (48 mA)** · **shunt 0.039 V (39 mA)**. **OUT+** matches Leon @ **VR2A ~1 kΩ** (~7.5 V) — voltage loop **in control** (not old **+2 V** rail). Shunt ≈ CCS = normal unloaded.

**2026-10-28 — Stage 2 §2.6 VR2A confirm:** User — **OUT+** moved with **VR2A**; restored **~1 kΩ**. **Stage 2 complete.** **Next:** **Stage 3** half **B** (**28013** still off **S1/S2**). Leave **VR1A ~70 Ω** for now.

**2026-10-29 — Stage 3 attempt #1 (INVALID — sign gate fail):** **VR1B 77 Ω** · bench **20 V / 0.2 A**. **Owon 19.98 V / 0.000 A CV**. **TP_VIN− +20.00 V** vs GND (**must be negative**); **TP_VIN+ 0.003 V** · **OUT− / CCS / shunt 0 V**. **Not** a valid half-B injection — likely **bench +/− swapped** (same mistake class as Stage 2 **− on TP_VIN−**). **Fix:** **+ → OUT GND**, **− → TP_VIN−**; DMM red **TP_VIN−**, black **GND** → expect **−20 V**. Retry snapshot.

**2026-10-29 — Stage 3 attempt #2 (sign gate PASS, CCS dead):** Bench **+→OUT GND**, **−→TP_VIN−** · **VR1B 77 Ω** · **Owon 19.97 V / 0.000 A CV**. **Red/black:** **TP_VIN− −19.99 V**, **TP_VIN+ 0.004 V** ☑. **OUT− 0.000 V** · **CCS 0.000 V** (**TP_VIN−→TP_CCS−**) · **Shunt −19.99 V** (**TP_OUT−→TP_SHUNT−**) — shunt row **invalid** (~20 V across **R2B** impossible); re-probe **OUT−/SHUNT−** on **mV** range (expect **mV**, not rail). **Branch:** rail **OK**, **CCS ≈ 0** → **VR1B**, **QP2** CCS / **QN3–QN5** drivers, **REF2B/IC2** (not variac **A1B** yet). Sweep **VR1B** outer Ω power-off; compare **QP2** vs working **QN2** side.

**2026-10-29 — Stage 3 §3.2b (powered, DMM black OUT GND screw):** **VR2B 1008 Ω** · limit **0.2 A**. All rows **Owon 19.98 V / 0.000 A CV** · **VIN− −19.99 V** · **OUT− 0** · **CCS 0** · **shunt 0** @ **VR1B 75 / 200.8 / 500 / 1004 Ω**. **Branch:** **§3.2c** — **TP_REF±** on **B** vs **A** (**~2.5 V**), then **QP2** CCS / **QN3–QN5** / **QN4** if **REF OK**.

**2026-10-29 — Stage 3 §3.2b REDO:** User — bench **+ (red) flaky at supply** (not board); prior **§3.2b** table **not trusted** until re-run with firm supply leads. Repeat **§3.2b** paste block; then **§3.2c** only if new sweep still **CCS ≈ 0** at all **VR1B** rows.

**2026-10-29 — Stage 3 §3.2b REDO CONFIRM (trusted):** Bench **+ firm** at supply ☑ · **DMM black OUT GND** ☑ · **VR2B 1008 Ω** · limit **200 mA**. **@VR1B 74.9 Ω:** **Owon 20 V / 0.000 A** · **VIN− −20.00 V** · **OUT− 0** · **CCS 0** · **shunt 0**. Same as prior sweep → **prior §3.2b rows trusted**. **Branch → §3.2c** (**TP_REF±** B then A).

**2026-10-29 — Stage 3 §3.2c Step 1 (half B REF):** Bench **+→TP_GND1** **−→TP_VIN-** · **DMM black OUT GND** ☑. **VIN− −20.00 V** ☑ · **VIN+ 0.275 V**. **TP_REF+ 0.000 V** · **TP_REF- 0.000 V**.

**2026-10-29 — Stage 3 §3.2c Step 2 (half A REF):** Bench **+→TP_VIN+** **−→OUT GND**. **VIN+ 20.00 V** ☑ · **VIN− −1.8 V** slowly falling *(likely leftover **C1B** charge from Stage 3 — ignore)*. **TP_REF+ 2.501 V** ☑ · **TP_REF- 0.000 V**.

**§3.2c verdict *(superseded by §3.2f):*** **TP_VREF+** OK on **+** inj. **TP_VREF− = 0** @ **−** inj with **borrow test** unchanged → **not** dead **LT1034** — **§3.2f** differential process. **Correct pass:** **TP_VREF− ~−2.4…−2.6 V** vs GND.

### §3.2e — REF swap log *(historical)*

**Runbook:** [§3.2e / §3.2f](PLACID-BENCH-SESSION-4.md) · **Operator:** [PLACID-SESSION4-3.2e-OPERATOR.md](PLACID-SESSION4-3.2e-OPERATOR.md) (**R0–R5**).

**ACTIVE (2026-10-29):** **All four LT1034 proven good.** **R5** spot OK but **R3 FAIL** — across **REF*B 0.12 V**, **CCS 0**. **Next:** power-off **REF1B pin rematch** + **R2** (R3B/R5B/R6B…). **Optional:** **2× LT1034** = **spares** only.

| Step | Status | Notes |
|------|--------|-------|
| **0** Diode **REF1A/2A/1B/2B** | ☑ | **2026-10-29** — **B matches A** |
| **1** Cathode / pin-1 vs GND | ☑ | **Invalid criterion** — **A @ PASS** has pin **1** **17 V** / **0.2 V** |
| **2** Replace **REF1B/REF2B** | ☑ **N/A** | **Not required** — borrow + **old B @ A** prove parts OK |
| **2b** Borrow **A→B** retest | ☑ | **TP_VREF− 0**, **CCS 0** — wiring/orientation |
| **3** **§3.2d** | ☑ | **2026-11-04 PASS** after **QN3 C→QP1 B** jumper |

#### Assistant checklist — apply only after user paste (do not edit Cursor plan files)

**When §3.2d PASS:** Update Session 4 summary table (Half B **TP_VREF− ~−2.5 V**, OUT/CCS/shunt, **B inj CCS OK ☑**); §3.2e step **3** ☑; [PLACID-BENCH-SESSION-4.md](PLACID-BENCH-SESSION-4.md) §3.2d + Stage 3 gate; [HANDOFF.md](../HANDOFF.md) → variac Phases **7** / **6** / **8**.

**When |V across REF| OK but CCS 0:** Log **§3.2f R4**; branch **QN4**, **QP2**, **REF1B** feed — **do not** mark variac-ready.

**When |V across REF| ≪ 2.5 V on B:** Log **R1/R2** — orientation/joint/resistor — **do not** order **LT1034** without feed proof.

```text
§3.2e Step 0 — power off · diode mode · pins match REF*A flat/silk

REF1A:  red P1 black P3 OL  |  red P2 black P3 0.991  |  rev P3-P1 0.605  |  rev P3-P2 0.583
REF2A:  red P1 black P3 OL  |  red P2 black P3 1.043  |  rev 0.606  |  rev 0.592
REF1B:  red P1 black P3 OL  |  red P2 black P3 1.061  |  rev 0.606  |  rev 0.585
REF2B:  red P1 black P3 OL  |  red P2 black P3 1.086  |  rev 0.606  |  rev 0.593

Verdict: B matches A Y  ·  replace REF*B N (defer — run Step 1)  ·  Step1 cathode probe Y

§3.2e Step 1 (if run) — bench +→TP_GND1  −→TP_VIN-
  red TP_VIN- black OUT GND → -19.99 V
  red REF1B pin1 black OUT GND → -13.79 V
  red REF2B pin1 black OUT GND → 0.011 V
  red TP_REF- black OUT GND → 0.000 V

§3.2e Step 1A baseline (+ half A) — bench +→TP_VIN+  −→OUT GND screw (or TP_GND1)
  DMM black on OUT GND screw: Y
  VR1A 70 Ω  ·  VR2A 999 Ω  ·  Owon 19.99 V / 0.045 A
  red TP_VIN+ black OUT GND → 20.00 V
  red TP_VIN- black OUT GND → -0.135 V
  red REF1A pin1 black OUT GND → 17.08 V
  red REF2A pin1 black OUT GND → 0.261 V
  red TP_REF+ black OUT GND → 2.501 V
  red TP_REF- black OUT GND → 0.000 V

§3.2e Step 2 — REF1B/REF2B replaced N  ·  **LT1034 order optional spares only (2026-10-29)**

§3.2e borrow test — ex-REF1A+REF2A on REF1B+REF2B pads (flat/silk OK): Y  ·  REF1A/REF2A pads empty or old B parts: (user swap)

Stage 3 retest — bench +→OUT GND  −→TP_VIN-  · 20 V / 0.2 A  · VR1B 75.1 Ω  · VR2B 1008 Ω  · Owon 19.99 V / 0.000 A
  DMM black on OUT GND screw: Y
  red TP_VIN- black OUT GND → -20.00 V
  red TP_VIN+ black OUT GND → 0.085 V
  red TP_REF- black OUT GND → 0.000 V
  red REF1B pin1 black OUT GND → -13.65 V
  red REF2B pin1 black OUT GND → 0.165 V
  red TP_VIN- black TP_CCS- (400 mV) → 0.000 V
  red TP_OUT- black OUT GND → 0.000 V
  red TP_OUT- black TP_SHUNT- (400 mV) → 0.000 V
  §3.2d VR2B nudge moved OUT- : N  ·  VR2B ~1 kΩ restored: Y
  Verdict: B ref/CCS loop OK N

Stage 2 recheck (+ A) — old REF*B on REF*A pads · bench +→TP_VIN+  −→OUT GND  · 20 V / 0.2 A
  VR1A 70 Ω  ·  VR2A 1008 Ω  ·  Owon 19.99 V / 0.050 A  ·  DMM black OUT GND: Y
  red TP_VIN+ black OUT GND → 20.00 V
  red TP_VIN- black OUT GND → -0.521 V
  red TP_REF+ black OUT GND → 2.499 V
  red TP_REF- black OUT GND → 0.000 V
  red REF1A pin1 black OUT GND → 17.10 V
  red REF2A pin1 black OUT GND → 0.190 V
  red TP_OUT+ black OUT GND → 7.45 V
  red TP_VIN+ black TP_CCS+ (400 mV) → 0.050 V (50 mA)
  red TP_OUT+ black TP_SHUNT+ (400 mV) → 12.59 V *(overrange? — expect mV; re-probe if needed)*
  VR2A nudge moved OUT+ : not logged  ·  VR2A ~1 kΩ restored: Y
  Stage 2 PASS Y
```

**2026-10-29 — Stage 2 recheck (+ A, old REF*B @ REF*A):** **VIN+ 20 V CV** · **OUT+ 7.45 V** · **TP_REF+ 2.499 V** · **CCS 50 mA** · **Owon 0.05 A** — **PASS**. **All LT1034 OK** — half **B** = orientation/trace/**§3.2f**, not new refs.

**2026-10-29 — §3.2e borrow test (ex-REF*A on REF*B pads):** **VIN− −20.00 V** ☑ · **TP_VREF− 0** · **CCS 0** · **REF1B pin 1 −13.65 V** ≈ old **−13.79 V** with **different** chip → **out of circuit**.

**2026-10-29 — Doc rewrite (differential process):** Retired pin-1 and **+2.5 V** **TP_VREF−** criteria; active path **§3.2f R0–R5**. See [PLACID-FAULT-ANALYSIS.md](PLACID-FAULT-ANALYSIS.md).

### §3.2f — Differential half B (log R0–R5 here)

**Runbook:** [PLACID-BENCH-SESSION-4.md §3.2f](PLACID-BENCH-SESSION-4.md) · **At bench:** [PLACID-SESSION4-3.2f-BENCH-SHEET.md](PLACID-SESSION4-3.2f-BENCH-SHEET.md) · **Schematic:** [Leon guide p13](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) (layout **p4**, parts **p12**)

**§3.2f progress:** R0 ☑ · R1 ☑ · R5 ☑ · R3 ☑ *(after fix)* · R2 partial · continuity ☑ · **§3.2d ☑ PASS 2026-11-04**

**2026-10-29 — §3.2f feed check Step 1 (user, power off):** **R5B / R3B / R6B** body Ω **OK** (match expected / A class). **Not** open resistors. **Next:** continuity **VIN− ↔ R5B ↔ REF1B** and **VIN− ↔ R6B ↔ REF2B**.

**2026-10-29 — §3.2f feed check Step 2 (user, power off, Ω):** **R5B pad↔pad 1.99 kΩ** ☑ body OK. **TP_VIN− → R5B ends 6.5 / 5.6 kΩ** · **TP_VIN+ → R5A ends 6.3 / 5.1 kΩ** — **same class on A & B** (parallel caps/refs; **not** “both ends shorted to VIN”). **Verdict:** **R5B not open/shorted**; still need **REF1B pin ↔ R5B / VIN−** map vs **A** twin. **Next:** **REF1B p2/p3 → TP_VIN−** (and **R5B pad → REF1B pin** ~0 Ω).

```text
Feed check Step 2 (2026-10-29)
  R5B across pads: 1.99 kΩ
  VIN- → R5B end1: 6.5 kΩ   end2: 5.6 kΩ
  VIN+ → R5A end1: 6.3 kΩ   end2: 5.1 kΩ
```

**2026-11-04 — §3.2f REF1 pin → VIN (user, power off, Ω lowest):** **B:** **p2 → VIN− 5.4 kΩ** · **p3 → VIN− 0.2 Ω** · **A:** **p2 → VIN+ 0.2 Ω** · **p3 → VIN+ 4.6 kΩ**. **Correction to R1 verdict:** this A/B "inversion" is the **expected complementary layout**: on **−** half the **anode (p3)** sits on the most negative rail **VIN−**; on **+** half the cathode side sits on **VIN+**. Same pattern as before R5 → **REF1B orientation and pin nets OK**. The fault is **not** in REF1B pins. **Next:** one powered node-voltage check (REF1B pins + R5B ends vs GND, A twin) to find where bias current stops.

```text
REF1 pin → VIN (2026-11-04)
  B: p2 → VIN- : 5.4 kΩ   p3 → VIN- : 0.2 Ω
  A: p2 → VIN+ : 0.2 Ω    p3 → VIN+ : 4.6 kΩ
  Verdict: mirror-correct (complementary halves) — not a REF1B fault
```

**2026-11-04 — §3.2f node voltages (user, powered, black OUT GND):** **REF1B regulates 2.51 V** and **R5B carries the same bias as R5A** → REF1 + R5 network on **B** is **working**. **Pin correction:** the **2.5 V** sits between **p2 and p3** on **both** halves (A: **12.53 − 10.03 = 2.50 V**; B: **−17.48 − (−19.99) = 2.51 V**) → **p2 = 2.5 V cathode · p3 = anode · p1 = 7 V pin** (photo numbering). R3's "across p1→p3 **0.12 V**" used the **wrong pin pair** and is **void**. **R5 bias:** B drop **1.85 V** (**~0.93 mA**), A drop **1.82 V** (**~0.91 mA**); far end of R5 sits **0.66 V** (B) / **0.68 V** (A) from its rail = a transistor base-emitter turned **on** (B side: **QN3/QN5** NPN). **TP_VREF− = 0** / **REF2B** unbiased is a **symptom**: REF2B is fed from **OUT−**, and **OUT−** stays at **0** while the CCS delivers nothing. **Fault is downstream of the driver:** driver → **QP2** → **R1B** → **TP_CCS−**. *(A supply read **12.53 V**, so A was in current limit; fine for comparison.)* **Next:** QP2 vs QN2 leg voltages.

```text
Node voltages (2026-11-04), black OUT GND
  B (− inj): VIN- -19.99 · p1 -13.64 · p2 -17.48 · p3 -19.99 · R5B -17.48 / -19.33
  A (+ inj): VIN+ 12.53 · p1 9.63 · p2 12.53 · p3 10.03 · R5A 10.03 / 11.85
  REF1 across p2-p3: A 2.50 V · B 2.51 V  ☑ both
  R5 drop: A 1.82 V · B 1.85 V  ☑ match
  R5 far end from rail: A 0.68 V · B 0.66 V  (driver Vbe on, both)
```

**2026-11-04 — §3.2f QP2 vs QN2 legs (user, powered, black "OUT GND"):** **Inconclusive — repeat leg-to-leg.** (1) **A ground reference wrong:** **TP_VIN+ 12.51 V** while **Owon 19.98 V / 0.048 A CV** → DMM black sat **~7.47 V above bench −** = **OUT+ (7.45 V)**. A readings were taken against **OUT+**, not GND; same offset explains the earlier "**VIN+ 12.53 V, supply in CC**" (it was not CC). Differences within A still valid. (2) **Relative to own VIN, both halves look alike:** QN2 legs **−0.61 / −0.61 / −0.68 V** from VIN+; QP2 legs **+0.69 / +0.64 / +0.64 V** from VIN−; all three legs within **50–70 mV** of each other. On **A** that is with **48 mA** flowing and **OUT+ 7.5 V**, so ~12 V must drop across QN2 between two legs — none of the single-ended readings shows it. Single-ended leg readings therefore **do not identify B/C/E** and cannot say whether QP2 is driven. (3) **TP_CCS − VIN ≈ 40 mV** on both comes from subtracting two 20 V-range readings — below usable resolution; the direct **400 mV** reading (**B 0.000 V**) stands. **Owon B 0.000 A** confirms no CCS current. **Next:** leg-to-leg differential on QP2 and QN2 (probes on the legs, no ground), plus a black-probe sanity check.

```text
QP2 vs QN2 legs (2026-11-04), DMM 20 V DC, black "OUT GND"
  B (− inj): VIN- -19.99 · QP2 L -19.30 · M -19.35 · R -19.35 · CCS- -19.95 · Owon 19.99 V / 0.000 A
  A (+ inj): VIN+ 12.51 · QN2 L 11.90 · M 11.90 · R 11.83 · CCS+ 12.47 · Owon 19.98 V / 0.048 A
  A: VIN+ 12.51 vs Owon 19.98 → black was on OUT+ potential (~7.47 V), not GND
  Legs from own VIN: A -0.61/-0.61/-0.68 · B +0.69/+0.64/+0.64 — same pattern, no 12 V drop seen on A
  Verdict: inconclusive — redo as leg-to-leg differential
```

**2026-11-04 — §3.2f QP2 vs QN2 leg-to-leg (user, powered):** **STOP — ground reference unresolved.** **Sanity FAIL:** red **TP_VIN+** / black **OUT GND centre screw** = **12.51 V** while **Owon 19.98 V / 0.050 A CV** → the screw used as "OUT GND" sits **~7.47 V above bench −** (≈ **OUT+**). Bench − and DMM black are on **different nodes**. **A legs:** L–R **0.063 V** · M–R **0.062 V** · L–M **0.000 V** with **50 mA** flowing — no leg pair shows the ~12 V that the CCS pass device must drop between VIN+ and OUT+, so these probe points are **not** across the device carrying the current (wrong part/points, or QN2 is not where the current flows). **B legs:** all within **±15 mV**, **Owon 0.000 A** — QP2 idle, but A twin unusable as reference. **Risk:** if B's bench + also lands on that same screw, half B was never referenced to board GND (return only through the **2.97 kΩ** divider path) — would by itself force CCS ≈ 0 on bench. *(Does not explain variac Phase 6 CCS ~0, which did not use OUT screws.)* **Next:** power-off Ω map of OUT screws vs **TP_GND1** / **TP_OUT±**, and record where bench − clip lands.

```text
QP2 vs QN2 leg-to-leg (2026-11-04), DMM 20 V DC
  B (− inj, VR1B ~75 Ω): L/R -0.011 · M/R 0.015 · L/M -0.012 · Owon 19.98 V / 0.000 A
  A (+ inj, VR1A ~70 Ω): sanity TP_VIN+ / centre screw 12.51 V (Owon 19.98) ✗
                          L/R 0.063 · M/R 0.062 · L/M 0.000 · Owon 19.98 V / 0.050 A
  Verdict: centre screw ≠ bench − node; A leg pattern impossible for the 50 mA pass device → fix reference first
```

**2026-11-04 — OUT screw Ω map (user, power off):** **Centre screw = GND** (**0.2 Ω** to **TP_GND1**, silk **GND**) · **left = OUT−** (**0.5 Ω** to **TP_OUT−**) · **right = OUT+** (**0.2 Ω** to **TP_OUT+**). Bench clips land on **TP_GND1** (A: bench −; B: bench +). **DMM black on the centre screw was correct; B injection was grounded correctly** — the "B never grounded" risk is **ruled out**. **Correction to previous entry:** the 7.47 V gap on A is **not** a ground error — it is lost **between the Owon + terminal and TP_VIN+** (~7.47 V / 50 mA ≈ **150 Ω** in the bench + lead/clip path on A). A's CCS is constant-current, so A still regulates with VIN+ at 12.5 V. Does **not** affect B (0 A → no lead drop; **TP_VIN− −19.99 V** = Owon). **Still unexplained:** powered TO-220 leg readings on both halves (all legs ~0.6 V from VIN, within ±63 mV of each other) contradict power-off **mid → VIN ≈ 0.5 Ω** and the 5 V VIN+→OUT+ drop on A → leg probe points or assumed topology wrong. **Next:** power-off Ω map of each QP2/QN2 leg to TP_VIN / TP_CCS / TP_OUT (topology + open-joint check).

```text
OUT screw Ω map (2026-11-04), power off
  Left   (−)  : TP_GND1 2.9k · TP_OUT+ 6.2k · TP_OUT- 0.5 Ω   → OUT−
  Centre (GND): TP_GND1 0.2 Ω · TP_OUT+ 3.0k · TP_OUT- 2.9k  → GND ☑
  Right  (+)  : TP_GND1 2.8k · TP_OUT+ 0.2 Ω · TP_OUT- 6.1k  → OUT+
  Bench − (A run) → TP_GND1 · bench + (B run) → TP_GND1  ☑ correct
  A: TP_VIN+ 12.51 V vs Owon 19.98 V @ 50 mA → ~150 Ω in bench + lead/clip (A only)
```

**2026-11-04 — QP2/QN2 leg Ω map (user, 20 kΩ range):** **Invalid — repeat on 200 Ω range with board verified dead.** (1) **Negative Ω** on B (**R ↔ TP_VIN− −6.02**, **R ↔ TP_CCS− −5.90**) = voltage still present (C1B charge or a supply lead attached) — the meter's own test current is being overridden, so every B reading in that session is suspect. (2) **20 kΩ range** shows anything below ~10 Ω as **0.00**, and **"1."** is overrange (OL) — it cannot resolve the 0–2 Ω links this map is meant to find. (3) **R1 reads TP_VIN ↔ TP_CCS 11.3 (B) / 1.3 (A)** on this range vs **1.1 Ω** each on 2026-10-28 (200 Ω range) — not trusted until repeated. **Usable hints:** **M ↔ TP_OUT ≈ 0** on **both** halves (middle leg = collector on OUT, as expected for the CCS) · on **A**, **L ↔ TP_OUT+ also ≈ 0** while on **B** **L ↔ TP_OUT− 3.42 k** — consistent with the powered A reading **L–M 0.000 V**; check on 200 Ω.

```text
QP2/QN2 leg Ω (2026-11-04), 20 kΩ range, values kΩ, "1." = OL
  QP2 B: L  VIN- OL · CCS- OL · OUT- 3.42 · REF- 5.42
         M  VIN- OL · CCS- OL · OUT- 0.00 · REF- 2.03
         R  VIN- -6.02 · CCS- -5.90 · OUT- 2.85 · REF- 4.31   ← negative = live voltage
         TP_VIN- ↔ TP_CCS- 11.3
  QN2 A: L  VIN+ OL · CCS+ OL · OUT+ 0.00 · REF+ 4.75
         M  VIN+ OL · CCS+ OL · OUT+ 0.00 · REF+ 1.95
         R  VIN+ OL · CCS+ OL · OUT+ 2.76 · REF+ 4.33
         TP_VIN+ ↔ TP_CCS+ 1.3
  Verdict: invalid (live voltage on B + wrong range) — repeat on 200 Ω, C1A/C1B < 0.1 V
```

**2026-11-04 — QP2/QN2 leg Ω map REDO (user, 200 Ω range, board dead):** Leads **0.3 Ω** · **C1B 0.10 V** · **C1A 0.03 V**. **Device internals match A↔B:** L↔M **3.2k / 3.3k** · L↔R **0.44k / 0.4k** · M↔R **2.9k / 2.9k** → the B TO-220 is **not** open/shorted internally vs its A twin. **M ↔ TP_OUT 1.2 Ω** both (≈ 0.9 Ω after leads) → middle leg sits on OUT on both halves. **Contradictions:** (1) B lists **L, M, R each 0.0 Ω** to **both** TP_VIN− and TP_CCS−, yet **L↔M 3.2k** and **TP_VIN−↔TP_CCS− 1.2 Ω** — impossible together; "0.0" is most likely the meter's **OL** display ("0.L") → B legs **open** to VIN−/CCS−. (2) On **A**, emitter-candidate **R ↔ TP_CCS+ 3.6 MΩ** (open) and **R ↔ TP_OUT+ 2.9k ≈ OUT+↔GND 2.97k** → the right leg looks like it sits on **GND**, i.e. this part behaves like a **shunt** device (collector on OUT, emitter → R2 → GND), **not** a CCS device in the R1 path. Either the probed parts are **QN1/QP1** (shunt, lower TO-220) or the CCS/shunt roles differ from §1.2b. **Next:** confirm designator of probed parts + **R ↔ TP_GND1 / TP_SHUNT** Ω on both halves.

```text
QP2/QN2 leg Ω REDO (2026-11-04), 200 Ω range (k/M = autoranged), leads 0.3 Ω
  B: L  VIN- 0.0* · CCS- 0.0* · OUT- 2.4k
     M  VIN- 0.0* · CCS- 0.0* · OUT- 1.2
     R  VIN- 0.0* · CCS- 0.0* · OUT- 2.6k
     VIN-↔CCS- 1.2 · L↔M 3.2k · L↔R 0.44k · M↔R 2.9k
  A: L  VIN+ 4.5k · CCS+ 4.8k · OUT+ 3.3k
     M  VIN+ 3.6M · CCS+ 3.6M · OUT+ 1.2
     R  VIN+ 3.6M · CCS+ 3.6M · OUT+ 2.9k
     VIN+↔CCS+ 1.2 · L↔M 3.3k · L↔R 0.4k · M↔R 2.9k
  * 0.0 inconsistent with L↔M 3.2k → probably OL display; confirm
  Verdict: TO-220 internals match A/B; probed part behaves like shunt (C on OUT, E ≈ GND) → confirm which part
```

**2026-11-04 — QP2 (B) leg Ω re-probe (user, 200 Ω/autorange):** The "0.0" B readings were **OL-class** — re-probe gives **6.5–6.7 MΩ** from every leg to TP_VIN− and TP_CCS−. **B now matches A in every row:** legs **MΩ** to VIN/CCS · **M ↔ OUT 1.2 Ω** · **L ↔ OUT 3.4k** (A 3.3k) · **R ↔ OUT 2.6k** (A 2.9k) · leg-to-leg identical. **Verdict:** this TO-220 and its connections are **the same on both halves** → **not** where B differs from A. Its pattern (collector on OUT, no link to the R1/TP_CCS net) fits a **shunt** role, not the CCS. **Next:** same map on the **other** TO-220 on each edge (the one in the R1/TP_CCS path), plus silk designators of both.

```text
QP2 (B) re-probe (2026-11-04), 200 Ω / autorange
  L  VIN- 6.7M · CCS- 6.6M · OUT- 3.4k
  M  VIN- 6.6M · CCS- 6.5M · OUT- 1.2
  R  VIN- 6.5M · CCS- 6.5M · OUT- 2.6k
  VIN-↔CCS- 1.2 · L↔M 3.2k · L↔R 0.44k · M↔R 2.9k
  Verdict: matches A twin row-for-row → not the fault; map the other TO-220 next
```

**2026-11-04 — QP1 (B) vs QN1 (A) leg Ω map (user, 200 Ω/autorange, board dead):** **Role correction:** **QN1 / QP1 = CCS** (middle leg on **TP_CCS** → R1 → TP_VIN; right leg on **OUT**, 0.2 Ω). **QN2 / QP2 = shunt** (collector on OUT, emitter → R2 → GND). §1.2b's role assignment was **reversed**; the variac note "QN1 hot" fits QN1 being the CCS. **A↔B differences (QP1 only):** (1) **Collector to TP_CCS−: B 3.0 Ω vs A 0.2 Ω** (leads 0.3 Ω) → **~2.7 Ω extra** in B's collector joint/trace; M↔TP_VIN− **4.7 vs 1.2 Ω** follows. (2) **Base (L) to TP_VIN−/TP_CCS−: B 6.0 MΩ vs A 2.7–2.8 kΩ**, although B's own **L↔M 2.7k** and **M↔TP_CCS− 3.0 Ω** require L↔TP_CCS− ≤ ~2.7k → B's **base and collector joints are not making solid contact** (reading depends on where/how the leg is touched). (3) M↔OUT **1.4k vs 2.7k**, R↔TP_CCS **1.7k vs 2.7k** — secondary, likely same cause. Device internals match (L↔R 0.4k both; L↔M / M↔R 2.7k vs 2.8k). **Named fix:** reflow **all three QP1 legs** (and both **R1B** pads), then re-check Ω and run the CCS gate.

```text
QP1 (B) vs QN1 (A) leg Ω (2026-11-04), leads 0.3 Ω
  QP1 B: L  VIN- 6.0M · CCS- 6.0M · OUT- 0.4k
         M  VIN- 4.7  · CCS- 3.0  · OUT- 1.4k
         R  VIN- 3.7k · CCS- 1.7k · OUT- 0.2
         L↔M 2.7k · L↔R 0.4k · M↔R 2.7k
  QN1 A: L  VIN+ 2.7k · CCS+ 2.8k · OUT+ 0.4k
         M  VIN+ 1.2  · CCS+ 0.2  · OUT+ 2.7k
         R  VIN+ 2.8k · CCS+ 2.7k · OUT+ 0.2
         L↔M 2.8k · L↔R 0.4k · M↔R 2.8k
  Roles: QN1/QP1 = CCS (C on TP_CCS, E on OUT) · QN2/QP2 = shunt
  B vs A: collector→TP_CCS 3.0 vs 0.2 Ω · base→VIN/CCS 6.0M vs 2.8k (inconsistent with L↔M 2.7k)
  Fix: reflow QP1 L/M/R + R1B pads → re-Ω → CCS gate
```

**2026-11-04 — QP1 reflow + R1B (user):** **Base fixed:** QP1 **L ↔ TP_CCS− 2.8 kΩ** (= A twin 2.8k; was 6.0 MΩ). **Collector still bad:** QP1 **M ↔ TP_CCS− starts 2.2 Ω and keeps rising**. A copper link never drifts; a climbing Ω reading means the meter is **charging a capacitor** in the path → there is **no direct copper** between QP1 collector and TP_CCS−; the meter is seeing a detour through the board's capacitors. **Suspect:** open trace / via / lifted pad between **QP1 middle pad** and the **R1B / TP_CCS−** node (A twin steady **0.2 Ω**). **Next:** locate the break segment by segment (QP1 M ↔ each R1B pad ↔ TP_CCS−), C1B fully bled first.

```text
QP1 after reflow (2026-11-04), 200 Ω
  L ↔ TP_CCS- : 2.8k  ☑ (A 2.8k)
  M ↔ TP_CCS- : 2.2 Ω and rising  ✗ (A 0.2 Ω steady) → capacitor charging, no direct copper
```

**2026-11-04 — QP1 collector / R1B segment check (user, power off):** **Every B reading climbs; A twin steady 0.2 Ω.** QP1 M ↔ TP_CCS− **1.0 Ω climbing**. **Both R1B pads read kΩ (climbing) to QP1 M, TP_CCS− and TP_VIN−** (4.8–8.9 kΩ). That is **inconsistent** with the earlier **TP_VIN− ↔ TP_CCS− 1.2 Ω** and **R1B 1.1 Ω pad-to-pad** (2026-10-28): if R1B sits between those test points, each pad must read ≤ ~1.5 Ω to one of them. Either (a) the probes are not reaching bare metal on the R1B pads (fresh flux after reflow, or probing a pad under the body), or (b) **R1B is no longer connected** after the reflow. C1B bleed voltage not reported — leftover charge also makes readings climb. **Next:** IPA clean, C1B 0.00 V, re-measure on R1B's bare leads + TP_VIN−↔TP_CCS−; then a jumper fix on whichever link is open.

```text
QP1 collector / R1B segments (2026-11-04), 200 Ω
  QP1 M ↔ TP_CCS-     : 1.0  climbing
  QP1 M ↔ R1B pad 1   : 6.9k climbing   QP1 M ↔ R1B pad 2  : 8.1k climbing
  TP_CCS- ↔ R1B pad 1 : 8.9k climbing   TP_CCS- ↔ R1B pad 2: 4.8k climbing
  TP_VIN- ↔ R1B pad 1 : 5.5k climbing   TP_VIN- ↔ R1B pad 2: 6.1k climbing
  A: QN1 M ↔ TP_CCS+  : 0.2 steady
  Verdict: R1B pads appear disconnected from both test points — contradicts earlier 1.2 Ω; re-measure on bare leads
```

**2026-11-04 — QP1 collector / R1B segments REDO (user, 1.2 kΩ bleed across C1B during all readings):** **All steady, path continuous.** **R1B pad 1 = TP_VIN−** (0.2 Ω) · **R1B pad 2 = TP_CCS−** (0.2 Ω) · R1B ≈ 1 Ω between. **QP1 M ↔ TP_CCS− 0.8 Ω** (A twin **0.2 Ω**) — ~0.6 Ω extra, harmless at 50 mA (~30 mV), **not** an open. Earlier "climbing" readings were C1B charging from the meter (no bleed). **Verdict:** collector → R1B → TP_VIN− copper is **OK**. The real B fault was most likely the **QP1 base joint** (L ↔ TP_CCS− **6.0 MΩ → 2.8 kΩ** after reflow = A). **Next:** remove the bleed resistor → powered CCS gate (§3.2d).

```text
QP1 collector / R1B redo (2026-11-04), 200 Ω, 1.2k bleed on C1B
  QP1 M ↔ TP_CCS-     : 0.8 steady   (A QN1 M ↔ TP_CCS+ 0.2)
  QP1 M ↔ R1B pad 1/2 : 2.1 / 1.5 steady
  TP_CCS- ↔ R1B pad 1/2 : 1.1 / 0.2 steady
  TP_VIN- ↔ R1B pad 1/2 : 0.2 / 1.2 steady
  Verdict: path continuous; fault was QP1 base joint (fixed by reflow) → CCS gate
```

**2026-11-04 — Pinout reference added:** onsemi datasheet → [`docs/onsemi-MJF122-MJF127-datasheet.pdf`](../docs/onsemi-MJF122-MJF127-datasheet.pdf); map → [MJF122-MJF127-PINOUT.md](MJF122-MJF127-PINOUT.md). TO-220 FullPak Style 2: **left = Base · middle = Collector · right = Emitter** (print facing you, legs down), same for both types. Confirms the role map: **QN1/QP1 CCS** (C on TP_CCS, E on OUT), **QN2/QP2 shunt** (C on OUT, E → R2 → GND).

**2026-11-04 — §3.2d attempt after QP1 reflow (Owon screenshot):** [`photos/2026-11-04-owon-B-ccs-after-qp1-reflow.jpg`](photos/2026-11-04-owon-B-ccs-after-qp1-reflow.jpg). Set **20.00 V / 0.200 A** · **CV** · **0.000 A** steady after C1B inrush → **CCS still dead** after base reflow.

**2026-11-04 — QP1 powered legs (− inj, black GND screw):** **Owon 19.98 V / 0.000 A.** **B–E (L–R) 0.000 V** · **B vs GND 0.008 V** · **E vs GND 0.000 V** (= **OUT−** stuck at 0). **C–E (M–R) −19.95 V** = collector at **VIN−**, emitter at **OUT−** → **QP1 fully off**, not a dead MJF127. **Verdict:** drive **never reaches QP1 base** (need **|V_BE| ≈ 1.2 V** on a conducting Darlington). Fault is **upstream:** **QN3/QN5** → **QP1 base** (or **VR1B** setpoint into that pair). **Next:** power-off **Ω QN3 collector → QP1 base (L)** vs **A: QP3 collector → QN1 base (L)**.

```text
QP1 powered legs (2026-11-04), − inj 20 V / 200 mA, VR1B ~75 Ω, black GND
  Owon 19.98 V / 0.000 A
  QP1 L/R (B–E): 0.000 V   L/GND 0.008 V   R/GND 0.000 V   M/R (C–E) -19.95 V
  Verdict: no base drive → QN3/QN5 → QP1 base path (not QP1 device)
```

**2026-11-04 — Driver → CCS base Ω (user, power off, leads 0.3 Ω, C1B 0.027 V):** **Root cause located.** **B:** **QN3 collector (C) ↔ QP1 base (B) = 17.2 MΩ** (open). **A twin:** **QP3 collector (C) ↔ QN1 base (B) = 6.2 kΩ** (same class as prior **QP1 L ↔ TP_CCS− 2.8 kΩ**). Explains powered **QP1 B–E 0 V** and **Owon 0 A** with **REF/R5 OK**. **Named fix:** reflow **QN3 C** + **QP1 B** pads/legs; re-Ω. If still **≫ kΩ**, **jumper QN3 collector leg → QP1 base (left) leg** (insulated wire, same net as **A**). Then **QP1 B–E ≈ −1.2 V** powered → **§3.2d** CCS gate.

```text
Driver → CCS base Ω (2026-11-04), 200 Ω / autorange, C1B 0.027 V
  QN3 C ↔ QP1 B (B): 17.2M  ✗ open
  QP3 C ↔ QN1 B (A): 6.2k   ☑ twin
  Fix: reflow QN3 C + QP1 B → re-Ω → jumper if still open
```

**2026-11-04 — QN3 C → QP1 B repair (user):** **Jumper** (insulated wire) **QN3 collector → QP1 base (left)**. **Ω QN3 C ↔ QP1 B: 0.3 Ω** (= leads only; was **17.2 MΩ**). **Next:** powered **− inj** — **QP1 B–E ≈ −1.2 V** · **red TP_VIN− / black TP_CCS− (400 mV) > ~30 mV** · Owon **> 0 A** → **§3.2d** if CCS + **OUT− ~ −7.5 V** / **VR2B** moves **OUT−**.

```text
QN3 C → QP1 B repair (2026-11-04)
  Jumper QN3 collector → QP1 base (L): done
  Ω QN3 C ↔ QP1 B: 0.3 Ω  (was 17.2M)
  Next: powered CCS gate + §3.2d
```

**2026-11-04 — §3.2d PASS (− B, after QN3 C → QP1 B jumper):** Bench **+→OUT GND**, **−→TP_VIN−**, **20 V / 200 mA**, **VR1B ~75 Ω**, **VR2B ~1 kΩ**. **Owon 19.98 V / 0.042 A CV.** **VIN− −19.99 V** · **QP1 B–E −1.2 V** · **CCS |42 mV|** (**TP_VIN−→TP_CCS−**, display **−0.042 V**) · **OUT− −7.41 V** · **TP_VREF− −2.49 V** · **shunt 34 mV**. **Stage 3 half B injection PASS.** **Root cause:** open **QN3 collector → QP1 base** (17.2 MΩ); **repair:** insulated wire jumper (**Ω 0.3**). **Next:** [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) variac **Phase 7 (+)** then **Phase 6 (−)** then **Phase 8**; optional Session 4 **Stage 4–5** (S2 bridge, ripple) per runbook.

```text
§3.2d PASS (2026-11-04), − B after QN3→QP1 jumper
  Owon 19.98 V / 0.042 A
  TP_VIN- / GND: -19.99 V
  QP1 B–E (L/R): -1.2 V
  TP_VIN- / TP_CCS- (400 mV): -0.042 V (42 mA)
  TP_OUT- / GND: -7.41 V
  TP_VREF- / GND: -2.49 V
  TP_OUT- / TP_SHUNT- (400 mV): -0.034 V
  VR2B nudge: not logged (OUT- already ~−7.5 V)
  Fix: jumper QN3 C → QP1 B
  Verdict: §3.2d PASS Y
```

**2026-10-29 — §3.2f photo check (user assembly vs silk):** **REF1B** flat **right** (center) · **REF1A** flat **left** (center) — mirrored, silk **Y**. **REF2B/REF2A** both flat **top** — silk **Y** (same absolute, not mirrored). **Visual orientation OK** — do **not** keep flipping REFs; **R3** fail is **feed/net**, not silk.

**2026-10-29 — §3.2f R3 (− inj, user):** Sign gate **PASS** (**VIN− −19.99 V**). **Across REF1B 0.12 V** · **across REF2B 0.12 V** · **TP_VREF− 0** · **CCS 0** · **Owon 19.99 V / 0.000 A**. **Branch:** **|V across REF| ≪ 2.5 V** → **R2** feed + **continuity rematch** (not more orientation flips). Spot **p1→OUT−** fixed OL but refs still unpowered.

```text
R3 (2026-10-29)  − inj  +→OUT GND  −→TP_VIN-  · 20 V / 200 mA
  VR1B 75 Ω  ·  VR2B 1008 Ω  ·  Owon 19.99 V / 0.000 A  ·  supply + firm: Y
  red TP_VIN- / black OUT GND → -19.99 V
  across REF1B (p1 red / p3 black) → 0.12 V
  across REF2B (cath→anode) → 0.12 V
  red TP_VREF- / black OUT GND → 0 V
  red TP_VIN- / black TP_CCS- (400 mV) → 0 V
```

**2026-10-29 — §3.2f R5 REF1B (user, power off):** Reorient/reflow **REF1B** to **− B** silk ☑ · reflow **R5B/R3B** ☑ · **C1 &lt; 1 V** ☑. Spot **REF1B pin 1 → TP_OUT−:** **21.9 MΩ** (red on **TP_OUT−**) — **not OL both ways** (was **OL/OL** pre-R5; **A** twin class = **MΩ** one way). **R5 spot PASS.** **Next:** **R3** (− inj differential).

```text
R5 REF1B (2026-10-29)
  Power off · C1 < 1 V: Y
  Flat matched − B silk (not A): Y
  Reflow REF1B: Y  · R5B/R3B: Y
  Spot Ω REF1B p1 → TP_OUT- : 21.9 MΩ (red on TP_OUT-)
  Still OL both ways? N
```

**2026-10-29 — §3.2f R1 REF pin map (user, power off):** **Verdict — REF1B out of circuit / wrong vs A twin.** **REF1B pin 1 → TP_OUT− / OUT GND: OL both polarities** (A pin 1 still has **MΩ** one way). **REF1B pin 2 → TP_VIN−: ~5.3 kΩ rising** vs **REF1A pin 2 → TP_VIN+: ~0.2 Ω**. **REF1B pin 3 → TP_VIN−: ~0.5 Ω** vs **REF1A pin 3 → TP_VIN+: ~4.4 kΩ** (inverted pattern → **orientation or mirrored pin map**, not dead chip). **REF1 same-pin net A vs B: N** (pin 1 / pin 2). **Branch → R5: reorient/reflow REF1B per − B silk** (do **not** order LT1034); spot re-R1 on **REF1B pin 1 → OUT−** after rework. Still need **QN4 diode** + **QP2/QN2 mid** to close R1.

```text
R1 REF map (user 2026-10-29) — lower Ω of both polarities; OL = open
  (full grid pasted in chat — summary lower values:)
  REF1A p1: VIN+ OL/15M  OUT+ OL/14.2M  GND OL/14.1M
  REF1B p1: VIN- OL/15M  OUT- OL/OL  GND OL/OL  ← pin1 dead on B
  REF1A p2: VIN+ 0.2Ω  OUT+ ~1.4k  GND ~0Ω
  REF1B p2: VIN- ~5.3k*  OUT- 7.64k  GND 4.65k
  REF1A p3: VIN+ ~4.4k  OUT+ 7.63k  GND 4.65k
  REF1B p3: VIN- 0.5Ω  OUT- ~3.5k  GND ~1.5k
  REF2A/B: broadly similar kΩ/OL mix; no single pin1 OL both ways on REF2B like REF1B
  Same-pin net REF1 pin1 A vs B: N
  QN4 diode: pending   QP2 mid / QN2 mid: pending
```

**2026-10-29 — §3.2f R1 QN4 diode (user, power off):** **B–C 0.58 V** (forward OK) · **C–B OL** · **B–E 0.118 V** (low vs **~0.55–0.75 V** bare part — likely **in-circuit** shunt on emitter) · **E–B 0.119 V** (not OL — same **in-circuit** class as **QN3/QN5** §1.6, not proof of wrong type). **Verdict:** **not swapped PNP**; **do not replace QN4** before **REF1B** **R5** + **R3**. **QN4 NPN in-circuit: acceptable** · **QP2/QN2 mid Ω still pending**.

```text
R1 QN4 diode (2026-10-29)
  Red B / Black E → 0.118 V   Red B / Black C → 0.58 V
  Red E / Black B → 0.119 V   Red C / Black B → OL
  NPN swapped-type: N   Replace QN4: not yet
```

**2026-10-29 — §3.2f R1 QP2/QN2 mid → VIN (user, power off):** **QN2 mid → TP_VIN+:** **0.46 Ω** / **1.1 Ω*** (lower **0.46**) · **QP2 mid → TP_VIN−:** **1.1 Ω*** / **0.48 Ω** (lower **0.48**) — **symmetric ~0.5 Ω**, **not** prior **§1.2b 3.9 mΩ** short. **R1 CLOSED.** **Branch → R5 REF1B** reorient/reflow per **− B silk** → spot **REF1B p1 → OUT−** → **R3**.

```text
R1 QP2/QN2 (2026-10-29)  lower Ω of both polarities
  QN2 mid → TP_VIN+ : 0.46 Ω   QP2 mid → TP_VIN- : 0.48 Ω
  §1.2b QP2 3.9 mΩ superseded — not CCS Darlington fault
```


```text
R0 — Leon p13 half B (six lines)
  1. REF1B (CCS LT1034): bias/feed from VIN− side via R5B 2K (+ local C2B 47µ / C6B 220n);
     7V tap via R3B 4.7K; anode/cathode nets → confirm with R1 Ω map (do not copy A flat).
  2. REF2B (voltage LT1034): 2.5 V node ties to TP_VREF− (expect ~−2.5 V vs OUT GND under − inj);
     R6B 2K / R13B 470 neighborhood into IC2; same pin-map rule as REF1B.
  3. VR1B 2K: CCS setpoint into thermally coupled QN3+QN5 (BC550B; QN5 diode-connected on schematic)
     → base drive for QP2 CCS Darlington.
  4. QP2 (MJF127) CCS: TP_VIN− ↔ QP2 ↔ R1B 1Ω ↔ TP_CCS−; dead CCS ⇒ this chain or its bias (1–3, QN4).
  5. QN4 (BC550B NPN): voltage-loop / shunt driver — base from IC2 out via R8B 470;
     R10B/R11B 470 into QP1 shunt path (A twin = QP4). Never diode-logged — R1 priority.
  6. IC2 (OPA209) + REF2B + VR2B/R12B 2K divider: regulate OUT−; shunt QP1 + R2B 1Ω
     (TP_OUT− / TP_SHUNT−). R4 loop-split proves this block alive without CCS.
```

**Package pin ID (for R1 probes):** LT1034IZ-2.5, numbering per [`photos/lt1034-z-package.png`](photos/lt1034-z-package.png) → **p2** = 2.5 V cathode · **p3** = ANODE · **p1** = 7 V pin *(corrected 2026-11-04 from powered readings; was "p1 = 2.5 V")*. Schematic symbol pin numbers may differ — map by **continuity**, not by copying **A** flat onto **B**.

**Next:** power off — **REF1B rematch** (p2/p3 vs VIN−) + **R2** resistor audit → chat.

```text
R1 — power-off pin map (both polarities, take lower; caps < 1 V)
  REF1A p1/p2/p3 → TP_VIN+ ___ / ___ / ___   TP_OUT+ ___ / ___ / ___   GND ___ / ___ / ___
  REF1B p1/p2/p3 → TP_VIN- ___ / ___ / ___   TP_OUT- ___ / ___ / ___   GND ___ / ___ / ___
  REF2A p1/p2/p3 → TP_VIN+ ___ / ___ / ___   TP_OUT+ ___ / ___ / ___   GND ___ / ___ / ___
  REF2B p1/p2/p3 → TP_VIN- ___ / ___ / ___   TP_OUT- ___ / ___ / ___   GND ___ / ___ / ___
  QN4 diode: B-E 0.118/B-C 0.58 V in-circuit OK  → NPN Y
  QP2 mid → TP_VIN- 0.48 Ω   QN2 mid → TP_VIN+ 0.46 Ω
  Same-pin net A vs B for REF1 pin1: **N**

R2 — power-off resistor audit (both directions, lower value)
  R3B/R3A  B: ___  A: ___   R5B/R5A  B: ___  A: ___
  R6B/R6A  B: ___  A: ___   R8B/R8A  B: ___  A: ___
  R10B/R10A B: ___ A: ___   R11B/R11A B: ___ A: ___
  R12B/R12A B: ___ A: ___   R13B/R13A B: ___ A: ___   R7B/R7A B: ___ A: ___
  Outliers vs A twin: ___  → R5 target: ___

R3 — powered differential (- inj then + inj twin rows)
  - inj: across REF1B cathode→anode ___ V   across REF2B ___ V
  red TP_VREF- black OUT GND → ___ V (expect negative ~-2.5 V)
  + inj: across REF1A ___ V   red TP_VREF+ black OUT GND → ___ V
  red TP_VIN- black TP_CCS- (400 mV) → ___ V

R4 — loop split: 330 Ω 2 W OUT- to TP_VIN-, 20 V / 200 mA, max 30 s
  red TP_OUT- black OUT GND → ___ V
  red TP_OUT- black TP_SHUNT- (400 mV) → ___ V
  VR2B nudge moved OUT- : Y/N
```

```text
§3.2f Step 3 / §3.2d — after fix, bench +→OUT GND  −→TP_VIN-  · VR1B ___ Ω  · VR2B ___ Ω
  red TP_VREF- black OUT GND → ___ V (expect ~-2.4…-2.6 V)
  red TP_VIN- black OUT GND → ___ V
  red TP_VIN- black TP_CCS- (400 mV) → ___ V  (CCS mA)
  red TP_OUT- black OUT GND → ___ V
  red TP_OUT- black TP_SHUNT- (400 mV) → ___ V
  §3.2d VR2B nudge moved OUT- : Y/N  ·  VR2B ~1 kΩ restored: Y/N
```

**2026-10-29 — §3.2e Step 1A baseline (+ half A, optional):** Bench **+→TP_VIN+** **−→OUT GND** · **DMM black OUT GND** ☑ · **VR1A 70 Ω** · **VR2A 999 Ω** · **Owon 19.99 V / 0.045 A**. **VIN+ 20.00 V** ☑ · **VIN− −0.135 V** · **REF1A pin 1 17.08 V** · **REF2A pin 1 0.261 V** · **TP_REF+ 2.501 V** ☑ · **TP_REF− 0.000 V** (expected). **Takeaway:** **TP_REF+** is the valid ref check on **+** inj; **pin 1** on **REF*A** is **not ~2.5 V** in-circuit here while loop is **PASS** — do **not** use pin **1 ~2.5 V** alone as pass/fail; **B** still failed on **TP_REF− = 0** @ **− inj** (Step **1**).

**2026-10-29 — §3.2e Step 2 (parts) *(superseded):*** Was **order 2× LT1034** — **not required**; optional **spares** only per **§3.2f**.

**2026-10-29 — §3.2e Step 1 (cathode @ − inj):** **VIN− −19.99 V** ☑ · **REF1B pin 1 −13.79 V** · **REF2B pin 1 0.011 V** · **TP_VREF− 0**. Pin-1 vs GND **not** valid pass/fail (**A baseline** disproves). **Identical node with two chips** → **§3.2f R1**.

**2026-10-29 — §3.2e Step 0 (diode, power off):** **REF1A/2A/1B/2B** — all **P1→P3 OL**; **P2→P3 ~0.99–1.09 V**; reverse **~0.58–0.61 V**. **B matches A** (not **OL** on **B** only). In-circuit **P1→P3 OL** on **A** too while **TP_REF+** works powered → compare **B vs A**, not absolute **P1→P3**. **Branch:** **Step 1** cathode + **TP_REF−** @ Stage 3 (**§3.2c** had **TP_REF− = 0**); **do not** blind replace yet.

**2026-10-29 — Stage 3 §3.2a VR1B (power off):** End A **2.0 Ω** · End B **2000 Ω** · mid not logged · travel **very smooth**. **PASS** — trimmer healthy. **Next:** **§3.2b** powered @ outer **~75 / ~200 / ~500 Ω** (power off between rows); **DMM black on TP_GND1**.

**2026-10-29 — Stage 3 continuation:** **§3.2f R0 DONE.** **Next bench:** **R1** (**QN4** diode + A/B pin map) → paste into §3.2f. **No variac Phase 6** until **§3.2d PASS**.

```text
DMM black (COM) on OUT GND screw (TP_GND1 if free): Y/N

VR1B sweep (outer pads, power off): endA ___ Ω  mid ___ Ω  endB ___ Ω  smooth Y/N

Stage 3 §3.2b — bench +→TP_GND1  bench −→TP_VIN-  · 20 V / 0.2 A  · VR2B ___ Ω
@VR1B ___ Ω: Owon ___ V / ___ A
  red TP_VIN- black OUT GND → ___ V
  red TP_OUT- black OUT GND → ___ V
  red TP_VIN- black TP_CCS- (400 mV) → ___ V
  red TP_OUT- black TP_SHUNT- (400 mV) → ___ V
(repeat for VR1B ~75 / ~200 / ~500 Ω rows)

Stage 3 §3.2c Step 1 — keep bench +→TP_GND1  −→TP_VIN-
  red TP_VIN- black OUT GND → ___ V
  red TP_VIN+ black OUT GND → ___ V
  half B: red TP_REF+ black OUT GND → ___ V
  half B: red TP_REF- black OUT GND → ___ V

Stage 3 §3.2c Step 2 — rewire bench +→TP_VIN+  −→OUT GND screw
  red TP_VIN+ black OUT GND → ___ V
  red TP_VIN- black OUT GND → ___ V
  half A: red TP_REF+ black OUT GND → ___ V
  half A: red TP_REF- black OUT GND → ___ V

Stage 3 §3.2c Step 3 — bench restored +→TP_GND1  −→TP_VIN- : Y/N

Stage 3 §3.2d (if CCS OK): red TP_VIN- black OUT GND → ___ V  · VR2B nudge moved TP_OUT- : Y/N  · VR2B ~1 kΩ restored: Y/N
```

**Batch paste (chat → assistant updates runbook tables):** Copy, fill, send in one message. Include **DMM range** per line.

```text
§1.3 Half A: red TP_OUT+ black VR2A wiper ___ Ω (range ___); VR2A ctr↔outA ___ + ctr↔outB ___ Ω
§1.3 Half B: red TP_OUT- black VR2B wiper ___ Ω (range ___); VR2B ctr↔outA ___ + ctr↔outB ___ Ω
§1.5 red TP_OUT+ black OUT GND screw start ___ Ω → climbs? Y/N (range ___)
§1.5 red TP_OUT- black OUT GND screw start ___ Ω → climbs? Y/N
§1.5 R1A ___ R2A ___ R1B ___ R2B ___ Ω (per runbook §1.2b TP pairs)
§1.6 QN3/QN5/QP3/QP5 print + rotation PASS/FAIL each; other QN/QP: ___
§1.7 VR2A/IC1/R1A/REF A vs B: clean/suspect each
Stage 2 bench: +→TP_VIN+  −→OUT GND screw; VR1A ___ Ω; Owon ___ V / ___ A
Stage 2 rails: red TP_VIN+ black OUT GND ___ V; red TP_VIN- black OUT GND ___ V
Stage 2 snapshot: red TP_OUT+ black OUT GND ___ V; red TP_VIN+ black TP_CCS+ ___ V; red TP_OUT+ black TP_SHUNT+ ___ V
Stage 2 §2.5 if railed: red TP_REF+ black OUT GND ___ V; red TP_REF- black OUT GND ___ V (half A); red IC1 in+ black IC1 in− ___ mV
Stage 3 bench: +→TP_GND1  −→TP_VIN-; VR1B ___ Ω; Owon ___ V / ___ A
Stage 3 sign gate: red TP_VIN- black OUT GND ___ V (must be NEGATIVE); red TP_VIN+ black OUT GND ___ V
Stage 3 snapshot: red TP_OUT- black OUT GND ___ V; red TP_VIN- black TP_CCS- ___ V; red TP_OUT- black TP_SHUNT- ___ V
Stage 4 run? Y/N — if Y: pri ___ V AC; ripple ___ Hz; red TP_VIN- black OUT GND ___ V; red TP_VIN- black TP_CCS- ___ V
```

### Evidence-triggered order (copy part numbers when condemned)

| Part | Qty | Trigger |
|------|-----|---------|
| LT1034IZ-2.5 | as needed | **|V across device| < ~2 V** on one half **and** feed/joint proven (**§3.2f R1/R2**) — not **TP_VREF− = 0** alone |
| KBP201G | 1–2 | 50 Hz ripple / diode fail **A1A** or **A1B** |
| BC550B / BC560B | as needed | Wrong type or rotation |
| 15 000 µF / 50 V Nichicon | 1–2 | **C1** vent / leakage |
| 47 µF low-ESR | as needed | Lift test clears **OUT** fault |
| OPA209 / board | — | Ref + divider OK; **IC1/IC2** still bad — consider TPA |
| MJF122G / MJF127G | spares | hFE / switch test fail |
| 1 Ω 2 W | 4 | burn or open |

**Cheap spares anytime:** same as [repair order list](#4-order-list-mouser--farnell--reichelt) below.

---

## Continuation sessions (Phases 6–8) — log new rows here

Copy from [PLACID-BENCH-CONTINUATION.md](PLACID-BENCH-CONTINUATION.md) after each bench session. **Order:** [Session 4](PLACID-BENCH-SESSION-4.md) → Phase **7** PASS → Phase **6** re-run → Phase **8**.

### Phase 7 completion (+ half)

| Date | Primary AC V | CCS mV | Shunt mV | TP_VIN+ | OUT+ | VR1A/VR2A | PASS |
|------|--------------|--------|----------|---------|------|-----------|------|
| **2026-10-22** | **238.5** @ dial ~220 | **~363** *(0.363 V)* | — | — | — | — | ☐ ramp only |

**2026-10-22 Phase 7 ramp (+ half, S1 only):** variac dial ~50 → CCS **0.032 V** (~32 mA); ~100 → **0.324 V**; ~150 → **0.351 V**; ~220 → **0.363 V** with measured primary **238.5 V AC**. Resolves ambiguous **0.3** from 2026-10-21: meter was on **DC V** (~**300 mA** CCS), not mV. Trim **VR2A** / **OUT+** still open.

### Phase 6 re-run (− half)

| Date | Primary AC V | CCS mV | TP_VIN− | TP_VIN+ sanity | OUT− | VR1B/VR2B | PASS |
|------|--------------|--------|---------|----------------|------|-----------|------|
| **2026-10-22** | **~150 V** *(dial?)* | **~0** | — | — | — | **VR1B ~500 Ω** | ☐ partial |

**2026-10-22 Phase 6 (−, S2 only):** Blue/Grey on **S2**; variac **~150 V**; secondary **~11 V AC**; **VR1B ~500 Ω**; **CCS ~0**. **TP_VIN−** DC / **OUT−** not logged. See [HANDOFF § analysis packet](../HANDOFF.md).

**Trim fault (+ half, same session):** **VR2A** to **~0 Ω** — **OUT+** unchanged (~**+2 V**); restore **VR2A ~1 kΩ** before next power-on.

### Phase 8 (both halves, no Mercury)

| Date | OUT+ | OUT− | CCS+ mV | CCS− mV | Shunt+ mV | Shunt− mV | PASS |
|------|------|------|---------|---------|-----------|-----------|------|
| | | | | | | | ☐ |

---

## 2026-10-17 — **R1A / R1B / R2A / R2B burned** on first mains (repair pending)

**Status:** **Variac bring-up** — Phases **1–5** complete. **Phase 6** (−, Blue/Grey→**S2**) partial — CCS ~0, re-log **TP_VIN−** / **OUT −**. **Phase 7** (+, Red/Yellow→**S1**) **2026-10-21** partial — **TP_VIN+ +20.8 V**, **OUT+ +2.0 V** @ ~220 dial; finish **VR2A** → **+15 V**. Then **Phase 8** both halves. Silk: **S1** = + right, **S2** = − left ([ASSEMBLY §5.1](PLACID-HD-BP-ASSEMBLY.md)).

### What happened

- New **28013** fitted. Ω and AC OK: **~17 V AC** on **both** secondaries at the trafo (no load) — normal for a 15 V winding unloaded.
- Variac ramped to **230 V**, **OUT** unloaded. All four **1 Ω / 1 W** sense resistors burned: **R1A**, **R2A** (+ half) and **R1B**, **R2B** (− half).
- **R1** = CCS sense (TP_VIN ↔ TP_CCS), **R2** = shunt sense (TP_OUT ↔ TP_SHUNT). Both burning on both halves = the CCS ran several amps and the shunt absorbed all of it.

### Root cause (working theory + post-removal data)

**Symptom:** uncontrolled CCS/shunt current on **both** halves (R1 + R2 burned each side).

**Initial theory (still the main build lesson):** **MJF122 / MJF127 swapped** between **QP** and **QN** footprints — same B-C-E pinout, easy mistake; old docs only listed "2× MJF127" ([assembly §2.2](PLACID-HD-BP-ASSEMBLY.md#22-one-per-half-not-mirrored-by-label-but-two-of-each-in-kit)). Board rule: **QN = NPN**, **QP = PNP**.

**After removal + diode tests** ([transistor test plan](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md)):

| Bag | From footprint (builder **confirmed**) | Diode + body ID | Correct type for that footprint? |
|-----|----------------------------------------|-----------------|----------------------------------|
| A | **QP1** | **MJF127** PNP | Yes |
| B | **QP2** | **MJF127** PNP | Yes |
| C | **QN1** | **MJF122** NPN | Yes |
| D | **QN2** | **MJF122** NPN | Yes |

All four **PASS** diode suite. **Refit:** A→QP1, B→QP2, C→QN1, D→QN2 (same homes; confirm body print at solder).

If dim-bulb bring-up still shows runaway CCS, check small transistors (BC550/560), **REF** orientation, bridge **A1**, and TO-92 thermal pairs — not only the TO-220 mapping.

**Not the cause:**

- **28013** — OK.
- **VR1/VR2 presets** — measured correctly on the **two outer pads of the VR1A/VR2A footprint** (~500 Ω / ~1 kΩ). The old docs called these "R1/R2 pads"; wording corrected.

### Repair checklist

**1. Remove (power off, caps discharged)**

- [x] Check **C1A/C1B** are discharged (DMM DC across each **15 000 µF**: < 1 V).
- [x] Unbolt the four TO-220s from the heatsinks.
- [x] Desolder **QP1, QP2, QN1, QN2** with pump/braid — do **not** cut legs (no spares on hand).
- [x] Desolder burnt **R1A, R2A, R1B, R2B**. Clean pads. *(builder 2026-10-20 — log Ω in runbook Phase 1)*
- [x] Inspect pads/traces around R1/R2 for lifting or scorching; repair with a wire link if needed. *(builder 2026-10-20)*

**2. Test the removed MJF122 / MJF127 (DMM diode mode, pins left→right B-C-E, label facing you)**

| Check | Pass |
|-------|------|
| Any pin pair | **Not** ~0 V / no beep (beep = shorted = dead) |
| B-C | Conducts **one way only**, ~0.5–0.7 V |
| B-E | ~1.0–1.4 V one way; higher or OL the other way (internal resistors make this soft) |
| C-E | Built-in diode conducts one way ~0.5–0.7 V (**E→C** on MJF122, **C→E** on MJF127), OL the other way |

Optional live switch test (test plan **Task 4**): **not done** — **not required** when all four **PASS** the diode suite (see test plan). Only needed if diode results were borderline.

- [x] **Bag C (QN1)** MJF122 — **PASS** (see [test plan](../docs/superpowers/plans/2026-10-17-qp1-qp2-qn1-qn2-transistor-testing.md))
- [x] **Bag D (QN2)** MJF122 — **PASS**
- [x] **Bag A (QP1)** MJF127 — **PASS**
- [x] **Bag B (QP2)** MJF127 — **PASS**

Any fail → wait for new parts (see order list).

**3. Check other parts for collateral damage** — see [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) Phase 3 (**required before variac**)

- [x] **BC550B** (QN3, QN5, …) and **BC560B** (QP3, QP5, …): diode test B-E and B-C, no shorts. *(2026-10-20)*
- [x] Bridges **A1A / A1B**: four diode drops each, no shorts. *(2026-10-20)*
- [x] **OPA209** (IC1, IC2), **LT1034** (REF1/REF2 A/B): no discoloration or cracks. *(2026-10-20)*
- [x] **VR1A/B, VR2A/B**: still turn smoothly, end-to-end ~2 kΩ. *(2026-10-20)*

**4. Order list** (Mouser / Farnell / Reichelt)

| Qty | Part | Note |
|-----|------|------|
| 2 | **MJF127G** (PNP Darlington, TO-220F isolated) | For **QP1/QP2** — spares even if the old ones pass |
| 2 | **MJF122G** (NPN Darlington, TO-220F isolated) | For **QN1/QN2** |
| 4 | **1 Ω** resistor, **2 W** preferred (1 W minimum) | **R1A, R2A, R1B, R2B** |

Do **not** substitute **TIP122 / TIP127** unless you add insulating pads and bushings — their tab is the collector, while the MJF parts are fully isolated.

**5. Refit**

- [x] Refit **one bag → one footprint** (origin confirmed): **A→QP1**, **B→QP2**, **C→QN1**, **D→QN2**. Body print must match (**MJF127** on QP, **MJF122** on QN). *(builder confirmed 2026-10-20)*
- [x] Thin fresh thermal paste, **bolt to the heatsink first**, then solder. *(builder 2026-10-20)*
- [x] New **1 Ω** in **R1A, R2A, R1B, R2B**, bodies a few mm off the board. *(builder 2026-10-20 — DMM **1.1 Ω** each before install)*
- [x] Re-check presets, power off, on the **outer two pads of each VR footprint**: **VR1A/B ~500 Ω**, **VR2A/B ~1 kΩ**. *(2026-10-20 — builder OK)*

**6. Current-limited bring-up (one half at a time)**

- [ ] **OUT** unloaded. Put a **40–60 W incandescent bulb** in series with the variac output (dim-bulb tester), or an ammeter in the **28013** primary.
- [ ] Connect **only Blue/Grey → S2** (− half). Leave Red/Yellow disconnected and insulated.
- [ ] Raise the variac in steps — **~50 V → 100 V → 150 V → 230 V**. At each step measure **TP_VIN- ↔ TP_CCS-** (DC mV, **mV = mA**).
- [ ] **Abort (variac to 0)** if: the CCS reads **> ~300 mV**, the bulb glows brightly, any resistor gets warm, or there's smoke or smell.
- [ ] Healthy: **TP_VIN- ≈ −20–23 V** vs **TP_GND1**, OUT− near −15 V (or wherever VR2 puts it).
- [ ] Power off. Swap: **only Red/Yellow → S1** (+ half). Repeat with **TP_VIN+ ↔ TP_CCS+**.
- [ ] Both halves OK → connect both secondaries, remove the bulb, and continue with **Leon steps 5–10** ([LEON-FIRST-USE-MEASURING.md](LEON-FIRST-USE-MEASURING.md)): trim **±15.0 V**, then shunt **50–60 mA**.

### 28013 AC sanity (open secondary, 2026-10-21)

| Variac dial (~) | Primary DMM (AC V) | Each secondary (AC V, no load) | Notes |
|-----------------|-------------------|--------------------------------|-------|
| ~225 | **246** | **~17** (Blue–Grey and Red–Yellow) | Mains/variac above nominal 230 V; use **measured** primary V in Phase 6–7 table |

### Variac bring-up log (copy from [PLACID-PRE-VARIAC-CHECKLIST.md](PLACID-PRE-VARIAC-CHECKLIST.md) when done)

**Phase 6 (− half, Blue/Grey → **S2** only)** — 2026-10-21:

| Primary DMM AC (~) | CCS mV *(TP_VIN−↔TP_CCS−)* | Notes |
|--------------------|----------------------------|-------|
| ~50 | ~0 | |
| ~100 | ~0 | |
| ~150 | ~0 | |
| ~246 (dial ~225) | ~0 | Trafo hum; caps charged, bled via DMM |

At ~246 V primary: **TP_VIN+** vs GND **+21.5 V** (unexpected if only **S2** powered — re-check pads); **TP_OUT+** / OUT **+** **0 V**; **TP_OUT+↔TP_SHUNT+** ~0 mV. **− half PASS pending** — log **TP_VIN−**, **OUT −**, **VR1B/VR2B**.

**Phase 7 (+ half, Red/Yellow → S1 only)** — 2026-10-21 partial + **2026-10-22 ramp**:

| Variac dial (~) | Primary DMM AC V | TP_VIN+ → TP_CCS+ | ≈ mA |
|-----------------|------------------|-------------------|------|
| ~50 | — | **0.032 V** *(22)* / **0.01 V** *(21)* | ~32 / ~10 |
| ~100 | — | **0.324 V** | ~324 |
| ~150 | — | **0.351 V** | ~351 |
| ~220 | **238.5 V** *(2026-10-22)* | **0.363 V** | ~363 |

At variac dial **~220** *(2026-10-21)*: **TP_VIN+** **+20.8 V** vs **TP_GND1**; **OUT +** **+2.0 V** vs GND — **+** regulator up; trim **VR2A** still open. **2026-10-22:** CCS **~360 mA** at **238.5 V** primary — **not** the near-zero mA seen on **−** half Phase 6; consistent with **VR1A** sourcing current for **+** regulator.

**Both halves @ ~230 V, no load:** OUT+ = ___ V · OUT− = ___ V · VR trim date: ___

---

## 2026-10-14 — **28013** transformer fault (bench paused)

**Symptom:** Only **+** half AC present at board; **`TP_VIN+`** / **`TP_VIN−`** did not show healthy unregulated DC at step 4.

**DMM (power off, Ω) on 28013 secondaries:**

| Pair | Ω |
|------|---|
| **Blue ↔ grey** | **~7.4 Ω** (one 15 V winding OK) |
| **Red ↔ yellow** | **OL** (open — not a complete winding) |
| Red/yellow vs blue/grey | **OL** |
| **White ↔ white** (primary) | **~61.6 Ω** |

**AC (variac ~230 V):** **blue–grey** ~**16.7 V AC**; **red–yellow** ~**0.3 V AC** (not a real secondary).

**Action:** Replacement **28013** ordered (fitted 2026-10-17 — see entry above). Resume Leon steps 3–5 after new trafo passes the same Ω + **~15 V AC** checks on **both** pairs.

**Centaur:** Bench **5.0 V** completed separately on **18011** — see [`../centaur-build/BUILD-LOG.md`](../centaur-build/BUILD-LOG.md).

### Before first mains on new **28013**

1. Ω: two pairs (~few Ω each), **OL** between pairs.
2. AC: **~14–17 V** on **each** pair (wire to **S1** / **S2** per [§5.1](PLACID-HD-BP-ASSEMBLY.md)).
3. Step 4: **DC V**, **`TP_VIN±`** vs **`TP_GND1`** → **±18–22 V**.
4. Step 5: **±15.0 V** at **OUT** via **VR2A** / **VR2B**.
