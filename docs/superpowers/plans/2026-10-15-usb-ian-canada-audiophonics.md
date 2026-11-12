# USB Ian Canada / Audiophonics Docs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add English documentation for an Audiophonics-orderable Ian Canada USB front-end (Amanero + BridgePi + FifoPi) as an alternative to Twisted Pear Hermes/Cronus, wired to this Buffalo III SE Pro build.

**Architecture:** Keep the existing TPA USB guide intact. Add a short overview section in `OPTIONAL-USB-INPUT.md` plus a dedicated deep page. Cross-link from README, HANDOFF, §1.3, and OFFICIAL-LINKS. Tone matches existing build guides (factual; no marketing hype).

**Tech Stack:** Markdown only (same patterns as `references/OPTIONAL-USB-INPUT.md`). No code, no diagrams app.

**Spec:** [`docs/superpowers/specs/2026-10-15-usb-ian-canada-audiophonics-design.md`](../specs/2026-10-15-usb-ian-canada-audiophonics-design.md)

## Global Constraints

- Language: English only
- Soften marketing claims; do not claim measured superiority over Hermes/Cronus
- Prices: ballpark EUR with **as of 2026-10-15** (or fetch date) + “verify on Audiophonics”
- Depth: Buffalo I²S path only; HdmiPi = one out-of-scope note
- This workspace may have **no git repo** — skip commit steps if `git rev-parse` fails; do not `git init` unless the user asks
- Do not change Centaur / Placid / Mercury / coax default path

---

## File map

| File | Responsibility |
|------|----------------|
| `references/USB-IAN-CANADA-AUDIOPHONICS.md` | Full availability, equivalence, BOM, wiring, power, bring-up |
| `references/OPTIONAL-USB-INPUT.md` | Short Audiophonics/Ian Canada overview + link |
| `BUFFALO-MERCURY-BUILD.md` | §1.3 one-line pointer to both USB deep dives |
| `README.md` | Index row |
| `HANDOFF.md` | System table + doc map mention |
| `references/OFFICIAL-LINKS.md` | URL table for Audiophonics / Ian Canada |

---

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

**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) · **USB overview:** [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) · **DIP switches:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) · **Wiring:** [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial)

This page is for builders who want the same **USB → isolation → reclock → Buffalo I²S** chain as **Amanero → Hermes → Cronus**, but need parts that are **orderable from Audiophonics**. Hermes and Cronus (Twisted Pear) are **not** sold there; Amanero modules are.

For the Twisted Pear stack and shared Buffalo bring-up rules, see [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md).

---

## Purpose

The Buffalo III SE Pro has **no USB port**. A separate USB → I²S front-end still ends at **DCK / D1 / D2 / GND**. Galvanic isolation and reclocking live in that front-end — not on the Buffalo PCB.

**Ian Canada** boards (HAT-style stack) are a widely used DIY path that combines isolation and FIFO reclocking. Audiophonics stocks that ecosystem alongside Amanero.

**Out of scope here:** driving an *external* DAC over HDMI (Ian Canada HdmiPi). This build’s target is the **on-board Buffalo** via short I²S wiring.

---

## What Audiophonics stocks (vs Twisted Pear stack)

| Part | Role | At Audiophonics |
|------|------|-----------------|
| **Amanero** Combo384 / Combo384SE / Combo768 | USB → I²S / DSD | **Yes** (official Amanero dealer) |
| **Hermes-Amanero** | Galvanic isolation | **No** |
| **Cronus** | Master clocks / reclocking | **No** |
| **Ian Canada BridgePi** | Physical bridge so Amanero mates to the Ian Canada stack | **Yes** |
| **Ian Canada FifoPi** (e.g. Q7 III, FifoPiMa) | Isolation + FIFO reclocking (swappable clocks) | **Yes** |

Shop entry points:

