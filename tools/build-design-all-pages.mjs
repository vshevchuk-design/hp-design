// Designs → Start here → All pages (docs/designs/all-pages.html).
// Every page in one list, grouped the way people meet them (Admin, Advisor, Student), each with a link to its prototype.
// Data: tools/lib/page-list-data.mjs. Pages that are drawn but missing there are listed automatically at the end of
// their role; designs of other products come from DESIGN_PRODUCTS in nav.mjs.
// Run after the prototypes are built: node tools/build-design-all-pages.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderNav, DESIGN_PRODUCTS } from "./lib/nav.mjs";
import { cssVarName, renderRootVars } from "./lib/css-vars.mjs";
import { CURRENT, RETIRED, HANDED } from "./lib/page-list-data.mjs";
import { DOCS_CHROME_CSS, viewerCss, load, resolve, resolveToken, px, typoCss, iconOf, esc } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "docs/designs");
const comp = (n) => load(`tokens/components/${n}.tokens.json`).component[n];
const badge = comp("badge"), checkbox = comp("checkbox"), search = comp("search");

// ---- colours: every role is read from the component's own token file ----
const paths = new Set();
const c = (node) => { const p = node.$value.replace(/[{}]/g, ""); paths.add(p); return `var(${cssVarName(p)})`; };
const d = (node) => px(resolve(node.$value));
const sb = search.size.base, ss = search.state, cs = checkbox.state;
const TONES = { Admin: "violet", Advisor: "blue", Student: "green", Other: "teal", draft: "amber", handed: "green" };
const bsize = badge.size.base;
const badgeCss = `.badge { display: inline-flex; align-items: center; height: ${d(bsize.height)}; padding: 0 ${d(bsize.paddingX)}; border-radius: ${d(badge.radius)}; ${typoCss(resolveToken(bsize.label))} white-space: nowrap; background: ${c(badge.role.neutral.tint.bg)}; color: ${c(badge.role.neutral.tint.text)}; }
.badge--regular { font-weight: ${resolve(badge.regular.fontWeight.$value)}; }
${[...new Set(Object.values(TONES))].map((t) => `.badge--${t} { background: ${c(badge.color[t].tint.bg)}; color: ${c(badge.color[t].tint.text)}; }`).join("\n")}`;

