# Placid HD-BP 2.1 &mdash; first use & measuring (Leon van Bommel)

**Up:** [`../README.md`](../README.md) &middot; [Placid package](README.md) &middot; [Assembly](PLACID-HD-BP-ASSEMBLY.md) &middot; [System guide](../BUFFALO-MERCURY-BUILD.md)

Step-by-step alignment with [Leon's Placid HD 2.1 guide](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) (*First use of the modules* and *Measuring CSS and shunt current*), adapted to **your** board silkscreen and **Mercury &plusmn;15 V** bring-up.

**Leon's core rule:** on these test points, **millivolts DC = milliamps** (e.g. **52 mV = 52 mA**).

**Your bench:** preset trimmers per [`PLACID-HD-BP-ASSEMBLY.md`](PLACID-HD-BP-ASSEMBLY.md) §6; first mains via **variac** on the **28013** primary (§6.3); **no load** on **OUT** until Leon step 7.

---

## Test point naming (bipolar halves)

Leon uses generic names (**TP-VIN**, **TP-CCS**, &hellip;). On **Placid HD-BP** silkscreen:

- Names use an **underscore** after `TP` (e.g. **TP_VIN**, **TP_CCS**).
- The **positive half** (**A**, right, +15 V) uses a **`+` suffix** (e.g. **TP_VIN+**, **TP_CCS+**, **TP_OUT+**, **TP_SHUNT+**).
- The **negative half** (**B**, left, &minus;15 V) uses a **`-` suffix** (ASCII hyphen/minus on the board: **TP_VIN-**, **TP_CCS-**, **TP_OUT-**, **TP_SHUNT-**).

Do not mix halves (e.g. never use **TP_VIN+** with **TP_CCS-** for one measurement).

---

## Test points and trimmers

| Leon name | Half **A** (+ rail, right) | Half **B** (&minus; rail, left) |
|-----------|----------------------------|---------------------------|
| Output voltage trim | **VR2A** ("Voltage") | **VR2B** |
| CCS / "CSS" current trim | **VR1A** ("Current") | **VR1B** |
| Regulated **OUT** | **OUT +** vs **GND** | **OUT -** vs **GND** |
| **TP-VIN** | **TP_VIN+** | **TP_VIN-** |
| **TP-CCS** | **TP_CCS+** | **TP_CCS-** |
| **TP-OUT** | **TP_OUT+** | **TP_OUT-** |
| **TP-SHUNT** | **TP_SHUNT+** | **TP_SHUNT-** |
| Common **GND** for **OUT** and **TP_VIN** checks | **TP_GND1** or **GND** at **OUT** (same reference) |

**DMM:**

- **Ohms:** power **off**, transformer disconnected &mdash; preset **VR1** / **VR2** (steps 1&ndash;2).
- **DC V:** **OUT** voltage (steps 5, 9); **mV** range for CCS and shunt (steps 6, 9, 10).

---

## Before Leon step 1

- [ ] Populate and inspect board ([`PLACID-HD-BP-ASSEMBLY.md`](PLACID-HD-BP-ASSEMBLY.md) §§3&ndash;4).
- [ ] **28013** secondaries wired (**Red/Yellow &rarr; S1**, **Blue/Grey &rarr; S2**, §5).
- [ ] **Nothing** connected to **OUT** (no Mercury yet).
- [ ] **18011** secondaries **not** on Placid.

---

## Leon steps 1&ndash;10 (both halves **A** and **B** where noted)

### Step 1 &mdash; Preset **VR1** (~500 &Omega;), power off

**Leon:** *Adjust VR1 (VR1A and VR1B for Placid BP) so the resistance across it is around 500 &Omega;.*

| Side | Trimmer | Measure | Target |
|------|---------|---------|--------|
| **A** | **VR1A** | &Omega; across the **outer two pads of the VR1A footprint** | **~500 &Omega;** |
| **B** | **VR1B** | &Omega; across the **outer two pads of the VR1B footprint** | **~500 &Omega;** |

**Not** the R1 pads &mdash; **R1A/R1B** are the **1 &Omega;** CCS sense resistors.

Photos: `photos/05-trim-vr1a-current-500ohm.jpg`, `photos/06-trim-vr1b-current-500ohm.jpg`.

---

### Step 2 &mdash; Preset **VR2** (~1 k&Omega;), power off

**Leon:** *If using variable resistors for VR2, adjust VR2 to around 1 k&Omega;.*

| Side | Trimmer | Measure | Target |
|------|---------|---------|--------|
| **A** | **VR2A** | &Omega; across the **outer two pads of the VR2A footprint** | **~1 k&Omega;** |
| **B** | **VR2B** | &Omega; across the **outer two pads of the VR2B footprint** | **~1 k&Omega;** |

**Not** the R2 pads &mdash; **R2A/R2B** are the **1 &Omega;** shunt sense resistors.

---

### Step 3 &mdash; Attach transformer, no load

**Leon:** *Attach the transformer but do not attach the load yet.*

- Connect **28013** only; leave **OUT** open.
- For this build: variac on **28013** primary with a **dim-bulb** or primary ammeter, **one half at a time** (assembly guide §6.3).
- Before mains: confirm **MJF127 in QP1/QP2** and **MJF122 in QN1/QN2** (assembly guide §2.2). Swapped parts burned R1/R2 on 2026-10-17 ([BUILD-LOG.md](BUILD-LOG.md)).

---

### Step 4 &mdash; Apply power

**Leon:** *Apply power.*

- Variac **0 V &rarr; ~230 V** in steps (~50 / 100 / 150 / 230 V). At each step check **TP_VIN&plusmn; &harr; TP_CCS&plusmn;** (mV = mA); **abort above ~300 mV**.
- Watch for smoke, arcing, or runaway voltage; if unsure, measure unregulated DC first: **TP_VIN+** or **TP_VIN-** vs **TP_GND1** (black probe on **TP_GND1** or **OUT GND**; roughly **&plusmn;18&ndash;22 V** per rail, no load).

---

### Step 5 &mdash; Set output voltage (**VR2**)

**Leon:** *If required adjust the output voltage (VR2) as needed for your application.*

**Mercury target: &plusmn;15.0 V** at **OUT**, **no load**.

| Measurement | DMM | Adjust | Target |
|-------------|-----|--------|--------|
| **OUT +** vs **GND** | DC V | **VR2A** | **+15.0 V** (14.9&ndash;15.1 V OK) |
| **OUT -** vs **GND** | DC V | **VR2B** | **&minus;15.0 V** |

**Tips:**

- Trim **one rail**, then the other; **re-check both** after any later **VR1** change.
- If **+** and **&minus;** at **OUT** are swapped, swap the **two AC secondary pairs** at **S1** / **S2** (not the **OUT** wires).
- **Optional (Leon table):** at **15 V**, fixed **VR2 ~402 &Omega;** can replace the trimmer later (measure your **VR2** resistance at 15 V first, then use the **outer two pads** of the **VR2** footprint).

---

### Step 6 &mdash; Set CCS current (**VR1**), still no load

**Leon:** *Adjust VR1A and VR1B to set the CSS current.*

**Measure CCS (source) current** &mdash; Leon *Measuring CSS and shunt current*:

> Measure the voltage between **TP-VIN** and **TP-CCS**. The measured voltage is the same as the current being sourced. Example: **250 mV = 250 mA**.

| Side | DMM (DC mV) | Probes | Adjust |
|------|-------------|--------|--------|
| **A (+)** | **TP_VIN+** to **TP_CCS+** | Either polarity; use **abs(mV)** or note sign consistently | **VR1A** |
| **B (&minus;)** | **TP_VIN-** to **TP_CCS-** | Same | **VR1B** |

**Reading:** **mV = mA** sourced on that half.

Leon does not give a single numeric target at step 6 (no load yet). Increase **VR1** until the CCS reading is **high enough** for the regulator to work comfortably; fine-tune after load in steps 9&ndash;10. Do **not** max the trimmers &mdash; increase gradually and watch **OUT** stay near **&plusmn;15 V**.

---

### Step 7 &mdash; Power off, connect load

**Leon:** *Power off and connect the load.*

**Mercury build:**

1. Power **off**, variac to **0**.
2. Connect **OUT** **&minus; / GND / +** to Mercury **PWRL** / **PWRR** (three-point blocks per main guide).
3. Still use conservative bring-up (variac or fused IEC) when you first energize with Mercury.

---

### Step 8 &mdash; Apply power

**Leon:** *Apply power.*

Apply mains again (variac ramp or fused inlet).

---

### Step 9 &mdash; Check **OUT** voltage and shunt current

**Leon:** *Check the output voltage and the shunt current. If the voltage is too low it's likely the CSS current is too low.*

| Check | DMM | Expect |
|-------|-----|--------|
| **+15 V** regulation | **OUT +** vs **GND** | **~15 V** (under Mercury idle) |
| **&minus;15 V** regulation | **OUT -** vs **GND** | **~&minus;15 V** |
| Shunt, half **A** | **TP_OUT+** to **TP_SHUNT+** (mV) | See step 10 |
| Shunt, half **B** | **TP_OUT-** to **TP_SHUNT-** (mV) | See step 10 |

**Shunt reading:** Leon *Measuring CSS and shunt current*:

> Measure the voltage between **TP-OUT** and **TP-SHUNT**. **50 mV = 50 mA** shunted.

If **OUT** voltage **sags** under load, **VR1** (CCS) is likely **too low** &mdash; increase **VR1A** / **VR1B** slightly, then re-check voltage and shunt.

---

### Step 10 &mdash; Trim shunt to **50&ndash;60 mA** idle

**Leon:** *Adjust the CSS current so the shunt current is round 50&ndash;60 mA.*

| Side | DMM (DC mV) | Probes | Adjust | Target |
|------|-------------|--------|--------|--------|
| **A** | **TP_OUT+** to **TP_SHUNT+** | mV = mA shunt | **VR1A** | **50&ndash;60 mV** (50&ndash;60 mA) |
| **B** | **TP_OUT-** to **TP_SHUNT-** | mV = mA shunt | **VR1B** | **50&ndash;60 mV** (50&ndash;60 mA) |

After each **VR1** tweak, re-check **&plusmn;15 V** at **OUT** (and at Mercury if convenient).

**Mercury reference load:** ~**200 mA** per rail total (stereo) &mdash; one Placid HD-BP is adequate; shunt idle **50&ndash;60 mA** per side remains a good target at idle.

---

## Quick checklist (no load, then with Mercury)

| Phase | Leon steps | Done when |
|-------|------------|-----------|
| Preset | 1&ndash;2 | **VR1** ~500 &Omega;, **VR2** ~1 k&Omega; on the outer VR footprint pads |
| Energize | 3&ndash;4 | Transformer on, variac/mains, no **OUT** load |
| Voltage | 5 | **&plusmn;15 V** at **OUT** via **VR2A** / **VR2B** |
| CCS (no load) | 6 | **TP_VIN&plusmn;** to **TP_CCS&plusmn;** reasonable per side via **VR1** |
| Load | 7&ndash;8 | Mercury on **OUT**, power restored |
| Load trim | 9&ndash;10 | **&plusmn;15 V** stable; shunt **50&ndash;60 mA** per side via **VR1** |

---

## Leon safety (always)

- Mains can **kill** &mdash; no bare HV conductors.
- **Fuse** at IEC for finished chassis (Leon); **variac** for your bench first power.
- Chassis **earth (PE)** bonded at IEC.

---

## Reference

| Document | Content |
|----------|---------|
| [Leon PDF](../docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf) | Official steps 1&ndash;10, CCS/shunt formulas |
| [`PLACID-HD-BP-ASSEMBLY.md`](PLACID-HD-BP-ASSEMBLY.md) | Build, wiring, variac, troubleshooting |
| [`../BUFFALO-MERCURY-BUILD.md`](../BUFFALO-MERCURY-BUILD.md) | System wiring after Placid is trimmed |
