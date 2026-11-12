const fs = require("fs");
const path = require("path");
const dir = __dirname;
const svg = fs
  .readFileSync(path.join(dir, "system-wiring.svg"), "utf8")
  .replace(/^\s*<\?xml[^>]*>\s*/i, "");
const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Buffalo + Mercury - system wiring diagram</title>
  <style>
    body { margin: 0; background: #e8e8e8; font-family: Segoe UI, Arial, sans-serif; }
    header { padding: 12px 16px; background: #1b4d1e; color: #fff; font-size: 14px; }
    header a { color: #b8e6bc; margin-right: 12px; }
    main { padding: 12px; overflow: auto; }
    .diagram { display: block; max-width: 100%; margin: 0 auto; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.15); }
  </style>
</head>
<body>
  <header>
    <strong>System wiring diagram</strong>
    <a href="../BUFFALO-MERCURY-BUILD.md">Build guide (section 1.2)</a>
    <a href="system-wiring.svg" download>Download SVG</a>
  </header>
  <main>
${svg}
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(dir, "system-wiring.html"), html, "utf8");
console.log("Wrote system-wiring.html (embedded SVG)");