const css = `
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
.row { position: relative; display: grid; grid-template-columns: 24px minmax(0, 1.3fr) 120px minmax(0, 1fr); gap: 4px 16px; align-items: center; padding: 12px 20px; border-top: 1px solid var(--border); font-size: 14px; line-height: 20px; }
.row:has(.open):hover { background: var(--bg-card-hover); }
.row .ck { position: relative; z-index: 1; }
.row .ck::before { content: ""; position: absolute; inset: -12px -12px -12px -20px; }
.name { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-weight: 600; }
.row.done .name span:first-child { font-weight: 400; color: var(--text-secondary); text-decoration: line-through; }
.open::after { content: ""; position: absolute; inset: 0; }
.where { color: var(--text-secondary); overflow-wrap: anywhere; }
@container (max-width: 720px) { .row .where:empty { display: none; } }
.none { color: var(--text-secondary); }
.retired { margin-top: 48px; padding-top: 32px; border-top: 1px solid var(--border); }
.retired > h2 { margin: 0 0 8px; font-size: 24px; line-height: 32px; }
.retired > p { margin: 0; max-width: 78ch; font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
.nothing { margin: 48px 0; text-align: center; font-size: 14px; color: var(--text-secondary); }
@container (max-width: 720px) {
  .row { grid-template-columns: 24px minmax(0, 1fr) auto; }
  .row .where { grid-column: 2 / -1; }
}
@media (max-width: 767px) {
  .bar { margin: 16px -16px 0; padding: 8px 16px; gap: 8px; }
  .bar .search { flex-basis: 100%; }
  .search input { font-size: 16px; }
  .sec { margin: 0 -16px 16px; border-left: 0; border-right: 0; border-radius: 0; }
  .sec__head, .row { padding-left: 16px; padding-right: 16px; }
  .row { align-items: start; }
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
const listed = new Set(["all-pages", "advisor-pages", "analytics", "arm-admin-pages", "advisor-settings"]); // overview pages, not designs
const products = Object.entries(DESIGN_PRODUCTS).map(([, p]) => ({ name: p.label, rows: Object.entries(p.items).filter(([k]) => !listed.has(k) && !used.has(k) && !used.has(k + "-app") && !used.has(k + "-v7-app")).map(([k, i]) => [i.label, "p", k]) })).filter((p) => p.rows.length);
const older = products.find((p) => p.name === "Advisor");
if (older) advisorExtra.push(...older.rows.map(([n, k, t]) => [n + ", first version", k, t, "Kept until the new pages are reviewed"]));

const EXTRA = "Drawn, not in the inventory";
const roles = CURRENT.map((r) => ({ ...r, sections: [...r.sections] }));
if (adminExtra.length) roles[0].sections.push({ name: EXTRA, extra: true, rows: adminExtra });
if (advisorExtra.length) roles[1].sections.push({ name: EXTRA, extra: true, rows: advisorExtra });
roles.push({ role: "Other", title: "Other products", sections: products.filter((p) => p !== older).map((p) => ({ ...p, extra: true })) });

// ---- html ----
let total = 0;
function section(role, s, old) {
  const H = old ? "h4" : "h3";
  const files = s.rows.filter((r) => r[2]).map((r) => link(r[2]).file), dev = files.filter(handed).length;
  const status = !files.length ? "" : dev === files.length ? `<span class="badge badge--${TONES.handed}">With developers</span>` : dev ? `<span class="badge badge--${TONES.draft}">Draft, ${dev} with developers</span>` : role === "Other" ? "" : `<span class="badge badge--${TONES.draft}">Draft</span>`;
  const menu = s.extra ? "" : s.menu ? "CX + PIA menus" : s.pia ? "PIA only" : "No menu entry";
  const lines = [s.menu && `<div><b>CX</b>${esc(s.menu)}</div>`, s.pia && `<div><b>PIA</b>${esc(s.pia)}</div>`, s.ours && `<div><b>In our design</b>${esc(s.ours)}</div>`,
    s.by && `<div><b>Replaced by</b><a href="${esc(link(s.by[1]).href)}" target="_blank" rel="noopener">${esc(s.by[0])}</a></div>`].filter(Boolean).join("");
  return `<section class="sec"><div class="sec__head"><div class="sec__title"><${H}>${esc(s.name)}</${H}><span class="badge badge--${TONES[role]}">${role === "Other" ? "Other" : role}</span>${menu && `<span class="badge">${menu}</span>`}${status}</div>${lines && `<div class="paths">${lines}</div>`}</div>
