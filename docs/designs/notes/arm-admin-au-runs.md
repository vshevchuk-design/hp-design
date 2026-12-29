# Run controls · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Run controls | Action Item Automation › Run Controls | Automation > Action Item Automation |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=many)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=no-results)
- [Row menu](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=menu)
- [Run](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=run)
- [Run, choosing a date](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=run-date)
- [Run, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=run-error)
- [Run submitted](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=submitted)
- [Delete](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=delete)
- [Delete, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=delete-error)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-runs.html#state=error-loading)

## Page

ARM Admin — Action Item Automation, Run Controls

## For

administrators who create action items for many students at once

## Purpose

Lists the saved run controls (a query that finds students plus the action item each of them gets) and runs them.

## Looks like

the current live page, drawn like the HighPoint design pages. The live list was EMPTY, so what a row shows, the row menu, the run window and the messages come from the texts of the live app, not from a record we saw. Sample rows are invented.

## URL

/arm/ui/action-item-automation/run-control. The live page was not seen keeping the search in the address (OPEN QUESTIONS 2).

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

- Run controls (ID, action item type, query, policy, comment): /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).
- Servers, time zones, recurrences and the process list in the run window: OPEN QUESTIONS 1.

## Actions

search; open a run control; create one; run one; delete one; change page and rows per page; go to Run History (the tab).

## Items

- Run control row: its ID, a link to the form; under it the comment, one line, cut with "…"; action item type and under it the policy in words; the query name; Run and a menu.
    Policy words: NoDuplicateItems "No duplicate items"; SingleOpenItem "Single open item"; AlwaysIssue "Always issue".
    Action item type deleted since: Badge tone="warning" "Type deleted" in place of the name (the live app prints "&lt;deleted type>"). No query: "–".

## Open questions

1. Which calls fill the list and the run window, and which one starts a run.
2. Should the search be kept in the address, and are the results paged by the server? The live app says nothing about pages.
3. The live search finds IDs that BEGIN WITH the text. Can it look anywhere in the ID? The mockup keeps "begins with".
4. Can a run control whose type was deleted, or that has no query, still be run? If not, Run should be disabled and say why.
5. Which run window fields are required, and is the server really optional? The process name and its type and format in the sample are invented.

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

### Search run controls

- **ui-next**: Toolbar | search on the left, New run control on the right
- **rule**: no "Run History" button as on the live page: it is a tab now
- **phone**: the search takes a full line, the button a full line under it

### Search run controls

- **ui-next**: SearchField | placeholder "Run control ID begins with…", accessible label "Search run controls"
- **rule**: no visible label on purpose
- **action**: filters the list while typing, back to page 1. Capital and small letters are the same

### New run control

- **ui-next**: AnchorButton | variant="primary", size="base", plus icon, "New run control"
- **action**: a link to the empty form (/run-control/new)

### Loading run controls

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load run controls

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load run controls", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Run controls

- **ui-next**: Card
- **ui-next**: Table | columns Run control, Action item type, Query, and a last column with only a screen-reader heading "Actions"; sorted by ID, A to Z, no sort buttons (the live page has none)
- **ui-next**: AnchorButton | variant="link", the ID: a link to the form (/run-control/&lt;id>/edit)
- **ui-next**: Button | variant="tint", size="sm", "Run", accessible name "Run &lt;id>"
- **action**: opens the "Run" DialogWindow; nothing runs yet
- **ui-next**: DropdownMenu | behind IconButton variant="ghost", size="sm", aria-label "Actions for &lt;id>": Edit (the same link as the ID), a line, Delete (red)
- **action**: Delete asks first
- **ui-next**: EmptyState | "No run controls yet"; with a search that finds nothing "No run controls match your search"
- **phone**: below 1024px every row is a card: ID and comment on top, then action item type and query (side by side on a tablet, label and value lines on a phone), Run and the menu at the bottom, Run taking the width on a phone

### Couldn't start the run.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–4 of 4" and page buttons on the right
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
- **ui-next**: Button | variant="link", "Use now" on the label's line, accessible name "Use the current date and time" (live "Reset to Current Date/Time")
- **action**: puts Run date and Run time back to now

### What runs

- **ui-next**: Field + SelectField | label "Time zone", code and name of each, starts as the user's own

### What runs

- **ui-next**: Field + SelectField | label "Repeat" (live "Recurrence"), first choice "Doesn't repeat" (live "(none)"), then the recurrences set up in PeopleSoft

### What runs

- **ui-next**: Field + SelectField | label "Server", placeholder "Choose a server"

### What runs

- **ui-next**: DefinitionList | title Text as="h3" "What runs": the process with its name, type and output (live table "Process List": Process Name, Process Type, Type, Format), and the ID of the user it runs as (live "User ID"). The run control's ID is in the title
- **rule**: read only here; the live app may let people change Type and Format, OPEN QUESTIONS 5

### Cancel

- **ui-next**: Button | variant="outline"

### Run now

- **ui-next**: Button | variant="primary"; "Schedule run" when the date and time are later or it repeats; while sending it is disabled and says "Submitting…"
- **action**: hands the run to the Process Scheduler. Worked: the same window shows "Run submitted". Failed: the Alert above

### Run submitted.

- **state**: "Run submitted"
- **ui-next**: Alert | tone="success", title "Run submitted.", detail "Process instance &lt;number>. Its STDOUT log has the detailed output."

### Process Monitor

- **ui-next**: AnchorButton | variant="outline", open icon, "Process Monitor": the classic PeopleSoft page, in a new tab
- **rule**: hidden when the user has no address for it

### See run history

- **ui-next**: AnchorButton | variant="outline", "See run history": a link to the Run History tab

### Done

- **ui-next**: Button | variant="primary"
- **action**: closes the window

### Delete this run control?

- **ui-next**: ConfirmDialog | title "Delete this run control?", text "&lt;id> will be removed. This can't be undone.", buttons "Keep it" and "Delete" (variant="danger")
- **action**: Worked: the row goes, toast variant="success" "Run control deleted". Failed: the window stays open with InlineAlert tone="error" "Couldn't delete it. Try again."
