### Task 4: Final consistency pass

**Files:**
- Read-only review of all files touched in Tasks 1â€“3

**Interfaces:**
- Consumes: completed docs
- Produces: checklist against the spec success criteria

- [ ] **Step 1: Spec coverage checklist**

Confirm each item:

1. Reader can order an Ian Canada stack from Audiophonics and map it to Buffalo pads  
2. README, HANDOFF, Â§1.3, OPTIONAL-USB-INPUT all reach the new page  
3. Tone has no â€œgolden standardâ€ / â€œ100%â€ / â€œultimateâ€ marketing  
4. Prices marked ballpark + dated  
5. HdmiPi not in main BOM (brief note only)  
6. TPA Hermes/Cronus section still intact  

- [ ] **Step 2: Grep for banned hype and Dutch leftovers**

```powershell
Select-String -Path "references\USB-IAN-CANADA-AUDIOPHONICS.md","references\OPTIONAL-USB-INPUT.md" -Pattern "golden standard|100%|ultimate|gouden|verkrijgbaar|tegenhanger" -CaseSensitive:$false
```

Expected: no matches in the new/edited Ian Canada content.

- [ ] **Step 3: Done**

Report paths changed and note that git commits were skipped if the folder is not a repository.

---

## Self-review (plan vs spec)

| Spec requirement | Task |
|------------------|------|
| New deep page | Task 1 |
| Overview in OPTIONAL-USB-INPUT | Task 2 |
| Â§1.3, README, HANDOFF, OFFICIAL-LINKS | Task 3 |
| English, factual tone, ballpark prices, Buffalo depth, no HdmiPi deep-dive | Tasks 1â€“4 |
| Success criteria verification | Task 4 |

No placeholders remaining. Commit steps are conditional on git existing.
