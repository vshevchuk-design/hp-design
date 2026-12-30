**Mockups ready: Institution Settings (5 pages)**

| Page | Mockup |
| --- | --- |
| General Advising | https://hp-design-brown.vercel.app/designs/advisor-settings-general.html |
| Action Items | https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html |
| Custom Student Tabs | https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html |
| Integrations | https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html |
| Codes and Reasons | https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html |

The HTML and MD files can be downloaded from the ARM Page Inventory: https://hp-design-brown.vercel.app/designs/all-pages.html

Each file has a PAGE note at the top and a note before each part. The notes say which ui-next component to use, what data fills it, what each action does, what the user sees on failure, and how it changes on phone and tablet. The dark bar at the top switches between the states. It is mockup-only, so don't build it.

**States to check first**
- **General Advising**: Unsaved, Message on, File types open, Field errors, Switch off ARM, One card failed.
- **Action Items**: Add type (and its errors), Edit type, students see it (outreach steps), Discard changes, Changed by someone else, Can't edit.
- **Custom Student Tabs**: Add tab, Query list loading / no results / failed, Form errors, Delete tab.
- **Integrations**: Test passed, Test found problems, Unsaved credentials, Teams tab, Zoom tab, Student sync on, LMS not authorized.
- **Codes and Reasons**: All statuses, Add reason code, Form errors, Deactivate.
- **Phone (390px) and tablet (768px)**: resize the window. Tables become cards below 1024px.

**Rules shared by all five pages**
1. A form with unsaved changes asks before it closes: "Discard your changes?", with "Keep editing" and "Discard changes". With no changes it just closes.
2. An inactive item has a red "Inactive" Badge after its name. There is no Status column.
3. On phone cards the value stands right after its label, not at the right edge.
4. Panel footers have Cancel, then the main button. On phone they share the full width.

**Still open, for the developers** (the full list is in each PAGE note)
1. All pages except Action Items: which roles can change the settings, and does anyone see them read-only?
2. General Advising: what students and staff lose when ARM is switched off for an institution, and the limits of the message shown to students with no advisor.
3. Action Items: which call loads the routing switch, and what happens to existing items when their type or outcome is deactivated or deleted.
4. Custom Student Tabs: which call fills the Query and Permission lists, and whether it searches on the server.
5. Integrations: whether the sync switches save at once, the error answers of a failed test, and what "Verify" does. No test was run on the live page, so the test results are drawn from its texts.
6. Codes and Reasons: the length limits, and what the server answers when a code already exists.

**Next step**
Build the pages with your AI agent, following the Frontend Next Guide. The developer prompt is in section 06 of the Page Mockup Guide.
