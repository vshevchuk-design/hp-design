// Advisor → Settings mockups. Sources: exports/page-mockups/settings/src/<slug>.html (partials),
// wrapped here in the shared shell (top bar, settings menu, base.css, base.js) →
// exports/page-mockups/settings/<slug>.html, one self-contained handoff file per page.
// Usage: node tools/build-advisor-settings.mjs [slug …]   (no slug = all + index.html)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "exports/page-mockups/settings"), src = path.join(out, "src");
const read = (f) => fs.readFileSync(path.join(src, f), "utf8");
const nav = JSON.parse(read("nav.json")), icons = JSON.parse(read("icons.json"));
const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
const font = fs.readFileSync(path.join(root, "assets/fonts/plus-jakarta-sans/PlusJakartaSans-latin.woff2")).toString("base64");
const all = nav.flatMap(([, items]) => items);
const part = (t, n) => { const m = t.match(new RegExp(`^@@${n}[^\\n]*\\n([\\s\\S]*?)(?=^@@\\w+|(?![\\s\\S]))`, "m")); return m ? m[1].trim() : ""; };

function build(slug, label) {
  const t = read(slug + ".html"), meta = JSON.parse(part(t, "meta")), note = part(t, "note"), css = part(t, "style"), body = part(t, "body"), js = part(t, "script");
  if (!note.startsWith("<!--") || !note.endsWith("-->")) throw new Error(slug + ": @@note must be one HTML comment");
  const badge = (s) => (s === "checklist" ? `<span class="badge b-amber" aria-label="8 of 9 done">8/9</span>` : s === "system-status" ? `<span class="badge b-danger">Jobs stopped</span>` : "") + (s === slug ? `<span class="badge b-amber" data-unsaved hidden>Unsaved</span>` : "");
  const link = ([s, l]) => `<a href="${s}.html"${s === slug ? ' aria-current="page"' : ""}><span>${l}</span>${badge(s)}</a>`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
${note}
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${label} · Settings</title>
<style>
@font-face { font-family: "Plus Jakarta Sans"; font-weight: 200 800; font-display: swap; src: url("data:font/woff2;base64,${font}") format("woff2"); }
${read("base.css")}
${css}
</style>
</head>
<body>

<!-- mockup-only: state switcher, do not build -->
<div class="mk" role="toolbar" aria-label="Mockup states">
  <b>Mockup</b>
${meta.states.map(([k, l]) => `  <button type="button" data-go="${k}">${l}</button>`).join("\n")}
</div>

<!-- SETTINGS SHELL: the same on every settings page; build it once as the settings layout -->
<!-- ui-next: TopBar | title "Settings" with the institution name under it; search, Help and the global Settings button on the right -->
<!-- data: the institution chosen in Preferences -->
<!-- phone: search and Help show only their icons (40×40, with aria-labels); side padding 16px. Tablet: search shows only its icon -->
<header class="topbar">
  <div class="topbar__t"><b>Settings</b><span>PeopleSoft University · switch institutions in Preferences</span></div>
  <!-- ui-next: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K -->
  <!-- action: opens the settings search window over the page; choosing a result opens its page and scrolls to that card. The window itself is not designed here -->
  <button class="topsearch" type="button" aria-label="Search settings, lists and guides" data-toast="Search window: not designed here">${ic("search")}<span>Search settings, lists and guides</span><i class="kbd">⌘K</i></button>
  <!-- ui-next: Button | variant="outline", size="base", info icon, "Help" -->
  <!-- action: opens the app's Help panel, as on the live page. Not designed here -->
  <button class="btn" type="button" aria-label="Help" data-toast="Help panel: not designed here">${ic("info")}<span class="hide-sm">Help</span></button>
  <!-- ui-next: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About -->
  <span class="pos"><button class="iconbtn iconbtn--outline" type="button" aria-label="Settings and preferences" aria-haspopup="menu" aria-expanded="false" aria-controls="prefs-menu">${ic("settings")}</button><div class="menu" id="prefs-menu" role="menu" aria-label="Preferences" hidden><button class="mi" role="menuitem" type="button">Institutions</button><button class="mi" role="menuitem" type="button">About</button></div></span>
</header>

<div class="shell">
  <!-- ui-next: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text) -->
  <!-- data: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule -->
  <!-- rule: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge -->
  <!-- phone: below 1024px the menu is replaced by the "Section" SelectField above the page title -->
  <nav class="snav" aria-label="Settings sections">
${nav.map(([g, items]) => `    <div class="snav__g">${g ? `<div class="snav__h">${g}</div>` : ""}${items.map(link).join("")}</div>`).join("\n")}
  </nav>
  <main class="smain">
    <!-- ui-next: SelectField | label "Section"; shown only below 1024px instead of the side menu -->
    <!-- action: choosing a page opens it -->
    <div class="snavsel field"><span class="lbl" id="sec-l">Section</span><div class="pos"><button class="select" type="button" aria-labelledby="sec-l" aria-haspopup="listbox" aria-expanded="false" aria-controls="sec-lb"><span>${label}</span>${ic("chevD")}</button><div class="listbox" id="sec-lb" data-keepnav hidden>${all.map(([s, l]) => `<a class="opt" href="${s}.html" style="color:inherit"${s === slug ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</div></div></div>
    <!-- /SETTINGS SHELL -->
${body}
  </main>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<!-- mockup-only: state switching and fake saves, do not build -->
<script>
var SM_ICONS = ${JSON.stringify(icons)};
${read("base.js")}
${js}
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(out, slug + ".html"), html);
  return slug;
}
const want = process.argv.slice(2);
const done = all.filter(([s]) => (!want.length || want.includes(s)) && fs.existsSync(path.join(src, s + ".html"))).map(([s, l]) => build(s, l));
console.log("built", done.length, "of", all.length, done.join(", "));
