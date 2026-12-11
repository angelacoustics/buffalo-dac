# Pi 3B + FifoPi Q3 → Buffalo III SE Pro (GPIO + U.FL)

**Up:** [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) · [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md) (Amanero + Q7 path) · [`DEFERRED-USB-PI-ASSEMBLY-PLAN.md`](DEFERRED-USB-PI-ASSEMBLY-PLAN.md)  
**Streamer PSU:** [`../diagrams/pi3-linear-psu.html`](../diagrams/pi3-linear-psu.html) · [LT1075 buck](#dirty-side-power-9v-trafo--lt1075) below  
**Pi housing:** [`../publish/pi-streamer.md`](../publish/pi-streamer.md)

**Saved:** 2026-11-24 — Jan’s planned path: **FifoPi Q3** on **Raspberry Pi 3B**, **Twisted Pear Buffalo III SE Pro** on serial I²S, custom **9 V / 4.4 A** transformer with **LT1075** on the **dirty** domain.

### Ian Canada manuals (local)

| Document | File |
|----------|------|
| **FifoPi Q3 Ultimate** user guide **v3.2** (Sep 2020) | [`../docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf`](../docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf) |
| FifoPi Q3 / Q7 / FifoPiMa comparison | [`../docs/IanCanada-FifoPi-Comparison.pdf`](../docs/IanCanada-FifoPi-Comparison.pdf) |
| Searchable extract (for Cursor / grep) | [`../docs/_extract/FifoPiQ3.txt`](../docs/_extract/FifoPiQ3.txt) |
| Upstream PDFs | [IanCanada DocumentDownload — FifoPiQ3](https://github.com/iancanada/DocumentDownload/tree/master/FifoPi/FifoPiQ3) |

The sections below quote and apply that manual to **Pi 3B → Q3 → Buffalo III SE Pro (ES9038PRO)**.

---

## UTS vs GPIO (read this first)

**UTS** (Ian Canada Universal Transport Standard) is a **coaxial/ribbon interconnect between Ian Canada boards** (e.g. ReceiverPi / StationPi **→** FifoPi Q7). It is **not** a native link from a bare **Raspberry Pi** to a FifoPi.

| Hardware | Pi ↔ FifoPi link | FifoPi → Buffalo |
|----------|------------------|------------------|
| **Pi 3B + FifoPi Q3** | **40-pin GPIO** (stack or short ribbon) | **U.FL** coax pigtails → **DCK / D1 / D2 / GND** |
| Pi 5 + Q7 + ReceiverPi | USB → ReceiverPi, then **UTS/U.FL** to Q7 | U.FL (J8–J10 on Q7) |
| Pi 3B + Q3 + separation | GPIO **ribbon** ≤10–15 cm, or USB bridge + **#21B** + U.FL | Same U.FL to Buffalo |

For **Q3 + Pi 3B**, treat **GPIO as the correct “Pi side” connection** — not UTS. U.FL is only on the **isolated output** side toward the DAC.

Compared with **FifoPi Q7 III** (see comparison PDF): Q3 is **SYNC mode**, **768 kHz PCM**, **DSD1024**, built-in **isolator**, **no Linux FifoPi driver** (transparent to the Pi). Q3 supports **ReceiverPi / USB** paths on other builds, but **not UTS** on the Pi header. **MonitorPi** can plug into Q3’s **non-isolated GPIO (J2)** for display only — **no** full control function (unlike Q7).

---

## Ian Canada quick-start — Pi 3B stack (manual §E)

| Step | Action |
|------|--------|
| 1 | Mount **FifoPi Q3** on the **Raspberry Pi** 40-pin header (**11 mm** standoffs — same family as Q7; see manual layout §D). |
| 2 | **Do not** stack a DAC HAT on top for this build — run **U.FL** outputs to the **external** Buffalo. |
| 3 | Flash **microSD** with Volumio / moOde (or other player). |
| 4 | Connect **3.3 V DC** to **J5** (clean, isolated side) — LiFePO4 / ultracap preferred per Ian Canada. |
| 5 | Power **5 V** at **J3** (GPIO back-feed, **recommended** by Ian) **or** Pi **micro-USB** — **never both at once**. |
| 6 | Configure Pi **I²S** out; wire U.FL to Buffalo; set Buffalo **SW1** for serial. |
| 7 | Allow **XO warm-up** (minutes to tens of minutes) before critical listening tests (manual §J). |

---

## Architecture (two chassis)

FifoPi **reclocking and isolation live with the Pi**; the DAC box keeps Centaur, Placid, Buffalo, and Mercury only.

```mermaid
flowchart LR
  subgraph streamer [Streamer chassis]
    TR[9V AC trafo 4.4A]
    BUCK[LT1075 5V dirty]
    CLN[3.3V clean J5]
  Pi[Pi 3B Volumio moOde]
    Q3[FifoPi Q3 on GPIO]
    TR --> BUCK --> J3[Q3 J3 powers Pi]
    TR --> CLN --> J5[Q3 J5]
    Pi --- Q3
  end
  subgraph dac [DAC chassis]
    Cen[Centaur]
    B[Buffalo III SE Pro]
    M[Mercury]
    Cen --> B --- M
  end
  Q3 -->|U.FL SCK LRCK SD GND| B
```

| Cable between boxes | Signals |
|---------------------|---------|
| **3× U.FL → tinned pigtails** (≤10–15 cm) | SCK → **DCK**, LRCK → **D1**, SD → **D2** |
| Coax **shields** | **GND** at Buffalo (same pad cluster as serial inputs) |
| **MCLK** from Q3 | **Leave open** — Buffalo uses on-board **100 MHz** Crystek (async ES9038) |

Do **not** share a ground or regulator between **J5 (clean)** and **J3 / Pi (dirty)** — that defeats Q3 galvanic isolation.

---

## Mechanical — Pi 3B + Q3

1. **Stack** FifoPi Q3 on the Pi **40-pin GPIO** with **11–13 mm** standoffs (Ian Canada / Audiophonics HAT height).
2. **Alternative:** Short **40-pin GPIO ribbon** (≤10–15 cm) if the Pi and Q3 must sit apart inside the streamer chassis — keep the ribbon away from the toroid and the LT1075 switcher.
3. **No MCLK** from Pi to Q3 input — Q3 generates **MCLK on the isolated side**; you do not wire Pi MCLK for this stack.

### 40-pin GPIO map (manual §F — connector **J1** / Pi side)

Audio **into** the FifoPi (from Pi → Q3 FPGA) uses these **J1** pins when not using the full stacked header:

| J1 pin | Function on Q3 input (from Pi) | Pi 3B pin | BCM |
|--------|--------------------------------|-----------|-----|
| 12 | **SCK** in | 12 | GPIO 18 |
| 35 | **LRCK** in | 35 | GPIO 19 |
| 40 | **SD/D2** in | 40 | GPIO 21 |
| GND pins | GND | 6, 9, 14, … | GND |

**J2** (non-isolated GPIO, topside): optional **MonitorPi** or other **controller** — not needed for Buffalo + Volumio. **J7** (isolated GPIO): for a **DAC HAT** stacked above Q3 — **unused** when Buffalo is external via U.FL.

All Ian Canada I/O is **LVTTL 3.3 V** (manual Note 1). The Q3 **FIFO is slave** to its **socket XOs** (manual §B); the Pi remains the **I²S source** into the isolator.

---

## Connectors on the Q3 (manual §F) — this build

| Connector | Manual spec | This Buffalo build |
|-----------|-------------|-------------------|
| **J5** | **3.3 V DC**, **≥200 mA** min; ~**100 mA** avg with 45.1584 / 49.152 MHz XOs; more with OCXO / high-frequency clocks | **Streamer** clean supply only; fast start; **no** LT1075 |
| **J3** | **5 V DC**, **≥2 A**; powers Pi via GPIO; **correct polarity**; **do not** use if Pi already fed via micro-USB | **LT1075** buck (or linear 5 V) in streamer |
| **J8** | **SCK** U.FL out (PCM + DSD) | → Buffalo **DCK** |
| **J9** | **LRCK** (PCM) or **D1** (DSD) | → Buffalo **D1** |
| **J10** | **SD** (PCM) or **D2** (DSD) | → Buffalo **D2** |
| **J6, J11** | **MCLK** U.FL (sync DAC) | **Open** — ES9038PRO runs async with on-board **100 MHz** |
| MUTE / DSD_EN | Optional isolated signals | **Open** unless you wire Buffalo DSD/mute scheme later |
| **J12/J13** | Optional **external XO** U.FL in (sockets U7/U13 removed) | Stock XOs unless you mod |

---

## FifoPi Q3 → Buffalo III SE Pro

| Q3 U.FL (isolated output) | Buffalo pad | Notes |
|---------------------------|-------------|--------|
| **SCK** (centre) | **DCK** | Bit clock |
| **LRCK** (centre) | **D1** | Word clock |
| **SD** (centre) | **D2** | Serial data (PCM I²S / DSD per Q3 mode) |
| Coax **shield** each | **GND** | Star at Buffalo digital ground cluster |
| **MCLK** U.FL | *(open)* | First bring-up |

**Buffalo DIP:** **SW1-1 OFF** (serial I²S). Set **SW1-2 / SW1-3** for I²S format per [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md). Coax **SPDIF** may stay wired; drive **one** source at a time.

**Async serial (recommended first bring-up):** Buffalo keeps its **Crystek 100 MHz**; FifoPi reclocked **BCK/LRCK/DATA** into **DCK/D1/D2** is the normal Twisted Pear + Ian Canada path. Manual §B notes Q3 also supports **sync** DACs if you later connect **MCLK** — optional experiment only.

### Q3 bottom jumper **S1** (manual §G) — ES9038PRO

| S1 position | Default | **Buffalo III SE Pro (ES9038PRO)** |
|-------------|---------|-------------------------------------|
| **1 — DoP decode** | OFF = FifoPi **decodes** DoP → DSD | **ON** = disable FifoPi DoP decoder; pass DoP as PCM so **ES9038’s internal DoP** can be used (manual Switch 1 note, ES9038Q2M class) |
| **2 — 16→32 bit** | OFF = keep input bit depth | Leave **OFF** unless you must force 16-bit PCM widening (9038 accepts 32-bit I²S; do not duplicate conversion in Volumio **and** S1-2) |

If you play **native DSD** from the Pi (not DoP), revisit **S1-1** against your player’s output mode and Buffalo DSD / filter settings.

### Pi software (manual §B: **no FifoPi driver**)

| Setting | Value |
|---------|--------|
| I²S device | **Generic I2S** or **HiFiBerry DAC+ Pro** (Audiophonics / Ian Canada community presets) |
| Resampling / volume | **Off** / **None** — bit-perfect into Q3 |
| DSD | **DoP** or native per player; coordinate with **S1-1** above |
| Driver | Q3 is **transparent** — no Ian Canada kernel module |

### Status LEDs (manual §H) — streamer bench

| LED | Meaning when lit |
|-----|------------------|
| **D1 LOCK** | FifoPi locked to incoming stream |
| **D2 EMPTY** | FIFO empty (fault / no input) |
| **D5–D7** | Input format: PCM / DSD / DoP (DoP → converted when S1-1 OFF) |
| **D3–D4** | Output format: PCM / DSD |
| **D8–D9** | **XO2** / **XO1** selected as MCLK source |

Use **D1 LOCK** plus Buffalo **LOCK** LED before chasing DSD or high PCM rates.

### Clocks **XO1 (U13)** and **XO2 (U7)** (manual §I)

Install at least **one** 3.3 V oscillator in the **44.1 kHz family** (e.g. **45.1584 MHz**) and/or **48 kHz family** (e.g. **49.1520 MHz**). Two XOs must come from **different frequency groups** (manual Clock Note 1). Stock supplied XOs are for **functional test**; Ian Canada recommends **low-phase-noise** upgrades (e.g. Crystek CCHD-957 class) for serious listening.

| PCM rate family | Example XO frequencies (MHz) |
|-----------------|------------------------------|
| 44.1× (to 705.6 kHz / DSD1024) | 5.6448, 11.2896, 22.5792, **45.1584**, 90.3168 |
| 48× (to 768 kHz / DSD1024) | 6.144, 12.288, 24.576, **49.1520**, 98.3040 |

Allow **warm-up** after power-on before judging sound or jitter (manual §J).

---

## Power domains

Galvanic isolation on the Q3 splits **dirty** (Pi + FPGA input side) from **clean** (XO + reclocker + U.FL outputs).

### Dirty side — 9 V trafo + LT1075 → **J3** (and Pi)

Diagram: [`../diagrams/pi3-lt1075.html`](../diagrams/pi3-lt1075.html) · [SVG](../diagrams/pi3-lt1075.svg)

```mermaid
flowchart LR
  TX[9V AC 4.4A] --> BR[Schottky bridge]
  BR --> C1[10 to 22 mF about 12V]
  C1 --> REG[LT1075 5V buck]
  REG --> LC[10 to 22 uH plus 470 to 1000 uF]
  LC --> F2[F2 T3.15A]
  F2 --> J3[Q3 J3]
  J3 --> Pi[Pi 3B GPIO]
```

Your **9 V AC / 4.4 A** (~40 VA) transformer is appropriate for **domain A** only:

| Stage | Guidance |
|-------|----------|
| Rectifier | Full-wave bridge, Schottky diodes (e.g. SB560 class), **10 000–22 000 µF** reservoir on ~**12 V DC** |
| **LT1075** | Configure as **5 V buck** (not linear). Expect **~1.5–2.5 A** with Pi 3B + Q3 input stage — much less heat than a linear 12 V → 5 V drop. |
| Output filter | **LC** post-filter (e.g. **10–22 µH** + low-ESR **470 µF–1000 µF**) to tame switching ripple before **J3** |
| Delivery | **Fuse** the 5 V feed (e.g. **T3.15 A** slow-blow). **J3** on Q3 back-powers the Pi through GPIO **or** use Pi **micro-USB** from the same filtered 5 V branch — **pick one** primary feed; avoid conflicting supplies. |

**Polarity:** Double-check **J3** pinout in the Q3 manual before first power-on. Ian Canada warns about Pi back-power polarity.

**Do not** feed **J5** from the LT1075 — switching noise on the clean clock domain defeats the purpose of the Q3.

### Clean side — **J5** only (3.3 V)

| Item | Manual (§F / §J) | This build |
|------|------------------|------------|
| **J5** | **3.3 V DC**, **≥200 mA** capability; ~**100 mA** typical with 45/49 MHz XOs; ultracap / LiFePO4 **direct** to J5; Q3 v3.2 removed clean-side LDOs — **no jumper** needed on Q3 for battery feed | Separate **linear** or battery in streamer; **fast** rise time (soft-start LDOs can miss FifoPi init — same warning as Q7 manual) |
| **J3** | **5 V**, **≥2 A**; Ian recommends GPIO feed to reduce Pi supply noise vs micro-USB alone | **LT1075** buck + LC filter, or Option A/B linear from [`pi-streamer.md`](../publish/pi-streamer.md) |

The **DAC chassis** **18011** Orange/Yellow spare (→ 3.3 V for Q7 **J5** in the [two-box Amanero plan](USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path)) is **not** used when **J5 is powered in the streamer box**. In the DAC, keep that winding on Centaur-only use or a dedicated **Buffalo-only** plan — **do not** remote-power J5 from the DAC box through a long cable unless you have verified drop and noise.

### DAC chassis (unchanged)

| Rail | Source |
|------|--------|
| Buffalo **VD** | **18011** → **Centaur** (~5.0–5.10 V) |
| Mercury **±15 V** | **28013** → **Placid HD-BP** |
| Buffalo digital | **No** Centaur tap for FifoPi — Q3 is not in the DAC box |

---

## Compared to the repo’s default Ian Canada USB path

| | **This doc (Q3 + Pi GPIO)** | **USB-IAN-CANADA (Q7 + Amanero)** |
|--|----------------------------|-----------------------------------|
| Host | Pi **I²S** → Q3 on GPIO | Pi **USB** → Amanero |
| Reclocker location | **Streamer** chassis | **DAC** chassis |
| Link to Buffalo | **U.FL** between boxes | **U.FL** inside DAC |
| Pi PSU | LT1075 **buck** or linear 5 V | Linear 5 V (LT1084 / LM1084) |
| FifoPi **J5** | **Streamer** clean 3.3 V | **DAC** 18011 spare → 3.3 V |
| UTS | **N/A** on Q3 | **N/A** unless Q7 + ReceiverPi stack |

---

## Bring-up order

1. Finish **coax S/PDIF** Stage B/C on the Buffalo so **LOCK** and Mercury are known-good (**SW1-1 ON**).
2. **Streamer only:** Verify **5 V** at J3 (no Pi) then Pi boots; measure **3.3 V** on **J5** before stacking Q3.
3. Stack Q3; confirm I²S driver; local headphone/USB monitor not required — use Ethernet + Volumio.
4. Wire **one** U.FL pair at a time if debugging; then all three + grounds to Buffalo with **SW1-1 OFF**.
5. **44.1 / 48 kHz PCM** → **LOCK**; then DSD / high PCM per Q3 settings.
6. Keep **MCLK** unconnected until you deliberately experiment with external clock schemes.

---

## Risks

- **Shared PSU** between J3 and J5 → isolation bypass, clock pollution.
- **LT1075** on J5 → unusable reclocker performance.
- **Long U.FL** runs or unshielded jumpers → jitter / RFI at Buffalo pads.
- **Standoffs too short** on GPIO stack → solder short on header.
- **Wrong J3 polarity** when back-powering Pi → Pi or Q3 damage.
- **Buffalo SW1-2/3** I²S mode mismatch → no **LOCK** on ES9038 despite valid I²S.
- **Q3 S1-1** wrong for DoP vs native DSD → silent or wrong format on Buffalo.
- **Slow J5 soft-start** → FifoPi fails to initialize (manual §F).

---

## Parts and manuals

| Item | Link / note |
|------|-------------|
| FifoPi Q3 | [Audiophonics Q3](https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q3-ultimate-fifo-reclocker-module-p-12151.html) (verify current SKU) |
| U.FL pigtails | Ian Canada / Audiophonics 50 Ω assemblies, short |
| GPIO #21B adapter | Only if using **USB bridge + U.FL input** instead of stacking |
| Q3 manual v3.2 (local) | [`../docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf`](../docs/IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf) |
| FifoPi comparison | [`../docs/IanCanada-FifoPi-Comparison.pdf`](../docs/IanCanada-FifoPi-Comparison.pdf) |

---

## See also

| Document | Topic |
|----------|--------|
| [`publish/pi-streamer.md`](../publish/pi-streamer.md) | Streamer chassis, PSU options A/B/C |
| [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md) | Amanero + BridgePi + Q7 in DAC |
| [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) | Serial vs coax |
| [`../diagrams/system-wiring.html`](../diagrams/system-wiring.html) | Overall DAC wiring (update pending for Q3-between-boxes) |