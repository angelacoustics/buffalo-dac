### Task 1: Create deep page `USB-IAN-CANADA-AUDIOPHONICS.md`

**Files:**
- Create: `references/USB-IAN-CANADA-AUDIOPHONICS.md`
- Test: manual read + link path check (no automated test suite)

**Interfaces:**
- Consumes: design decisions from the spec; Buffalo pad names from `OPTIONAL-USB-INPUT.md`
- Produces: anchor-ready page that other tasks link as `references/USB-IAN-CANADA-AUDIOPHONICS.md`

- [ ] **Step 1: Write the full markdown file**

Create `references/USB-IAN-CANADA-AUDIOPHONICS.md` with exactly this content (adjust live prices only if you fetch Audiophonics during implementation; keep the disclaimer):

```markdown
# USB front-end via Audiophonics (Ian Canada alternative)

**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) Â· **USB overview:** [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) Â· **DIP switches:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) Â· **Wiring:** [Â§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial)

This page is for builders who want the same **USB â†’ isolation â†’ reclock â†’ Buffalo IÂ²S** chain as **Amanero â†’ Hermes â†’ Cronus**, but need parts that are **orderable from Audiophonics**. Hermes and Cronus (Twisted Pear) are **not** sold there; Amanero modules are.

For the Twisted Pear stack and shared Buffalo bring-up rules, see [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md).

---

## Purpose

The Buffalo III SE Pro has **no USB port**. A separate USB â†’ IÂ²S front-end still ends at **DCK / D1 / D2 / GND**. Galvanic isolation and reclocking live in that front-end â€” not on the Buffalo PCB.

**Ian Canada** boards (HAT-style stack) are a widely used DIY path that combines isolation and FIFO reclocking. Audiophonics stocks that ecosystem alongside Amanero.

**Out of scope here:** driving an *external* DAC over HDMI (Ian Canada HdmiPi). This buildâ€™s target is the **on-board Buffalo** via short IÂ²S wiring.

---

## What Audiophonics stocks (vs Twisted Pear stack)

| Part | Role | At Audiophonics |
|------|------|-----------------|
| **Amanero** Combo384 / Combo384SE / Combo768 | USB â†’ IÂ²S / DSD | **Yes** (official Amanero dealer) |
| **Hermes-Amanero** | Galvanic isolation | **No** |
| **Cronus** | Master clocks / reclocking | **No** |
| **Ian Canada BridgePi** | Physical bridge so Amanero mates to the Ian Canada stack | **Yes** |
| **Ian Canada FifoPi** (e.g. Q7 III, FifoPiMa) | Isolation + FIFO reclocking (swappable clocks) | **Yes** |

Shop entry points:

- [Audiophonics â€” Amanero](https://www.audiophonics.fr/en/194_amanero)
- [Audiophonics â€” Ian Canada](https://www.audiophonics.fr/en/227_ian-canada)

---

## Equivalence: Twisted Pear â†’ Ian Canada

| Twisted Pear | Ian Canada path (Audiophonics) | Function |
|--------------|--------------------------------|----------|
| **Amanero** Combo384 | **Amanero** Combo384 + **BridgePi** | USB â†’ IÂ²S; BridgePi adapts Amanero onto the HAT stack |
| **Hermes** | **FifoPi** (built-in isolator) | Galvanic isolation from the USB/PC domain |
| **Cronus** | **FifoPi** (FIFO + reclock) | Buffer and reclock with swappable low-phase-noise oscillators |

FifoPi replaces **Hermes and Cronus together** on one module. Interconnects are GPIO/HAT pins rather than loose jumper harnesses between isolator and reclocker.

---

## Recommended stack (this Buffalo build)

```
[ Computer / streamer ]
          â”‚  USB
          â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚     Amanero      â”‚  USB in â†’ IÂ²S/DSD
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
          â”‚  BridgePi adapter
          â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚     BridgePi     â”‚  Amanero â†” Ian Canada GPIO
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
          â”‚  HAT stack
          â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  FifoPi Q7 III   â”‚  Isolation + FIFO reclock (primary pick)
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
          â”‚  short IÂ²S (U.FL or twisted pairs)
          â–¼
   [ Buffalo DCK / D1 / D2 / GND ]
```

```mermaid
flowchart TB
  PC[Computer USB]
  AM[Amanero]
  BR[BridgePi]
  FP[FifoPi Q7 III]
  BUF[Buffalo DCK D1 D2 GND]
  PC --> AM
  AM --> BR
  BR --> FP
  FP -->|short I2S| BUF
