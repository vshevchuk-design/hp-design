// Font comparison: the Advisors mockup in the three candidate fonts, plus a
// viewer to flip between them. Plus Jakarta Sans won and is now the DS font,
// so the mockup itself is the "current" option and Sora is kept as the old one.
// Output: docs/designs/font-compare.html + font-compare-advisors-<font>.html
// (docs/designs/ because vercel.json only serves the root pages and /designs/*.html)
import { readFileSync, writeFileSync } from "node:fs";

const SRC = "docs/designs/advising-advisors-app.html";
const OUT = "docs/designs";
const FONTS = [
  { id: "sora", name: "Sora (previous)", family: "Sora", q: "Sora:wght@400;500;600;700" },
  { id: "manrope", name: "Manrope", family: "Manrope", q: "Manrope:wght@400;500;600;700" },
  { id: "inter", name: "Inter", family: "Inter", q: "Inter:wght@400;500;600;700" },
  { id: "dmsans", name: "DM Sans", family: "DM Sans", q: "DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700" },
];
const SORA_LINK = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
const SORA_FAMILY = 'font-family: "Plus Jakarta Sans", system-ui, sans-serif;';

const src = readFileSync(SRC, "utf8");
if (!src.includes(SORA_LINK) || !src.includes(SORA_FAMILY)) throw new Error("Jakarta link or font-family not found in " + SRC);

for (const f of FONTS) {
  const html = src
    .replace(SORA_LINK, `https://fonts.googleapis.com/css2?family=${f.q}&display=swap`)
    .replace(SORA_FAMILY, `font-family: "${f.family}", system-ui, sans-serif;`)
    .replace("<title>Advisors — mockup</title>", `<title>Advisors — ${f.family}</title>`);
  writeFileSync(`${OUT}/font-compare-advisors-${f.id}.html`, html);
}

const opts = [{ id: "jakarta", name: "Plus Jakarta Sans (current)", src: "advising-advisors-app.html" }]
  .concat(FONTS.map((f) => ({ id: f.id, name: f.name, src: `font-compare-advisors-${f.id}.html` })));

const viewer = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Font comparison — Advisors</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600&display=swap" rel="stylesheet" />
<style>
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; }
body { display: flex; flex-direction: column; font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 13px; color: #121921; background: #e6e8eb; }
.bar { flex-shrink: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding: 8px 16px; background: #fff; border-bottom: 1px solid #dadde0; }
.bar b { font-weight: 600; }
.seg { display: inline-flex; gap: 4px; padding: 4px; border-radius: 12px; background: #e6e8eb; }
.seg button { height: 32px; padding: 0 12px; border: 0; border-radius: 8px; background: none; color: #5d6a7a; font: inherit; cursor: pointer; white-space: nowrap; }
.seg button[aria-pressed="true"] { background: #fff; color: #121921; font-weight: 600; }
.note { color: #5d6a7a; font-size: 12px; }
.stage { flex: 1; min-height: 0; display: flex; justify-content: center; overflow: auto; }
iframe { display: block; width: 100%; height: 100%; border: 0; background: #fff; }
.stage.is-phone iframe { width: 390px; height: 844px; margin: 16px 0; border-radius: 16px; box-shadow: 0 2px 8px rgba(21, 25, 30, 0.1); }
</style>
</head>
<body>
<div class="bar">
  <b>Font</b>
  <div class="seg" id="fonts">${opts.map((o, i) => `<button type="button" data-src="${o.src}" aria-pressed="${i === 0}">${o.name}</button>`).join("")}</div>
  <b>Width</b>
  <div class="seg" id="widths"><button type="button" data-w="full" aria-pressed="true">Full</button><button type="button" data-w="phone" aria-pressed="false">Phone 390</button></div>
  <span class="note">The Advisors mockup with only the font changed. Use its state bar to see the other states.</span>
</div>
<div class="stage" id="stage"><iframe id="frame" src="${opts[0].src}" title="Advisors"></iframe></div>
<script>
(function () {
  var frame = document.getElementById("frame"), stage = document.getElementById("stage");
  function press(group, btn) { group.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === btn); }); }
  document.getElementById("fonts").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; press(this, b); frame.src = b.dataset.src; });
  document.getElementById("widths").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; press(this, b); stage.classList.toggle("is-phone", b.dataset.w === "phone"); });
})();
</script>
</body>
</html>
`;
writeFileSync(`${OUT}/font-compare.html`, viewer);
console.log("font-compare: " + FONTS.length + " versions + viewer");
