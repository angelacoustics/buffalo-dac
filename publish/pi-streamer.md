# Raspberry Pi streamer housing

← [Home](README.md) · [S/PDIF & USB](inputs.md) · [Ian Canada / two boxes](reference/ian-canada-usb.md)

Build a **second chassis** for Volumio/moOde on a Raspberry Pi. It feeds the Buffalo DAC over **coax S/PDIF** (Digipi HAT) or over **USB** to an Amanero / Ian Canada stack in the DAC box.

**Do not** power the Pi from the DAC **Centaur** or from the DAC’s spare **18011** winding — on an Ian Canada build that spare feeds **FifoPi J5 (3.3 V)** in the DAC enclosure.

**Transformer count (full system):** DAC **18011** + **28013**, plus **one extra** 30 VA **2×9 V** transformer **only for the Pi streamer**.

---

## Which path to the DAC?

| Path | Pi hardware in streamer box | To DAC | Buffalo **SW1-1** | DAC box needs |
|------|-----------------------------|--------|-------------------|---------------|
| **Budget coax** | Pi + [Digipi+ PRO](https://www.audiophonics.fr/en/dac-and-interface-modules/audiophonics-digipi-pro-digital-interface-wm8804-for-raspberry-pi-p-12150.html) | **75 Ω coax** → **SPDIF** + **GND** | **ON** (S/PDIF) | No USB/I²S front-end |
| **Pi GPIO + FifoPi Q3** | Pi 3B + **FifoPi Q3** stacked on **40-pin GPIO** (not UTS) | **U.FL** SCK/LRCK/SD + GND → **DCK/D1/D2/GND** | **OFF** (serial) | Buffalo only — [FifoPi Q3 + Pi guide](reference/fifopi-q3-pi3b.md) |
| **USB → I²S** | Pi only (USB cable out) | USB-A → DAC rear **USB-B** → Amanero… | **OFF** (serial) | [Ian Canada stack](reference/ian-canada-usb.md) or Hermes/Cronus |

You can still dual-wire the Buffalo and switch with **SW1-1**; run **one** source at a time.

---

## Why a dedicated linear PSU?

On the **USB host** path, isolation and reclock live in the **DAC** (FifoPi / Hermes / Cronus). The Pi should be a stable, bit-perfect USB host. After wired **Ethernet**, a **short USB cable**, and Volumio **mixer None**, **supply quality** is the main host-side upgrade: fewer undervoltage events and cleaner USB behaviour.

| Host-side checklist | Purpose |
|---------------------|---------|
| Wired Ethernet | Avoid Wi‑Fi / Bluetooth dropouts |
| Short USB cable, no hub | Clean path to Amanero |
| Volumio: mixer **None**, correct USB output | No extra resampling |
| **Linear 5 V**, own trafo | ≥ **2.5 A**, ~**5.1 V** under load |
| Library on NAS / Ethernet | Avoid USB HDD on the Pi |

**Target:** **5.0–5.2 V** at the Pi under load (**~5.1 V** nominal). **≥2.5 A** continuous (Pi 3 class with Ethernet).

---

## Suggested physical layout

Small metal or aluminium enclosure, mains at the **rear**, Pi and trafo separated:

```
┌────────────────────────────────────────────────────────────┐
│  STREAMER (rear: IEC fused switch; PE → chassis)           │
│                                                            │
│  [ Corner: 18011 or R-core 30 VA — toroid twisted leads ] │
│                                                            │
│  [ LM1084 / LT1084 board + heatsink ]   [ Raspberry Pi ]    │
│         5 V ───────────────────────────── micro-USB / GPIO │
│                                                            │
│  Coax path only: Digipi+ PRO on Pi, coax out to rear RCA   │
│  USB path: USB-A jack → cable to DAC box                   │
│  Ethernet: rear RJ45                                     │
└────────────────────────────────────────────────────────────┘
```

Keep the transformer **away** from the Pi and HAT. Twist AC leads. **Earth** the chassis at the IEC.

---

## Mains and safety (EU 230 V)

| Item | Spec |
|------|------|
| Inlet | **IEC** with **switch** and **fuse** |
| **F1** (primary) | **T160 mA** slow-blow (per Amplimo **18011** datasheet — use same class for equivalent 30 VA 2×9 V) |
| **PE** | Bond IEC earth to **chassis** |
| Insulation | ≥10 mm clearance from mains to low-voltage parts (or double insulation) |
| First power | **No Pi** on 5 V until you measure **~5.1 V** at the output with no load, then light load |

---

## Transformer — parallel the two 9 V windings

Use a **dedicated** transformer, not the DAC kit’s **18011**:

| Option | Notes |
|--------|--------|
| **Amplimo 18011** (30 VA, 2×9 V) | Same family as Centaur — **buy a second unit** for the streamer |
| **Audiophonics R-core [30 VA 2×9 V](https://www.audiophonics.fr/en/r-core-transformers/r-core-transformer-30va-2x9v-p-8541.html)** | Often quieter mechanically; same electrical plan |

**Wiring:** Connect the **two 9 V secondaries in parallel** (phase correct — if fuse blows or hum is loud, swap one winding’s pair). You get roughly **9 V AC, ~3.3 A** class capability into the rectifier.

**Primary (230 V EU):** Both white leads to **L** and **N** through **F1** and the IEC switch (same as the DAC Amplimo guide).

Do **not** parallel this transformer with the DAC toroids or share one IEC between two boxes unless you know the safety rules for your installation — **one IEC per chassis** is the simple approach.

---

## 5 V supply — pick Option A, B, or C

Both linear options share the same **AC front end** (IEC → F1 → paralleled 9 V → regulator input). Interactive diagrams:

- [PSU overview](diagrams/pi3-linear-psu.html)
- [Option A — discrete](diagrams/pi3-linear-psu-a.html) ([SVG](diagrams/pi3-linear-psu-a.svg))
- [Option B — prefab board](diagrams/pi3-linear-psu-b.html) ([SVG](diagrams/pi3-linear-psu-b.svg))

**Option C (FifoPi Q3 + Pi on GPIO):** **LT1075** (or similar) **buck** to **~5 V** → FifoPi **J3** (Pi + Q3 dirty side). Add an **LC** output filter; fuse **T3.15 A**. Keep **J5** on a **separate linear / battery 3.3 V** — never from the switcher. Diagram: [Option C — LT1075 to J3](diagrams/pi3-lt1075.html) ([SVG](diagrams/pi3-lt1075.svg)). See [FifoPi Q3 + Pi guide](reference/fifopi-q3-pi3b.md).

```
                    ┌── Option A: bridge + C1 + LM1084 (discrete)
230 V → F1 → 18011 ─┼── Option B: prefab LT1084 or S4-HP PCB
 (2×9 V parallel)   └── Option C: bridge + C1 + LT1075 buck → Q3 J3 (+ Pi)
                                    │
                                    ▼
                         F2 → short thick cable → Pi (A/B) or J3 (C)
```

### Shared (A and B)

| Item | Spec |
|------|------|
| **F2** | **T3.15 A** slow-blow in **+5 V** to Pi |
| Cable | Short, thick; **micro-USB** or fused **5 V/GND** to GPIO (avoid cheap thin phone cables) |
| Output adjust | Trim to **~5.10–5.15 V** at idle; confirm still **≥4.9 V** when Pi boots with Ethernet |

### Option A — discrete regulator (more soldering)

Wire per [Option A diagram](diagrams/pi3-linear-psu-a.html).

| Part | Spec |
|------|------|
| Bridge | **KBPC5010** or 4× Schottky diodes ≥5 A |
| **C1** | **10 000 µF / 25 V** electrolytic + **100 nF** film |
| Regulator | **LM1084-ADJ** or **LT1084-ADJ** on a **large heatsink** (~8–12 W dissipation at full load) |
| Trim | e.g. **R1 = 240 Ω**, **R2 = 750 Ω** → ~5.15 V (measure and adjust) |
| **Cout** | **100–470 µF** + **100 nF** at regulator output |

**Build order:** AC wiring and fuse → bridge and **C1** → regulator on heatsink → output **F2** → bench-test **5 V** → then Pi.

### Option B — prefab PCB (same transformer, less work)

9 V AC (paralleled) → board **AC IN** → adjust onboard pot to **~5.1 V** → **F2** → Pi. See [Option B diagram](diagrams/pi3-linear-psu-b.html).

| Audiophonics board | Notes |
|--------------------|--------|
| [**LT1084 linear module**](https://www.audiophonics.fr/en/diy-kits-and-boards/linear-power-supply-module-dc-with-heat-slug-lt1084-12v-195v-25a-p-11645.html) (~1.2–19.5 V, **2.5 A**) | Default **Option B**; enough for Pi 3 + Ethernet |
| [**PSU S4-HP**](https://www.audiophonics.fr/en/diy-kits-and-boards/audiophonics-psu-s4-hp-linear-power-supply-module-dc-micrel29752-p-10435.html) (up to ~7.5 A, set ~5.1 V) | Higher headroom; jumper for 5–12.5 V range |

**PSU S3-LP** is discontinued — do not buy; use **LT1084** or **S4-HP**.

---

## Products to avoid for this streamer box

| Item | Why skip |
|------|----------|
| DAC **Centaur** or DAC spare **18011** | Reserved for Buffalo / FifoPi in DAC chassis |
| Digipi / TransportPi on **USB → Amanero** path | Those output S/PDIF/AES, not USB audio to Amanero |
| 3× LT3045 “all-in-one” (~1.5 A) | Often too weak for Pi 3 + networking |
| PI-SPC REG alone | Expects 7–12 V already — not a complete mains→5 V PSU |

---

## Software and HAT (coax path)

With **Digipi+ PRO** (WM8804):

| Topic | Setting |
|-------|---------|
| **Volumio** | I²S driver **HiFiBerry Digi+ Pro** (Audiophonics) |
| **moOde** | Same device name; reboot after choosing I²S output |
| **Buffalo** | Coax centre → **SPDIF**, shield → **GND**; **SW1-1 ON** |
| **Cable** | **75 Ω** coax to DAC (short run; star-ground shield same as [Build §9](BUILD.md)) |

Optional premium HAT: [Digipi+ AES / TCXO](https://www.audiophonics.fr/en/dac-and-interface-modules/audiophonics-digipi-aes-toslink-tcxo-digital-interface-aes-ebu-for-raspberry-pi-p-13316.html) — still coax/AES to **SPDIF** if you use the coax output.

**Hardware:** Audiophonics lists Pi 2/3 and **Pi 4 rev 1.4** — **not Pi 4 rev 1.5**; check board silkscreen.

PCM on Digipi+ PRO is typically up to **192 kHz / 24-bit**; the Buffalo reclocks S/PDIF with its on-board clock — fine for everyday streaming, not the same as USB+Ian Canada in the DAC.

---

## Software (USB host path)

No Digipi in this box. Install Volumio/moOde; use **Ethernet**; route USB audio to the generic USB output when the DAC box’s Amanero is connected.

Short **USB-A** cable from the streamer rear to the DAC **USB-B**. Amanero **5 V** comes from **USB VBUS**, not from this linear PSU’s spare current budget — the Pi PSU only feeds the Pi.

Details: [Ian Canada two housings](reference/ian-canada-usb.md) · [S/PDIF & USB](inputs.md).

---

## Bring-up checklist

1. **Mains:** Verify **no AC** on 5 V terminals; fuse sizes correct.  
2. **PSU only:** 5 V unloaded → then with Pi off, brief load test.  
3. **Pi boots** on Ethernet; undervoltage lightning bolt **absent** at idle.  
4. **Coax:** Confirm music before tightening chassis; then coax to DAC **SPDIF**.  
5. **USB:** DAC coax path proven first; then USB + serial DIP ([inputs](inputs.md)).  

---

## See also

| Document | Topic |
|----------|--------|
| [inputs.md](inputs.md) | Coax vs USB overview |
| [reference/ian-canada-usb.md](reference/ian-canada-usb.md) | DAC-side USB stack + trafo map |
| [BUILD.md](BUILD.md) | Buffalo staged power-up |
| [reference/links.md](reference/links.md) | Shop links + datasheets |
