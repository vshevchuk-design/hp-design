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
const help = JSON.parse(read("help.json"));
const part = (t, n) => { const m = t.match(new RegExp(`^@@${n}[^\\n]*\\n([\\s\\S]*?)(?=^@@\\w+|(?![\\s\\S]))`, "m")); return m ? m[1].trim() : ""; };

// Page guide and search: help.json holds the guides and terms; the search index is read from the pages themselves
const text = (s) => s.replace(/<!--[\s\S]*?-->/g, "").replace(/<span class="(pos|req|opt-t|muted)[\s\S]*$/, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const findIndex = (() => {
  const items = [], S = help.search, seen = new Set();
  const add = (x) => { const id = x.s + x.y + x.p + x.t; if (seen.has(id)) return; seen.add(id); if (S.words[x.t] || (x.y === "section" && S.words[x.s])) x.k = S.words[x.t] || S.words[x.s]; if (S.values[x.t] && x.y === "setting") x.v = S.values[x.t]; if (S.changed.includes(x.t) && x.y === "setting") x.c = 1; items.push(x); };
  const skip = /^(Search|Filter|Show|Department|From|To|Unit|Subject|Message|Schedule shown|Service|Offering|Cohort|Go to|Applies to|For how long|Services can't|Term|About )\b/i;
  for (const [g, pages] of nav) for (const [s, l] of pages) {
    const b = part(read(s + ".html"), "body"), where = g ? `${g} / ${l}` : l, d = b.match(/<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/);
    add({ s, y: "section", t: l, p: g || "Settings", d: d ? text(d[1]) : "", h: `${s}.html` });
    if (s === "advisor-availability") continue; // a calendar, not a list of settings
    for (const c of b.split(/(?=<section class="card)/).slice(1)) {
      const id = (c.match(/^<section class="card[^>]*?\sid="([^"]+)"/) || [])[1], h = c.match(/<h2[^>]*>([\s\S]*?)<\/h2>(?:\s*<p[^>]*>([\s\S]*?)<\/p>)?/); if (!id || !h || !text(h[1]) || /^(qcard|svform|dform|todo|done|about-var|access)$/.test(id)) continue;
      const inner = c.split(/<\/section>/)[0], name = text(h[1]).replace(/ \d+$/, ""), at = (t) => `${s}.html#find=${encodeURIComponent(id + (t ? "|" + t : ""))}`;
      add({ s, y: /class="tablewrap|<table/.test(inner) ? "list" : "setting", t: name, p: where, d: text(h[2] || ""), h: at(name) });
      for (const r of inner.split(/(?=<div class="srow[ "]|<div class="field[ "])/).slice(1)) { // one row, or one field, at a time
        const m = r.match(/^<div class="srow[ "][^>]*>\s*(?:<!--[\s\S]*?-->\s*)*<div class="srow__text"><b[^>]*>([\s\S]*?)<\/b>(?:\s*<span(?! class="pos)[^>]*>([\s\S]*?)<\/span>)?/), f = !m && r.match(/^<div class="field[^>]*>\s*(?:<!--[\s\S]*?-->\s*)*(?:<div class="lblrow">)?\s*<(label|span)[^>]*>([\s\S]*?)<\/\1>/);
        if (m) { const t = text(m[1]), sw = r.match(/role="switch"[^>]*aria-checked="(true|false)"/); if (t && !skip.test(t) && (t !== name || sw)) add({ s, y: "setting", t, p: `${where} / ${name}`, d: text(m[2] || ""), v: sw ? (sw[1] === "true" ? "On" : "Off") : undefined, h: at(t) }); }
        else if (f) { const t = text(f[2]).replace(/ ?\*$/, ""), hint = r.match(/<p class="hint"[^>]*>([\s\S]*?)<\/p>/); if (t && t.length < 60 && !skip.test(t)) add({ s, y: "setting", t, p: `${where} / ${name}`, d: hint ? text(hint[1]) : "", h: at(t) }); }
      }
    }
    (help.pages[s]?.guides || []).forEach(([t, steps], i) => add({ s, y: "guide", t, p: where, d: [steps[0]].flat()[0], h: `${s}.html#help=g${i}` }));
  }
  for (const [t, d] of Object.entries(help.terms)) { const s = Object.keys(help.pages).find((k) => (help.pages[k].terms || []).includes(t)); add({ s, y: "term", t, p: all.find(([x]) => x === s)[1], d, h: `${s}.html#help=${encodeURIComponent(t)}` }); }
  return { groups: nav.map(([g]) => g).filter(Boolean), examples: S.examples, items };
})();
// href and name in double quotes, so the site build can rename the links
const findJs = JSON.stringify(findIndex).replace(/</g, "\\u003c");
const helpPanel = (slug, label) => {
  const h = help.pages[slug] || {}, step = (x) => { if (typeof x === "string") return `<li>${esc(x)}</li>`; const m = x[1].match(/^([a-z-]+)#(.*)$/); return `<li>${esc(x[0])} ${m ? `<a class="linkbtn" href="${m[1]}.html#find=${encodeURIComponent(m[2])}">Show</a>` : `<button class="linkbtn" type="button" data-at="${esc(x[1])}">Show</button>`}</li>`; };
  return `<!-- ui-next: SlideOverPanel | right, 480px, title "Page guide", with an overlay -->
  <!-- data: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out -->
  <!-- action: "Page guide" beside the page title opens it; X, Escape or a click outside closes it -->
  <!-- phone: the panel covers the whole width -->
  <div class="help" id="help" hidden><div class="scrim" data-help-x></div><aside class="help__p" role="dialog" aria-modal="true" aria-labelledby="help-t">
    <div class="help__h"><h2 id="help-t">Page guide</h2><button class="iconbtn" type="button" data-help-x aria-label="Close page guide">${ic("x")}</button></div>
    <div class="help__b">
      <section><h3>About ${esc(label)}</h3><p>${h.about}</p></section>${h.guides ? `
      <!-- ui-next: Accordion | one guide open at a time, the first one open; steps are a numbered list -->
      <!-- action: "Show" scrolls to that setting and outlines it for 2.4 seconds; the panel closes first. A step about another page opens that page at the setting -->
      <section><h3>How to</h3><div class="help__acc">${h.guides.map(([n, st], i) => `<details name="guide"${i ? "" : " open"}><summary><span>${esc(n)}</span>${ic("chevD")}</summary><ol>${st.map(step).join("")}</ol></details>`).join("")}</div></section>` : ""}${h.terms ? `
      <section><h3>Terms</h3><dl>${h.terms.map((x) => `<dt>${esc(x)}</dt><dd>${esc(help.terms[x])}</dd>`).join("")}</dl></section>` : ""}
    </div></aside></div>`;
};
const findDialog = `<!-- ui-next: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides" -->
<!-- data: every setting, list, guide and term on the pages this user may open, with the setting's current value -->
<!-- action: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field -->
<!-- rule: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out -->
<!-- state: empty field: eight examples. Nothing found: "No settings match …" with a hint -->
<!-- phone: the window covers the whole screen; the keyboard hints are hidden -->
<div class="dlg cmdk" id="find" role="dialog" aria-modal="true" aria-label="Search settings" hidden><div class="scrim" data-close></div><div class="dlg__win">
  <div class="cmd__in">${ic("search")}<input id="find-q" type="text" role="combobox" aria-expanded="true" aria-controls="find-l" aria-autocomplete="list" autocomplete="off" spellcheck="false" aria-label="Search settings, lists and guides" placeholder="Search settings, lists and guides" data-nodirty /><button class="iconbtn" type="button" data-close aria-label="Close search">${ic("x")}</button></div>
  <div class="cmd__q" id="find-c" hidden></div>
  <div class="cmd__l" id="find-l" role="listbox" aria-label="Results"></div>
  <div class="cmd__f"><span class="cmd__k"><i class="kbd">↑</i><i class="kbd">↓</i>Move</span><span class="cmd__k"><i class="kbd">Enter</i>Open</span><span class="cmd__k"><i class="kbd">Esc</i>Close</span><span class="cmd__k">Operators: in: is: type:</span><span data-n role="status"></span></div>
</div></div>`;

function build(slug, label) {
  const t = read(slug + ".html"), meta = JSON.parse(part(t, "meta")), note = part(t, "note"), css = part(t, "style"), body = part(t, "body"), js = part(t, "script");
  if (!note.startsWith("<!--") || !note.endsWith("-->")) throw new Error(slug + ": @@note must be one HTML comment");
  // the title doubles as the section switcher below 1024px
  let hits = 0;
  const titled = body.replace(/( *)(<div class="phead"[^>]*>(?:<div>)?)<h1>([^<]*)<\/h1>/, (m, sp, open, h) => { hits++; return `${sp}<!-- ui-next: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "<page>, change section". From 1024px up it is plain text, because the side menu is there -->\n${sp}<!-- action: opens the settings sections (the side menu above) -->\n${sp}${open}<h1><button class="ptitle" type="button" id="nav-btn" aria-expanded="false" aria-controls="snav">${h}<span class="vh">, change section</span><span class="ptitle__i">&#8288;${ic("chevD")}</span></button></h1>`; });
  if (!hits) throw new Error(slug + ": no page title to make the section switcher from");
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
${read("shell.css")}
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

<!-- SETTINGS SHELL: the same on every settings page; build it once as the settings layout -->
<!-- ui-next: TopBar | title "Settings" with the institution name under it; search and the global Settings button on the right -->
<!-- data: the institution chosen in Preferences -->
<!-- rule: the menu button of the app's general navigation will stand at the left end of this bar; it is not part of this page and is not drawn here. The settings sections open from the page title, never from that button -->
<!-- phone: side padding 16px; the line under "Settings" is cut with "…"; a tap on it shows all of it. Phone and tablet: search shows only its icon (40×40, with an aria-label), white like the button beside it -->
<header class="topbar">
  <div class="topbar__t"><b>Settings</b>
    <!-- ui-next: Popover | the institution line, one line, cut with "…" when it doesn't fit; a tap or click on a cut line opens the whole text under it. When it fits, it is plain text and not a button -->
    <div class="pos topbar__s"><button class="topbar__sub" type="button" id="sub-btn" aria-expanded="false" aria-controls="sub-pop" disabled>PeopleSoft University · switch institutions in Preferences</button><span class="popover" id="sub-pop" hidden>PeopleSoft University · switch institutions in Preferences</span></div></div>
  <!-- ui-next: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K -->
  <!-- action: opens the settings search window (Command, at the end of this file) -->
  <button class="topsearch" type="button" id="find-btn" aria-haspopup="dialog" aria-label="Search settings, lists and guides">${ic("search")}<span>Search settings, lists and guides</span><i class="kbd" data-mod>⌘K</i></button>
  <!-- ui-next: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About -->
  <span class="pos"><button class="iconbtn iconbtn--outline" type="button" aria-label="Settings and preferences" aria-haspopup="menu" aria-expanded="false" aria-controls="prefs-menu">${ic("settings")}</button><div class="menu" id="prefs-menu" role="menu" aria-label="Preferences" hidden><button class="mi" role="menuitem" type="button">Institutions</button><button class="mi" role="menuitem" type="button">About</button></div></span>
</header>

<div class="shell">
  <!-- ui-next: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text) -->
  <!-- data: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule -->
  <!-- rule: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge -->
  <!-- action: a group title closes or opens its group; a closed group shows how many pages it holds. Closed groups stay closed on the next page; the group of the open page starts open -->
  <!-- phone: below 1024px the same menu drops down from the page title, 8px under it. Phone: as wide as the screen less 16px on each side. Tablet: 320px. It scrolls inside when long and opens at the current page. A tap outside or Escape closes it, choosing a page opens that page -->
  <div class="snav__scrim" data-nav-x hidden></div>
  <nav class="snav" id="snav" aria-label="Settings sections">
${nav.map(([g, items], i) => `    <div class="snav__g">${g ? `<button class="snav__h${items.some(([s]) => s === slug) ? " has-cur" : ""}" type="button" data-g="${g}" aria-expanded="true" aria-controls="nav-${i}"><span>${g}</span><span class="count snav__n">${items.length}</span>${ic("chevD")}</button>` : ""}<div class="snav__l" id="nav-${i}">${items.map(link).join("")}</div></div>`).join("\n")}
  </nav>
  <main class="smain">
    <!-- /SETTINGS SHELL -->
${titled}
  </main>
  ${helpPanel(slug, label)}
</div>
${findDialog}
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<!-- mockup-only: state switching and fake saves, do not build -->
<script>
var SM_ICONS = ${JSON.stringify(icons)};
${read("base.js")}
${js}
var SM_PAGE = "${slug}", SM_FIND = ${findJs};
${read("shell.js")}
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(out, slug + ".html"), html);
  return slug;
}
// index.html: every page with who it is for, what it does, its data calls and states — read from the page notes
function index() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const field = (n, k) => { const m = n.match(new RegExp(`^${k}:\\s*([\\s\\S]*?)(?=\\n[A-Z][A-Z ]+[:(]|\\n[A-Z ]+ \\(|-->)`, "m")); return m ? m[1].replace(/\s+/g, " ").replace(/\s*\((?:which permission|OPEN QUESTIONS)[^)]*\)/g, "").trim() : ""; };
  const row = ([s, l]) => { const t = read(s + ".html"), n = part(t, "note"), st = JSON.parse(part(t, "meta")).states; const q = (n.split(/OPEN QUESTIONS/).pop().match(/^\s*\d+\./gm) || []).length;
    return `<tr><td><a href="${s}.html"><b>${l}</b></a><br><span>${st.length} states · ${q} open questions</span></td><td>${esc(field(n, "PURPOSE"))}</td><td>${esc(field(n, "FOR"))}</td></tr>`; };
  fs.writeFileSync(path.join(out, "index.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Settings mockups</title><style>
@font-face { font-family: "Plus Jakarta Sans"; font-weight: 200 800; src: url("data:font/woff2;base64,${font}") format("woff2"); }
${read("base.css")}
.ix { max-width: 1200px; margin: 0 auto; padding: 32px; display: flex; flex-direction: column; gap: 24px; } .ix table { table-layout: fixed; } .ix td { vertical-align: top; } .ix td:first-child { padding-left: 24px; } .ix td span, .ix td + td { color: var(--text-2); font-size: 12px; } .ix td:first-child { width: 28%; } .ix td:last-child { width: 32%; }
@media (max-width: 767px) { .ix { padding: 24px 16px; } .ix tr { display: block; padding: 12px 16px; border-top: 1px solid var(--border); } .ix td, .ix td:first-child, .ix td:last-child { display: block; width: auto; padding: 2px 0; border: 0; } }
</style></head><body><main class="ix"><div class="phead"><div><h1>Settings mockups</h1><p>${all.length} pages of advisor Settings. Each file opens on its own, with developer notes inside and its states in the dark bar.</p></div></div>
${nav.map(([g, items]) => `<section class="card panel"><div class="scard__head"><div><h2>${g || items[0][1]}</h2></div></div><table><tbody>${items.map(row).join("")}</tbody></table></section>`).join("\n")}
</main></body></html>`);
}
const want = process.argv.slice(2);
const done = all.filter(([s]) => (!want.length || want.includes(s)) && fs.existsSync(path.join(src, s + ".html"))).map(([s, l]) => build(s, l));
console.log("built", done.length, "of", all.length, done.join(", "));
if (!want.length && done.length === all.length) index();