```

**Primary reclocker:** FifoPi **Q7 III** (flagship isolator + reclock).  
**Budget option:** FifoPi**Ma** (more compact / lower cost; still isolation + reclock in the Ian Canada sense â€” confirm current product notes on the shop page before ordering).

Keep the Buffalo **on-board 100 MHz Crystek** and serial input via **DCK/D1/D2** for first bring-up. Do not start with external MCK / VDD_XO changes.

---

## BOM and ballpark prices (incl. VAT)

**Prices are approximate Audiophonics list figures as of 2026-10-15.** Always verify on the product page before ordering.

### Base stack (replaces Amanero + Hermes + Cronus)

| Item | Approx. EUR | Notes |
|------|-------------|--------|
| Amanero Combo384 | ~â‚¬75 | Or Combo384SE / Combo768 if you prefer those SKUs |
| Ian Canada BridgePi | ~â‚¬37 | Required to mate Amanero to the stack |
| Ian Canada FifoPi Q7 III | ~â‚¬265 | Isolator + reclocker |
| **Base total (Q7 III)** | **~â‚¬377** | |

### Cheaper reclocker option

| Swap | Approx. EUR | New base total |
|------|-------------|----------------|
| FifoPiMa instead of Q7 III | ~â‚¬129 | **~â‚¬241** |

### Not in the Buffalo BOM

| Item | Approx. EUR | When needed |
|------|-------------|-------------|
| Ian Canada HdmiPi Pro III | ~â‚¬179 | Only if sending IÂ²S-over-HDMI to a **separate** DAC â€” **not** for this Mercury/Buffalo chassis path |

---

## Wiring to the Buffalo

Same pad map as the TPA USB path:

| Front-end signal (typical) | Buffalo pad (top edge) |
|----------------------------|-------------------------|
| BCLK | **DCK** |
| LRCK / WS | **D1** |
| DATA | **D2** |
| GND | **GND** |

Prefer **short** runs (&lt;15 cm): U.FL coax jumpers from FifoPi where the board provides them, or twisted pairs. Mount the stack **near the Buffalo**. Keep leads away from toroids and mains.

Firmware: **SW1-1 OFF** (serial), **SW1-2/3** for **IÂ²S**, **SW2** per [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md). Match Amanero/FifoPi documentation for format.

You may still wire coax **SPDIF** as well; drive **only one** source at a time and select with **SW1-1**.

Chassis: rear **USB-B** (or USB-C adapter) to the Amanero; see wiring rows **14â€“16â€ ** in [Â§1.2](../BUFFALO-MERCURY-BUILD.md#12-wiring-diagram--connections-wire-types-connector-positions).

---

## Power (do not load Centaur)

Centaur output is **Buffalo VD only**. Power the Amanero / BridgePi / FifoPi stack from:

- the **second 9 V winding** on the **18011** â†’ dedicated regulated supply rails as required by Ian Canada docs for your FifoPi revision, or  
- carefully planned supplies per Ian Canadaâ€™s multi-rail notes (FifoPi often wants clean separate rails for digital / clocks â€” **read the product manual** for Q7 III or FifoPiMa).

Do **not** share the Centaur 5 V rail with this stack. Expect higher current than a bare Amanero.

---

## Bring-up order

1. Finish **coax S/PDIF** bring-up first ([Â§9.2](../BUFFALO-MERCURY-BUILD.md#92-coax-spdif-consumer), Stage B/C) so Buffalo + Mercury are known-good.  
2. Optional: prove **Amanero alone** â†’ Buffalo **DCK/D1/D2** before adding BridgePi/FifoPi.  
3. Add BridgePi + FifoPi; set **SW1-1 OFF**, IÂ²S on **SW1-2/3**.  
4. Confirm **LOCK** at 44.1 / 48 kHz from a known USB host before chasing DSD or extreme PCM rates.  
5. Only then experiment with clock upgrades on the FifoPi or advanced Buffalo MCK schemes.

---

## Further reading

| Topic | Link |
|-------|------|
| Audiophonics â€” Amanero | https://www.audiophonics.fr/en/194_amanero |
| Audiophonics â€” Combo384 | https://www.audiophonics.fr/en/interface-modules/amanero-combo384-digital-interface-usb-384khz-to-i2s-dsd-p-7403.html |
| Audiophonics â€” BridgePi | https://www.audiophonics.fr/en/diy-kits-and-boards/ian-canada-bridgepi-p-14709.html |
| Audiophonics â€” FifoPi Q7 III | https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q7-iii-p-18656.html |
| Audiophonics â€” Ian Canada brand | https://www.audiophonics.fr/en/227_ian-canada |
| Ian Canada â€” FifoPi Q7 (vendor) | https://iancanada.ca/products/1d-fifopi-q7-flagship-i2s-dsd-dop-fifo-with-isolator-re-clocker-and-low-phase-noise-xos |
| TPA Cronus overview (comparison) | https://twistedpearaudio.github.io/blog/docs_cronus/overview.html |
| This repo â€” USB overview | [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) |
| More URLs | [`OFFICIAL-LINKS.md`](OFFICIAL-LINKS.md) |
```

- [ ] **Step 2: Verify the file exists and key sections are present**

Run (PowerShell from repo root):

```powershell
Test-Path "references\USB-IAN-CANADA-AUDIOPHONICS.md"
Select-String -Path "references\USB-IAN-CANADA-AUDIOPHONICS.md" -Pattern "Equivalence|ballpark|DCK|do not load Centaur|Bring-up|HdmiPi" 
```

Expected: `True`, and matches for equivalence, prices, pads, power, bring-up, and HdmiPi out-of-scope note.

- [ ] **Step 3: Commit (skip if no git)**

```bash
git add references/USB-IAN-CANADA-AUDIOPHONICS.md
git commit -m "docs: add Ian Canada Audiophonics USB front-end guide"
```

If not a git repository, skip.

---

