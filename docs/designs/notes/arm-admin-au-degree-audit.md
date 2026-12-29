# Degree audit rules · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Degree audit rules |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=many)
- [Row menu](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=menu)
- [Run](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=run)
- [Run, choosing a date](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=run-date)
- [Run, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=run-error)
- [Run submitted](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=submitted)
- [Delete](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=delete)
- [Delete, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=delete-error)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-audit.html#state=error-loading)

## Page

ARM Admin — Action Item Automation, Degree Audit

## For

administrators who create action items for many students at once

## Purpose

Lists the rules that create action items for students the degree audit flags as off track, and runs them.

## Looks like

the Run Controls tab. The live list was EMPTY, so what a row shows, the row menu, the run window and the messages come from the texts and queries of the live app, not from a rule we saw. Sample rows are invented.

## URL

/arm/ui/action-item-automation/degree-audit

## Known before load

the signed-in user; the institution chosen in Preferences; whether this tab is available (query DegreeAuditTabAvailable).

## Data

- Rules (ID, institution, action item type name, policy, flag, career), the names of the flags, the address of Process Monitor: /arm/api/graphql, query DegreeAuditRules.
- It returns the career as an ID only; the name comes with DegreeAuditRuleCareers, by institution (OPEN QUESTIONS 1).
- Servers, time zones, recurrences and the process list in the run window: the same as on Run Controls.

## Actions

open a rule; add one; run one; delete one; change page and rows per page; go to Run History (the tab).

## Items

- Rule row: its ID, a link to the form; under it the institution; the off-track flag and under it the career; action item type and under it the policy in words; Run and a menu.
    Flags: NotRegistered "Not Registered for Next Term"; BlockedByHold "Blocked by Hold"; RecentDfw "Recent D/F/W"; CourseRepeats "Course Repeats". Use the label the server sends.
    Policy words: NoDuplicateItems "No duplicate items"; SingleOpenItem "Single open item"; AlwaysIssue "Always issue".
    Action item type deleted since: Badge tone="warning" "Type deleted" in place of the name. A long name is cut with "…" in the table, the whole name in a Tooltip; cards show it whole.

## Open questions

1. Which rows does the list hold: the rules of every institution the person can use, or only of the one in Preferences? If only one, drop the institution line. Can the career name be sent with the rule?
2. The live list has no search; Run Controls has one. Add it here when lists get long?
3. The run window is drawn as on Run Controls. Which of its fields are required, and does a degree audit rule run the same process (the name in the sample is invented)?
4. "Not Registered for Next Term" creates nothing outside a registration period. Should the run window say so? The list doesn't get that fact today.
5. Can a rule whose type was deleted still be run? If not, Run should be disabled and say why.
6. When the degree audit isn't available the live app hides the tab. What does this address show then?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Action Item Automation

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Run Controls

- **ui-next**: Tabs | the pages of Action Item Automation; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Creates an action item when the degree audit flags a student as off track.

- **ui-next**: Toolbar | one line of help on the left, Add rule on the right
- **rule**: no "Run History" button as on the live page: it is a tab now. The Degree Audit tab itself is hidden when degreeAuditAvailable is false
- **phone**: the text takes a full line, the button a full line under it

### Creates an action item when the degree audit flags a student as off track.

- **ui-next**: Text | as="p", secondary colour

### Add rule

- **ui-next**: AnchorButton | variant="primary", size="base", plus icon, "Add rule"
- **action**: a link to the empty form (/degree-audit/new)

### Loading degree audit rules

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load degree audit rules

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load degree audit rules", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Degree audit rules

