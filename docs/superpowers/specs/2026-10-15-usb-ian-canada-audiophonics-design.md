# Design: USB Ian Canada / Audiophonics documentation extension

**Date:** 2026-10-15  
**Status:** Approved for implementation planning  
**Related existing docs:** [`references/OPTIONAL-USB-INPUT.md`](../../../references/OPTIONAL-USB-INPUT.md), [`BUFFALO-MERCURY-BUILD.md`](../../../BUFFALO-MERCURY-BUILD.md) §1.3

## Goal

Extend the Buffalo / Mercury build documentation with an English guide for a **USB → isolation → reclock → Buffalo I²S** front-end that can be ordered from **Audiophonics**, as an alternative to the Twisted Pear **Amanero → Hermes → Cronus** stack (Hermes and Cronus are not sold there).

## Decisions (locked)

| Topic | Choice |
|-------|--------|
| Language | English (match existing docs) |
| Structure | Short overview in `OPTIONAL-USB-INPUT.md` + dedicated deep page |
| Approach | Mirror the TPA USB chapter tone and structure |
| Prices | Ballpark figures with date + “check shop” disclaimer |
| Depth | Shopping/comparison + Buffalo-specific wiring, power, bring-up |
| Out of scope | HdmiPi / external-DAC path (brief note only); full Raspberry Pi streamer builds |

## Files to change

| Path | Action |
|------|--------|
| `references/USB-IAN-CANADA-AUDIOPHONICS.md` | **Create** — full guide |
| `references/OPTIONAL-USB-INPUT.md` | **Edit** — short Audiophonics / Ian Canada section after TPA Cronus; link to new page |
| `BUFFALO-MERCURY-BUILD.md` §1.3 | **Edit** — one sentence + link (TPA *or* Ian Canada) |
| `README.md` | **Edit** — index row for new page |
| `HANDOFF.md` | **Edit** — mention Ian Canada alternative alongside TPA USB stack |
| `references/OFFICIAL-LINKS.md` | **Edit** — Audiophonics / Ian Canada URL rows |

No changes to diagrams, DIP tables, or module assembly guides unless a single cross-link is useful (optional; not required).

## New page outline

File: `references/USB-IAN-CANADA-AUDIOPHONICS.md`

1. **Purpose** — Same functional chain as Amanero → Hermes → Cronus when Hermes/Cronus are unavailable at Audiophonics.
2. **Audiophonics availability** — In stock: Amanero Combo384 / Combo384SE / Combo768. Not stocked: Hermes, Cronus.
3. **Equivalence table** — TPA module ↔ Ian Canada role (Amanero + BridgePi; FifoPi = isolator + reclocker).
4. **Recommended stack diagram** — Amanero → BridgePi → FifoPi Q7 III → Buffalo **DCK / D1 / D2 / GND** (ASCII and/or mermaid, consistent with existing USB docs).
5. **BOM + ballpark prices** — Dated disclaimer; primary: Amanero + BridgePi + FifoPi Q7 III; cheaper option: FifoPiMa; HdmiPi not in main BOM.
6. **Wiring to Buffalo** — Signal map to DCK/D1/D2/GND; short runs; point to DIP / LOCK docs.
7. **Power** — Do not load Centaur; dedicated/aux ~5 V expectations for the stack.
8. **Bring-up** — Coax first → simple USB → full Ian Canada stack; link DIP switches doc.
9. **Further reading** — Audiophonics Ian Canada category, product pages, community links.

Header nav mirrors other reference pages (Up → main guide / OPTIONAL-USB-INPUT / DIP switches).

## Overview snippet in `OPTIONAL-USB-INPUT.md`

Insert **after** the Twisted Pear Cronus subsection and **before** “Wiring to the Buffalo”:

- Heading: **Audiophonics alternative (Ian Canada)**
- 1–2 paragraphs: Hermes/Cronus not sold at Audiophonics; Amanero is; BridgePi + FifoPi cover isolation + reclocking in a HAT stack
- Compact 3-row equivalence table
- Link to full page for BOM, prices, wiring, bring-up

Existing “Wiring to the Buffalo”, power, and bring-up sections remain the shared Buffalo-side truth; the new page adds Ian Canada–specific detail and may repeat the pad map for self-contained reading.

## Editorial tone

- Match existing build-guide voice: factual, practical, concise.
- Soften source marketing (“golden standard”, “100% blocks all noise”, “ultimate”). Prefer: widely used DIY alternative; combines galvanic isolation and FIFO reclocking; short GPIO interconnects; swappable clocks.
- Do not claim measured superiority over Hermes/Cronus; present as a functionally equivalent, orderable path.

## Content sources (to adapt, not paste verbatim)

User-provided research covering Audiophonics Amanero stock, absence of Hermes/Cronus, Ian Canada BridgePi / FifoPi Q7 III / FifoPiMa, ballpark EUR prices, and HDMI as optional for external DACs only.

Verify product URLs and prices against Audiophonics at implementation time; stamp prices with an “as of YYYY-MM-DD” line.

## Success criteria

- A reader who cannot buy Hermes/Cronus at Audiophonics can choose an Ian Canada stack and wire it to this Buffalo build.
- Navigation from README, HANDOFF, §1.3, and OPTIONAL-USB-INPUT reaches the new page in one or two clicks.
- Tone and formatting match `OPTIONAL-USB-INPUT.md`.
- Prices are clearly marked as ballpark and dated.

## Non-goals

- Replacing or deprecating the TPA Hermes/Cronus documentation
- Full Ian Canada ecosystem / HdmiPi Pro assembly guide
- Changing Centaur / Placid / Mercury / coax default path
- Committing price updates as a recurring maintenance process beyond the initial stamp
