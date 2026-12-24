// Designs → Advisor → Settings (28 page mockups).
// Source: exports/page-mockups/settings/*.html (built by build-advisor-settings.mjs — run that first).
// The site serves one folder level (/designs/x.html), so the pages are copied flat as
// advisor-settings-<slug>.html with their links renamed; the overview is advisor-settings-app.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/settings"), out = path.join(root, "docs/designs");
const slugs = JSON.parse(fs.readFileSync(path.join(src, "src/nav.json"), "utf8")).flatMap(([, items]) => items.map(([s]) => s));
const target = (s) => (s === "index" ? "advisor-settings-app.html" : `advisor-settings-${s}.html`);
const known = new Set(["index", ...slugs]);
fs.mkdirSync(out, { recursive: true });
for (const s of known) {
  const html = fs.readFileSync(path.join(src, s + ".html"), "utf8")
    .replace(/(["'])([a-z-]+)\.html(?=[#"'])/g, (m, q, x) => (known.has(x) ? q + target(x) : m));
  fs.writeFileSync(path.join(out, target(s)), html);
}
fs.writeFileSync(path.join(out, "advisor-settings.html"), renderDesignViewer({
  activeKey: "advisor-settings",
  title: "Settings",
  heading: "Settings",
  sub: `<b>Page mockups, round 1</b> — all ${slugs.length} pages of the advisor Settings, from the Setup Checklist to System Status, in one shared settings layout. Same features as the live pages, redrawn. Every page has developer notes (<code>ui-next</code> components, data, actions, rules) and a dark bar with its states; the overview says who each page is for and how many questions are still open. Teams, Zoom and Microsoft calendar setup are not designed yet.`,
  versions: [{ label: "v1", note: "page mockups, round 1", file: "advisor-settings-app.html" }],
}));
console.log(`wrote docs/designs/advisor-settings.html, advisor-settings-app.html + ${slugs.length} pages`);