${s.rows.map(([name, kind, target, note]) => {
    total++;
    const l = target && link(target);
    const key = [old ? "old" : "", role, s.name, name].join("|");
    return `<div class="row" data-q="${esc([name, s.name, s.menu || s.pia || "", note || "", l ? l.file : ""].join(" ").toLowerCase())}"><label class="ck"><input type="checkbox" data-k="${esc(key)}" aria-label="${esc(name)}: reviewed"></label><div class="name"><span>${esc(name)}</span><span class="badge badge--regular">${KIND[kind]}</span></div>${l ? `<a class="open" href="${esc(l.href)}" target="_blank" rel="noopener" aria-label="Open ${esc(name)}">Open design</a>` : `<span class="none">Not drawn</span>`}<div class="where">${esc(note || "")}</div></div>`;
  }).join("\n")}</section>`;
}
const count = (r) => r.sections.reduce((n, s) => n + s.rows.length, 0);
const block = (r, old) => { const H = old ? "h3" : "h2"; return `<div class="role" data-role="${r.role}"><${H}>${esc(r.title || r.role)} <small><span class="n">${count(r)}</span> pages</small></${H}>\n${r.sections.map((s) => section(r.role, s, old)).join("\n")}</div>`; };
const current = roles.map((r) => block(r, false)).join("\n"), retired = RETIRED.map((r) => block(r, true)).join("\n");
if (bad.length) { console.error("broken targets:\n" + [...new Set(bad)].join("\n")); process.exit(1); }

const js = `(function () {
  var KEY = "hp-all-pages-reviewed", done = {}, role = "all";
  try { done = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = document.getElementById("q"), clear = document.getElementById("q-clear"), hide = document.getElementById("hide"), rows = $(".row");
  function draw() {
    var words = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), shown = 0;
    rows.forEach(function (r) {
      var box = r.querySelector("input"), on = !!done[box.dataset.k];
      box.checked = on; r.classList.toggle("done", on);
      var ok = (role === "all" || r.closest(".role").dataset.role === role) && !(hide.checked && on) && words.every(function (w) { return r.dataset.q.indexOf(w) >= 0; });
      r.hidden = !ok; if (ok) shown++;
    });
    $(".sec").forEach(function (s) { s.hidden = !s.querySelector(".row:not([hidden])"); });
    $(".role").forEach(function (r) { var n = $(".row:not([hidden])", r).length; r.hidden = !n; r.querySelector(".n").textContent = n; r.querySelector("small").lastChild.textContent = n === 1 ? " page" : " pages"; });
    $(".retired").forEach(function (r) { r.hidden = !r.querySelector(".row:not([hidden])"); });
    document.getElementById("nothing").hidden = shown > 0;
    clear.hidden = !q.value;
    document.getElementById("progress").textContent = rows.filter(function (r) { return r.classList.contains("done"); }).length + " of " + rows.length + " reviewed" + (shown < rows.length ? ", showing " + shown : "");
  }
  $(".bar .tab").forEach(function (t) { t.addEventListener("click", function () {
    role = t.dataset.role;
    $(".bar .tab").forEach(function (x) { x.classList.toggle("tab--active", x === t); x.setAttribute("aria-pressed", x === t); });
    draw();
  }); });
  q.addEventListener("input", draw); hide.addEventListener("change", draw);
  clear.addEventListener("click", function () { q.value = ""; draw(); q.focus(); });
  document.getElementById("list").addEventListener("change", function (e) {
    var k = e.target.dataset.k; if (!k) return;
    if (e.target.checked) done[k] = 1; else delete done[k];
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (x) {}
    draw();
  });
  draw();
})();`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>hp-design — All pages</title>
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
    <h1>All pages</h1>
    <p class="sub">Every page we design, grouped by who uses it and by the menu entry that leads to it. Open design shows our prototype in a new tab. Tick a page when you have looked at it: the ticks stay in this browser.</p>
    <div class="bar">
      <div class="tabs tabs--segmented" role="group" aria-label="Who uses the page">${[["all", "All"], ["Admin", "Admin"], ["Advisor", "Advisor"], ["Student", "Student"], ["Other", "Other"]].map(([k, l], i) => `<button class="tab tab--base${i ? "" : " tab--active"}" type="button" data-role="${k}" aria-pressed="${!i}">${l}</button>`).join("")}</div>
      <div class="search">${iconOf("search", "")}<input id="q" type="search" placeholder="Search pages or menus" aria-label="Search pages or menus"><button id="q-clear" type="button" aria-label="Clear search" hidden>${iconOf("close", "")}</button></div>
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
fs.writeFileSync(path.join(out, "all-pages.html"), html);
const n = CURRENT.map((r) => `${r.role} ${count(r)}`).join(", ");
console.log(`wrote docs/designs/all-pages.html: ${n}, retired ${RETIRED.reduce((a, r) => a + count(r), 0)}, not in the inventory ${adminExtra.length + advisorExtra.length}, other ${count(roles[3])}, rows ${total}`);
