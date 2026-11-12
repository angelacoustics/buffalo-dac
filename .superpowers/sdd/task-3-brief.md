### Task 3: Cross-links in main guide, README, HANDOFF, OFFICIAL-LINKS

**Files:**
- Modify: `BUFFALO-MERCURY-BUILD.md` Â§1.3 deep-dive sentence (~line 149)
- Modify: `README.md` Start-here / folder table USB row
- Modify: `HANDOFF.md` System Input row + Documentation map
- Modify: `references/OFFICIAL-LINKS.md` add Ian Canada / Audiophonics rows after the Optional USB row

**Interfaces:**
- Consumes: both USB markdown paths
- Produces: one-or-two-click navigation from indexes

- [ ] **Step 1: Edit `BUFFALO-MERCURY-BUILD.md` Â§1.3**

Change the deep-dive sentence from only OPTIONAL-USB-INPUT to:

```markdown
**Deep dive (coax vs USB, Amanero / Hermes / Cronus, Audiophonics Ian Canada alternative, bring-up):** [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) Â· [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md).
```

After the Twisted Pear front-end paragraph / mermaid (after the Cronus slave-firmware sentence ~line 185), add:

```markdown
**Audiophonics path:** if Hermes/Cronus are unavailable, use **Amanero + Ian Canada BridgePi + FifoPi** instead â€” details in [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md).
```

- [ ] **Step 2: Edit `README.md`**

In the Start-here table, change the Optional USB row to:

```markdown
| **Optional USB input (vs coax S/PDIF)** | [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) Â· Ian Canada / Audiophonics: [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) Â· main guide [Â§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial) |
```

- [ ] **Step 3: Edit `HANDOFF.md`**

Update the Input row to mention Ian Canada:

```markdown
| Input | **Coax S/PDIF** (default); optional **USB â†’ IÂ²S** â€” [Â§1.3](BUFFALO-MERCURY-BUILD.md#13-optional-usb-input-i2s-serial), [`references/OPTIONAL-USB-INPUT.md`](references/OPTIONAL-USB-INPUT.md) (Amanero / Hermes / Cronus), [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) (Audiophonics / Ian Canada) |
```

Add a Documentation map row (near the DIP switches row):

```markdown
| [`references/USB-IAN-CANADA-AUDIOPHONICS.md`](references/USB-IAN-CANADA-AUDIOPHONICS.md) | Audiophonics-orderable USB stack (Amanero + BridgePi + FifoPi) |
```

- [ ] **Step 4: Edit `references/OFFICIAL-LINKS.md`**

After the Optional USB input (this repo) row, add:

```markdown
| **USB Ian Canada / Audiophonics (this repo)** | [`USB-IAN-CANADA-AUDIOPHONICS.md`](USB-IAN-CANADA-AUDIOPHONICS.md) â€” BridgePi + FifoPi alternative to Hermes/Cronus |
| Audiophonics â€” Amanero | https://www.audiophonics.fr/en/194_amanero |
| Audiophonics â€” Ian Canada | https://www.audiophonics.fr/en/227_ian-canada |
| Audiophonics â€” FifoPi Q7 III | https://www.audiophonics.fr/en/interface-modules/ian-canada-fifopi-q7-iii-p-18656.html |
| Audiophonics â€” BridgePi | https://www.audiophonics.fr/en/diy-kits-and-boards/ian-canada-bridgepi-p-14709.html |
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

