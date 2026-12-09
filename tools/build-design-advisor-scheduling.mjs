// Designs → Advisor → Scheduling (staff, prototype).
// The page mockup (exports/page-mockups/advisor-scheduling.html — the handoff file
// with the page note + ui-next notes) is the source; this copies it into
// docs/designs/ as the "app" file and wraps it in the design viewer.
// Edit the mockup, then re-run this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/advisor-scheduling.html");

const viewerHtml = renderDesignViewer({
  activeKey: "advisor-scheduling",
  title: "Scheduling (staff)",
  heading: "Scheduling (staff)",
  sub: `<b>Prototype, round 1</b> — the advisor's side of Scheduling, every live section in one clickable file: <b>Today</b> (what's happening now, today's appointments with Check in / Start, drop-ins waiting, contracted hours), <b>Appointments</b> (+ the appointment panel with the student's goal, your questions, check-in → session → summary, cancel with a reason; + <b>Add appointment</b> with repeat), <b>Campaigns</b>, <b>Drop-ins</b> (queue cards + one queue: call next, they're here, done, walk-in, kiosk QR), <b>Workshops</b> (+ sessions and roster), <b>Calendar</b>, <b>My availability</b> and <b>Caseload</b>. The mirror of the Student Scheduling prototype. Same features as the live pages; layout and wording only. Not a handoff mockup yet — no <code>ui-next</code> notes. Use the dark bar to jump between screens.`,
  versions: [{ label: "v1", note: "prototype, round 1", file: "advisor-scheduling-app.html" }],
});

fs.mkdirSync(path.join(root, "docs/designs"), { recursive: true });
fs.copyFileSync(src, path.join(root, "docs/designs/advisor-scheduling-app.html"));
fs.writeFileSync(path.join(root, "docs/designs/advisor-scheduling.html"), viewerHtml);
console.log("wrote docs/designs/advisor-scheduling-app.html, advisor-scheduling.html");
