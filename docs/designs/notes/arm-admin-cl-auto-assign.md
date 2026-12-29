# Automated Assignment Process · Classic PeopleSoft

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Automated Assignment Process (run control) | Automated Assignment Process | Automation |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=default)
- [Recent runs](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=runs)
- [New run control](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=new)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=new-errors)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=edit)
- [Run](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=run)
- [Run, scheduled](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=run-later)
- [Run, choosing a date](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=run-date)
- [Run, errors](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=run-errors)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=many)
- [Recent runs, many](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=runs-many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=empty)
- [Recent runs, empty](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=runs-empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=error-saving)
- [Error running](https://hp-design-brown.vercel.app/designs/arm-admin-cl-auto-assign.html#state=error-running)

## Page

ARM Admin, Classic PeopleSoft: Automated Assignment Process

## For

administrators who run or schedule this process

## Purpose

Runs automated assignment, now or on a schedule, with settings saved under a name (a run control).

## Live page

classic PeopleSoft, not part of the new app: component H_AR_AUTO_ASSIGN_RC, in the PeopleSoft menu HighPoint, Advisee Relationship Mgmnt, Automation. This is a proposal of what it would be in our product. Whether to rebuild it at all is OPEN QUESTION 1.

## Seen live

only the search page: the title "Automated Assignment", "Find an Existing Value" by run control ID (begins with and other comparisons, case sensitive), recent and saved searches, "Add a New Value". A search with nothing typed found no run controls for the signed-in user, so the form behind it was not opened, and none was added.
ASSUMED, because the form was not seen:
- The fields of a run control: Institution, and whether the run only stages the assignments or also loads them. Both come from the Processes tab of Automated Assignment, where staging and loading are two steps. That every run makes a batch there is assumed too: that tab calls itself a log of what Process Scheduler ran.
- The Run window: server, date, time, time zone and repeat are the fields of PeopleSoft's standard "Process Scheduler Request" window, drawn like the Run window of Action Item Automation. That this page opens the standard one is assumed.
- Recent runs: the live equivalent is PeopleSoft's Process Monitor. Drawn here with its usual data (process instance, user, times, run status).

## Replaced on purpose

the search page, with its recent and saved searches, becomes a list with one search field, because a person has only a few run controls. "New Window" and "Help" belong to the PeopleSoft frame.

## Looks like

Automated Assignment, Processes. Names, IDs and dates are invented.

## URL

keeps the tab (Run controls or Recent runs), search text, sorting, page and rows per page. An open window is not kept.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

- Run controls of the signed-in user, each with its last run: source not known (OPEN QUESTIONS 3).
- Recent runs of this process, and the address of Process Monitor: source not known (OPEN QUESTIONS 3).
- Choices in the forms (institutions, servers, repeat patterns): PeopleSoft setup.

## Actions

switch between Run controls and Recent runs; search; sort; change page and rows per page; create and edit a run control; run it now, or schedule it once or repeatedly; refresh the runs; open the batch of a run; open Process Monitor.

## Items

- Run control row: ID; what the run does, in words; institution; last run (date and time with its status Badge, or "Never"); Edit and Run.
- Run row: run control ID with "Process &lt;instance number>" under it; the user who started it; started; ended; status; View batch when the run made one. A run that has not started shows "Scheduled" with its date and time, and how it repeats, if it does ("Scheduled, every day"). No value is "–".
- Run status Badge, appearance="tint", size="sm", in PeopleSoft's words: Success tone="success"; Warning tone="warning"; Error, No success tone="danger"; Processing, Initiated tone="primary"; Queued, Pending, Hold, Cancelled tone="neutral".

## Open questions

1. Should this page be rebuilt in the new app, or stay in classic PeopleSoft? Processes in Automated Assignment already stages and loads at a press; what this page adds is a schedule. Could scheduling move there instead?
2. What are the real fields of the run control? See ASSUMED.
3. Where the run controls, runs, servers and repeat patterns come from, and what starts a run.
4. In PeopleSoft a run control belongs to the person who made it. Should colleagues see and run each other's? Here the list is personal, and Recent runs shows everyone's runs.
5. Can the choice of server be left out? Most people will not know what to pick.
6. Does a run stage only, or stage and load? If it loads, advisors change without anyone checking the staged batch first: is the line in the Run window enough, or should it ask once more?
7. Is a run tied to its batch, so that "View batch" can open the right one?
8. A scheduled or repeating run can only be stopped in Process Monitor. Should Recent runs offer "Cancel run"?
9. PeopleSoft has no delete for run controls on its search page, so none is drawn. Should old ones be removable here, as in Action Item Automation?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Automated Assignment Process

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Assigns advisors to students by the rules in

- **ui-next**: Text | one line about what the process does, with AnchorButton variant="link" to Automated Assignment, Processes
- **ui-next**: AnchorButton | variant="link", "Process Monitor", icon "opens in a new tab" after the text
- **action**: a link to PeopleSoft's Process Monitor, where the messages and files of every run are; opens in a new tab
- **phone**: the link goes under the text

### Run controls

- **ui-next**: Toolbar | SegmentedTabs on the left; search and the tab's one button on the right
- **phone**: stacked in the same order, each at full width. From 768px one row; only the search field changes its width

### Run controls

- **ui-next**: SegmentedTabs | Run controls, Recent runs
- **action**: shows that panel; kept in the address

### Search run controls

- **ui-next**: SearchField | placeholder "Search run controls"
- **rule**: no visible label on purpose, only the icon and the placeholder; keep a label for screen readers
- **action**: finds the text anywhere in the ID, upper or lower case, as you type; back to page 1; kept in the address

### New run control

- **ui-next**: Button | variant="primary", size="base", plus icon, "New run control"
- **action**: opens the "New run control" DialogWindow, empty

### Search runs

- **ui-next**: SearchField | placeholder "Search runs": run control ID, process instance or user; same rules as above

### Refresh

- **ui-next**: Button | variant="outline", size="base", "Refresh"
- **action**: fetches the runs again and keeps the search and page. The statuses don't change by themselves. While it works the button is disabled and says "Refreshing…". Failed: toast variant="destructive" "Couldn't refresh the runs. Try again."

### Loading

- **state**: "Loading", in either tab
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load run controls

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load run controls" (Recent runs: "Couldn't load recent runs"), message "Nothing has changed. Check your connection and try again.", onRetry: fetches that tab again

### Run controls

- **ui-next**: Card with Table | columns Run control, What it does, Institution, Last run, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Run control (default, A to Z), What it does, Last run
- **ui-next**: Button | variant="outline", size="sm", "Edit", accessible name "Edit &lt;ID>"
- **action**: opens the same DialogWindow as New, filled in
- **ui-next**: Button | variant="tint", size="sm", "Run", accessible name "Run &lt;ID>"
- **action**: opens the "Run &lt;ID>" DialogWindow; nothing starts yet
- **ui-next**: EmptyState | "No run controls yet"; after a search: "No run controls match your search"
- **phone**: below 1024px every row is a card, no sort headers. Tablet: the facts side by side, label above value. Phone: label and value on one line each; Edit and Run share the last line

### &lt;div class="dhea

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–3 of 3" and page buttons on the right; both kept in the address
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines

### Recent runs

- **ui-next**: Card with Table | columns Run, Run by, Started, Ended, Status, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Run, Run by, Started (default, newest first; runs still waiting come first)
- **ui-next**: AnchorButton | variant="tint", size="sm", "View batch", accessible name "View batch of process &lt;number>": a link to the batch in Automated Assignment, Processes
- **rule**: only when the run made a batch (OPEN QUESTIONS 7)
- **ui-next**: EmptyState | "No runs yet"; after a search: "No runs match your search"
- **phone**: cards as above, the status at the top right

### New run control

- **ui-next**: TablePaginationControl | as above

### New run control

- **ui-next**: DialogWindow | title Text as="h2" "New run control" or "Edit &lt;ID>", Cancel and Save at the bottom
- **state**: after "New run control" or Edit
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't save the run control.

- **ui-next**: Alert | tone="danger", title "Couldn't save the run control", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Run control ID

- **ui-next**: Field + TextInput | label "Run control ID", required, hint "Up to 30 letters, numbers or underscores, no spaces."
- **rule**: only when creating; the ID can't be changed later. At most 30 characters. Empty: "Enter an ID." Other characters: "Use only letters, numbers and underscores." Already used: "You already have a run control with this ID."

### What the run does

- **ui-next**: Field + SelectField | label "Institution", required; starts with the institution from Preferences
- **rule**: empty: "Choose an institution."

### What the run does

- **ui-next**: RadioGroupField | label "What the run does", required, two choices, each with a line of explanation; the first is chosen at the start
- **rule**: assumed field, see the page note

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window without saving

### Save run control

- **ui-next**: Button | variant="primary", "Save run control"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Then saves; nothing is run. Worked: closes, the row is in the list, toast variant="success" "Run control saved". Failed: the window stays open and shows the Alert
- **rule**: always active

### Run

- **ui-next**: DialogWindow | title Text as="h2" "Run &lt;ID>", what the run will do, when, Cancel and Run now at the bottom
- **state**: after Run in a row
- **action**: X, Cancel, Esc or a click outside closes it; nothing is run
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen; below 560px Date and Time go one under the other

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"
- **action**: closes the window; nothing is run

### Couldn't start the run.

- **ui-next**: Alert | tone="danger", title "Couldn't start the run", detail "Nothing was run. Try again."
- **state**: "Error running"

### When

- **ui-next**: DefinitionList | Institution; What it does, with the line that explains the choice under it
- **data**: the settings of this run control, so the person sees what is about to happen

### When

- **ui-next**: RadioGroupField | label "When", "Now" (chosen at the start) and "Later or repeatedly"
- **action**: the second choice shows Date, Time, Time zone and Repeat, and the button says "Schedule run"

### Cancel

- **state**: "Later or repeatedly" is chosen

### Cancel

- **ui-next**: Field + DateField | label "Date", required
- **rule**: empty: "Choose a date." Days before today can't be chosen

### Cancel

- **ui-next**: Field + TimePicker | label "Time", required
- **rule**: empty: "Choose a time." Today and already past: "Choose a later time."

### Cancel

- **ui-next**: Field + SelectField | label "Time zone", code and name of each, starts as the user's own

### Cancel

- **ui-next**: Field + SelectField | label "Repeat": "Doesn't repeat" at the start, then the patterns set up in PeopleSoft

### Cancel

- **ui-next**: Field + SelectField | label "Server": "Any available server" at the start, then the servers of Process Scheduler

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window; nothing is run

### Run now

- **ui-next**: Button | variant="primary", "Run now", or "Schedule run" for later; while sending it is disabled and says "Starting…" or "Scheduling…"
- **action**: sends the request to Process Scheduler. Worked: closes, Recent runs opens with the new run first (Queued), toast variant="success" "Run requested. Process &lt;number>" or "Run scheduled. Process &lt;number>". Failed: the window stays open and shows the Alert
- **rule**: disabled from the first press until the server answers, so one press never starts two runs
