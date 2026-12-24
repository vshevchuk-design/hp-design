// Designs → ARM Admin → ARM Admin pages (every ARM Admin menu page except Settings, which has its own entry).
// Source: exports/page-mockups/arm-admin/*.html (built by build-arm-admin.mjs — run that first).
// Copied flat into docs/designs as arm-admin-<slug>.html with links renamed; the overview is arm-admin-app.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/arm-admin"), out = path.join(root, "docs/designs");
const slugs = JSON.parse(fs.readFileSync(path.join(src, "src/nav.json"), "utf8")).flatMap((g) => g.pages.map(([s]) => s));
const known = new Set(["index", ...slugs]);
const target = (s) => (s === "index" ? "arm-admin-app.html" : `arm-admin-${s}.html`);
fs.mkdirSync(out, { recursive: true });
for (const s of known) {
  const html = fs.readFileSync(path.join(src, s + ".html"), "utf8")
    .replace(/(["'])\.\.\/settings\/([a-z-]+)\.html(?=[#"'])/g, (m, q, x) => q + (x === "index" ? "advisor-settings-app.html" : `advisor-settings-${x}.html`))
    .replace(/(["'])\.\.\/([a-z-]+)\.html(?=[#"'])/g, (m, q, x) => q + (fs.existsSync(path.join(out, `${x}-app.html`)) ? `${x}-app.html` : `${x}.html`))
    .replace(/(["'])([a-z-]+)\.html(?=[#"'])/g, (m, q, x) => (known.has(x) ? q + target(x) : m));
  fs.writeFileSync(path.join(out, target(s)), html);
}
fs.writeFileSync(path.join(out, "arm-admin-pages.html"), renderDesignViewer({
  activeKey: "arm-admin-pages",
  title: "ARM Admin",
  heading: "ARM Admin",
  sub: `<b>Page mockups, round 1</b> — ${slugs.length} pages of the ARM Admin menu: Automated Assignment, Department Appointments, Manual Assignment, Progress Report Settings, Scheduling Admin and the Student Signals Model. Same features as the live pages, redrawn. Every page has developer notes (<code>ui-next</code> components, data, actions, rules) and a dark bar with its states; the overview says who each page is for and how many questions are still open. The Settings pages are under Advisor → Settings.`,
  versions: [{ label: "v1", note: "page mockups, round 1", file: "arm-admin-app.html" }],
}));
console.log(`wrote docs/designs/arm-admin-pages.html, arm-admin-app.html + ${slugs.length} pages`);
