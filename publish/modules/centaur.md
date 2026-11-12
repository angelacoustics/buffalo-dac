# Centaur — digital 5 V

← [Home](../README.md) · [Build guide](../BUILD.md) · [Buffalo](buffalo.md)

**Role:** High-current **series** regulator → Buffalo **VD** (feeds Trident SR + AVCC SR).  
**Transformer:** one **9 V AC** secondary from Amplimo **18011**.  
**Target:** **5.00–5.10 V** no load; stay **≤ 5.25 V** (Trident inputs ≤ **5 V**).

![Bare PCB](../centaur-build/photos/01-pcb-bare-rev-1.0.0.png)

---

## PCB tour

| Zone | Contents |
|------|----------|
| Top | Bridge rectifier, small C1 |
| Middle | Electrolytics, TO-220 regulator on heatsink, VR1 (V-ADJ) |
| Bottom | Large reservoir (C3), **AC IN** and **DC_OUT** 2-pin terminals |

![Assembled reference](../centaur-build/photos/05-reference-fully-assembled.jpg)

There is **no** public Centaur BOM PDF — match bag labels to silkscreen, dry-fit before soldering.

---

## Assembly tips

- Bolt regulator to heatsink with thermal paste **before** soldering the TO-220.  
- Observe electrolytic polarity.  
- Fit **two** green 2-pin blocks (AC + DC) if the kit includes them.  
- AC polarity does not matter; DC **+** / **GND** must be verified with a meter before Buffalo.

---

## Bench test (no Buffalo)

1. Connect one 18011 secondary to **AC IN**.  
2. Power via fused IEC (or bench supply equivalent).  
3. Measure **DC_OUT**; trim **VR1** to **5.00–5.10 V**.  
4. Optional: dummy load (~10 Ω / 5 W) to check sag.  
5. Only then wire to Buffalo **VD / GND**.

**Do not** use Centaur to power USB interfaces, Pi, or FifoPi — see [S/PDIF & USB](../inputs.md).
