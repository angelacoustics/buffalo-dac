### Task 2: Overview section in `OPTIONAL-USB-INPUT.md`

**Files:**
- Modify: `references/OPTIONAL-USB-INPUT.md` â€” insert **after** the Cronus subsection (after the Amanero firmware paragraph ending ~line 97) and **before** `## Wiring to the Buffalo`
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
| Amanero | Amanero + BridgePi | USB â†’ IÂ²S |
| Hermes | FifoPi (isolator) | Galvanic isolation |
| Cronus | FifoPi (FIFO / reclock) | Reclocking |

This does **not** change Buffalo wiring: still **DCK / D1 / D2 / GND**, same DIP rules below. Full BOM, ballpark prices, power notes, and bring-up: [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md).

---
```

Also update the top nav line of `OPTIONAL-USB-INPUT.md` to include the new page, e.g. append:

` Â· **Audiophonics / Ian Canada:** [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md)`

- [ ] **Step 2: Verify section order**

```powershell
Select-String -Path "references\OPTIONAL-USB-INPUT.md" -Pattern "^## "
```

Expected headings include, in order: â€¦ `Twisted Pear stackâ€¦` content, then `## Audiophonics alternative (Ian Canada)`, then `## Wiring to the Buffalo`, then `## Power`, then `## Bring-up order`, then `## Further reading`.

- [ ] **Step 3: Commit (skip if no git)**

```bash
git add references/OPTIONAL-USB-INPUT.md
git commit -m "docs: link Ian Canada Audiophonics alternative from USB overview"
```

---

