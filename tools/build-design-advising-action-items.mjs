// Designs → Advisor → Action Items (advisor).
// The page mockup (exports/page-mockups/advising-action-items.html — the handoff file
// with the page note + ui-next notes) is the source; this copies it into
// docs/designs/ as the "app" file and wraps it in the design viewer.
// Edit the mockup, then re-run this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "exports/page-mockups/advising-action-items.html");

const viewerHtml = renderDesignViewer({
  activeKey: "advising-action-items",
  title: "Action Items",
  heading: "Action Items",
  sub: `The advisor's page for creating and managing student action items, reworked as a task list. Tabs <b>Open</b> / <b>Overdue</b> / <b>Closed</b> with counts; scope (<b>My departments</b>, <b>Assigned to me</b>, <b>Created by me</b>), student search on the right; under them the filters in a row (<b>All types</b>, <b>All departments</b>, <b>Anyone</b>), the same as in Analytics; one primary <b>New action item</b> button in the top bar. Five columns with two-line cells (action item + department, student + ID, assignee, created + by, due — overdue in red); ticking rows shows a bulk bar with <b>Close</b>. A row opens a <b>Sheet</b> with details, comments and Close / Reassign / Delete instead of a separate details page. Same features as the live page — only the layout changed. Every state is a button in the dark bar on top (mockup-only). This is a <b>page mockup for developers</b>: the file carries a page note and <code>ui-next</code> notes before each part — use Download to hand it over.`,
  versions: [{ label: "v1", note: "page mockup with ui-next notes", file: "advising-action-items-app.html" }],
});

fs.mkdirSync(path.join(root, "docs/designs"), { recursive: true });
fs.copyFileSync(src, path.join(root, "docs/designs/advising-action-items-app.html"));
fs.writeFileSync(path.join(root, "docs/designs/advising-action-items.html"), viewerHtml);
console.log("wrote docs/designs/advising-action-items-app.html, advising-action-items.html");
