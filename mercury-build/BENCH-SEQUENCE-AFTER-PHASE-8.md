# Bench sequence after Placid Phase 8

**Up:** [README.md](README.md) · [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) · [BUILD-LOG.md](BUILD-LOG.md) · [HANDOFF.md](../HANDOFF.md)

Step-by-step order for **Mercury Stage C** prep through stacked **±15 V** and **VD**, when you **do not** yet have coax **S/PDIF**. **LOCK** and audio checks are deferred.

---

## Progress (this build)

| Step | Status | Date |
|------|--------|------|
| **1** Common GND | ☑ PASS | 2026-11-06 |
| **2** DIP (coax) | ☑ PASS | 2026-11-06 |
| **3** Placid only (±15 no load) | ☑ PASS | 2026-11-06 |
| **4** Mercury ±15 + Placid CCS under load | ☑ PASS | 2026-11-08 — **CCS 220 mA**, shunt **55 mV** ([STEP4 runbook](MERCURY-STAGE-C-STEP4-CCS-TRIM.md)) |
| **5** Buffalo **VD** only | ☑ PASS | 2026-11-08 — all well; Trident barely warm |
| **6** Stack + both supplies | ☐ **NEXT** | |
| **Later** S/PDIF / Stage C audio | ☐ | |

**Confirmed from earlier logs:**

- **Placid** Phase **6**, **7**, **8 PASS** (**2026-11-05**). **±15.0 V** no-load; shunt **~50 mV**. **28013** only on Placid.
- **Centaur** **5.00 V** no Buffalo load (**2026-10-14**). **18011** only.
- **Mercury** through-hole **2026-10-14**; **R1/R2 = 60.4 Ω**.
- **Buffalo** built; **SW1** coax preset per [DIP photos](../references/BUFFALO-DIP-SWITCHES.md).

**Also read:** [BUFFALO-MERCURY-BUILD.md](../BUFFALO-MERCURY-BUILD.md) §9–§10 · [buffalo-build/BUFFALO-ASSEMBLY.md](../buffalo-build/BUFFALO-ASSEMBLY.md) §9 and §11.

**Mechanical stack:** **Buffalo** mounts **on** **Mercury** (female **1×3** on Buffalo bottom → male **IN_L** / **IN_R** on Mercury). The short [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) wording “stack Mercury” means **assemble the DAC stack** — place Buffalo onto Mercury.

---

## Terms

- **VD** — Buffalo **digital ~5 V** input. Centaur **DC_OUT +** → Buffalo **VD**; Centaur **GND** → Buffalo **GND**. Not the **±15 V** analog feed. Target under Buffalo idle: **5.00–5.10 V**, never **> 5.25 V**.
- **LOCK** — Firmware status on the Buffalo **LOCK** terminal (LED). Asserts when the DAC locks to a valid **digital input**. With **no S/PDIF** source, **no LOCK test** — that is expected.
- **Bench “star”** — One **common DC ground** (screw terminal, bus, or short heavy wires tying **GND** from Placid, Centaur, Buffalo, Mercury **PWR** centres). On wood there is no **PE** chassis; use one reference node for all DMM readings.
- **DIP** — Read at power-up. Confirm **SW1-1 ON** for coax **before** first **VD**. If you change any switch, power off **VD**, wait, then power on. See [references/BUFFALO-DIP-SWITCHES.md](../references/BUFFALO-DIP-SWITCHES.md).

---

## Without S/PDIF you can still do steps 1–6

