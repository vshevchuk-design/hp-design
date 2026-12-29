// Designs → Start here → ARM Page Inventory (docs/designs/all-pages.html).
// Every page in one list, grouped the way people meet them (Admin, Advisor, Student), each with a link to its prototype.
// Data: tools/lib/page-list-data.mjs. Pages that are drawn but missing there are listed automatically at the end of
// their role. ARM only: designs of other products are in the Designs menu (user, 2026-12-29).
// Each drawn page also gets a Markdown file with its notes, docs/designs/notes/<page>.md (tools/lib/page-notes.mjs).
// Run after the prototypes are built: node tools/build-design-all-pages.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderNav, DESIGN_PRODUCTS } from "./lib/nav.mjs";
import { cssVarName, renderRootVars } from "./lib/css-vars.mjs";
import { CURRENT, RETIRED, HANDED, NAMES } from "./lib/page-list-data.mjs";
import { pageNotes } from "./lib/page-notes.mjs";
import { DOCS_CHROME_CSS, viewerCss, load, resolve, resolveToken, px, typoCss, iconOf, esc } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "docs/designs");
const comp = (n) => load(`tokens/components/${n}.tokens.json`).component[n];
const badge = comp("badge"), checkbox = comp("checkbox"), search = comp("search"), button = comp("button").outline;

// ---- colours: every role is read from the component's own token file ----
const paths = new Set();
const c = (node) => { const p = node.$value.replace(/[{}]/g, ""); paths.add(p); return `var(${cssVarName(p)})`; };
const d = (node) => px(resolve(node.$value));
const sb = search.size.base, ss = search.state, cs = checkbox.state;
const TONES = { Admin: "violet", Advisor: "blue", Student: "green", draft: "amber", handed: "green" };
const bsize = badge.size.base;
const badgeCss = `.badge { display: inline-flex; align-items: center; height: ${d(bsize.height)}; padding: 0 ${d(bsize.paddingX)}; border-radius: ${d(badge.radius)}; ${typoCss(resolveToken(bsize.label))} white-space: nowrap; background: ${c(badge.role.neutral.tint.bg)}; color: ${c(badge.role.neutral.tint.text)}; }
.badge--regular { font-weight: ${resolve(badge.regular.fontWeight.$value)}; }
${[...new Set(Object.values(TONES))].map((t) => `.badge--${t} { background: ${c(badge.color[t].tint.bg)}; color: ${c(badge.color[t].tint.text)}; }`).join("\n")}`;

