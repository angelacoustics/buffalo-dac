# Deferred build plan — Pi → USB → Ian Canada stack → Buffalo

**Status:** Saved for a **later** build phase — **not** part of current coax / Mercury bring-up.  
**Saved:** 2026-11-09  
**Host choice:** Raspberry Pi **outside** the chassis (Volumio/moOde) → rear USB → Amanero.

**When you are ready:** tell Cursor to *execute the USB plan* (or implement the remaining doc todos). Until then, finish coax Stage B/C first.

**Authoritative layout (two boxes + transformers + Ian Canada power):** [`USB-IAN-CANADA-AUDIOPHONICS.md` — Two housings](USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path) · Summary also in [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md#two-housings--what-goes-where).

**Alternative (Jan 2026):** **Pi 3B + FifoPi Q3 on GPIO** in the streamer box, **U.FL** to Buffalo — **not** UTS, **not** Amanero. See [`FIFOPI-Q3-PI3B-BUFFALO.md`](FIFOPI-Q3-PI3B-BUFFALO.md).

**Related docs:**

- [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md)
- [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)
- [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md)
- Pi PSU: [`../diagrams/pi3-linear-psu-a.html`](../diagrams/pi3-linear-psu-a.html)

**Vendor manuals (in repo `docs/`):**

| File | Role |
|------|------|
| [`../docs/IanCanada-FifoPi-Q7-III-manual.pdf`](../docs/IanCanada-FifoPi-Q7-III-manual.pdf) | FifoPi Q7 III — J5/J8–J10, power, settings |
| [`../docs/IanCanada-BridgePi-users-manual.pdf`](../docs/IanCanada-BridgePi-users-manual.pdf) | BridgePi — Pi-free stack, standoffs |
| [`../docs/Amanero-combo384-datasheet-D.pdf`](../docs/Amanero-combo384-datasheet-D.pdf) | Amanero Combo384 pinout / electrical |
| [`../docs/Amanero-combo384-USB-section-schematic-B.pdf`](../docs/Amanero-combo384-USB-section-schematic-B.pdf) | Combo384 USB schematic (service) |

**Cursor plan (machine todo list):** `c:\Users\JanHerman\.cursor\plans\usb_pi_dac_assembly_a36ba94a.plan.md`

---

## Architecture

```mermaid
flowchart LR
  Pi[Raspberry_Pi_Volumio]
  USB[USB_cable]
  AM[Amanero_Combo384]
  BR[BridgePi]
  FP[FifoPi_Q7_III]
  BUF[Buffalo_DCK_D1_D2_GND]
  Pi --> USB --> AM --> BR --> FP -->|U.FL_or_short_wire| BUF
```

| Layer | Part | Role |
|-------|------|------|
| Host (external) | Raspberry Pi 3 + Volumio/moOde | USB audio host |
| USB receiver | Amanero Combo384 | USB → I²S (master; **VBUS** from streamer box) |
| Adapter | BridgePi | Combo384 on Ian Canada stack (**no Pi** in DAC box) |
| Isolator/reclocker | FifoPi Q7 III | Isolated reclocked SCK/LRCK/SD |
| DAC | Buffalo III SE Pro | **DCK / D1 / D2 / GND**; **SW1-1 OFF** for USB |

Coax may stay wired; drive **one** source at a time — toggle **SW1-1**.

---

## Gaps still to close in repo (when you execute)

| Topic | Status |
|--------|--------|
| Two housings + **18011** / **28013** / Ian Canada rails | Documented — [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md) |
| FifoPi **J8/J9/J10** → Buffalo | Documented — same file, Wiring section |
| Mechanical Pi-free stack, **13 mm** standoffs | Still need full assembly checklist page |
| `system-wiring` diagram | Still Hermes/Cronus — update to Ian Canada |
| PDFs in `docs/` | Done (Ian Canada + Amanero, 2026-11-09) |

---

## Assembly phases (execution order)

### Phase A — Prep

1. Copy vendor PDFs into `docs/`.
2. Optional: fold this file into [`USB-IAN-CANADA-ASSEMBLY.md`](USB-IAN-CANADA-ASSEMBLY.md) when you start building.
3. Parts: **13 mm** standoffs, 3× 50 Ω U.FL jumpers ≤15 cm, rear USB-B, wire to Buffalo pads; **second** trafo + Pi PSU for streamer box.

### Phase B — Mechanical (Pi-free)

1. Combo384 → BridgePi 20-pin (gentle; connector on PCB back).
2. Standoffs ≥13 mm (not 12 mm).
3. BridgePi mounted near Buffalo.
4. FifoPi Q7 III on BridgePi GPIO, **13 mm** standoffs.
5. No Raspberry Pi in the DAC stack.

### Phase C — Power

See [Two housings](USB-IAN-CANADA-AUDIOPHONICS.md#two-housings-and-transformer-layout-ian-canada-path). Short form:

| Domain | Source |
|--------|--------|
| Buffalo **VD** | **18011** Black/Red → Centaur |
| FifoPi **J5** | **18011** Orange/Yellow → **3.3 V** reg |
| Amanero **~5 V** | **USB** from streamer (not DAC spare winding) |
| Pi **5 V** | Streamer box transformer only |

### Phase D — FifoPi → Buffalo

| FifoPi U.FL | Buffalo pad |
|-------------|-------------|
| J8 SCK | DCK |
| J9 LRCK | D1 |
| J10 SD | D2 |
| Clean GND | GND |
| J6/J11 MCLK | *(open on first bring-up)* |

### Phase E — Streamer box

Dedicated linear PSU ([`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md)); Ethernet library; short USB to DAC rear jack; select Combo384 in Volumio.

### Phase F — DIP / settings

- Buffalo: **SW1-1 OFF**, I²S **ON/ON**, 32-bit typical — [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md)
- Amanero: Ian Canada path firmware — **not** Cronus slave
- FifoPi: DoP decoder, delay, continuous clock as needed after LOCK

### Phase G — Bring-up

1. Coax + Mercury known-good first.
2. USB 44.1/48 kHz → Buffalo **LOCK**.
3. Then DSD / high PCM.

---

## Risks

- Standoff too short → short / blown FifoPi
- Shared dirty+clean PSU/GND → isolation bypass
- Slow soft-start on J5 → FifoPi won't initialize
- SW1-2/3 I²S mismatch → no LOCK
- Loading Centaur for USB hardware
- Using DAC **18011** spare to power the **Pi** → undersized + conflicts with **J5**

---

## Pending documentation todos

- [ ] `references/USB-IAN-CANADA-ASSEMBLY.md` (full bench checklist — optional split from this file)
- [x] Archive PDFs in `docs/`
- [x] Two housings + trafo map — `USB-IAN-CANADA-AUDIOPHONICS.md`
- [ ] Update `diagrams/system-wiring`
