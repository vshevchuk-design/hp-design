# Assignment processes · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Previous assignments | Manual Assignment › Assignment processes | ARM Admin > Manual Assignment |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=default)
- [New assignment menu](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=menu)
- [Just submitted](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=submitted)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=error-loading)
- [Results](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=results)
- [Results, hide successful](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=results-failed)
- [Results, nothing left](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=results-none)
- [Results, loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=results-loading)
- [Results, error](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=results-error)
- [Rename](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=rename)
- [Rename, too long](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=rename-error)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-processes.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Assignment processes

## For

administrators who assign advisors to many students at once

## Purpose

Shows what became of the assignments that were submitted, and starts a new one.

## Looks like

the current live page (Refresh, New Assign and its seven choices, the same list columns), drawn like the HighPoint design pages. The live list was empty when this was made; its columns, the results window and the rename window come from the labels in the live app, not from seeing them. All people and processes are invented.

## URL

/arm/ui/assignment/manual/prev-assignment — the address keeps nothing; the open windows have no address of their own.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(all through /manual-assignment/api/graphql, seen on the live page; the names in brackets are operation names in the live app, which one fills which part was not checked)
- Processes: label, number, requested, started, ended, status (ArmAssignmentProcesses).
- Results of one process (AssignmentResults), loaded when View results is pressed.

## Actions

refresh the list; start one of seven kinds of assignment; view the results of a process; hide the successful rows; run the failed ones again; rename a process.

## Items

- Process row: label ("–" if none was given), number, requested, started, ended, status Badge, View results, Rename.
    Started and Ended are "–" until they happen.
    Status: Queued = tone="neutral"; Processing = tone="primary"; Success = tone="success"; Error and No success = tone="danger".
- Result row: student, advisor, role, career, program, plan, subplan, reassigned from ("–" where empty), status Badge with the same words and tones.

## Open questions

1. Check the columns, the results window and the rename window against the live app with real processes in it.
2. What "No success" means next to "Error": nobody was assigned, or only some failed?
3. The reason a row failed: the live labels show no column for it, only general guidance that also names a place in PeopleSoft to look (its text could not be read). Can the reason be shown on the row, and which place is it?
4. Rerun failed assignments: does it start a new process or continue this one, and should it ask first? Here it runs at once and the button names the number.
5. Whose processes are listed (only the user's own or everyone's), how long they are kept, and whether the server gives them in pages. The kind of assignment (Alpha, Balanced…) and who asked for it are not in the live list; should they be?
6. Does the list update by itself while a process runs? Here only Refresh does it.
7. Where the data comes from (see DATA).

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Manual Assignment

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Refresh

- **ui-next**: Toolbar | Refresh on the left, New assignment on the right
- **phone**: one row, the two buttons share it

### Refresh

- **ui-next**: Button | variant="outline", size="base", "Refresh"
- **action**: fetches the list again; the rows stay while it loads, the button is disabled and says "Refreshing…"

### New assignment

- **ui-next**: DropdownMenu | trigger Button variant="primary", "New assignment" with a down arrow; items: Alpha Assign, Balanced Assign, Direct Assign, Committee Assign, Batch Assign, Reassign, Unassign
- **action**: every item is a link to its own page. Nothing is assigned here
- **phone**: the menu is as wide as it needs and stays inside the screen

### Loading processes

- **state**: "Loading", while the list is being fetched the first time
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load processes

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load processes", message "Submitted assignments keep running. Check your connection and try again.", onRetry: fetches the list again

### Processes

- **ui-next**: Card + Table | columns Label, Process number, Requested, Started, Ended, Status, and a last column with only a screen-reader heading "Actions"; newest first
- **ui-next**: Badge | the status, appearance="tint", size="sm"; words and tones in ITEMS
- **ui-next**: Button | variant="tint", size="sm", "View results", accessible name "View results of process &lt;number>"
- **action**: opens the results window
- **ui-next**: IconButton | variant="ghost", size="sm", icon edit, aria-label "Rename process &lt;number>"
- **action**: opens the rename window
- **ui-next**: EmptyState | "No assignment processes yet"
- **phone**: below 1024px every row is a card. Tablet: label with the status top right, the other values side by side with the label above. Phone: label and value on one line each; the buttons at the bottom

### Assignment results

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–5 of 5" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines

### Assignment results

- **ui-next**: DialogWindow | wide, title Text as="h2" "Assignment results", under it the label and the process number
- **state**: after View results
- **phone**: 16px from the screen edges, scrolls inside; the full screen button is hidden

### Full screen

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Full screen" / "Exit full screen"
- **action**: makes the window as large as the screen, and back

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Loading results

- **state**: while the results load
- **ui-next**: LoadingState | label "Loading results"

### Couldn't load the results

- **state**: the results could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the results", message "The process itself is not affected. Try again.", onRetry: loads them again

### Why assignments fail

- **ui-next**: Alert | tone="info", title "Why assignments fail", detail "Most errors come from data or settings that PeopleSoft does not accept. ARM can only do what you could also do there by hand."
- **state**: when at least one row failed

### Students

- **ui-next**: LabelValue | label "Students", the number in this process

### Hide successful

- **ui-next**: CheckboxRow | "Hide successful"
- **action**: leaves only the rows that are not Success; not kept after closing

### Rename process

- **ui-next**: Button | variant="outline", size="base", "Rerun &lt;n> failed assignments"
- **action**: sends the failed ones again. While sending it is disabled and says "Submitting…". Worked: the window closes, toast variant="success" "Failed assignments submitted again", the list is fetched again. Failed: toast variant="destructive" "Couldn't rerun the assignments. Try again."
- **rule**: hidden when nothing failed

### Rename process

- **ui-next**: Table | columns Student, Advisor, Role, Career, Program, Plan, Subplan, Reassigned from, Status
- **ui-next**: EmptyState | "No failed assignments", when Hide successful leaves nothing
- **phone**: below 1024px every student is a card, the status top right

### Rename process

- **ui-next**: TablePaginationControl | as under the list of processes

### Rename process

- **ui-next**: DialogWindow | title Text as="h2" "Rename process", under it "Process &lt;number>"
- **state**: after Rename
- **phone**: 16px from the screen edges

### Couldn't rename the process.

- **ui-next**: Alert | tone="danger", title "Couldn't rename the process", detail "Try again."
- **state**: "Error saving"

### Process label

- **ui-next**: Field + TextInput | label "Process label", the current label filled in
- **rule**: longer than 50 characters: "Use 50 characters or fewer."

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window without saving

### Save

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: saves the label (RenameProcess). Worked: the window closes, the row shows the new label, toast variant="success" "Process renamed". Failed: the window stays open and shows the Alert
