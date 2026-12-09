// Designs → Advisor → Progress Report form (instructor, prototype).
// The page mockup (exports/page-mockups/progress-report-instructor-form.html — the handoff file
// with the page note + ui-next notes) is the source; this copies it into
// docs/designs/ as the "app" file and wraps it in the design viewer.
// Edit the mockup, then re-run this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/progress-report-instructor-form.html");

const viewerHtml = renderDesignViewer({
  activeKey: "progress-report-instructor-form",
  title: "Progress Report Form (instructor)",
  heading: "Progress Report Form (instructor)",
  sub: `<b>Prototype, round 1</b> — the page an <b>instructor</b> opens from the progress report email: their roster, split by section, where they tap a concern (Attendance &amp; Participation, Course Performance, Other Concern) next to anyone they're worried about and may add a note for the advisor. Everyone not flagged is reported as on track. Draft saves as you go; one Submit covers all sections; the report can be changed until responses close. Built like the student post-session survey. The live page couldn't be opened, so this is a proposal, not a redesign. Not a handoff mockup yet — no <code>ui-next</code> notes. Use the dark bar to switch states.`,
  versions: [{ label: "v1", note: "prototype, round 1", file: "progress-report-instructor-form-app.html" }],
});

fs.mkdirSync(path.join(root, "docs/designs"), { recursive: true });
fs.copyFileSync(src, path.join(root, "docs/designs/progress-report-instructor-form-app.html"));
fs.writeFileSync(path.join(root, "docs/designs/progress-report-instructor-form.html"), viewerHtml);
console.log("wrote docs/designs/progress-report-instructor-form-app.html, progress-report-instructor-form.html");
