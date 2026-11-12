# Review package Task 2
**Base:** pre-Task-2 OPTIONAL-USB-INPUT.md
**Head:** post-Task-2
**Commits:** none

## Changed hunks (new section + nav)

> references\OPTIONAL-USB-INPUT.md:3:**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) · **DIP switc
hes:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) · **Wiring:** [§1.3](../BUFFALO-MERCURY-BUILD.md#13-optiona
l-usb-input-i2s-serial) · **Buffalo pads:** [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.
md) §3.1 · **Audiophonics / Ian Canada:** [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)
  references\OPTIONAL-USB-INPUT.md:4:
  references\OPTIONAL-USB-INPUT.md:5:This build guide assumes **75 Ω coax S/PDIF** as the default digital input. USB is
 **optional**: nothing in your Centaur / Placid / Mercury / Buffalo stack changes except how digital audio reaches the 
ES9038.
> references\OPTIONAL-USB-INPUT.md:101:## Audiophonics alternative (Ian Canada)
  references\OPTIONAL-USB-INPUT.md:102:
> references\OPTIONAL-USB-INPUT.md:103:Audiophonics sells **Amanero** USB modules but **not** Twisted Pear **Hermes** o
r **Cronus**. If you want isolation and reclocking from that shop, the usual DIY path is the **Ian Canada** HAT stack: 
**BridgePi** mates an Amanero to a **FifoPi**, which provides galvanic isolation and FIFO reclocking on one board (swap
pable clocks).
  references\OPTIONAL-USB-INPUT.md:104:
> references\OPTIONAL-USB-INPUT.md:105:| Twisted Pear | Ian Canada (Audiophonics) | Role |
  references\OPTIONAL-USB-INPUT.md:106:|--------------|---------------------------|------|
  references\OPTIONAL-USB-INPUT.md:107:| Amanero | Amanero + BridgePi | USB → I²S |
> references\OPTIONAL-USB-INPUT.md:111:This does **not** change Buffalo wiring: still **DCK / D1 / D2 / GND**, same DIP
 rules below. Full BOM, ballpark prices, power notes, and bring-up: [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-A
UDIOPHONICS.md).
  references\OPTIONAL-USB-INPUT.md:112:
  references\OPTIONAL-USB-INPUT.md:113:---




## New section (lines 99-114)

---

## Audiophonics alternative (Ian Canada)

Audiophonics sells **Amanero** USB modules but **not** Twisted Pear **Hermes** or **Cronus**. If you want isolation and reclocking from that shop, the usual DIY path is the **Ian Canada** HAT stack: **BridgePi** mates an Amanero to a **FifoPi**, which provides galvanic isolation and FIFO reclocking on one board (swappable clocks).

| Twisted Pear | Ian Canada (Audiophonics) | Role |
|--------------|---------------------------|------|
| Amanero | Amanero + BridgePi | USB â†’ IÂ²S |
| Hermes | FifoPi (isolator) | Galvanic isolation |
| Cronus | FifoPi (FIFO / reclock) | Reclocking |

This does **not** change Buffalo wiring: still **DCK / D1 / D2 / GND**, same DIP rules below. Full BOM, ballpark prices, power notes, and bring-up: [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md).

---


## Nav line 1-3

# Optional USB input (instead of coax S/PDIF)

**Up:** [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) Â· **DIP switches:** [`BUFFALO-DIP-SWITCHES.md`](BUFFALO-DIP-SWITCHES.md) Â· **Wiring:** [Â§1.3](../BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) Â· **Buffalo pads:** [`../buffalo-build/BUFFALO-ASSEMBLY.md`](../buffalo-build/BUFFALO-ASSEMBLY.md) Â§3.1 Â· **Audiophonics / Ian Canada:** [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)
