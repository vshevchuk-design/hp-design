// Designs → ARM Admin → ARM Admin pages (every ARM Admin menu page except Settings, which has its own entry).
// Source: exports/page-mockups/arm-admin/*.html (built by build-arm-admin.mjs — run that first).
// Copied flat into docs/designs as arm-admin-<slug>.html with links renamed; the overview is arm-admin-app.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SETS = {
  "arm-admin": { key: "arm-admin-pages", index: "arm-admin-app.html", heading: "ARM Admin", version: "page mockups, round 1", sub: (n) => `<b>Page mockups</b> — ${n} pages of the ARM Admin menu: Automated Assignment, Manual Assignment, Progress Report Settings, Scheduling Admin, the Student Signals Model, Action Item Automation, Setup and Roles. Department Appointments is being retired and stays only for reference. The Settings pages are under Advisor → Settings.` },
  advisor: { key: "advisor-pages", index: "advisor-pages-app.html", heading: "Advisor pages", version: "raw drafts, round 1", sub: (n) => `<b>Raw drafts, round 1</b> — ${n} pages of the Advisor menu, redrawn from the live pages: Student Lookup and the student record, Action Items, Scheduling, User Settings and Reports.` },
  analytics: { key: "analytics", index: "analytics-app.html", heading: "Analytics", version: "raw drafts, round 1", sub: (n) => `<b>Raw drafts, round 1</b> — ${n} pages: the catalog, its settings and every current dashboard.` },
};
const set = (process.argv.find((a) => a.startsWith("--set=")) || "--set=arm-admin").slice(6), cfg = SETS[set];
const src = path.join(root, "exports/page-mockups", set), out = path.join(root, "docs/designs");
const slugsOf = (s) => JSON.parse(fs.readFileSync(path.join(root, "exports/page-mockups", s, "src/nav.json"), "utf8")).flatMap((g) => g.pages.map(([x]) => x));
const targetIn = (s, x) => (x === "index" ? SETS[s].index : `${s}-${x}.html`);
const slugs = slugsOf(set).filter((s) => fs.existsSync(path.join(src, s + ".html"))), known = new Set(["index", ...slugsOf(set)]);
fs.mkdirSync(out, { recursive: true });
if (fs.existsSync(path.join(src, "vendor"))) fs.cpSync(path.join(src, "vendor"), path.join(out, "vendor"), { recursive: true });
for (const s of ["index", ...slugs]) {
  const html = fs.readFileSync(path.join(src, s + ".html"), "utf8")
    .replaceAll("../analytics/vendor/", "vendor/")
    .replace(/(["'])\.\.\/settings\/([a-z0-9-]+)\.html(?=[#?"'])/g, (m, q, x) => q + (x === "index" ? "advisor-settings-app.html" : `advisor-settings-${x}.html`))
    .replace(/(["'])\.\.\/(arm-admin|advisor|analytics)\/([a-z0-9-]+)\.html(?=[#?"'])/g, (m, q, st, x) => q + targetIn(st, x))
    .replace(/(["'])\.\.\/([a-z0-9-]+)\.html(?=[#?"'])/g, (m, q, x) => q + (fs.existsSync(path.join(out, `${x}-app.html`)) ? `${x}-app.html` : `${x}.html`))
    .replace(/(["'])([a-z0-9-]+)\.html(?=[#?"'])/g, (m, q, x) => (known.has(x) ? q + targetIn(set, x) : m));
  fs.writeFileSync(path.join(out, targetIn(set, s)), html);
}
fs.writeFileSync(path.join(out, cfg.key + ".html"), renderDesignViewer({ activeKey: cfg.key, title: cfg.heading, heading: cfg.heading,
  sub: cfg.sub(slugs.length) + ` Same features as the live pages. Every page has developer notes (<code>ui-next</code> components, data, actions, rules) and a dark bar with its states; the overview says who each page is for and how many questions are open.`,
  versions: [{ label: "v1", note: cfg.version, file: cfg.index }] }));
console.log(`wrote docs/designs/${cfg.key}.html, ${cfg.index} + ${slugs.length} pages`);