const bs = button.size.sm, bst = button.state;
const css = `
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box; height: ${d(bs.height)}; padding: 0 ${d(bs.paddingX)}; border: 1px solid ${c(bst.default.border)}; border-radius: ${d(button.radius)}; background: var(--bg-card); color: ${c(bst.default.label)}; font-family: inherit; ${typoCss(resolveToken(bs.label))} text-decoration: none; white-space: nowrap; cursor: pointer; }
.btn svg { width: ${d(bs.iconSize)}; height: ${d(bs.iconSize)}; flex: none; color: ${c(bst.default.icon)}; }
.btn:hover { background: ${c(bst.hover.fill)}; } .btn:active { background: ${c(bst.pressed.fill)}; }
.btn:focus-visible { outline: ${d(bst.focused.ringWidth)} solid ${c(bst.focused.ringColor)}; outline-offset: ${d(bst.focused.ringOffset)}; }
.btn[aria-disabled="true"] { border-color: ${c(bst.disabled.border)}; color: ${c(bst.disabled.label)}; cursor: default; }
main { font-family: var(--tok-family-sans); }
main { min-width: 0; }
.sub { display: block; -webkit-line-clamp: unset; }
.bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 12px 16px; align-items: center; padding: 12px 0; margin-top: 24px; background: var(--bg-page); }
.bar .tabs { max-width: 100%; overflow-x: auto; scrollbar-width: none; }
.search { flex: 1 1 240px; min-width: 0; box-sizing: border-box; display: flex; align-items: center; gap: ${d(sb.gap)}; height: ${d(sb.height)}; padding: 0 ${d(sb.paddingX)}; border: 1px solid ${c(ss.default.border)}; border-radius: ${d(search.radius)}; background: ${c(ss.default.bg)}; }
.search:hover { border-color: ${c(ss.hover.border)}; background: ${c(ss.hover.bg)}; }
.search:focus-within { border-color: ${c(ss.focus.border)}; }
.search svg { width: ${d(sb.iconSize)}; height: ${d(sb.iconSize)}; flex: none; color: ${c(ss.default.icon)}; }
.search input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0; background: none; color: ${c(ss.default.value)}; font-family: inherit; ${typoCss(resolveToken(search.value))} }
.search input::placeholder { color: ${c(ss.default.placeholder)}; opacity: 1; }
.search input::-webkit-search-cancel-button { display: none; }
.search button { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 4px; background: none; cursor: pointer; }
.search button svg { color: ${c(ss.populated.clearIcon)}; }
[hidden] { display: none !important; }
.under { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; min-height: 24px; font-size: 14px; color: var(--text-secondary); }
.ck { display: inline-flex; align-items: center; gap: ${d(checkbox.size.gap)}; min-height: 24px; cursor: pointer; }
.ck input { appearance: none; flex: none; width: ${d(checkbox.size.box)}; height: ${d(checkbox.size.box)}; margin: 0; border: ${d(checkbox.size.borderWidth)} solid ${c(cs.default.border)}; border-radius: ${d(checkbox.radius)}; background: ${c(cs.default.bg)}; cursor: pointer; display: grid; place-items: center; }
.ck input:hover { border-color: ${c(cs.hover.border)}; background: ${c(cs.hover.bg)}; }
.ck input:checked { border-color: ${c(cs.checked.border)}; background: ${c(cs.checked.bg)}; }
.ck input:checked::after { content: ""; width: 5px; height: 10px; margin-top: -3px; border: solid ${c(cs.checked.icon)}; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.ck input:focus-visible, .open:focus-visible, .search button:focus-visible, .paths a:focus-visible { outline: 2px solid ${c(cs.focused.ringColor)}; outline-offset: 2px; }
${badgeCss}
.role { container-type: inline-size; margin-top: 32px; }
.role > h2, .role > h3 { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; margin: 0 0 16px; font-size: 24px; line-height: 32px; font-weight: 700; }
.role > h3 { font-size: 18px; line-height: 24px; }
.role small { font-size: 14px; font-weight: 400; color: var(--text-secondary); }
.sec { margin-bottom: 20px; border: 1px solid var(--border); border-radius: 12px; background: var(--bg-card); overflow: hidden; }
.sec__head { display: grid; gap: 8px; padding: 16px 20px; }
.sec__title { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.sec__title h3, .sec__title h4 { margin: 0 4px 0 0; font-size: 18px; line-height: 24px; font-weight: 700; }
.paths { display: grid; gap: 4px; font-size: 14px; line-height: 20px; color: var(--text-secondary); }
.paths b { display: inline-block; margin-right: 8px; font-weight: 600; color: var(--text-primary); }
.paths a, .open { color: var(--accent); font-weight: 600; text-decoration: none; }
.paths a:hover, .row:hover .open { text-decoration: underline; }
.row, .cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) 88px 152px 88px 72px; gap: 4px 16px; align-items: center; padding: 12px 20px; border-top: 1px solid var(--border); font-size: 14px; line-height: 20px; }
.row { position: relative; }
.cols { padding-top: 8px; padding-bottom: 8px; font-size: 12px; line-height: 16px; font-weight: 600; color: var(--text-secondary); }
.dl, .cks { position: relative; z-index: 1; display: flex; gap: 8px; }
.cks { display: contents; } .cks .ck { position: relative; z-index: 1; justify-self: start; }
.cks .ck span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.row:has(.open):hover { background: var(--bg-card-hover); }
.row .cks .ck::before { content: ""; position: absolute; inset: -8px; }
.name { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-weight: 600; }
.row.done .name span:first-child { font-weight: 400; color: var(--text-secondary); text-decoration: line-through; }
.open::after { content: ""; position: absolute; inset: 0; }
.now { overflow-wrap: anywhere; } .now small { display: block; font-size: 12px; line-height: 16px; color: var(--text-secondary); }
.now:empty { color: var(--text-secondary); }
.none { color: var(--text-secondary); }
.retired { margin-top: 48px; padding-top: 32px; border-top: 1px solid var(--border); }
.retired > h2 { margin: 0 0 8px; font-size: 24px; line-height: 32px; }
.retired > p { margin: 0; max-width: 78ch; font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
.nothing { margin: 48px 0; text-align: center; font-size: 14px; color: var(--text-secondary); }
@container (max-width: 860px) {
  .cols { display: none; }
  .row { grid-template-columns: minmax(0, 1fr) auto; gap: 8px 16px; padding-top: 16px; padding-bottom: 16px; }
  .name, .now { grid-column: 1 / -1; } .now { margin-top: -4px; } .now:empty { display: none; }
  .now::before { content: "New: "; color: var(--text-secondary); }
  .cks { grid-column: 1 / -1; display: flex; gap: 24px; } .cks .ck span { position: static; width: auto; height: auto; clip-path: none; }
}
@media (max-width: 767px) {
  .bar { margin: 16px -16px 0; padding: 8px 16px; gap: 8px; }
  .bar .search { flex-basis: 100%; }
  .search input { font-size: 16px; }
  .sec { margin: 0 -16px 16px; border-left: 0; border-right: 0; border-radius: 0; }
  .sec__head, .row { padding-left: 16px; padding-right: 16px; }
}`;

