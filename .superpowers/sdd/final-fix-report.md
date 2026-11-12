# Final whole-branch docs review — fix report

**Date:** 2026-10-15  
**Scope:** Important + selected Minor findings (docs only, no git)

## Status

**Complete** — all requested Important items and selected Minors applied.

## Files changed

| File | Changes |
|------|---------|
| `references/USB-IAN-CANADA-AUDIOPHONICS.md` | Power/isolation warning; FifoPi firmware & MCLK bring-up; ASCII box borders; price disclaimer; “top-tier model” wording |
| `BUFFALO-MERCURY-BUILD.md` | §1.3 “What to buy” ~5 V row → Ian Canada power pointer |
| `.superpowers/sdd/final-fix-report.md` | This report |

## Summary of fixes

1. **Power / isolation:** Merged redundant supply bullets; added explicit warning to keep Amanero/input-side and FifoPi output/Buffalo-side on separate supplies and grounds; pointed to FifoPi manual for rail mapping; retained “do not load Centaur.”
2. **Firmware:** New “Firmware and clocks (FifoPi path)” under Equivalence — no Cronus-style Amanero slave flash; use Ian Canada / BridgePi-FifoPi Amanero firmware; leave FifoPi MCLK unconnected for first bring-up with on-board Buffalo 100 MHz clock.
3. **ASCII diagrams:** Stack flow boxes use 18-character borders aligned with `OPTIONAL-USB-INPUT.md`.
4. **Prices:** Softened to ballpark compiled 2026-10-15, not live-checked; verify on product page.
5. **BUFFALO-MERCURY-BUILD §1.3:** ~5 V row links to USB-IAN-CANADA Power section for Ian Canada stack.
6. **Wording:** Q7 III “flagship” → “top-tier model.”

## Not done / deferred

- No FifoPiMa product URL added (not verified in this pass).