- **ui-next**: Card
- **ui-next**: Table | columns Rule, Off-track flag, Action item type, and a last column with only a screen-reader heading "Actions"; sorted by ID, A to Z, no sort buttons (the live page has none)
- **ui-next**: AnchorButton | variant="link", the ID: a link to the form (/degree-audit/&lt;id>/edit), live "Open"
- **ui-next**: Button | variant="tint", size="sm", "Run", accessible name "Run &lt;id>"
- **action**: opens the "Run" DialogWindow; nothing runs yet
- **ui-next**: DropdownMenu | behind IconButton variant="ghost", size="sm", aria-label "Actions for &lt;id>": Edit (the same link as the ID), a line, Delete (red)
- **action**: Delete asks first
- **ui-next**: EmptyState | "No degree audit rules yet"
- **phone**: below 1024px every row is a card: ID and institution on top, then flag and action item type (side by side on a tablet, label and value lines on a phone), Run and the menu at the bottom, Run taking the width on a phone

### Couldn't start the run.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–4 of 4" and page buttons on the right
- **action**: another number of rows goes back to page 1
- **phone**: two centred lines, rows per page above the pages
- **rule**: hidden while the list is empty, loading or failed

### Couldn't start the run.

- **ui-next**: DialogWindow | title Text as="h2" "Run &lt;id>"; Cancel and Run now at the bottom. The live app calls it "Process Scheduler Request"
- **state**: after Run
- **action**: X, Cancel, Esc or a click outside closes it; nothing runs
- **phone**: 16px from the screen edges, fields one under another, scrolls inside

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't start the run.

- **ui-next**: Alert | tone="danger", title "Couldn't start the run.", detail "Nothing was created. Your choices are still here. Try again."
- **state**: "Run, error"

### Run date

- **ui-next**: Field + DateField | label "Run date", starts as today
- **action**: opens a month calendar; choosing a day closes it. A later day turns "Run now" into "Schedule run"

### Run time

- **ui-next**: Field + TimePicker | label "Run time", starts as now; every 15 minutes in the list
- **ui-next**: Button | variant="link", "Use now" on the label's line, accessible name "Use now: the current date and time" (live "Reset to Current Date/Time")
- **action**: puts Run date and Run time back to now

### What runs

- **ui-next**: Field + SelectField | label "Time zone", code and name of each, starts as the user's own

### What runs

- **ui-next**: Field + SelectField | label "Repeat" (live "Recurrence"), first choice "Doesn't repeat" (live "(none)"), then the recurrences set up in PeopleSoft

### What runs

- **ui-next**: Field + SelectField | label "Server", placeholder "Choose a server"

### What runs

- **ui-next**: DefinitionList | title Text as="h3" "What runs": the process with its name, type and output (live table "Process List": Process Name, Process Type, Type, Format), and the ID of the user it runs as (live "User ID"). The run control's ID is in the title
- **rule**: read only here; the live app may let people change Type and Format, OPEN QUESTIONS 3
- **phone**: two columns instead of four

### Cancel

- **ui-next**: Button | variant="outline"

### Run now

- **ui-next**: Button | variant="primary"; "Schedule run" when the date and time are later or it repeats; while sending it is disabled and says "Submitting…"
- **action**: hands the run to the Process Scheduler. Worked: the same window shows "Run submitted". Failed: the Alert above

### Run submitted.

- **state**: "Run submitted"
- **phone**: the three buttons stack, full width, Done on top
- **ui-next**: Alert | tone="success", title "Run submitted.", detail "Process instance &lt;number>. Its STDOUT log has the detailed output."

### Process Monitor

- **ui-next**: AnchorButton | variant="outline", open icon, "Process Monitor": the classic PeopleSoft page, in a new tab
- **rule**: hidden when the user has no address for it

### See run history

- **ui-next**: AnchorButton | variant="outline", "See run history": a link to the Run History tab

### Done

- **ui-next**: Button | variant="primary"
- **action**: closes the window

### Delete this rule?

- **phone**: 16px from the screen edges
- **ui-next**: ConfirmDialog | title "Delete this rule?", text "&lt;id> will be removed. This can't be undone.", buttons "Keep it" and "Delete" (variant="danger")
- **action**: Worked: the row goes, toast variant="success" "Rule deleted". Failed: the window stays open with InlineAlert tone="error" "Couldn't delete it. Try again."
