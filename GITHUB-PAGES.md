# Publish these docs on GitHub Pages

**Buffalo III SE Pro + Mercury DAC** — DIY build manual (coax S/PDIF, optional USB / Ian Canada).

The static site is generated into the **`docs/`** folder from Markdown in **`publish/`**. Vendor PDFs already in `docs/` are **preserved**.

## 1. Build the site locally (after doc edits)

```powershell
cd C:\Users\JanHerman\Downloads\buffalo-mercury-build
npm install
npm run build:pages
```

That refreshes HTML under `docs/` from `publish/`, copies diagrams and photos, and leaves `*.pdf` alone. Then commit and push.

## 2. Turn on GitHub Pages

1. Push this repo to GitHub (public or private with Pages enabled).
2. Repo → **Settings** → **Pages**.
3. **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** (or `master`)
   - Folder: **`/docs`**
4. Save. Wait 1–2 minutes.

## 3. Share the URL

After Pages is enabled:

`https://YOURUSER.github.io/YOUR-REPO/`

Useful entry points:

- Home: `/`
- Workshop guide: `/BUILD.html`
- S/PDIF & USB: `/inputs.html`
- DIP switches: `/reference/dip-switches.html`
- Ian Canada USB: `/reference/ian-canada-usb.html`

## Notes

- The site is **public** when the repo (or Pages) is public.
- Edit Markdown under **`publish/`** (not the generated HTML), then run `npm run build:pages` again.
- Private workshop logs (`HANDOFF.md`, Placid session notes, `BUILD-LOG.md`) are **not** published.
- Do not delete vendor PDFs in `docs/` — the build script is written to keep them.