Skip **LOCK**, output relay timing, **~2 V RMS**, and full “listen” until you have **75 Ω** coax **S/PDIF** at **44.1 kHz** (CD, streamer, [Digipi+ PRO → coax](../references/OPTIONAL-USB-INPUT.md#cheap-alternative-pi--digipi-pro--coax-spdif), etc.).

**Abort:** Variac **0** / mains off if rails run away, smoke, or Placid TO-220 / **R1** gets hot fast. If the fault looks Mercury-only, disconnect Mercury **±15** first.

---

## Step 1 — Common GND (power off)

Tie together at **one** node (do **not** connect **+15**, **−15**, or **VD** yet):

- Placid **OUT** centre **GND**
- Centaur **DC_OUT GND** (when used)
- Buffalo **GND** (when used)
- Mercury **PWRL** and **PWRR** centre **GND** (when used)

---

## Step 2 — DIP glance (power off, before Buffalo **VD**)

On Buffalo, confirm **SW1** position **1** is **ON** (lever toward silk **ON** — SW1/SW2 blocks are rotated differently; use silk, not photo “up”). Positions **2–8** and **SW2** can match [your photo decode](../references/BUFFALO-DIP-SWITCHES.md#your-board--photographed-settings-2026-10-15).

---

## Step 3 — Placid only (Stage A)

Mercury **not** connected. Buffalo **not** powered. **28013** only.

1. Bring up mains/variac as on **2026-11-05**.
2. DMM **COM** on common GND. **OUT+** vs GND: ~**+15.0 V**. **OUT−** vs GND: ~**−15.0 V**.
3. Shunt: **TP_OUT+** → **TP_SHUNT+** ~**50 mV**. **TP_OUT−** → **TP_SHUNT−** ~**50 mV**.
4. If either rail is far from ±15 V, **stop** — do not power Mercury.

---

## Step 4 — Mercury analog idle (Buffalo **unstacked**, **VD** open)

**Historical:** First connect at Phase **8** CCS (**~65 mA**) collapsed rails — fixed **2026-11-08** via [MERCURY-STAGE-C-STEP4-CCS-TRIM.md](MERCURY-STAGE-C-STEP4-CCS-TRIM.md) (**direct commission:** **CCS 220 mA**, shunt **55 mV**, dummy **270 Ω** optional).

Power off. Wire Placid **OUT** to **both** Mercury **PWRL** and **PWRR** (**+**, **GND**, **−** each). Confirm **silk** at every screw, not wire colour (6-pos fan-out is OK if mapped correctly). A **2-pin +/GND** only is **not** full **±15**.

1. Power Placid only.
2. At **PWRL** and **PWRR**: **+** and **−** vs each block’s **GND** — ~**+15 V** / **−15 V**.
3. Re-check Placid shunt (**50–60 mV** each half). If **±15** collapses, raise **VR1** (higher Ω → more CCS) per runbook.
4. Log readings. Power off.

---

## Step 5 — Buffalo digital only (Stage B, **skip LOCK**)

Power off. **Mercury ±15 disconnected** or Placid off. **Do not** stack yet.

Wire Centaur → Buffalo **VD** / **GND** ([BUFFALO-ASSEMBLY.md](../buffalo-build/BUFFALO-ASSEMBLY.md) §9). Verify silk **+/−** on the **2-pin** block. **18011** only. Short, adequately heavy wire (~**500 mA** peaks).

1. Confirm Centaur **~5.00–5.10 V** at **DC_OUT** before Buffalo **VD** is tied.
2. Connect **GND**, then **VD**. Power Centaur. **VD** vs Buffalo **GND**: **5.0–5.25 V** — **stop** if **> 5.25 V**.
3. Trident **OUT** vs GND: **~3.3 V** (×2) and **~1.25–1.35 V** (**1.3** module).
4. Short run OK; **1.3 V** Trident hottest — use heatsinks for long runs. Power off.
5. **Do not** expect **LOCK** without S/PDIF.

**Logged 2026-11-08:** PASS — all well; Trident **barely warm**.

---

## Step 6 — Stack, both supplies, still no audio

Power off.

1. Mercury on bench; **lower Buffalo** onto **IN_L** / **IN_R** until headers seat (standoffs as per kit).
2. Restore common GND, Placid → both **PWR** blocks, Centaur → **VD**.
3. Power Placid + Centaur. Re-check **VD** and Mercury **±15 V**.
4. Re-check Placid **shunt** (~**50–60 mV**) — **VD** on Buffalo may shift analog idle slightly.
5. Without digital input, relays may not engage; **LOCK** may be inactive. Optional: SE vs GND only to catch gross DC faults (**many volts**).
6. Paste log block into [BUILD-LOG.md](BUILD-LOG.md) · note **LOCK: N/A (no S/PDIF)**.

```text
Step 6 — stack, both PSUs (YYYY-MM-DD)
  VD vs GND: ___ V
  Mercury PWRL +/-: ___ / ___ V   PWRR +/-: ___ / ___ V
  Placid shunt+/-: ___ / ___ mV   CCS+/-: ___ / ___ mV
  LOCK: N/A
  PASS: Y/N
```

---

## Later — coax S/PDIF at 44.1 kHz

**SW1-1 ON.** Centre → **SPDIF**, shield → adjacent **GND**; **75 Ω** coax.

1. Connect cable, power-cycle.
2. **LOCK** → LED / status; wait for Mercury output relay.
3. SE: ~**0 V DC**; balanced **~2 V RMS** order (level depends on filter/volume).

Full checklist items: [MERCURY-STAGE-C-CHECKLIST.md](MERCURY-STAGE-C-CHECKLIST.md) and [BUFFALO-MERCURY-BUILD.md](../BUFFALO-MERCURY-BUILD.md) §10 Stage C.
