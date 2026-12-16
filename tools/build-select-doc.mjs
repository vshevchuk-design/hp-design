// Regenerates docs/select.html from tokens/components/select.tokens.json.
// Every preview is the real Select from tools/lib/select.mjs — a <button>
// that opens a Listbox popover — so open, pick, keyboard and the states work.
// Run: node tools/build-select-doc.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderNav } from "./lib/nav.mjs";
import { renderRootVars } from "./lib/css-vars.mjs";
import { SELECT_COLOR_PATHS, SELECT_CSS, LISTBOX_CSS, SELECT_JS, selectHtml } from "./lib/select.mjs";
import { FIELD_COLOR_PATHS, FIELD_WRAPPER_CSS, fieldHtml } from "./lib/field.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const load = (p) => JSON.parse(fs.readFileSync(path.join(root, p)));
const typo = load("tokens/primitives/typography.tokens.json");
const registry = { color: load("tokens/primitives/color.tokens.json").color, dim: load("tokens/primitives/dimension.tokens.json").dim, radius: load("tokens/primitives/radius.tokens.json").radius, family: typo.family, weight: typo.weight, size: typo.size, leading: typo.leading, tracking: typo.tracking, "text-style": load("tokens/primitives/text-styles.tokens.json")["text-style"], ...load("tokens/semantic/color.tokens.json") };
function get(ref) { const parts = ref.replace(/[{}]/g, "").split("."); let n = registry; for (const p of parts) n = n[p]; if (n === undefined) throw new Error(`unresolved ${ref}`); return n; }
function resolveValue(v) { if (typeof v === "string" && v.startsWith("{")) return resolveToken(get(v)); return v; }
function resolveToken(node) { const v = node.$value; if (v && typeof v === "object" && !("value" in v)) { const o = {}; for (const [k, s] of Object.entries(v)) o[k] = resolveValue(s); return o; } if (v && typeof v === "object" && "value" in v) return v; return resolveValue(v); }
const resolve = (ref) => resolveToken(get(ref));
const px = (d) => `${d.value}${d.unit}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sel = load("tokens/components/select.tokens.json").component.select;
const H = (k) => px(resolve(sel.size[k].height.$value.replace(/[{}]/g, "")));

const rootVars = renderRootVars([...new Set([...SELECT_COLOR_PATHS, ...FIELD_COLOR_PATHS])].map((p) => [p, resolve(p)]).concat([ ["family.sans", `'${resolve("family.sans")}', sans-serif`]]));
const css = `${rootVars}
${SELECT_CSS}
${LISTBOX_CSS}
${FIELD_WRAPPER_CSS}`;

const DEPTS = ["Advising", "Financial aid", "Registrar", "Career services"].map((label) => ({ label }));
const FOOD = [["Fruits", ["Apple", "Banana", "Cherry"]], ["Vegetables", ["Carrot", "Celery", "Lettuce"]]].flatMap(([group, items]) => items.map((label) => ({ label, group })));
const CHANNELS = ["Email", "SMS", "Push notifications", "Phone call"].map((label) => ({ label }));
const COURSES = ["Intro to Computer Science", "Linear Algebra", "English Composition", "Quantum Mechanics", "World History", "Organic Chemistry", "Microeconomics", "Statistics for the Social Sciences", "Creative Writing", "Introduction to Psychology"].map((label) => ({ label }));
const MAJORS = [["Majors", ["Biology", "Computer Science", "Economics", "English", "History", "Psychology"]], ["Minors", ["Data Science", "Film Studies", "Music", "Spanish"]]].flatMap(([group, items]) => items.map((label) => ({ label, group })));

const code = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, "…");
const story = (title, opts, note = "", wrapStyle = "") => {
  const live = selectHtml(opts);
  return `<div class="story"><h3>${title}</h3><div class="story-preview"><div class="sel-demo"${wrapStyle ? ` style="${wrapStyle}"` : ""}>${live}</div></div><pre class="code"><code>${esc(code(live))}</code></pre>${note ? `<p class="story-note">${note}</p>` : ""}</div>`;
};
// "Open" shown frozen: the field as it looks while its list is showing
const frozenOpen = selectHtml({ id: "st-open", label: "Department", options: DEPTS, value: "Registrar" }).replace('aria-expanded="false"', 'aria-expanded="true"');

const sizes = [
  story(`sm — ${H("sm")}`, { id: "z-sm", size: "sm", label: "Department", options: DEPTS, value: "Registrar" }, "No floating label — the value (or the label as a placeholder) is the one line."),
  story(`base — ${H("base")}`, { id: "z-base", label: "Department", options: DEPTS, value: "Registrar" }, "The default. Chosen: the label floats to 12px above the value."),
  story(`lg — ${H("lg")}`, { id: "z-lg", size: "lg", label: "Department", options: DEPTS, value: "Registrar" }),
];
const states = [
  story("Default", { id: "st-def", label: "Department", options: DEPTS }, "Nothing chosen: the label's text is the placeholder. Hover it."),
  story("Populated", { id: "st-pop", label: "Department", options: DEPTS, value: "Financial aid" }),
  `<div class="story"><h3>Open</h3><div class="story-preview"><div class="sel-demo">${frozenOpen}</div></div><p class="story-note">While the list is showing: focus border, blue label, the chevron turned up. Click any Select on this page to see it live. <b>Focus</b> (Tab onto a closed one) has the same border with the chevron still down.</p></div>`,
  story("Disabled", { id: "st-dis", label: "Department", options: DEPTS, disabled: true }, "Unavailable right now — faded, skipped by Tab."),
  story("Error", { id: "st-err", label: "Department", options: DEPTS, invalid: true }, `border.dangerStrong. When: required and nothing chosen on Submit, or a choice that stopped working ("This section is full"). The message goes under it — see <a href="form.html">Form</a>.`),
];
const content = [
  story("Icon left", { id: "c-ic", label: "Campus", icon: "location_on", options: ["Main campus", "Downtown", "Online"].map((label) => ({ label })), value: "Downtown" }),
  story("Multiple", { id: "c-multi", label: "Notify me by", options: CHANNELS, value: ["Email", "SMS", "Push notifications"], multiple: true }, "Checkbox options, the list stays open. The field shows the first choice + a Counter for the rest, so it never grows. A field that shows every choice as a removable chip: Chips, below."),
  story("With groups", { id: "c-groups", label: "Food", options: FOOD }, "Group headings (Command's heading-sm, text.muted) and a hairline between groups."),
];

const combobox = [
  story("Single", { id: "cb-single", label: "Course", options: COURSES, searchable: true, searchPlaceholder: "Search courses…" }, "Type to narrow the list; ↓ goes into it, Enter picks the first match. One choice → a checkmark, not checkboxes (a checkbox promises 'pick several'). No 'Clear selection' row — pick another; an optional field clears with a None option if it needs one."),
  story("Multi", { id: "cb-multi", label: "Courses", options: COURSES, value: ["Linear Algebra", "English Composition"], multiple: true, searchable: true, searchPlaceholder: "Search courses…" }, "Checkboxes, the list stays open while you search and tick. Under the search: '2 selected · Clear all' — it clears every choice, even ones the search is hiding. The field keeps one line: the first choice + a Counter."),
  story("With groups", { id: "cb-groups", label: "Program", options: MAJORS, searchable: true, searchPlaceholder: "Search programs…" }, "Search across groups; a group with nothing left hides, and so does the hairline. Try 'sci'. Nothing at all → 'No results'."),
];

const infinite = [
  story("Single", { id: "inf-single", label: "Course", source: "demoCourses", searchPlaceholder: "Search 240 courses…" }, "Opens with the first 20; scroll to the bottom and the next 20 load (the 'Loading…' row is the trigger). Type 'bio' — the server is asked again after a short pause."),
  story("Multi", { id: "inf-multi", label: "Courses", source: "demoCourses", multiple: true, options: [{ label: "BIO 101 — Introduction to Biology", value: "BIO 101" }], value: ["BIO 101"], searchPlaceholder: "Search 240 courses…" }, "Choices are kept by value, so they survive a new search — pick, search for something else, pick again."),
  story("Couldn't load", { id: "inf-err", label: "Advisor", source: "demoFlaky", searchPlaceholder: "Search advisors…" }, "The first request fails: 'Couldn't load.' + Retry, in the same last row. Retry works."),
];

// chips: the label is the Field's (above), so each story is a Field around the Select
const chipStory = (title, opts, note = "", field = {}) => {
  const live = fieldHtml({ id: opts.id, label: opts.label, control: selectHtml({ ...opts, chips: true }), ...field });
  return `<div class="story"><h3>${title}</h3><div class="story-preview"><div class="sel-demo" style="width: 360px">${live}</div></div><pre class="code"><code>${esc(code(live))}</code></pre>${note ? `<p class="story-note">${note}</p>` : ""}</div>`;
};
const C = COURSES.map((o) => o.label);
const badges = [
  chipStory("Chosen", { id: "ch-few", label: "Courses", options: COURSES, value: [C[1], C[2]], placeholder: "Choose courses" }, "Each choice is a Chip sm with its own ×. Click the box to add more; the list stays open while you tick."),
  chipStory("Wraps, a row at a time", { id: "ch-many", label: "Courses", options: COURSES, value: C.slice(0, 6), placeholder: "Choose courses" }, "40 → 68 → 96: the box grows by whole chip rows. The toggle takes what's left of the last row."),
  chipStory("Empty", { id: "ch-empty", label: "Courses", options: COURSES, placeholder: "Choose courses" }, "The placeholder says what to do; the label sits above, in the Field."),
  chipStory("Searchable", { id: "ch-search", label: "Courses", options: COURSES, value: [C[0]], searchable: true, searchPlaceholder: "Search courses…", placeholder: "Choose courses" }, "Chips + a search box in the list — the long-list version."),
  chipStory("Disabled", { id: "ch-dis", label: "Courses", options: COURSES, value: [C[1], C[3]], disabled: true }, "Chips stay readable; the × go away."),
];

const TOPICS = ["React", "TypeScript", "Accessibility", "Design systems", "Testing"].map((label) => ({ label }));
const creatable = [
  chipStory("Suggestions + your own", { id: "cr-topics", label: "Topics", options: TOPICS, value: ["React", "TypeScript"], creatable: true, searchPlaceholder: "Search or add a topic…", placeholder: "Add topics" }, "Type 'vue': nothing matches, so the first row offers Add “vue” — Enter (or a comma) adds it as a chip. Type 'react': it's already there, so Enter just keeps it."),
  chipStory("Free tags", { id: "cr-free", label: "Keywords", creatable: true, searchPlaceholder: "Type a keyword…", placeholder: "Add keywords", emptyHint: "Type a keyword and press Enter" }, "No suggestions at all — Storybook's FormBadgeList. The list says how it works until you type."),
];

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>hp-design — Select</title>
<link rel="stylesheet" href="../assets/fonts/plus-jakarta-sans/plus-jakarta-sans.css" />
<style>
  :root { --bg-page: #f7f7f5; --bg-card: #ffffff; --bg-card-hover: #fbfbfa; --border: #e4e3df; --border-strong: #d2d1cb; --text-primary: #0e0e10; --text-secondary: #63625c; --text-muted: #918f87; --accent: #0468c4; --accent-bg: #eff6ff; --code-bg: #1e1e22; --code-text: #e4e3df; --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace; --sans: -apple-system, "Segoe UI", system-ui, sans-serif; color-scheme: light; }
  @media (prefers-color-scheme: dark) { :root:where(:not([data-theme="light"])) { --bg-page: #17171a; --bg-card: #1e1e22; --bg-card-hover: #232327; --border: #313035; --border-strong: #403f45; --text-primary: #f2f1ee; --text-secondary: #a7a5a0; --text-muted: #706e68; --accent: #5aa4ec; --accent-bg: #16283b; --code-bg: #0d0d0f; --code-text: #d7d6d2; color-scheme: dark; } }
  :root[data-theme="dark"] { --bg-page: #17171a; --bg-card: #1e1e22; --bg-card-hover: #232327; --border: #313035; --border-strong: #403f45; --text-primary: #f2f1ee; --text-secondary: #a7a5a0; --text-muted: #706e68; --accent: #5aa4ec; --accent-bg: #16283b; --code-bg: #0d0d0f; --code-text: #d7d6d2; color-scheme: dark; }
  * { box-sizing: border-box; } body { margin: 0; background: var(--bg-page); color: var(--text-primary); font-family: var(--sans); }
  .shell { display: flex; min-height: 100vh; }
  nav.side { width: 220px; flex-shrink: 0; border-right: 0.5px solid var(--border); padding: 1.5rem 1rem; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
  .navlink { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 8px; border-radius: 7px; font-size: 13px; text-decoration: none; color: var(--text-primary); margin-bottom: 1px; }
  .navlink:hover { background: var(--bg-card-hover); } .navlink.active { background: var(--accent-bg); color: var(--accent); font-weight: 600; }
  .nav-category { font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin: 16px 8px 6px; }
  main { flex: 1; padding: 4rem 4rem 6rem; max-width: 1120px; min-width: 0; }
  h1 { font-size: 36px; font-weight: 700; margin: 0 0 10px; letter-spacing: -0.02em; }
  .sub { font-size: 14px; color: var(--text-secondary); margin: 0 0 2.5rem; }
  h2.big-section { font-size: 24px; font-weight: 700; margin: 5.5rem 0 1.5rem; letter-spacing: -0.01em; padding-top: 2.5rem; border-top: 1px solid var(--border); }
  h2.big-section:first-of-type { margin-top: 3rem; padding-top: 0; border-top: none; }
  .section-desc { font-size: 13.5px; color: var(--text-secondary); margin: -0.5rem 0 1.5rem; max-width: 68ch; line-height: 1.6; }
  .legend { font-size: 12.5px; color: var(--text-secondary); padding: 14px 18px; background: var(--bg-card); border: 0.5px solid var(--border); border-radius: 10px; margin-bottom: 1rem; line-height: 1.6; }
  .legend .row { display: flex; gap: 14px; padding: 6px 0; border-bottom: 0.5px solid var(--border); } .legend .row:last-child { border-bottom: none; }
  .legend .row b { width: 110px; flex-shrink: 0; color: var(--text-primary); font-weight: 600; font-family: var(--mono); font-size: 11.5px; }
  code.tok { font-family: var(--mono); font-size: 12px; color: var(--accent); }
  pre.code { background: var(--code-bg); color: var(--code-text); border-radius: 10px; padding: 16px 18px; margin: 0; overflow-x: auto; font-family: var(--mono); font-size: 12px; line-height: 1.7; } pre.code code { font-family: inherit; }
  .story-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; }
  .story { border: 0.5px solid var(--border); border-radius: 14px; background: var(--bg-card); padding: 22px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .story--wide { grid-column: 1 / -1; }
  .story h3 { font-size: 14px; font-weight: 600; margin: 0; font-family: var(--mono); }
  .story-preview { padding: 8px 0; }
  .story-note { font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.5; }
  @media (max-width: 760px) { .shell { display: block; } nav.side { display: none; } main { padding: 2rem 16px 4rem; } }
  .sel-demo { width: 280px; max-width: 100%; }
  ${css}
</style>
</head>
<body>
<div class="shell">
  <nav class="side">${renderNav("select")}</nav>
  <main>
    <h1>Select</h1>
    <p class="sub">tokens/components/select.tokens.json · generated — the field that shows a choice and opens a <a href="listbox.html">Listbox</a> under it. Every preview is the real one from <code class="tok">tools/lib/select.mjs</code>: click, pick, use the keyboard.</p>

    <div class="legend">
      <div class="row"><b>Select + Listbox</b><span>Two components, like Radix's Select.Trigger + Select.Content: Select is the field, Listbox the panel. The same Listbox serves Combobox, MultiSelect and filters.</span></div>
      <div class="row"><b>Box model</b><span>Input's: sm ${H("sm")} / base ${H("base")} / lg ${H("lg")}, surface.dim fill, floating label on base/lg.</span></div>
      <div class="row"><b>Focus vs open</b><span><b>Focus</b> — the field is active but closed (you Tabbed onto it): border.focus. <b>Open</b> — the list is showing: the same border, the label turns blue and the chevron turns up. Fields show focus on click too; the keyboard-only ring (focus-visible) is for buttons and checks.</span></div>
      <div class="row"><b>Error</b><span>Not "typed something wrong" — a choice can still be wrong: required and nothing chosen on Submit, or a choice that stopped working (the section filled up, the advisor isn't free that day). border.dangerStrong + the Field message.</span></div>
      <div class="row"><b>Multiple</b><span>The first choice + a Counter ("Email  +2") — the field keeps one line whatever you pick. Every choice as removable chips in the field: <code class="tok">chips: true</code> (below).</span></div>
      <div class="row"><b>Searchable</b><span><code class="tok">searchable: true</code> puts a search box at the top of the list — Storybook's <b>ComboboxField</b> (and SimpleCombobox, the same without a Field). Same Select, same field, Single or Multi. Use it past ~10 options, or when people know the name they want (courses, programs, people).</span></div>
      <div class="row"><b>Infinite</b><span><code class="tok">source: "fnName"</code> — options come from the server a page at a time: <code class="tok">window[fnName](query, offset)</code> returns <code class="tok">{ items, hasMore }</code>. Storybook's <b>InfiniteComboboxField</b>. The list's last row says what's happening: Loading… (and loads the next page when you reach it), No results, or Couldn't load + Retry. Search goes to the server.</span></div>
      <div class="row"><b>Chips</b><span><code class="tok">chips: true</code> — every choice as a removable Chip in the field. Use it when people need to see all of what they picked (a handful); for many, the first + Counter keeps the form tidy. Not Storybook's MultiSelectBadges — that's a summary of choices made somewhere else (<a href="multi-select-badges.html">MultiSelectBadges</a>). The label moves above (Field) — chips leave no room to float one.</span></div>
      <div class="row"><b>Creatable</b><span><code class="tok">creatable: true</code> — chips you can also type in yourself (Storybook's <b>FormBadgeList</b>). Searchable, multiple, chips. Type something new → the first row is Add “…”, Enter or a comma adds it. Use it for open-ended sets (topics, keywords); for a fixed set, plain chips.</span></div>
      <div class="row"><b>Keyboard</b><span>↓ / ↑ / Enter / Space open; ↑ ↓ Home End move; Enter or Space pick; Escape closes back to the field; Tab closes. Single-select closes on pick.</span></div>
    </div>

    <h2 class="big-section">Sizes</h2>
    <div class="story-grid">${sizes.join("")}</div>

    <h2 class="big-section">States</h2>
    <div class="story-grid">${states.join("")}</div>

    <h2 class="big-section">Content</h2>
    <div class="story-grid">${content.join("")}</div>

    <h2 class="big-section" id="combobox">Searchable — ComboboxField</h2>
    <p class="section-desc">Storybook's ComboboxField is a Select with a search box in its list. Here it's one option on Select, not a second component: <code class="tok">selectHtml({ …, searchable: true, searchPlaceholder: "Search courses…" })</code>. Opening focuses the search; the list filters as you type (anywhere in the name, case-insensitive); closing clears it.</p>
    <div class="story-grid">${combobox.join("")}</div>

    <h2 class="big-section" id="infinite">Infinite — InfiniteComboboxField</h2>
    <p class="section-desc">For lists too long to send at once — every course in the catalogue, every student. Same Select, searchable; the options load from <code class="tok">source</code> 20 at a time as you scroll, and typing asks the server (250ms after the last key). <code class="tok">options</code> only names what's already chosen, so the field shows it before anything loads. The demo fakes a 240-course server with 600ms latency.</p>
    <div class="story-grid">${infinite.join("")}</div>

    <h2 class="big-section" id="chips">Chips — every choice in the field</h2>
    <p class="section-desc">The same multi-select, with every choice shown as a removable Chip sm inside the field: <code class="tok">selectHtml({ …, chips: true, placeholder: "Choose courses" })</code>, inside <code class="tok">fieldHtml</code> for the label. Chips hold their own × buttons, so the box is a <code class="tok">div</code> and the part after the chips is the toggle <code class="tok">button</code>. × removes one (focus goes to the next ×); Backspace on the toggle removes the last; clicking anywhere else on the box opens the list.</p>
    <div class="story-grid">${badges.join("")}</div>

    <h2 class="big-section" id="creatable">Creatable — FormBadgeList</h2>
    <p class="section-desc">Storybook's FormBadgeList is a tag input: type, Enter, a chip. Here it's Select chips that also take what you type: <code class="tok">selectHtml({ …, chips: true, creatable: true })</code> inside a Field. Suggestions stay one tap away; something new is offered as the first row ("Add “vue”"), so it's clear Enter will create it. An exact match is picked instead of duplicated. Each new one fires <code class="tok">selectcreate</code>.</p>
    <div class="story-grid">${creatable.join("")}</div>

    <h2 class="big-section">CSS</h2>
    <pre class="code"><code>${esc(css)}</code></pre>
  </main>
</div>
<script>
// a fake catalogue server for the Infinite stories: 240 courses, 20 a page, 600ms
(function () {
  var subj = [["BIO", "Biology"], ["CHEM", "Chemistry"], ["CS", "Computer Science"], ["ECON", "Economics"], ["ENG", "English"], ["HIST", "History"], ["MATH", "Mathematics"], ["MUS", "Music"], ["PHIL", "Philosophy"], ["PHYS", "Physics"], ["PSY", "Psychology"], ["SOC", "Sociology"]];
  var topics = ["Introduction to", "Foundations of", "Topics in", "Methods in", "Seminar in", "Advanced", "Research in", "History of", "Theory of", "Applied", "Studies in", "Special Topics in", "Writing in", "Ethics of", "Data in", "Field Work in", "Readings in", "Lab in", "Capstone in", "Honors"];
  var all = []; subj.forEach(function (s) { topics.forEach(function (t, i) { var n = s[0] + " " + (101 + i * 10); all.push({ value: n, label: n + " — " + t + " " + s[1] }); }); });
  window.demoCourses = function (q, offset) {
    return new Promise(function (res) { setTimeout(function () { var m = all.filter(function (c) { return c.label.toLowerCase().indexOf(q.toLowerCase()) >= 0; }); res({ items: m.slice(offset, offset + 20), hasMore: offset + 20 < m.length }); }, 600); });
  };
  var failed = false, people = ["Andy Hernandez", "Caitlin Moore", "Dana Brooks", "Elena Petrova", "Farah Khan", "Grace Liu"].map(function (n) { return { label: n }; });
  window.demoFlaky = function (q) {
    return new Promise(function (res, rej) { setTimeout(function () { if (!failed) { failed = true; rej(new Error("offline")); return; } res({ items: people.filter(function (p) { return p.label.toLowerCase().indexOf(q.toLowerCase()) >= 0; }), hasMore: false }); }, 600); });
  };
})();
${SELECT_JS}
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, "docs/select.html"), html);
console.log("wrote docs/select.html");
