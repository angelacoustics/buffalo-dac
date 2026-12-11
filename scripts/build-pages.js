/**
 * Build a static GitHub Pages site into /docs from publish/ Markdown.
 * Preserves vendor PDFs and docs/_extract. Run: npm run build:pages
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "publish");
const OUT = path.join(ROOT, "docs");
let marked;

/** Markdown under publish/ → HTML under docs/ */
const MD_FILES = [
  "README.md",
  "BUILD.md",
  "inputs.md",
  "pi-streamer.md",
  "modules/placid.md",
  "modules/centaur.md",
  "modules/buffalo.md",
  "modules/mercury.md",
  "reference/dip-switches.md",
  "reference/ian-canada-usb.md",
  "reference/fifopi-q3-pi3b.md",
  "reference/links.md",
];

/** Project folders copied into docs/ (alongside generated HTML) */
const COPY_FROM_ROOT = [
  { from: "diagrams", to: "diagrams" },
  { from: "photos", to: "photos" },
  { from: "buffalo-build/photos", to: "buffalo-build/photos" },
  { from: "placid-hd-bp-build/photos", to: "placid-hd-bp-build/photos" },
  { from: "centaur-build/photos", to: "centaur-build/photos" },
  { from: "mercury-build/photos", to: "mercury-build/photos" },
];

/** Never delete these under docs/ */
const PRESERVE_NAMES = new Set([
  "_extract",
]);

function isPdf(name) {
  return /\.pdf$/i.test(name);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "_tmp_pdf") continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyRecursive(from, to);
    else fs.copyFileSync(from, to);
  }
}

function mdPathToHtmlPath(relMd) {
  const norm = relMd.replace(/\\/g, "/");
  if (norm.toLowerCase() === "readme.md") return "index.html";
  if (norm.toLowerCase().endsWith("/readme.md")) {
    return norm.slice(0, -"README.md".length) + "index.html";
  }
  return norm.replace(/\.md$/i, ".html");
}

function rewriteMdLinks(html) {
  return html.replace(
    /href="([^"]+)\.md(#[^"]*)?"/gi,
    (_, base, hash = "") => {
      // Absolute URLs (GitHub source files) stay as written.
      if (/^https?:\/\//i.test(base)) return `href="${base}.md${hash}"`;
      // Keep ../ and ./ prefixes so nested pages (modules/, reference/) resolve.
      const cleaned = base.replace(/^\.\//, "");
      let target;
      if (/readme$/i.test(cleaned) || cleaned === "" || cleaned.endsWith("/")) {
        const dir = cleaned.replace(/readme$/i, "").replace(/\/$/, "");
        target = dir ? `${dir}/index.html` : "index.html";
      } else {
        target = `${cleaned}.html`;
      }
      return `href="${target}${hash}"`;
    }
  );
}

function promoteMermaid(html) {
  return html.replace(
    /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
    (_, code) => {
      const decoded = code
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"');
      return `<div class="mermaid">${decoded}</div>`;
    }
  );
}

function pageTemplate({ title, bodyHtml, depth }) {
  const prefix = depth ? "../".repeat(depth) : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <link rel="stylesheet" href="${prefix}assets/site.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
  <script defer src="${prefix}assets/site.js"></script>
</head>
<body>
  <header class="top">
    <a class="brand" href="${prefix}index.html">Buffalo + Mercury DAC</a>
    <nav>
      <a href="${prefix}index.html">Home</a>
      <a href="${prefix}BUILD.html">Build guide</a>
      <a href="${prefix}inputs.html">S/PDIF &amp; USB</a>
      <a href="${prefix}pi-streamer.html">Pi streamer</a>
      <a href="${prefix}reference/dip-switches.html">DIP switches</a>
      <a href="${prefix}reference/links.html">Links</a>
    </nav>
  </header>
  <main class="doc">
${bodyHtml}
  </main>
  <footer class="foot">
    <p>Buffalo III SE Pro + Mercury — Twisted Pear DIY DAC build guide. Mains voltages are lethal — work safely.</p>
    <p>Public GitHub Pages site · regenerate with <code>npm run build:pages</code></p>
  </footer>
</body>
</html>
`;
}

function titleFromMd(md, fallback) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].replace(/[*_`]/g, "") : fallback;
}

function clearGeneratedHtml() {
  const generated = [
    "index.html",
    "BUILD.html",
    "inputs.html",
    "GITHUB-PAGES.html",
    "modules",
    "reference",
    "assets",
    "diagrams",
    "photos",
    "buffalo-build",
    "placid-hd-bp-build",
    "centaur-build",
    "mercury-build",
  ];
  for (const name of generated) {
    const p = path.join(OUT, name);
    if (!fs.existsSync(p)) continue;
    // Never remove a PDF that happens to share a name
    if (fs.statSync(p).isFile() && isPdf(name)) continue;
    fs.rmSync(p, { recursive: true, force: true });
  }
}

function buildOne(relMd) {
  const src = path.join(SRC, relMd);
  if (!fs.existsSync(src)) {
    console.warn("skip missing", relMd);
    return;
  }
  const md = fs.readFileSync(src, "utf8");
  let body = marked.parse(md);
  body = rewriteMdLinks(body);
  body = promoteMermaid(body);

  const outRel = mdPathToHtmlPath(relMd);
  const outPath = path.join(OUT, outRel);
  ensureDir(path.dirname(outPath));
  const depth = outRel.split("/").length - 1;
  const title = titleFromMd(md, outRel);
  fs.writeFileSync(outPath, pageTemplate({ title, bodyHtml: body, depth }), "utf8");
  console.log("wrote", outRel);
}

function writeAssets() {
  ensureDir(path.join(OUT, "assets"));
  fs.writeFileSync(
    path.join(OUT, "assets", "site.css"),
    fs.readFileSync(path.join(__dirname, "site.css"), "utf8")
  );
  fs.writeFileSync(
    path.join(OUT, "assets", "site.js"),
    fs.readFileSync(path.join(__dirname, "site.js"), "utf8")
  );
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
}

function listPreservedPdfs() {
  if (!fs.existsSync(OUT)) return;
  for (const name of fs.readdirSync(OUT)) {
    if (PRESERVE_NAMES.has(name) || isPdf(name)) {
      console.log("preserve", name);
    }
  }
}

async function main() {
  ({ marked } = await import("marked"));
  ensureDir(OUT);
  listPreservedPdfs();
  clearGeneratedHtml();
  writeAssets();

  for (const { from, to } of COPY_FROM_ROOT) {
    const src = path.join(ROOT, from);
    if (!fs.existsSync(src)) {
      console.warn("skip copy missing", from);
      continue;
    }
    copyRecursive(src, path.join(OUT, to));
    console.log("copied", from, "→", to);
  }

  // Also publish GITHUB-PAGES.md from project root if present
  const gp = path.join(ROOT, "GITHUB-PAGES.md");
  if (fs.existsSync(gp)) {
    const md = fs.readFileSync(gp, "utf8");
    let body = marked.parse(md);
    body = rewriteMdLinks(body);
    fs.writeFileSync(
      path.join(OUT, "GITHUB-PAGES.html"),
      pageTemplate({ title: "Publish on GitHub Pages", bodyHtml: body, depth: 0 }),
      "utf8"
    );
    console.log("wrote GITHUB-PAGES.html");
  }

  for (const rel of MD_FILES) buildOne(rel);

  console.log("\nDone. Vendor PDFs in docs/ were left in place. Enable GitHub Pages on /docs.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
