// Designs → Advisor → Progress Reports (prototype).
// The page mockup (exports/page-mockups/advisor-progress-reports.html — the handoff file
// with the page note + ui-next notes) is the source; this copies it into
// docs/designs/ as the "app" file and wraps it in the design viewer.
// Edit the mockup, then re-run this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/advisor-progress-reports.html");

const viewerHtml = renderDesignViewer({
  activeKey: "advisor-progress-reports",
  title: "Progress Reports",
  heading: "Progress Reports",
  sub: `<b>Prototype, round 1</b> — the advisor's Progress Reports app in one clickable file: the <b>campaign list</b> (status tabs, instructor-response progress and flagged students per campaign), the <b>New campaign</b> wizard (Basics → Audience → Review &amp; send, with a live audience summary and an email editor beside the instructor's view) and the <b>Results</b> page (one overview of responses and outcomes, Students / Instructors tabs, concerns as tags instead of checkbox columns, a side panel per student with the instructor's report and follow-up). Same features as the live pages; layout and wording only. Not a handoff mockup yet — no <code>ui-next</code> notes. Use the dark bar to jump between screens.`,
  versions: [{ label: "v1", note: "prototype, round 1", file: "advisor-progress-reports-app.html" }],
});

fs.mkdirSync(path.join(root, "docs/designs"), { recursive: true });
fs.copyFileSync(src, path.join(root, "docs/designs/advisor-progress-reports-app.html"));
fs.writeFileSync(path.join(root, "docs/designs/advisor-progress-reports.html"), viewerHtml);
console.log("wrote docs/designs/advisor-progress-reports-app.html, advisor-progress-reports.html");
