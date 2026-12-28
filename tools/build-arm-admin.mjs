// ARM Admin mockups (everything in the ARM Admin menu except Settings, which build-advisor-settings.mjs makes).
// Sources: exports/page-mockups/arm-admin/src/<slug>.html (partials) + the Settings kit's base.css, base.js, icons.json
// → exports/page-mockups/arm-admin/<slug>.html, one self-contained handoff file per page.
// Usage: node tools/build-arm-admin.mjs [--set=advisor|analytics] [slug …]   (no set = arm-admin; no slug = all + index.html)
// The other sets live in exports/page-mockups/<set>/ and share arm-admin's extra.css and list.js. A nav.json section may add
// "css" / "js" (files in the set's src, on every page of the section) and "head" (a partial between the TopBar and the tabs).
// A page's @@meta "tab": "<slug>" marks that tab as current on a sub-page.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SETS = { "arm-admin": ["ARM Admin", "pages of the ARM Admin menu"], advisor: ["Advisor", "pages of the Advisor menu"], analytics: ["Analytics", "Analytics pages"] };
const args = process.argv.slice(2), set = (args.find((a) => a.startsWith("--set=")) || "--set=arm-admin").slice(6), [setName, setWhat] = SETS[set];
const adminSrc = path.join(root, "exports/page-mockups/arm-admin/src");
const out = path.join(root, "exports/page-mockups", set), src = path.join(out, "src"), kit = path.join(root, "exports/page-mockups/settings/src");
const read = (f, d = src) => fs.readFileSync(path.join(d, f), "utf8");
const nav = JSON.parse(read("nav.json")), icons = { ...JSON.parse(read("icons.json", kit)), back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" };
const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const font = fs.readFileSync(path.join(root, "assets/fonts/plus-jakarta-sans/PlusJakartaSans-latin.woff2")).toString("base64");
const face = `@font-face { font-family: "Plus Jakarta Sans"; font-weight: 200 800; font-display: swap; src: url("data:font/woff2;base64,${font}") format("woff2"); }`;
const all = nav.flatMap((g) => g.pages.map(([s, l]) => [s, l, g]));
const part = (t, n) => { const m = t.match(new RegExp(`^@@${n}[^\\n]*\\n([\\s\\S]*?)(?=^@@\\w+|(?![\\s\\S]))`, "m")); return m ? m[1].trim() : ""; };

function build(slug, label, g) {
  const t = read(slug + ".html"), meta = JSON.parse(part(t, "meta")), note = part(t, "note"), css = part(t, "style"), body = part(t, "body"), js = part(t, "script"), end = part(t, "end");
  if (!note.startsWith("<!--") || !note.endsWith("-->")) throw new Error(slug + ": @@note must be one HTML comment");
  const title = meta.title || g.title, cur = meta.tab || slug, tabs = g.tabs.some(([s]) => s === cur);
  const extra = (k) => (g[k] || []).filter((f) => fs.existsSync(path.join(src, f))).map((f) => read(f)).join("\n"), head = g.head && fs.existsSync(path.join(src, g.head)) ? read(g.head) : "";
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
${note}
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(label)} · ${esc(g.section)}</title>
<style>
${face}
${read("base.css", kit)}
${read("extra.css", adminSrc)}
${extra("css")}
${css}
</style>
</head>
<body>

<!-- mockup-only: state switcher, do not build -->
<div class="mk" role="toolbar" aria-label="Mockup states">
  <a href="index.html" style="color:#fff;font-weight:600;text-decoration:underline">All pages</a>
  <b>Mockup</b>
${meta.states.map(([k, l]) => `  <button type="button" data-go="${k}">${l}</button>`).join("\n")}
</div>

<!-- PAGE SHELL: the same on every ${setName} page. The app's own side menu (${setName} → ${esc(g.section)}) is on the left of the real page; it is not part of this mockup -->
<!-- ui-next: TopBar | ${meta.back ? "back button, " : ""}page title Text as="h1", ${end ? "this page's own links or buttons, " : ""}then the global Settings button on the right -->
<!-- phone: side padding 16px; a long title is cut with "…" -->
<header class="topbar">
${meta.back ? `  <!-- ui-next: AnchorButton | variant="outline", size="base", back arrow only, aria-label "${esc(meta.back[1])}" -->\n  <!-- action: a link to ${esc(meta.back[1].replace(/^Back to /, ""))} -->\n  <a class="iconbtn iconbtn--outline" href="${meta.back[0]}.html" aria-label="${esc(meta.back[1])}">${ic("back")}</a>\n` : ""}  <h1>${esc(title)}</h1>
  <div class="topbar__end">
${end}
  <!-- ui-next: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About -->
  <span class="pos"><button class="iconbtn iconbtn--outline" type="button" aria-label="Settings and preferences" aria-haspopup="menu" aria-expanded="false" aria-controls="prefs-menu">${ic("settings")}</button><div class="menu" id="prefs-menu" role="menu" aria-label="Preferences" hidden><button class="mi" role="menuitem" type="button">Institutions</button><button class="mi" role="menuitem" type="button">About</button></div></span>
  </div>
</header>
${head}
${tabs ? `<!-- ui-next: Tabs | the pages of ${esc(g.section)}; underlined tabs in a white row under the TopBar, current one marked -->
<!-- action: each tab has its own address, so it opens as a link and Back returns to the previous tab -->
<!-- phone: the row scrolls sideways -->
<nav class="utabs sectabs" aria-label="${esc(g.section)}">${g.tabs.map(([s, l]) => `<a class="utab" href="${s}.html"${s === cur ? ' aria-current="page"' : ""}>${esc(l)}</a>`).join("")}</nav>
` : ""}<!-- /PAGE SHELL -->
<main class="amain${meta.narrow ? " amain--narrow" : ""}">
${body}
</main>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

${(g.vendor || []).map((f) => `<!-- the real chart library, so the charts here are the ones developers build with -->\n<script src="vendor/${f}"></script>`).join("\n")}
<!-- mockup-only: state switching and fake saves, do not build -->
<script>
var SM_ICONS = ${JSON.stringify(icons)};
${read("base.js", kit)}
${read("list.js", adminSrc)}
${extra("js")}
${js}
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(out, slug + ".html"), html);
  return slug;
}
function index() {
  const field = (n, k) => { const m = n.match(new RegExp(`^${k}:\\s*([\\s\\S]*?)(?=\\n[A-Z][A-Z ]+[:(]|\\n[A-Z ]+ \\(|-->)`, "m")); return m ? m[1].replace(/\s+/g, " ").replace(/\s*\((?:which permission|OPEN QUESTIONS)[^)]*\)/g, "").trim() : ""; };
  const row = ([s, l]) => { const t = read(s + ".html"), n = part(t, "note"), st = JSON.parse(part(t, "meta")).states, q = (n.split(/OPEN QUESTIONS/).pop().match(/^\s*\d+\./gm) || []).length;
    return `<tr><td><a href="${s}.html"><b>${esc(l)}</b></a><br><span>${st.length} states · ${q} open questions</span></td><td>${esc(field(n, "PURPOSE"))}</td><td>${esc(field(n, "FOR"))}</td></tr>`; };
  fs.writeFileSync(path.join(out, "index.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>${setName} mockups</title><style>
${face}
${read("base.css", kit)}
.ix { max-width: 1200px; margin: 0 auto; padding: 32px; display: flex; flex-direction: column; gap: 24px; } .ix table { table-layout: fixed; } .ix td { vertical-align: top; } .ix td:first-child { padding-left: 24px; } .ix td span, .ix td + td { color: var(--text-2); font-size: 12px; } .ix td:first-child { width: 28%; } .ix td:last-child { width: 32%; }
@media (max-width: 767px) { .ix { padding: 24px 16px; } .ix tr { display: block; padding: 12px 16px; border-top: 1px solid var(--border); } .ix td, .ix td:first-child, .ix td:last-child { display: block; width: auto; padding: 2px 0; border: 0; } }
</style></head><body><main class="ix"><div class="phead"><div><h1>${setName} mockups</h1><p>${all.length} ${setWhat}. Each file opens on its own, with developer notes inside and its states in the dark bar. The Settings pages have <a href="../settings/index.html">their own overview</a>.</p></div></div>
${nav.map((g) => `<section class="card panel"><div class="scard__head"><div><h2>${esc(g.section)}</h2></div></div><table><tbody>${g.pages.map(row).join("")}</tbody></table></section>`).join("\n")}
</main></body></html>`);
}
const want = args.filter((a) => !a.startsWith("--"));
const done = all.filter(([s]) => (!want.length || want.includes(s)) && fs.existsSync(path.join(src, s + ".html"))).map(([s, l, g]) => build(s, l, g));
console.log("built", done.length, "of", all.length, done.join(", "));
if (!want.length && done.length === all.length) index();
