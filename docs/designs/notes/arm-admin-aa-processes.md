# Processes · Automated Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Processes | Automated Assignment › Processes | ARM Admin > Automated Assignment |
| Process detail | Automated Assignment › Process details | ARM Admin > Automated Assignment |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=default)
- [Batch menu](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=menu)
- [Delete batch](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=delete)
- [Staging](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=staging)
- [Loading assignments](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=loading-batch)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=error-saving)
- [Batch details](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details)
- [Batch details, error message](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-message)
- [Batch details, only errors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-errors)
- [Batch details, no results](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-none)
- [Batch details, many rows](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-many)
- [Batch details, loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-loading)
- [Batch details, error loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-processes.html#state=details-error)

## Page

ARM Admin — Automated Assignment, Processes (the list of batches, and the details of one batch)

## For

administrators who run automated assignment and check what it did

## Purpose

Lists every run of automated assignment, stages a new one, loads or deletes a staged one, and shows student by student what a run decided.

## Looks like

the two current live pages (same columns, filters and actions), drawn like the HighPoint design pages. All people, IDs and batches are invented.

## URL

list: /arm/ui/assignment/automated/processes?page={"size":100,"number":1}&search=… — page, rows per page, search.
Details: /arm/ui/assignment/automated/processes/&lt;batch id>?search=…&includeErrors=true|false&notInMapping=ACTION_REQUIRED|SYSTEM_RESOLVED&page=…&sorting={"field":"SEQUENCE","order":"Ascending"} — search, both filters, page, rows per page, sorting. In this mockup both pages are in one file; build two pages.

## Known before load

the signed-in user, the institution and, for details, the batch id from the address.

## Data 

(all POST /assignment/api/graphql, names from the live page)
- Batches, one page at a time, and the address of Process Monitor: Processes.
- The lines of one batch, already filtered and sorted: ProcessDetails.

## Actions

list: stage assignments; load the staged assignments of a batch; delete a batch; open a batch; search; open Process Monitor; change page and rows per page. Details: go back; search; filter by assignment and by error; sort; open a student in PeopleSoft; open a mapping; read and copy an error; change page and rows per page.

## Items

- Batch row: batch ID (small), user (name with the ID under it; the live page shows the name only on hover), process instance (number, or "–" when it was not run by Process Scheduler), started, ended ("–" while it has not ended), menu, View.
- Batch line: sequence number, student, career code, program code, advisor number, advisor, role, mapping, completed, information, error. Anything missing is "–".
    Student and advisor: name with the ID under it. Role: the name of the role, not its code (the live page shows IDs and codes, names only on hover).
    Information is text from the server, shown as it comes. Seen: "New assignment", "Reassign: Current advisor over capacity", "Not in mapping", "Excluded from mapping", "Excluded from assignment".
    Mapping: a link when there is one. Error: a button only when there is a message.

## Open questions

1. On the live page "Stage Assignments" and "Load Staged Assignments" start at once, without asking, for the whole institution and for every line of the batch. Should they ask first and name how many students are affected? This mockup starts them at once, as live.
2. Staging appears to only prepare assignments and loading to apply them (an unloaded batch has nothing under Completed). Please confirm, so the help text can say it.
3. The live list doesn't show whether a batch is loaded. Should it have a status, and should Load be hidden for a loaded batch or while another is running? Does "Ended" change when a batch is loaded?
4. What does deleting a batch remove: only this record, or can it be deleted while staged and never loaded? Assignments already made are not mentioned until this is known.
5. What does each search look through (batch ID, user, student, advisor)?
6. "Action required" returns the students who are not in any mapping. What is the administrator expected to do with them?
7. Two older batches fail to open on the live page ("Batch details, error loading"). Are details deleted after some time? If so, the page should say that instead of an error.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Automated Assignment

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Mappings

- **ui-next**: Tabs | the pages of Automated Assignment; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### A log of all assignments run by PeopleSoft's Process Scheduler.

- **ui-next**: Toolbar | help Text on the left; Process Monitor, search and Stage assignments on the right
- **phone**: stacked: text, search at full width, Stage assignments at full width, then the link

### Process Monitor

- **ui-next**: AnchorButton | variant="link", "Process Monitor", icon "opens another page" after the text
- **action**: a link to PeopleSoft's Process Monitor; replaces this page
- **rule**: hidden when the server sends no address for it

### Search batches

- **ui-next**: SearchField | placeholder "Search batches"
- **rule**: no visible label on purpose, only the icon and the placeholder; keep a label for screen readers. Stays visible when nothing is found
- **action**: searches half a second after typing stops, goes back to page 1; kept in the address

### Stage assignments

- **ui-next**: Button | variant="primary", size="base", "Stage assignments"
- **action**: stages a new batch for the institution at once (OPEN QUESTIONS 1). While it runs the button is disabled and says "Staging…". Worked: the list is fetched again with the new batch first, toast variant="success" "Assignments staged". Failed: toast variant="destructive" "Couldn't stage assignments. Try again."

### Loading processes

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load processes

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load processes", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Loading staged assignments…

- **ui-next**: Alert | tone="info", title "Loading staged assignments…", detail "Batch &lt;batch id>"
- **state**: from "Load staged assignments" until the server answers; the live page shows a spinner over the list
- **rule**: meanwhile the menus of all batches and Stage assignments are disabled

### Processes

- **ui-next**: Card with Table | columns Batch ID, User, Process instance, Started, Ended, and a last column with only a screen-reader heading "Actions"; no sorting, newest first
- **ui-next**: DropdownMenu | opened by IconButton variant="ghost", size="sm", three dots, aria-label "Actions for batch &lt;batch id>": Load staged assignments, Delete
- **action**: Load staged assignments runs at once for every line of the batch (OPEN QUESTIONS 1). Worked: the list is fetched again, toast variant="success" "Staged assignments loaded". Failed: toast variant="destructive" "Couldn't load the staged assignments. Try again."
- **action**: Delete opens the confirmation "Delete this batch?"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View batch &lt;batch id>": a link to the batch's details
- **ui-next**: EmptyState | "No processes yet"; with a search "No processes match your search"
- **phone**: below 1024px every row is a card. Tablet: batch ID on top, then User, Process instance, Started and Ended side by side, label above value. Phone: each on its own line, label and value. View and the menu at the bottom; on a phone View comes first and takes the rest of the width

### Back to Processes

- **ui-next**: TablePaginationControl | "Rows per page" 10, 25, 50 or 100 on the left (100 at the start), "1–5 of 5" and page buttons on the right; both kept in the address. The same on the details page
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines

### Back to Processes

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Processes"; it sits in the TopBar before the title. The tabs under the TopBar are not on this page
- **action**: a link to the list of processes

### Process details

- **ui-next**: Toolbar | title with the batch ID on the left; search and two filters on the right
- **phone**: the title, then one row: the search with a Button "Filters" beside it. Both filters go into a Sheet (from the bottom of the screen) with title "Filters", each under its own visible label ("Assignments", "Errors"), and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Process details

- **ui-next**: Text | as="h2" "Process details"; under it LabelValue "Batch ID" in small text

### Search this batch

- **ui-next**: SearchField | placeholder "Search this batch"
- **rule**: no visible label on purpose; keep a label for screen readers
- **action**: searches half a second after typing stops, goes back to page 1; kept in the address

### All assignments

- **ui-next**: SelectField | accessible label "Assignments": "All assignments" (at the start), "Action required", "System resolved"
- **rule**: no visible label on purpose, the chosen value says what it filters; the same for the next filter
- **action**: filters at once, goes back to page 1; kept in the address. Action required = students in no mapping

### With and without errors

- **ui-next**: SelectField | accessible label "Errors": "With and without errors" (at the start), "Only errors", "No errors"
- **action**: filters at once, goes back to page 1; kept in the address

### Loading batch

- **state**: "Batch details, loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; the title, search and filters stay

### Couldn't load this batch

- **state**: "Batch details, error loading"; the title, search and filters stay
- **ui-next**: ErrorState | title "Couldn't load this batch", message "Check your connection and try again.", onRetry: fetches the lines again. The live page also has "Copy details" and "View technical details" with a reference number: keep them if they are part of the app's shared error box

### Assignments in this batch

- **ui-next**: Card with Table | columns Sequence, Student, Career, Program, Advisor number, Advisor, Role, Mapping, Completed, Information, Error. Between 1024px and about 1400px it scrolls sideways; the Error column stays in place on the right
- **ui-next**: SortHeader | all but Advisor number; Sequence, lowest first, at the start
- **action**: first click sorts up, second down; kept in the address
- **ui-next**: AnchorButton | variant="link", the student's name: a link to the student's advisors in PeopleSoft (Student Advisor); replaces this page. Plain text when the server sends no address
- **ui-next**: AnchorButton | variant="link", the mapping's description: a link to that mapping's Advisors tab
- **ui-next**: Button | variant="link", red text, "Error", accessible name "Error for &lt;student>"
- **action**: opens a Popover with the full message
- **ui-next**: EmptyState | "No results match your search and filters"; a batch without lines and without a filter: "This batch has no assignments"
- **phone**: below 1024px every row is a card: student name and ID, with "#&lt;sequence>", Error top right. Tablet: the other facts side by side in columns, label above value. Phone: each on its own line. Facts without a value are left out. No sort headers

### Error

- **ui-next**: Popover | title "Error", the message as the server sent it with its line breaks, and IconButton variant="ghost", size="sm", copy icon, aria-label "Copy the error message"
- **state**: after "Error" in a row
- **action**: copy puts the message on the clipboard, toast variant="default" "Error message copied". Closes with Esc or a click outside
- **rule**: at most 384px high, then it scrolls inside
- **phone**: 16px from the screen edges

### Delete this batch?

- **ui-next**: ConfirmDialog | title "Delete this batch?", text "The batch started &lt;date and time> by &lt;user> is deleted. You can't undo this.", buttons Cancel and "Delete batch" (variant="danger")
- **state**: after Delete in a batch's menu. The live page asks too
- **action**: deletes the batch. Worked: the row goes, toast variant="success" "Batch deleted". Failed: closes, toast variant="destructive" "Couldn't delete the batch. Try again."
- **phone**: 16px from the screen edges