- [Audiophonics — Amanero](https://www.audiophonics.fr/en/194_amanero)
- [Audiophonics — Ian Canada](https://www.audiophonics.fr/en/227_ian-canada)

---

## Equivalence: Twisted Pear → Ian Canada

| Twisted Pear | Ian Canada path (Audiophonics) | Function |
|--------------|--------------------------------|----------|
| **Amanero** Combo384 | **Amanero** Combo384 + **BridgePi** | USB → I²S; BridgePi adapts Amanero onto the HAT stack |
| **Hermes** | **FifoPi** (built-in isolator) | Galvanic isolation from the USB/PC domain |
| **Cronus** | **FifoPi** (FIFO + reclock) | Buffer and reclock with swappable low-phase-noise oscillators |

FifoPi replaces **Hermes and Cronus together** on one module. Interconnects are GPIO/HAT pins rather than loose jumper harnesses between isolator and reclocker.

---

## Recommended stack (this Buffalo build)

```
[ Computer / streamer ]
          │  USB
          ▼
┌──────────────────┐
│     Amanero      │  USB in → I²S/DSD
└──────────────────┘
          │  BridgePi adapter
          ▼
┌──────────────────┐
│     BridgePi     │  Amanero ↔ Ian Canada GPIO
└──────────────────┘
          │  HAT stack
          ▼
┌──────────────────┐
│  FifoPi Q7 III   │  Isolation + FIFO reclock (primary pick)
└──────────────────┘
          │  short I²S (U.FL or twisted pairs)
          ▼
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
**Budget option:** FifoPi**Ma** (more compact / lower cost; still isolation + reclock in the Ian Canada sense — confirm current product notes on the shop page before ordering).

Keep the Buffalo **on-board 100 MHz Crystek** and serial input via **DCK/D1/D2** for first bring-up. Do not start with external MCK / VDD_XO changes.

---

## BOM and ballpark prices (incl. VAT)

**Prices are approximate Audiophonics list figures as of 2026-10-15.** Always verify on the product page before ordering.

### Base stack (replaces Amanero + Hermes + Cronus)

| Item | Approx. EUR | Notes |
|------|-------------|--------|
| Amanero Combo384 | ~€75 | Or Combo384SE / Combo768 if you prefer those SKUs |
| Ian Canada BridgePi | ~€37 | Required to mate Amanero to the stack |
| Ian Canada FifoPi Q7 III | ~€265 | Isolator + reclocker |
| **Base total (Q7 III)** | **~€377** | |

### Cheaper reclocker option

| Swap | Approx. EUR | New base total |
|------|-------------|----------------|
| FifoPiMa instead of Q7 III | ~€129 | **~€241** |

### Not in the Buffalo BOM

| Item | Approx. EUR | When needed |
|------|-------------|-------------|
| Ian Canada HdmiPi Pro III | ~€179 | Only if sending I²S-over-HDMI to a **separate** DAC — **not** for this Mercury/Buffalo chassis path |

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

Firmware: **SW1-1 OFF** (serial), **SW1-2/3** for **I²S**, **SW2** per [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md). Match Amanero/FifoPi documentation for format.

You may still wire coax **SPDIF** as well; drive **only one** source at a time and select with **SW1-1**.

Chassis: rear **USB-B** (or USB-C adapter) to the Amanero; see wiring rows **14–16†** in [§1.2](../BUFFALO-MERCURY-BUILD.md#12-wiring-diagram--connections-wire-types-connector-positions).

---

## Power (do not load Centaur)

Centaur output is **Buffalo VD only**. Power the Amanero / BridgePi / FifoPi stack from:

- the **second 9 V winding** on the **18011** → dedicated regulated supply rails as required by Ian Canada docs for your FifoPi revision, or  
- carefully planned supplies per Ian Canada’s multi-rail notes (FifoPi often wants clean separate rails for digital / clocks — **read the product manual** for Q7 III or FifoPiMa).

Do **not** share the Centaur 5 V rail with this stack. Expect higher current than a bare Amanero.

---

## Bring-up order

1. Finish **coax S/PDIF** bring-up first ([§9.2](../BUFFALO-MERCURY-BUILD.md#92-coax-spdif-consumer), Stage B/C) so Buffalo + Mercury are known-good.  
2. Optional: prove **Amanero alone** → Buffalo **DCK/D1/D2** before adding BridgePi/FifoPi.  
3. Add BridgePi + FifoPi; set **SW1-1 OFF**, I²S on **SW1-2/3**.  
4. Confirm **LOCK** at 44.1 / 48 kHz from a known USB host before chasing DSD or extreme PCM rates.  
5. Only then experiment with clock upgrades on the FifoPi or advanced Buffalo MCK schemes.

---

## Further reading

| Topic | Link |
|-------|------|
| Audiophonics — Amanero | https://www.audiophonics.fr/en/194_amanero |
| Audiophonics — Combo384 | https://www.audiophonics.fr/en/interface-modules/amanero-combo384-digital-interface-usb-384khz-to-i2s-dsd-p-7403.html |
| Audiophonics — BridgePi | https://www.audiophonics.fr/en/diy-kits-and-boards/ian-canada-bridgepi-p-14709.html |
| Audiophonics — FifoPi Q7 III | https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q7-iii-p-18656.html |
| Audiophonics — Ian Canada brand | https://www.audiophonics.fr/en/227_ian-canada |
| Ian Canada — FifoPi Q7 (vendor) | https://iancanada.ca/products/1d-fifopi-q7-flagship-i2s-dsd-dop-fifo-with-isolator-re-clocker-and-low-phase-noise-xos |
| TPA Cronus overview (comparison) | https://twistedpearaudio.github.io/blog/docs_cronus/overview.html |
| This repo — USB overview | [`OPTIONAL-USB-INPUT.md`](OPTIONAL-USB-INPUT.md) |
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

### Task 2: Overview section in `OPTIONAL-USB-INPUT.md`

**Files:**
- Modify: `references/OPTIONAL-USB-INPUT.md` — insert **after** the Cronus subsection (after the Amanero firmware paragraph ending ~line 97) and **before** `## Wiring to the Buffalo`
- Test: confirm heading order

**Interfaces:**
- Consumes: path `USB-IAN-CANADA-AUDIOPHONICS.md` from Task 1
- Produces: overview section other docs can cite

- [ ] **Step 1: Insert the overview section**

Replace the boundary between Cronus and Wiring so the file contains this block **between** them (keep existing Cronus and Wiring text unchanged):

```markdown
---

## Audiophonics alternative (Ian Canada)

Audiophonics sells **Amanero** USB modules but **not** Twisted Pear **Hermes** or **Cronus**. If you want isolation and reclocking from that shop, the usual DIY path is the **Ian Canada** HAT stack: **BridgePi** mates an Amanero to a **FifoPi**, which provides galvanic isolation and FIFO reclocking on one board (swappable clocks).

| Twisted Pear | Ian Canada (Audiophonics) | Role |
|--------------|---------------------------|------|
| Amanero | Amanero + BridgePi | USB → I²S |
| Hermes | FifoPi (isolator) | Galvanic isolation |
| Cronus | FifoPi (FIFO / reclock) | Reclocking |

This does **not** change Buffalo wiring: still **DCK / D1 / D2 / GND**, same DIP rules below. Full BOM, ballpark prices, power notes, and bring-up: [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md).

---
```

Also update the top nav line of `OPTIONAL-USB-INPUT.md` to include the new page, e.g. append:

` · **Audiophonics / Ian Canada:** [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)`

- [ ] **Step 2: Verify section order**

```powershell
Select-String -Path "references\OPTIONAL-USB-INPUT.md" -Pattern "^## "
```

Expected headings include, in order: … `Twisted Pear stack…` content, then `## Audiophonics alternative (Ian Canada)`, then `## Wiring to the Buffalo`, then `## Power`, then `## Bring-up order`, then `## Further reading`.

- [ ] **Step 3: Commit (skip if no git)**

```bash
git add references/OPTIONAL-USB-INPUT.md
git commit -m "docs: link Ian Canada Audiophonics alternative from USB overview"
```

---

### Task 3: Cross-links in main guide, README, HANDOFF, OFFICIAL-LINKS

**Files:**
- Modify: `BUFFALO-MERCURY-BUILD.md` §1.3 deep-dive sentence (~line 149)
- Modify: `README.md` Start-here / folder table USB row
- Modify: `HANDOFF.md` System Input row + Documentation map
- Modify: `references/OFFICIAL-LINKS.md` add Ian Canada / Audiophonics rows after the Optional USB row

**Interfaces:**
- Consumes: both USB markdown paths
- Produces: one-or-two-click navigation from indexes

- [ ] **Step 1: Edit `BUFFALO-MERCURY-BUILD.md` §1.3**

Change the deep-dive sentence from only OPTIONAL-USB-INPUT to:

```markdown
**Deep dive (coax vs USB, Amanero / Hermes / Cronus, Audiophonics Ian Canada alternative, bring-up):** [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) · [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md).
```

After the Twisted Pear front-end paragraph / mermaid (after the Cronus slave-firmware sentence ~line 185), add:

```markdown
**Audiophonics path:** if Hermes/Cronus are unavailable, use **Amanero + Ian Canada BridgePi + FifoPi** instead — details in [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md).
```

- [ ] **Step 2: Edit `README.md`**

In the Start-here table, change the Optional USB row to:

```markdown
| **Optional USB input (vs coax S/PDIF)** | [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) · Ian Canada / Audiophonics: [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) · main guide [§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) |
```

- [ ] **Step 3: Edit `HANDOFF.md`**

Update the Input row to mention Ian Canada:

```markdown
| Input | **Coax S/PDIF** (default); optional **USB → I²S** — [§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial), [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) (Amanero / Hermes / Cronus), [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) (Audiophonics / Ian Canada) |
```

Add a Documentation map row (near the DIP switches row):

```markdown
| [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) | Audiophonics-orderable USB stack (Amanero + BridgePi + FifoPi) |
```

- [ ] **Step 4: Edit `references/OFFICIAL-LINKS.md`**

After the Optional USB input (this repo) row, add:

```markdown
| **USB Ian Canada / Audiophonics (this repo)** | [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md) — BridgePi + FifoPi alternative to Hermes/Cronus |
| Audiophonics — Amanero | https://www.audiophonics.fr/en/194_amanero |
| Audiophonics — Ian Canada | https://www.audiophonics.fr/en/227_ian-canada |
| Audiophonics — FifoPi Q7 III | https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q7-iii-p-18656.html |
| Audiophonics — BridgePi | https://www.audiophonics.fr/en/diy-kits-and-boards/ian-canada-bridgepi-p-14709.html |
```

- [ ] **Step 5: Verify all cross-links resolve as files**

```powershell
@(
  "references\USB-IAN-CANADA-AUDIOPHONICS.md",
  "references\OPTIONAL-USB-INPUT.md",
  "BUFFALO-MERCURY-BUILD.md",
  "README.md",
  "HANDOFF.md",
  "references\OFFICIAL-LINKS.md"
) | ForEach-Object { "$_ : $(Test-Path $_)" }
Select-String -Path "README.md","HANDOFF.md","BUFFALO-MERCURY-BUILD.md","references\OPTIONAL-USB-INPUT.md","references\OFFICIAL-LINKS.md" -Pattern "USB-IAN-CANADA-AUDIOPHONICS"
```

Expected: all paths `True`; every listed file contains the new page name.

- [ ] **Step 6: Commit (skip if no git)**

```bash
git add BUFFALO-MERCURY-BUILD.md README.md HANDOFF.md references/OFFICIAL-LINKS.md
git commit -m "docs: cross-link Ian Canada Audiophonics USB guide"
```

---

### Task 4: Final consistency pass

**Files:**
- Read-only review of all files touched in Tasks 1–3

**Interfaces:**
- Consumes: completed docs
- Produces: checklist against the spec success criteria

- [ ] **Step 1: Spec coverage checklist**

Confirm each item:

1. Reader can order an Ian Canada stack from Audiophonics and map it to Buffalo pads  
2. README, HANDOFF, §1.3, OPTIONAL-USB-INPUT all reach the new page  
3. Tone has no “golden standard” / “100%” / “ultimate” marketing  
4. Prices marked ballpark + dated  
5. HdmiPi not in main BOM (brief note only)  
6. TPA Hermes/Cronus section still intact  

- [ ] **Step 2: Grep for banned hype and Dutch leftovers**

```powershell
Select-String -Path "references\USB-IAN-CANADA-AUDIOPHONICS.md","references\OPTIONAL-USB-INPUT.md" -Pattern "golden standard|100%|ultimate|gouden|verkrijgbaar|tegenhanger" -CaseSensitive:$false
```

Expected: no matches in the new/edited Ian Canada content.

- [ ] **Step 3: Done**

Report paths changed and note that git commits were skipped if the folder is not a repository.

---

## Self-review (plan vs spec)

| Spec requirement | Task |
|------------------|------|
| New deep page | Task 1 |
| Overview in OPTIONAL-USB-INPUT | Task 2 |
| §1.3, README, HANDOFF, OFFICIAL-LINKS | Task 3 |
| English, factual tone, ballpark prices, Buffalo depth, no HdmiPi deep-dive | Tasks 1–4 |
| Success criteria verification | Task 4 |

No placeholders remaining. Commit steps are conditional on git existing.
