# Buffalo III SE Pro + Mercury — project folder

Everything for this **Twisted Pear Audio** DAC build lives here.

## Public documentation site

Clean **manual / reference** for other builders (no private bench logs):

| Item | Path |
|------|------|
| **Publish sources** | [`publish/`](publish/) |
| **GitHub Pages how-to** | [`GITHUB-PAGES.md`](GITHUB-PAGES.md) |
| **Build site** | `npm install` then `npm run build:pages` → HTML in [`docs/`](docs/) |

Generated pages (after build): `docs/index.html`, `docs/BUILD.html`, `docs/inputs.html`, module hubs, DIP / Ian Canada reference.

## Start here (workshop / private)

**Bench (2026-11-08):** [BENCH-SEQUENCE Step 6](mercury-build/BENCH-SEQUENCE-AFTER-PHASE-8.md) — stack + both PSUs. Steps **1–5** + Placid **Leon 9–10** logged. See [`HANDOFF.md`](HANDOFF.md).

| Item | Path |
|------|------|
| **Handoff (new chat)** | [`HANDOFF.md`](HANDOFF.md) |
| **Main build guide** | [`BUFFALO-MERCURY-BUILD.md`](BUFFALO-MERCURY-BUILD.md) |
| **Placid HD-BP** | [`placid-hd-bp-build/README.md`](placid-hd-bp-build/README.md) → [`PLACID-HD-BP-ASSEMBLY.md`](placid-hd-bp-build/PLACID-HD-BP-ASSEMBLY.md), [`LEON-FIRST-USE-MEASURING.md`](placid-hd-bp-build/LEON-FIRST-USE-MEASURING.md) |
| **Centaur** | [`centaur-build/README.md`](centaur-build/README.md) → [`CENTAUR-ASSEMBLY.md`](centaur-build/CENTAUR-ASSEMBLY.md) |
| **Buffalo III SE Pro** | [`buffalo-build/README.md`](buffalo-build/README.md) → [`BUFFALO-ASSEMBLY.md`](buffalo-build/BUFFALO-ASSEMBLY.md) |
| **Mercury V1.1** | [`mercury-build/README.md`](mercury-build/README.md) → [`MERCURY-ASSEMBLY.md`](mercury-build/MERCURY-ASSEMBLY.md) |
| **Your kit photos** | [`photos/README.md`](photos/README.md) |
| **PDF manuals & datasheets** | [`docs/`](docs/) (linked below) |
| **Online manuals (when site is up)** | [`references/OFFICIAL-LINKS.md`](references/OFFICIAL-LINKS.md) |
| **Optional USB input (vs coax S/PDIF)** | [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) · Ian Canada / Audiophonics: [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) · **Pi 3B + FifoPi Q3 → Buffalo (GPIO + U.FL):** [`references/FIFOPI-Q3-PI3B-BUFFALO.md`](references/FIFOPI-Q3-PI3B-BUFFALO.md) · **deferred full assembly (Pi → Amanero → FifoPi Q7):** [`references/DEFERRED-USB-PI-ASSEMBLY-PLAN.md`](references/DEFERRED-USB-PI-ASSEMBLY-PLAN.md) · Raspberry Pi / Volumio: [§ Pi](references/OPTIONAL-USB-INPUT.md#connecting-a-raspberry-pi-volumio-to-the-dac) · **cheap Pi → DAC (Digipi+ PRO coax):** [same page](references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif) · Pi PSU: [overview](diagrams/pi3-linear-psu.html) · main guide [§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) |
| **Buffalo DIP switches (SW1 / SW2)** | [`references/BUFFALO-DIP-SWITCHES.md`](references/BUFFALO-DIP-SWITCHES.md) |

## Folder layout

| Path | Contents |
|------|----------|
| [`README.md`](README.md) | This index |
| [`HANDOFF.md`](HANDOFF.md) | New-chat context and doc map |
| [`BUFFALO-MERCURY-BUILD.md`](BUFFALO-MERCURY-BUILD.md) | Assembly, wiring, bring-up |
| [`placid-hd-bp-build/`](placid-hd-bp-build/README.md) | Placid module: placement + bench test |
| [`centaur-build/`](centaur-build/README.md) | Centaur 5 V module: placement + bench test |
| [`buffalo-build/`](buffalo-build/README.md) | Buffalo DAC: prep, terminals, Stage B bench test |
| [`mercury-build/`](mercury-build/README.md) | Mercury I/V: kit photos, 60.4 Ω, populate order |
| [System wiring diagram](diagrams/system-wiring.html) | Open in **browser** (embedded SVG) · [diagrams/README.md](diagrams/README.md) · main guide [§1.2](BUFFALO-MERCURY-BUILD.md#12-wiring-diagram--connections-wire-types-connector-positions) |
| [`docs/`](docs/) | Local PDFs |
| [`photos/`](photos/README.md) | Board & kit pictures |
| [`references/`](references/OFFICIAL-LINKS.md) | URLs + optional download script |

## Docs on disk (`docs/`)

| File | Description |
|------|-------------|
| [`leonvb-Placid_HD_2.1_Guide_V1.0.pdf`](docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) | Placid HD / HD-BP community guide |
| [`chatgpt-placid-mercury-summary-2026-11-08.pdf`](docs/chatgpt-placid-mercury-summary-2026-11-08.pdf) | Background: first Mercury collapse (superseded by trim log) |
| [`Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf`](docs/Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf) | Buffalo III/IIISE integration |
| [`leonvb-Building_your_first_module_V1.1.pdf`](docs/leonvb-Building_your_first_module_V1.1.pdf) | General TPA module build tips |
| [`Amplimo_18011_datasheet.pdf`](docs/Amplimo_18011_datasheet.pdf) | 30 VA, 2×9 V transformer |
| [`Amplimo_28013_datasheet.pdf`](docs/Amplimo_28013_datasheet.pdf) | 50 VA, 2×15 V transformer |

**Not stored locally (no public PDF found / site often offline):** Mercury V1.1 manual, Centaur manual, Legato manual — links in [`references/OFFICIAL-LINKS.md`](references/OFFICIAL-LINKS.md).

## Location

Project root: **`C:\Users\JanHerman\Downloads\buffalo-mercury-build`**
