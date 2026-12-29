# New and edit run control · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New run control | Action Item Automation › New run control | Automation > Action Item Automation |
| Edit run control | Action Item Automation › Edit run control | Automation > Action Item Automation |

## States to look at

- [New](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=default)
- [New, choosing a query](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=query-open)
- [New, filled in](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=filled)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=errors)
- [New, ID too long](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=too-long)
- [Preview students](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=preview)
- [Preview, loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=preview-loading)
- [Preview, no students](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=preview-none)
- [Preview, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=preview-error)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=edit)
- [Leaving unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=leaving)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-au-run-form.html#state=error-saving)

## Page

ARM Admin — Action Item Automation, New and edit run control

## For

administrators who create action items for many students at once

## Purpose

Says which students a run finds and which action item each of them gets.

## Looks like

the current live form (same fields and choices) in three groups. The new form was seen live. EDITING WAS NOT: there is no record in the live system, so the edit state is the same form filled in; what can be changed there is assumed (OPEN QUESTIONS 2).

## URL

new /arm/ui/action-item-automation/run-control/new; edit /arm/ui/action-item-automation/run-control/&lt;id>/edit. What is typed is not kept.

## Known before load

the signed-in user; the institution chosen in Preferences, which is the starting value of Institution.

## Data

- Queries, institutions, action item types, the run control being edited, the students a query finds: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

choose a query; preview its students; clear the query; open Query Manager; create or save; cancel.

## Items

- Query choice: its name, and its description after it when it has one.
- Action item type choice: its name; only the active types of the chosen institution.

## Open questions

1. Which GraphQL query fills which part.
2. Editing: can the ID and the institution be changed? The mockup shows the ID as text.
3. The live form does not mark Query as required. What does a run control without a query do? If nothing, it should be required.
4. The live preview's texts name only a row number and a student ID. Could it show the student's name too, and how many rows can come back?
5. Can the student see the comment? The Degree Audit form warns that they can; this one says nothing.
6. Does changing the institution empty the type and the query?
7. Editing a run control whose type was deleted: the mockup empties the field and says so. Is that what the live form does?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### New run control

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New run control

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Run Controls"
- **action**: a link to Run Controls

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the run control

- **state**: "Loading", when editing or while the choices are fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the form; no spinner

### Couldn't load this run control

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this run control", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### Couldn't save the run control.

- **ui-next**: Card | three groups with a line between them; group title Text as="h2" and a line of help on the left, fields on the right
- **rule**: the page title in the TopBar is "New run control"; when editing "Edit run control"
- **phone**: below 1024px the group title goes above its fields; below 768px the card is full width and every field takes a full line

### Couldn't save the run control.

- **ui-next**: Alert | tone="danger", title "Couldn't save the run control.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Run control ID

- **ui-next**: Field + TextInput | label "Run control ID", required, hint "30 characters at most."
- **rule**: empty: "Enter a run control ID." Longer than 30: "Use 30 characters at most." Editing: LabelValue, not a field

### Selection tool

- **ui-next**: LabelValue | label "Selection tool", value "PS Query"
- **rule**: text, not a disabled select as live: PS Query is the only choice. If more tools come, SelectField

### Not in the list? The query must output H_AR_ACTITM_BND.EMPLID without aggregatio

- **ui-next**: Field + SelectField | label "Query", placeholder "Choose a query", search inside the list ("Search queries"), hint as shown
- **action**: choosing one turns on Preview students and shows Clear

### Preview students

- **ui-next**: Button | variant="outline", size="sm", eye icon, "Preview students" (live "Preview Selection Results")
- **action**: opens the "Students in &lt;query>" DialogWindow; nothing is saved or run
- **rule**: disabled until a query is chosen

### Clear

- **ui-next**: Button | variant="ghost", size="sm", "Clear" (live "Clear Selection")
- **action**: empties the query
- **state**: only with a query chosen

### Open Query Manager

- **ui-next**: AnchorButton | variant="link", open icon, "Open Query Manager": the classic PeopleSoft page, in a new tab
- **rule**: hidden when the user has no address for it

### If the student already has an item of this type

- **ui-next**: Field + SelectField | label "Institution", required; starts as the one from Preferences
- **rule**: empty: "Choose an institution."

### If the student already has an item of this type

- **ui-next**: Field + SelectField | label "Type", required, placeholder "Choose an action item type", search inside the list ("Search types")
- **rule**: empty: "Choose an action item type." Editing one whose type was deleted since: the field is empty from the start, with "This type was deleted. Choose another."

### If the student already has an item of this type

- **ui-next**: RadioGroupField | label "If the student already has an item of this type" (live "Policy"), required, three RadioRows with a line of help each; starts at "No duplicate items"
- **rule**: the live form hides these explanations behind an info button; here they sit under each choice

### Comment

- **ui-next**: Field + TextArea | label "Comment", required, hint "The first comment on each action item."
- **rule**: empty: "Enter a comment."

### Saving doesn't run it. You run it from the list.

- **phone**: the two buttons share the width

### Cancel

- **ui-next**: AnchorButton | variant="outline": a link back to the list
- **action**: with changes, asks "Leave without saving?" first

### Create run control

- **ui-next**: Button | variant="primary", "Create run control"; editing "Save run control"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Worked: back to the list, toast variant="success" "Run control created" / "Run control saved". Failed: the Alert at the top, nothing is lost
- **rule**: always active

### Close

- **ui-next**: DialogWindow | title Text as="h2" "Students in &lt;query>", under it "&lt;n> students right now"; Close at the bottom
- **ui-next**: Table | columns Row (on the right) and Student ID; stays a table on a phone, it has two short columns; the rows scroll inside the window, so the pages and Close stay in view
- **ui-next**: TablePaginationControl | under the table
- **ui-next**: LoadingState | label "Finding the students"
- **state**: "Preview, loading"
- **ui-next**: EmptyState | "No students match this query"
- **state**: "Preview, no students"
- **ui-next**: ErrorState | title "Couldn't run the query", message "Nothing was saved. Try again.", onRetry: asks for the students again
- **state**: "Preview, error"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"
- **action**: X, Close, Esc or a click outside closes the window; the form stays as it was
- **phone**: 16px from the screen edges, scrolls inside

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "Your changes to this run control will be lost.", buttons "Keep editing" and "Leave" (variant="danger")
- **action**: Keep editing closes the window; Leave drops the changes and goes where the person was going
- **state**: leaving by Cancel, the back arrow or any other link with something changed