// ---- targets ----
const KIND = { p: "Page", t: "Tab", f: "Form", r: "Record" };
const SETS = { advisor: "advisor-", "arm-admin": "arm-admin-", analytics: "analytics-", settings: "advisor-settings-" };
const used = new Set(), bad = [];
function link(target) {
  let [, base, hash = ""] = target.match(/^([^#]+)(.*)$/);
  const [s, slug] = base.split("/");
  const file = slug ? SETS[s] + slug : base;
  const full = path.join(out, file + ".html");
  used.add(file);
  if (!fs.existsSync(full)) { bad.push(target + ": no file"); return { file, href: file + ".html" }; }
  const html = fs.readFileSync(full, "utf8");
  if (hash.startsWith("##")) { hash = hash.slice(1); if (!html.includes(`id="${hash.slice(1)}"`)) bad.push(target + ": no such part"); }
  else if (hash) { const k = hash.slice(1); if (!html.includes(`data-go="${k}"`) && !html.includes(`data-state="${k}"`) && !html.includes(`"${k}"`)) bad.push(target + ": no such state"); if (slug) hash = "#state=" + k; }
  return { file, href: file + ".html" + hash };
}
const handed = (file) => HANDED.includes(file);

// ---- drawn, but not in the list ----
const titles = [];
for (const s of ["settings", "arm-admin", "advisor", "analytics"]) {
  const nav = JSON.parse(fs.readFileSync(path.join(root, "exports/page-mockups", s, "src/nav.json"), "utf8"));
  for (const g of nav) for (const [slug, title] of Array.isArray(g) ? g[1] : g.pages) titles.push({ set: s, slug, title, group: s === "settings" ? "Settings" : g.section });
}
const flat = (list) => list.flatMap((r) => r.sections.flatMap((s) => [...s.rows.map((x) => x[2]), s.by && s.by[1]])).filter(Boolean);
[...flat(CURRENT), ...flat(RETIRED)].forEach(link);
const extra = (sets) => titles.filter((t) => sets.includes(t.set) && !used.has(SETS[t.set] + t.slug)).map((t) => [t.title, "p", `${t.set}/${t.slug}`, t.group]);
const adminExtra = extra(["settings", "arm-admin", "analytics"]), advisorExtra = extra(["advisor"]);
// the Advisor designs that are not in the list: kept until the new pages are reviewed
const overview = new Set(["all-pages", "advisor-pages", "analytics", "arm-admin-pages", "advisor-settings"]);
const older = Object.values(DESIGN_PRODUCTS).find((p) => p.label === "Advisor");
for (const [k, i] of Object.entries(older ? older.items : {})) if (!overview.has(k) && !used.has(k) && !used.has(k + "-app") && !used.has(k + "-v7-app")) advisorExtra.push([i.label + ", first version", "p", k, "Kept until the new pages are reviewed"]);

const EXTRA = "Drawn, not in the inventory";
const roles = CURRENT.map((r) => ({ ...r, sections: [...r.sections] }));
if (adminExtra.length) roles[0].sections.push({ name: EXTRA, extra: true, rows: adminExtra });
if (advisorExtra.length) roles[1].sections.push({ name: EXTRA, extra: true, rows: advisorExtra });

// ---- html ----
const files = new Map(); // prototype file -> the rows that lead to it
const fileOf = (l) => fs.existsSync(path.join(out, l.file + "-app.html")) ? l.file + "-app" : l.file; // a viewer page downloads the prototype inside it
function section(role, s, old) {
  const H = old ? "h4" : "h3";
  const drawn = s.rows.filter((r) => r[2]).map((r) => link(r[2]).file), dev = drawn.filter(handed).length;
  const status = !drawn.length ? "" : dev === drawn.length ? `<span class="badge badge--${TONES.handed}">With developers</span>` : dev ? `<span class="badge badge--${TONES.draft}">Draft, ${dev} with developers</span>` : `<span class="badge badge--${TONES.draft}">Draft</span>`;
  const menu = s.extra ? "" : s.menu ? "CX + PIA menus" : s.pia ? "PIA only" : "No menu entry";
  const lines = [s.menu && `<div><b>CX</b>${esc(s.menu)}</div>`, s.pia && `<div><b>PIA</b>${esc(s.pia)}</div>`, s.ours && `<div><b>In our design</b>${esc(s.ours)}</div>`,
    s.by && `<div><b>Replaced by</b><a href="${esc(link(s.by[1]).href)}" target="_blank" rel="noopener">${esc(s.by[0])}</a></div>`].filter(Boolean).join("");
  return `<section class="sec"><div class="sec__head"><div class="sec__title"><${H}>${esc(s.name)}</${H}><span class="badge badge--${TONES[role]}">${role}</span>${menu && `<span class="badge">${menu}</span>`}${status}</div>${lines && `<div class="paths">${lines}</div>`}</div>
<div class="cols" aria-hidden="true"><span>Page today</span><span>In the new design</span><span>Design</span><span>Download</span><span>Design ready</span><span>Reviewed</span></div>
${s.rows.map(([name, kind, target, note]) => {
    const l = target && link(target), key = [old ? "old" : "", role, s.name, name].join("|");
    const now = l ? (s.extra ? name : (NAMES[s.name] || {})[name]) : "";
    if (l && !now) bad.push(`${s.name} > ${name}: no name in NAMES`);
    const f = l && fileOf(l);
    if (f) files.set(f, [...(files.get(f) || []), { old: s.extra ? "New, or not in the list of pages" : name, now, menu: s.menu || s.pia || "" }]);
    const ck = (kindOf, label, on) => `<label class="ck"><input type="checkbox" data-${kindOf}="${esc(key)}"${on ? " data-on" : ""} aria-label="${esc(name)}: ${label.toLowerCase()}"><span aria-hidden="true">${label}</span></label>`;
    return `<div class="row" data-q="${esc([name, now, s.name, s.menu || s.pia || "", note || "", l ? l.file : ""].join(" ").toLowerCase())}"><div class="name"><span>${esc(name)}</span><span class="badge badge--regular">${KIND[kind]}</span></div><div class="now">${esc(now)}${note ? `<small>${esc(note)}</small>` : ""}</div>${l ? `<a class="open" href="${esc(l.href)}" target="_blank" rel="noopener" aria-label="Open ${esc(name)}">Open design</a><div class="dl"><a class="btn" href="${f}.html" download="${f}.html" data-html aria-label="Download HTML: ${esc(name)}">${iconOf("download", "")}HTML</a><a class="btn" href="notes/${f}.md" download="${f}.md" aria-label="Download MD: ${esc(name)}">${iconOf("download", "")}MD</a></div>` : `<span class="none">Not drawn</span><span></span>`}<div class="cks">${l ? ck("r", "Design ready", handed(l.file)) : "<span></span>"}${ck("k", "Reviewed")}</div></div>`;
  }).join("\n")}</section>`;
}
const count = (r) => r.sections.reduce((n, s) => n + s.rows.length, 0);
const block = (r, old) => { const H = old ? "h3" : "h2"; return `<div class="role" data-role="${r.role}"><${H}>${esc(r.title || r.role)} <small><span class="n">${count(r)}</span> pages</small></${H}>\n${r.sections.map((s) => section(r.role, s, old)).join("\n")}</div>`; };
const current = roles.map((r) => block(r, false)).join("\n"), retired = RETIRED.map((r) => block(r, true)).join("\n");
if (bad.length) { console.error("broken targets:\n" + [...new Set(bad)].join("\n")); process.exit(1); }

const js = `(function () {
  var KEY = "hp-all-pages-reviewed", READY = "hp-all-pages-ready", done = {}, ready = {}, role = "all";
  try { done = JSON.parse(localStorage.getItem(KEY) || "{}"); ready = JSON.parse(localStorage.getItem(READY) || "{}"); } catch (e) {}
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = document.getElementById("q"), clear = document.getElementById("q-clear"), hide = document.getElementById("hide"), rows = $(".row");
  function draw() {
    var words = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), shown = 0;
    rows.forEach(function (r) {
      var box = r.querySelector("[data-k]"), rb = r.querySelector("[data-r]"), on = !!done[box.dataset.k];
      box.checked = on; if (rb) rb.checked = rb.dataset.r in ready ? !!ready[rb.dataset.r] : rb.hasAttribute("data-on"); r.classList.toggle("done", on);
      var ok = (role === "all" || r.closest(".role").dataset.role === role) && !(hide.checked && on) && words.every(function (w) { return r.dataset.q.indexOf(w) >= 0; });
      r.hidden = !ok; if (ok) shown++;
    });
    $(".sec").forEach(function (s) { s.hidden = !s.querySelector(".row:not([hidden])"); });
    $(".role").forEach(function (r) { var n = $(".row:not([hidden])", r).length; r.hidden = !n; r.querySelector(".n").textContent = n; r.querySelector("small").lastChild.textContent = n === 1 ? " page" : " pages"; });
    $(".retired").forEach(function (r) { r.hidden = !r.querySelector(".row:not([hidden])"); });
    document.getElementById("nothing").hidden = shown > 0;
    clear.hidden = !q.value;
    document.getElementById("progress").textContent = $("[data-r]").filter(function (b) { return b.checked; }).length + " design ready, " + rows.filter(function (r) { return r.classList.contains("done"); }).length + " of " + rows.length + " reviewed" + (shown < rows.length ? ", showing " + shown : "");
  }
  $(".bar .tab").forEach(function (t) { t.addEventListener("click", function () {
    role = t.dataset.role;
    $(".bar .tab").forEach(function (x) { x.classList.toggle("tab--active", x === t); x.setAttribute("aria-pressed", x === t); });
    draw();
  }); });
  q.addEventListener("input", draw); hide.addEventListener("change", draw);
  clear.addEventListener("click", function () { q.value = ""; draw(); q.focus(); });
  document.getElementById("list").addEventListener("change", function (e) {
    var k = e.target.dataset.k, rk = e.target.dataset.r;
    if (rk) { ready[rk] = e.target.checked ? 1 : 0; try { localStorage.setItem(READY, JSON.stringify(ready)); } catch (x) {} draw(); return; }
    if (!k) return;
    if (e.target.checked) done[k] = 1; else delete done[k];
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (x) {}
    draw();
  });
  // HTML download: one file that opens on its own. Styles, scripts, fonts and pictures go inside it, links to other pages lead to the site
  function get(u, as) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r[as](); }); }
  function data(u) { return get(u, "blob").then(function (b) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = no; f.readAsDataURL(b); }); }); }
  function swap(s, re, fn) { var found = []; s.replace(re, function () { found.push([].slice.call(arguments)); return ""; }); return Promise.all(found.map(fn)).then(function (out) { var i = 0; return s.replace(re, function () { return out[i++]; }); }); }
  function pack(url) {
    var abs = function (u, base) { return new URL(u, base || url).href; };
    return get(url, "text").then(function (s) {
      return swap(s, /<link rel="stylesheet" href="(\\.\\.\\/[^"]+)"\\s*\\/?>/g, function (m) { var css = abs(m[1]); return get(css, "text").then(function (t) { return swap(t, /url\\(["']?([^"')]+)["']?\\)/g, function (n) { return /^data:/.test(n[1]) ? n[0] : data(abs(n[1], css)).then(function (d) { return 'url("' + d + '")'; }); }); }).then(function (t) { return "<style>" + t + "</style>"; }); });
    }).then(function (s) { return swap(s, /<script src="(?!https?:)([^"]+)"><\\/script>/g, function (m) { return get(abs(m[1]), "text").then(function (t) { return "<script>" + t.replace(/<\\/script/g, "<\\\\/script") + "<\\/script>"; }); });
    }).then(function (s) { return swap(s, /(["'(])(\\.\\.\\/\\.\\.\\/assets\\/[^"')]+\\.(?:png|jpe?g|svg|webp))(?=["')])/g, function (m) { return data(abs(m[2])).then(function (d) { return m[1] + d; }); });
    }).then(function (s) { return s.replace(/href="([\\w-]+\\.html[^"]*)"/g, function (m, h) { return 'href="' + abs(h) + '"'; }); });
  }
  $("[data-html]").forEach(function (a) { a.addEventListener("click", function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); if (a.getAttribute("aria-disabled")) return;
    a.setAttribute("aria-disabled", "true");
    var save = function (href) { var x = document.createElement("a"); x.href = href; x.download = a.getAttribute("download"); document.body.appendChild(x); x.click(); x.remove(); };
    pack(a.href).then(function (s) { var u = URL.createObjectURL(new Blob([s], { type: "text/html" })); save(u); setTimeout(function () { URL.revokeObjectURL(u); }, 10000); }, function () { save(a.href); }).then(function () { a.removeAttribute("aria-disabled"); });
  }); });
  draw();
})();`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>hp-design — ARM Page Inventory</title>
<link rel="stylesheet" href="../../assets/fonts/plus-jakarta-sans/plus-jakarta-sans.css" />
<style>
${DOCS_CHROME_CSS}
${viewerCss}
${renderRootVars([...paths].map((p) => [p, resolve(p)]))}
${css}
</style>
</head>
<body>
<div class="shell">
  <nav class="side">
    ${renderNav("all-pages", { basePath: "../" })}
  </nav>
  <main>
    <h1>ARM Page Inventory</h1>
    <p class="sub">Every ARM page, grouped by who uses it and by the menu entry that leads to it today. Next to today's name is the name in the new design. HTML is the prototype as one file, MD is its notes for developers; pages drawn in the same prototype share the files. The ticks stay in this browser.</p>
    <div class="bar">
      <div class="tabs tabs--segmented" role="group" aria-label="Who uses the page">${[["all", "All"], ["Admin", "Admin"], ["Advisor", "Advisor"], ["Student", "Student"]].map(([k, l], i) => `<button class="tab tab--base${i ? "" : " tab--active"}" type="button" data-role="${k}" aria-pressed="${!i}">${l}</button>`).join("")}</div>
      <div class="search">${iconOf("search", "")}<input id="q" type="search" placeholder="Search by old or new name" aria-label="Search by old or new name"><button id="q-clear" type="button" aria-label="Clear search" hidden>${iconOf("close", "")}</button></div>
    </div>
    <div class="under"><label class="ck"><input type="checkbox" id="hide">Hide reviewed</label><span id="progress" role="status"></span></div>
    <div id="list">
${current}
<section class="retired"><h2>Being retired</h2><p>Old appointment, campaign and drop-in screens. Scheduling replaces them, so they are not drawn, except Department Appointments.</p>
${retired}
</section>
    </div>
    <p class="nothing" id="nothing" hidden>No pages found</p>
  </main>
</div>
<script>
${js}
</script>
</body>
</html>
`;
const notesDir = path.join(out, "notes");
fs.mkdirSync(notesDir, { recursive: true });
const written = new Set(); let plain = [];
for (const [f, rows] of files) {
  const src = fs.readFileSync(path.join(out, f + ".html"), "utf8"), { md, notes } = pageNotes({ file: f, html: src, rows, title: (src.match(/<title>([^<]*)/) || [, f])[1].replace(/&amp;/g, "&") });
  fs.writeFileSync(path.join(notesDir, f + ".md"), md); written.add(f + ".md"); if (!notes) plain.push(f);
}
for (const f of fs.readdirSync(notesDir)) if (f.endsWith(".md") && !written.has(f)) fs.unlinkSync(path.join(notesDir, f));
console.log(`notes: ${written.size} files${plain.length ? "; no written notes in " + plain.join(", ") : ""}`);
fs.writeFileSync(path.join(out, "all-pages.html"), html);
const n = CURRENT.map((r) => `${r.role} ${count(r)}`).join(", ");
console.log(`wrote docs/designs/all-pages.html: ${n}, retired ${RETIRED.reduce((a, r) => a + count(r), 0)}, not in the inventory ${adminExtra.length + advisorExtra.length}, prototypes ${files.size}`);
