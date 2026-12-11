# Handoff — Twisted Pear Buffalo / Mercury DAC build

**Up:** [`README.md`](README.md) · **Main guide:** [`BUFFALO-MERCURY-BUILD.md`](BUFFALO-MERCURY-BUILD.md)

**Last updated:** 2026-11-08 (**Bench sequence:** Steps **1–5** + Placid **Leon 9–10** PASS · **Step 6** stack next)  
**Owner:** Jan Herman  
**Do not mix with:** Dynavox VR-70E II (`Dynavox_VR70E_2` is a separate tube-amp project only).

---

## Workspace for new chats

Open this folder as the Cursor project root:

```
C:\Users\JanHerman\Downloads\buffalo-mercury-build
```

---

## System (single chassis)

| Block | Part | Power |
|-------|------|--------|
| DAC | Buffalo III SE Pro, **ES9038PRO**, Trident SR ×3, AVCC SR | **VD** from Centaur |
| I/V | Mercury V1.1 | **±15 V** from Placid HD-BP |
| Digital PSU | **Centaur** Rev 1.0.0 | Amplimo **18011** (30 VA, 2×9 V), one 9 V winding |
| Analog PSU | **Placid HD-BP** V2.1 | Amplimo **28013** (50 VA, 2×15 V) |
| Input | **Coax S/PDIF** (default); optional **USB → I²S** — [§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial), [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) (Amanero / Hermes / Cronus; Pi / Volumio), [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) (Ian Canada); **cheap Pi streamer:** [Digipi+ PRO → coax](references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif) |
| DIP (as photographed) | **SW1:** 1–2 **ON**, 3–8 OFF → **S/PDIF**, **brickwall** filter · **SW2:** 3–4 **ON**, rest OFF — [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md#your-board--photographed-settings-2026-10-15) |

**Amplimo EU:** single **230 V** primary (two white leads). Secondaries: Black/Red and Orange/Yellow.

**Mercury R1/R2:** **60.4 Ω** for ES9038PRO (not 243/499 Ω).

**Voltage targets:** Centaur **5.0–5.10 V** (≤5.25 V; Trident inputs ≤5 V). Placid **±15.0 V**. Placid shunt **~50–60 mA** per rail at idle (Leon guide).

---

## Documentation map

| Path | Contents |
|------|----------|
| [`README.md`](README.md) | Index |
| [`BUFFALO-MERCURY-BUILD.md`](BUFFALO-MERCURY-BUILD.md) | Full system: wiring, transformers, bring-up §10 |
| [`placid-hd-bp-build/README.md`](placid-hd-bp-build/README.md) | Placid hub |
| [`placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md`](placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md) | Placid populate, A/B halves, bench test, §3.1 no terminal blocks |
| [`placid-hd-bp-build/MJF122-MJF127-PINOUT.md`](placid-hd-bp-build/MJF122-MJF127-PINOUT.md) | TO-220 B/C/E pinout + CCS/shunt role per designator (datasheet in `docs/`) |
| [`placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md`](placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) | Leon steps 1–10, mV = mA, ±15 V trim |
| [`centaur-build/README.md`](centaur-build/README.md) | Centaur hub |
| [`centaur-build/CENTAUR-ASSEMBLY.md`](centaur-build/CENTAUR-ASSEMBLY.md) | Centaur series 5 V, populate, bench test |
| [`centaur-build/BUILD-LOG.md`](centaur-build/BUILD-LOG.md) | Centaur bench results (5.00 V no-load, 2026-10-14) |
| [`placid-hd-bp-build/BUILD-LOG.md`](placid-hd-bp-build/BUILD-LOG.md) | Placid repair history + variac log |
| [`placid-hd-bp-build/PLACID-PRE-VARIAC-CHECKLIST.md`](placid-hd-bp-build/PLACID-PRE-VARIAC-CHECKLIST.md) | **Bench runbook:** collateral checks, dim-bulb, Leon trim (Phases 1–8) |
| [`placid-hd-bp-build/PLACID-FAULT-ANALYSIS.md`](placid-hd-bp-build/PLACID-FAULT-ANALYSIS.md) | **Active:** Burn mechanism, half A/B hypotheses, condemn criteria |
| [`placid-hd-bp-build/PLACID-BENCH-SESSION-4.md`](placid-hd-bp-build/PLACID-BENCH-SESSION-4.md) | Off-mains debug (Session 4 complete @ §3.2d) |
| [`placid-hd-bp-build/PLACID-BENCH-SESSION-5-VARIAC.md`](placid-hd-bp-build/PLACID-BENCH-SESSION-5-VARIAC.md) | **Done** (2026-11-05 Phase **8**) — historical variac log only |
| [`placid-hd-bp-build/PLACID-BENCH-CONTINUATION.md`](placid-hd-bp-build/PLACID-BENCH-CONTINUATION.md) | Variac probe tables (use with Session 5) |
| [`placid-hd-bp-build/PLACID-SESSION4-3.2e-OPERATOR.md`](placid-hd-bp-build/PLACID-SESSION4-3.2e-OPERATOR.md) | §3.2f operator card (**R0–R5**) |
| [`placid-hd-bp-build/PLACID-SESSION4-3.2f-BENCH-SHEET.md`](placid-hd-bp-build/PLACID-SESSION4-3.2f-BENCH-SHEET.md) | **At bench:** R1→§3.2d paste blocks + decision tables |
| [`buffalo-build/README.md`](buffalo-build/README.md) | Buffalo hub |
| [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md) | Buffalo prep, **DIP switches §8**, top **SPDIF** pads, Centaur **VD**, Stage B |
| [`mercury-build/README.md`](mercury-build/README.md) | Mercury hub |
| [`mercury-build/MERCURY-ASSEMBLY.md`](mercury-build/MERCURY-ASSEMBLY.md) | Mercury kit bags, **60.4 Ω**, hardware vs Placid paste bag |
| [`mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md`](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) | **AT BENCH:** Step **6** next — Steps **1–5** logged **2026-11-06** / **08** |
| [`mercury-build/MERCURY-STAGE-C-CHECKLIST.md`](mercury-build/MERCURY-STAGE-C-CHECKLIST.md) | **After Placid Phase 8:** wire ±15 V, stack, S/PDIF bring-up |
| [`mercury-build/MERCURY-STAGE-C-STEP4-CCS-TRIM.md`](mercury-build/MERCURY-STAGE-C-STEP4-CCS-TRIM.md) | **AT BENCH NOW:** dummy **220 Ω** loads → raise CCS → Mercury one ch → both (Leon 9–10) |
| [`docs/chatgpt-placid-mercury-summary-2026-11-08.pdf`](docs/chatgpt-placid-mercury-summary-2026-11-08.pdf) | Background PDF (not authoritative) — collapse + Ω table |
| [`mercury-build/photos/README.md`](mercury-build/photos/README.md) | Mercury PCB + passives + hardware `01`–`04` |
| [`buffalo-build/photos/README.md`](buffalo-build/photos/README.md) | Buffalo module photos (also in `photos/01`) |
| [`photos/README.md`](photos/README.md) | Kit photos `01`–`06`, `08`–`10` (no unrelated tube-amp images) |
| [`placid-hd-bp-build/photos/README.md`](placid-hd-bp-build/photos/README.md) | Placid kit + bare PCB |
| [`centaur-build/photos/README.md`](centaur-build/photos/README.md) | Centaur bare PCB + build progress |
| [`docs/`](docs/) | Leon Placid guide, Buffalo integration, Amplimo datasheets (if downloaded) |
| [`references/OFFICIAL-LINKS.md`](references/OFFICIAL-LINKS.md) | URLs; run `references/download-docs.ps1` when TPA site is up |
| [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md) | Buffalo **SW1/SW2**: coax vs USB, full firmware tables |
| [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) | Audiophonics-orderable USB stack (Amanero + BridgePi + FifoPi) |
| [`references/DEFERRED-USB-PI-ASSEMBLY-PLAN.md`](references/DEFERRED-USB-PI-ASSEMBLY-PLAN.md) | **Deferred** — USB build checklist; **two-chassis trafo map:** [`USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path`](references/USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path) |
| [`references/FIFOPI-Q3-PI3B-BUFFALO.md`](references/FIFOPI-Q3-PI3B-BUFFALO.md) | **Planned streamer** — Pi 3B + FifoPi Q3 (GPIO), U.FL to Buffalo, LT1075 dirty + J5 clean; manual: [`docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf`](docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf) |

**No public PDF found:** Mercury V1.1 manual, Centaur manual.

**Cursor plan files (do not edit):** `c:\Users\JanHerman\.cursor\plans\tpa_buffalo_mercury_dac_e521605d.plan.md` · USB (deferred): `usb_pi_dac_assembly_a36ba94a.plan.md`

---

## Accessory / misc bags (Buffalo — not Placid parts)

See **§2.3** in `BUFFALO-MERCURY-BUILD.md` and **§3.1** in Placid assembly guide.

- **`10-accessory-bag`:** pot + ADC cable, Trident heatsinks, thermal tape, **one** 4-pos green terminal, **732 Ω R2 fixed** (verify label → usually **Centaur 5 V**, not Mercury R1/R2), paired resistors (optional fixed VR2).
- **`06-buffalo-misc-bag`:** pot, wire, green terminal, headers — **reserve for Buffalo** (VD/DIN).
- Placid kit bag: **no** AC/OUT screw blocks; bench wire to **S1/S2** and **OUT** or buy 5.08 mm PCB terminals.
- Centaur: **two** 2-pin green blocks expected (AC + DC); in-progress photo shows **one** fitted — second from Centaur kit or wire pads.

---

## Recommended build order (from main guide §3)

1. **Placid HD-BP** — populate → bench **±15 V** (no Mercury load)  
2. **Centaur** — populate → bench **5 V** (no Buffalo load)  
3. **Mercury** — through-hole (no dedicated PDF; forum + integration guide)  
4. **Buffalo** — [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md): heatsinks, **VD**, stack headers, LEDs, coax  
5. Chassis, DC wiring, stack, S/PDIF, staged power-up  

---

## System bench snapshot (2026-11-08)

**Runbooks:** [`BENCH-SEQUENCE-AFTER-PHASE-8.md`](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) · [`MERCURY-STAGE-C-CHECKLIST.md`](mercury-build/MERCURY-STAGE-C-CHECKLIST.md) · CCS trim history: [`MERCURY-STAGE-C-STEP4-CCS-TRIM.md`](mercury-build/MERCURY-STAGE-C-STEP4-CCS-TRIM.md)  
**Logs:** [`mercury-build/BUILD-LOG.md`](mercury-build/BUILD-LOG.md) · [`placid-hd-bp-build/BUILD-LOG.md`](placid-hd-bp-build/BUILD-LOG.md) · [`centaur-build/BUILD-LOG.md`](centaur-build/BUILD-LOG.md)

**Next bench action:** [BENCH-SEQUENCE Step 6](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) — stack Buffalo on Mercury, **Placid + Centaur** on, recheck **±15 V** / **VD** / Placid shunt. Then **S/PDIF** → Stage C audio ([checklist](mercury-build/MERCURY-STAGE-C-CHECKLIST.md)).

### Bench sequence progress (no S/PDIF yet)

| Step | Status | Notes |
|------|--------|--------|
| **1** GND star | ☑ **2026-11-06** | |
| **2** DIP (coax) | ☑ **2026-11-06** | SW1 per [DIP doc](references/BUFFALO-DIP-SWITCHES.md) |
| **3** Placid ±15 no load | ☑ **2026-11-06** | Phase **8** baseline **2026-11-05** |
| **4** Mercury ±15 + CCS trim | ☑ **2026-11-08** | Collapse @ **65 mA** CCS → **direct commission:** **220 mA** CCS, **55 mV** shunt, both **PWR** |
| **5** Buffalo **VD** only | ☑ **2026-11-08** | All well; Trident **barely warm**; **LOCK** N/A |
| **6** Stack + both PSUs | ☐ | |
| **S/PDIF / audio** | ☐ | Stage C |

### Placid under Mercury load (2026-11-08)

- **No-load Phase 8:** **±15 V**, shunt **~50 mV**, CCS **~65 mA** — Mercury first connect collapsed (**+2.79 / −0.49 V**).
- **After VR1 trim (both Mercury on):** **CCS 220 mA**, **shunt 55 mV** each half — **Leon 9–10** satisfied for analog idle.
- **VR1 trim on this board:** **higher Ω on VR1A/B → higher CCS** (L1 dummy **270 Ω** used in runbook).
- **Permanent −B jumper:** **QN3 collector → QP1 base** — do not remove.

**2026-11-04 fix (still applies):**
- **REF1B works:** **2.51 V** across **p2–p3** (A: **2.50 V**). Pin numbering corrected: **p2 = 2.5 V cathode · p3 = anode · p1 = 7 V** (photo [`lt1034-z-package.png`](placid-hd-bp-build/photos/lt1034-z-package.png)). The old R3 "**0.12 V** across p1–p3" used the wrong pins and is **void**.
- **REF1 pin→VIN Ω "inversion" A vs B is the correct mirror** (anode on VIN− for −B; cathode side on VIN+ for +A). Orientation was never the fault; assembly photos confirm silk match.
- **R5B / R3B / R6B values OK** (R5B **1.99 kΩ**). **R5 bias matches:** drop **1.85 V** on B vs **1.82 V** on A (~0.9 mA). R5's far end sits **0.66 V** (B) / **0.68 V** (A) from its rail, so the driver transistor (B: **QN3/QN5**) is **on**.
- **TP_VREF− = 0** was a symptom while **OUT−** was at 0 V — **resolved @ §3.2d PASS** (**−2.49 V**).
- **Root cause (2026-11-04):** open **QN3 collector → QP1 base** (**17.2 MΩ**); **repair:** insulated wire jumper (**0.3 Ω**).
- Earlier (2026-10-29): **QN4** NPN OK in-circuit · **QP2/QN2 mid→VIN ~0.48/0.46 Ω** (no short) · **VR1B** OK · all four **LT1034** good.

**§3.2e (still true):** **All four LT1034 proven good** (borrow + **old REF*B @ REF*A** → **Stage 2 PASS**). **Do not** use pin **1 ~2.5 V** or **TP_VREF− = +2.5 V** as pass — **TP_VREF−** expects **~−2.5 V** on **−** inj.

**Hardware ref config:** User may have **old REF*B** on **REF*A** — confirm before bench. Optional **2× LT1034** shop order = **spares only**.

**Session 4 logged (2026-10-27/28):**

| Stage | Result |
|-------|--------|
| **0** | **C1** **0.002 V**; **VR1A/B 505/504 Ω**, **VR2A/B 1007/1008 Ω** |
| **1.1** | **28013** harness **PASS** (R–Y/B–G **1.2 Ω**, pri **51.1 Ω**, cross **OL**) |
| **1.2** | TO-220 **PASS** — **QN1/QN2 · MJF122 @ C1A (+)**; **QP1/QP2 · MJF127 @ C1B (−)** (re-solder **2026-10-28**) |
| **1.2b** | **R1–R2** **1.1 Ω** each; **QN1/QP1 shunt**, **QN2/QP2 CCS** per Ω topology |
| **1.3** | **OUT± ↔ VR2 wiper 2.97 kΩ**; wiper health **PASS** (sums **≈1007/1008 Ω** E–E) |
| **1.5** | **OUT+↔GND** & **OUT−↔GND** **2.97 kΩ** — **PASS** (no **~5 Ω** stuck load) |
| **1.6** | Pairs **PASS**; **QN4/QP4** were **550↔560 swapped** → **swap DONE** (**BC550B→QN4**, **BC560B→QP4**) |
| **1.7** | Loupe **OK** / clean (2026-10-28) — **Stage 1 gate PASS** |
| **2** | **PASS** @ **VIN+ 20 V** (original **A** refs): **OUT+ 7.43 V**, CCS **48 mA**; **recheck 2026-10-29** with **old REF*B @ REF*A**: **OUT+ 7.45 V**, **TP_REF+ 2.499 V**, CCS **50 mA** |
| **3** | **§3.2d PASS** (2026-11-04): **OUT− −7.41 V**, **CCS 42 mA**, **TP_VREF− −2.49 V**; fix **QN3→QP1** jumper |
| **4–5** | Not done |

**Reference probes (silk):** **TP_VREF+** / **TP_VREF−** (rail-named). Under **+** inj: **TP_VREF+ ~+2.5 V**, **TP_VREF− ~0**. Under **−** inj: **TP_VREF− ~−2.5 V**, **TP_VREF+ ~0**. Judge **across** each LT1034 (cathode→anode), **not** pin **1** vs GND (**A @ PASS:** pin **1** **17 V** / **0.2 V**). **REF*B:** **− B** silk + **§3.2f R1** pin map — not blind copy of **A** flat.

**Bench CCS trim (this board):** **higher VR1A/B Ω → higher CCS** (Leon **~500 Ω** preset on **outer pads** = high CCS starting point; you trimmed **~69/75 Ω** no-load → **~186/193 Ω** at **L1 PASS** → higher still at **220 mA** CCS with Mercury).

**TO-92 rule:** **QN** = **BC550B** only · **QP** = **BC560B** only. **QN4/QP4** corrected 2026-10-28. **QN3+QN5** / **QP3+QP5** types OK.

**TO-220 silk:** [`photos/04-pcb-top-unpopulated.jpg`](placid-hd-bp-build/photos/04-pcb-top-unpopulated.jpg) — **+ A / C1A:** **QN1+QN2 · 122** · **− B / C1B:** **QP1+QP2 · 127**.

**Setup:** **28013** off board for bench Stages **2–3**; **18011** → Centaur only; **OUT** unloaded. Abort: [checklist abort card](placid-hd-bp-build/PLACID-PRE-VARIAC-CHECKLIST.md) (not fixed **300 mV** during trim).

### S1 / S2 (PCB silk — not inverted)

| Pads | Half | Wires | Trimmers |
|------|------|-------|----------|
| **S1** (right, **C1A**) | **+** | **Red + Yellow** | **VR1A** / **VR2A** |
| **S2** (left, **C1B**) | **−** | **Blue + Grey** | **VR1B** / **VR2B** |

### Phase status

| Phase | Wiring | Result (logged) | Next |
|-------|--------|-----------------|------|
| **6** (−) | Blue/Grey → **S2** only | Variac **CCS ~0** pre-fix; **bench §3.2d PASS** 2026-11-04 | **Phase 6** after **Phase 7** per continuation runbook |
| **7** (+) | Red/Yellow → **S1** only | **Stage 2 bench PASS** | **Phase 7** first — trim **OUT+ → +15 V**, manage **VR1A** CCS |
| **8** | Both S1 + S2 | **PASS 2026-11-05** — **±15 V**, shunt **50 mV** each half (no load) | **Under Mercury load trim** **2026-11-08** ([BUILD-LOG](mercury-build/BUILD-LOG.md)) |

**DMM:** **Black (COM)** → **OUT GND** centre screw (default when bench **+** uses **TP_GND1**) or **TP_GND1** if free. **Red** → signal. **CCS/shunt:** **red** on **TP_VIN±** or **TP_OUT±**, **black** on matching **TP_CCS±** / **TP_SHUNT±** (not ground). Half **B** sign gate: **red TP_VIN−**, **black OUT GND** → display **negative** (~**−20 V**).

**Bench injection wires:**

| Stage | Bench **+** | Bench **−** |
|-------|-------------|-------------|
| **2** (+ A) | **TP_VIN+** | **OUT GND** screw *(or **TP_GND1**)* |
| **3** (− B) | **TP_GND1** or **OUT GND** screw | **TP_VIN-** |

---

## Physical build status (documentation vs hardware)

| Module | Docs | Hardware (user) |
|--------|------|-----------------|
| Placid HD-BP | Phase **8** + **Leon 9–10** under Mercury **2026-11-08** | **±15 V** with Mercury; **CCS 220 mA**, shunt **55 mV**; variac bring-up **complete** |
| Centaur | [`centaur-build/BUILD-LOG.md`](centaur-build/BUILD-LOG.md) | **5.00 V** no-load **2026-10-14**; Buffalo **VD** exercised **2026-11-08** (Step **5**) |
| Mercury | [`mercury-build/BUILD-LOG.md`](mercury-build/BUILD-LOG.md) | **±15** at **PWR** **2026-11-08**; **stack + S/PDIF** open |
| Buffalo | [`buffalo-build/BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md) | **Stage B** Step **5** **2026-11-08**; stack **Step 6** open; heatsinks/LEDs/coax as per assembly guide |
| Chassis / mains | Main guide §5, §8–10 | Not done |

---

## Open / verify on bench

- [x] **Placid repair — removal + diode test** (2026-10-17): four TO-220s **PASS**; see [`BUILD-LOG`](placid-hd-bp-build/BUILD-LOG.md).
- [x] **R1/R2 ×4** (DMM **1.1 Ω** each) + **TO-220 refit** A→QP1…D→QN2 (2026-10-20).
- [x] **Placid Phases 3–5** (collateral, VR presets, 18011→Centaur only) — 2026-10-20.
- [x] **Placid Session 4 Stage 3** — **§3.2d PASS** 2026-11-04 (**CCS 42 mA**, **OUT− −7.41 V**); fix **QN3 C→QP1 B** jumper — [BUILD-LOG §3.2f](placid-hd-bp-build/BUILD-LOG.md).
- [ ] **Placid parts (optional):** **2× LT1034IZ-2.5** @ shop — **spares** / restore both halves after debug moves (**not** required to fix **B**).
- [x] **Placid QN4/QP4** — **BC550B → QN4**, **BC560B → QP4** (2026-10-28).
- [x] **Placid Phase 6 − PASS** — **2026-11-05:** **OUT− −15.0 V** @ **240.5 V AC** primary, **CCS ~39 mV**, post **QN3→QP1** fix.
- [x] **Placid Phase 7 + PASS** — **2026-11-05:** **OUT+ 15.0 V** @ **238.5 V AC** primary, **VR1A ~69 Ω**, **CCS ~41–50 mV** (not Oct **~360 mA** plateau).
- [x] **Placid Phase 8** — **2026-11-05:** both halves **±15 V**, shunt **50 mV**, **VR1A/B** trim only (**no load**).
- [x] **Placid Leon 9–10 under Mercury load** — **2026-11-08:** **CCS 220 mA**, shunt **55 mV** each half with Mercury on **PWR** (direct commission PASS).
- [ ] **Order (optional spares):** 2× MJF127G, 2× MJF122G if you want stock beyond the refitted parts.
- [ ] **732 Ω** fixed R2: read full label; trim **Centaur** to 5 V before substituting. *(No-load trim **done** at **5.00 V** — optional load test + fixed R2 still open.)*
- [ ] Centaur optional **10 Ω** dummy load test.
- [x] Buffalo **VD** staged bring-up — Step **5** **2026-11-08** ([`mercury-build/BUILD-LOG.md`](mercury-build/BUILD-LOG.md)).
- [x] New **28013**: Ω + dual AC OK (**~17 V AC** each pair, no load) — 2026-10-17.
- [ ] Re-fetch TPA PDFs if `docs/` missing or tiny error files (`download-docs.ps1`).
- [x] Mercury through-hole populate (**2026-10-14**); **±15** under Placid **2026-11-08**.
- [ ] Re-check Placid shunt after **Step 6** stack + **VD** (idle may shift).
- [ ] Buffalo **Trident heatsinks** (×3): missing from kit? → `buffalo-build/BUFFALO-ASSEMBLY.md` §4.3; contact TPA or stick-on substitutes before long run times.

---

## Placid repair history (resolved)

**Full write-up:** [`PLACID-FAULT-ANALYSIS.md`](placid-hd-bp-build/PLACID-FAULT-ANALYSIS.md) — burn / MJF swap, **QN3→QP1** jumper (**2026-11-04**), variac Phases **6–8** **2026-11-05**. **Current ops:** maintain **±15 V** and **50–60 mV** shunt under load; see [`MERCURY-STAGE-C-STEP4-CCS-TRIM.md`](mercury-build/MERCURY-STAGE-C-STEP4-CCS-TRIM.md) if rails collapse again.

---

## Prior chat transcript (optional context)

`C:\Users\JanHerman\.cursor\projects\c-Users-JanHerman-Downloads-Dynavox-VR70E-2\agent-transcripts\51c05de0-e88f-437f-b8ec-0c697c931051\51c05de0-e88f-437f-b8ec-0c697c931051.jsonl`  
*(Transcript may be tied to old workspace name; content is this DAC build.)*

---

## Copy into a new Cursor chat

Paste the block below as the **first message**. Project root: `C:\Users\JanHerman\Downloads\buffalo-mercury-build`.

```
Workspace: C:\Users\JanHerman\Downloads\buffalo-mercury-build

Read first:
1. HANDOFF.md  (bench snapshot 2026-11-08)
2. mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md  ← AT BENCH: Step 6
3. mercury-build/BUILD-LOG.md
4. mercury-build/MERCURY-STAGE-C-CHECKLIST.md  (after Step 6 + S/PDIF)

PROJECT
Buffalo III SE Pro + Mercury V1.1; Centaur 5 V (18011); Placid ±15 V (28013).
Placid: Phase 8 done; under Mercury load CCS 220 mA, shunt 55 mV (2026-11-08).
Mercury R1/R2 = 60.4 Ω. Permanent jumper QN3 C → QP1 B (− B).
Bench: Steps 1–5 PASS (GND, DIP, Placid, Mercury ±15, Buffalo VD). Step 6 stack next.
VR1: higher Ω → higher CCS on this board.

ASK THE ASSISTANT TO
• Log Step 6 / Stage C paste blocks; keep HANDOFF + BUILD-LOG in sync.
• Do not edit Cursor plan files.
```
