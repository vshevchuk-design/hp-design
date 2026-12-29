# Student List Rule Engine · Classic PeopleSoft

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student List Rule Engine (run control) | Student List Rule Engine | Automation |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=default)
- [Recent runs](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=runs)
- [New run control](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=new)
- [New, choosing a list](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=new-list)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=new-errors)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=edit)
- [Run](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=run)
- [Run, scheduled](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=run-later)
- [Run, choosing a date](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=run-date)
- [Run, errors](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=run-errors)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=many)
- [Recent runs, many](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=runs-many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=empty)
- [Recent runs, empty](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=runs-empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=error-saving)
- [Error running](https://hp-design-brown.vercel.app/designs/arm-admin-cl-rule-engine.html#state=error-running)

## Page

ARM Admin, Classic PeopleSoft: Student List Rule Engine

## For

administrators who run or schedule this process

## Purpose

Runs the rules that keep student lists up to date, now or on a schedule, with settings saved under a name (a run control).

## Live page

classic PeopleSoft, not part of the new app: component H_AR_SL_RULE_RC, in the PeopleSoft menu HighPoint, Advisee Relationship Mgmnt, Automation. This is a proposal of what it would be in our product. Whether to rebuild it at all is OPEN QUESTION 1.

## Seen live

only the search page: the title "Student List Rule Engine", "Find an Existing Value" by run control ID (begins with and other comparisons, case sensitive), recent and saved searches, "Add a New Value". A search with nothing typed found no run controls for the signed-in user, so the form behind it was not opened, and none was added.
ASSUMED, because the form was not seen:
- The fields of a run control: Institution, and which rules to run: all that are on, or those of one student list. That the process runs the rules from the Rules tab of a student list is read from its name and from that tab.
- The run window: server, date, time, time zone and repeat are the fields of PeopleSoft's standard "Process Scheduler Request" window, drawn like the Run window of Action Item Automation. That this page opens the standard one is assumed.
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
- Choices in the forms (institutions, student lists, servers, repeat patterns): PeopleSoft setup.

## Actions

switch between Run controls and Recent runs; search; sort; change page and rows per page; create and edit a run control; run it now, or schedule it once or repeatedly; refresh the runs; open Process Monitor.

## Items

- Run control row: ID; rules to run, in words ("One student list: &lt;name>"); institution; last run (date and time with its status Badge, or "Never"); Edit and Run.
- Run row: run control ID with "Process &lt;instance number>" under it; the user who started it; started; ended; status. A run that has not started shows "Scheduled" with its date and time, and how it repeats, if it does ("Scheduled, every day"). No value is "–".
- Run status Badge, appearance="tint", size="sm", in PeopleSoft's words: Success tone="success"; Warning tone="warning"; Error, No success tone="danger"; Processing, Initiated tone="primary"; Queued, Pending, Hold, Cancelled tone="neutral".

## Open questions

1. Should this page be rebuilt in the new app, or stay in classic PeopleSoft? A rule can already be run by hand on its student list; what this page adds is running all rules together and a schedule. Could that be a setting on the list instead?
2. What are the real fields of the run control? See ASSUMED.
3. Where the run controls, runs, servers and repeat patterns come from, and what starts a run.
4. In PeopleSoft a run control belongs to the person who made it. Should colleagues see and run each other's? Here the list is personal, and Recent runs shows everyone's runs.
5. Can the choice of server be left out? Most people will not know what to pick.
6. Can one run be limited to one student list, or does it always run every rule that is on?
7. Should a run say what it changed (rules run, students added and removed)? A student list keeps a history for each rule; nothing is shown here until it is known what the process returns.
8. A scheduled or repeating run can only be stopped in Process Monitor. Should Recent runs offer "Cancel run"?
9. PeopleSoft has no delete for run controls on its search page, so none is drawn. Should old ones be removable here, as in Action Item Automation?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student List Rule Engine

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Adds and removes students by the rules set on each of the

- **ui-next**: Text | one line about what the process does, with AnchorButton variant="link" to Student Lists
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

- **ui-next**: Card with Table | columns Run control, Rules to run, Institution, Last run, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Run control (default, A to Z), Rules to run, Last run
- **ui-next**: Button | variant="outline", size="sm", "Edit", accessible name "Edit &lt;ID>"
- **action**: opens the same DialogWindow as New, filled in
- **ui-next**: Button | variant="tint", size="sm", "Run", accessible name "Run &lt;ID>"
- **action**: opens the "Run &lt;ID>" DialogWindow; nothing starts yet
- **ui-next**: EmptyState | "No run controls yet"; after a search: "No run controls match your search"
- **phone**: below 1024px every row is a card, no sort headers. Tablet: the facts side by side, label above value. Phone: label and value on one line each; Edit and Run share the last line

### New run control

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–3 of 3" and page buttons on the right; both kept in the address
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines

### Recent runs

- **ui-next**: Card with Table | columns Run, Run by, Started, Ended, Status
- **ui-next**: SortHeader | Run, Run by, Started (default, newest first; runs still waiting come first)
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

### Rules to run

- **ui-next**: Field + SelectField | label "Institution", required; starts with the institution from Preferences
- **rule**: empty: "Choose an institution." Changing it empties Student list, which shows the lists of that institution

### Rules to run

- **ui-next**: RadioGroupField | label "Rules to run", required, two choices, each with a line of explanation; the first is chosen at the start
- **rule**: assumed field, see the page note

### Cancel

- **ui-next**: Field + SelectField | label "Student list", required, with search inside the list (SearchField, placeholder "Search student lists"; nothing found: "No matches"), A to Z
- **state**: "One student list" is chosen
- **rule**: empty: "Choose a student list."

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

- **ui-next**: DefinitionList | Institution; Rules to run, with the line that explains the choice under it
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
