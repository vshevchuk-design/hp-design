# Run history · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Run history | Action Item Automation › Run History | Automation > Action Item Automation |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-history.html#state=error-loading)

## Page

ARM Admin — Action Item Automation, Run History

## For

administrators who create action items for many students at once

## Purpose

Shows whether each run started, finished or failed.

## Looks like

the current live page, drawn like the HighPoint design pages. The live list was EMPTY: the columns and the kinds of status come from the texts of the live app, the rows are invented.

## URL

/arm/ui/action-item-automation/run-control/history; nothing is kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

runs (process instance, run control, status, requested, started, ended): /arm/api/graphql (seen on the live page; which query was not checked, OPEN QUESTIONS 1).

## Actions

open Process Monitor; change page and rows per page.

## Items

- Run row: process instance number; run control ID, plain text because the run control may be deleted by now; status Badge; requested, started and ended date and time.
    Status = the words PeopleSoft gives. Tone: Success "success"; Error, No Success, Blocked "danger"; Processing, Initiated "primary"; Queued, Pending, Hold, Cancel, Cancelled, Delete "neutral". Any other: "neutral" (OPEN QUESTIONS 2).
    Not started or not ended yet: "–".

## Open questions

1. Which GraphQL query fills the list, whose runs it returns (only mine or everyone's), how far back, and in pages or all at once.
2. The full list of statuses and which ones the team counts as a problem.
3. Does the list refresh while a run is going? The live app shows no refresh button, so none is drawn.
4. Can a row link to its own entry in Process Monitor? Useful for a failed run.
5. The live section has a third tab, Degree Audit (rules for students flagged as Off-Track). It has no mockup yet, so the tab is missing here on purpose. Its Run History button opens this same page.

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

### Runs from Run Controls and Degree Audit, newest first.

- **ui-next**: Toolbar | one line of text on the left, Process Monitor on the right
- **rule**: no "Return to Search" as on the live page: the Run Controls tab does it
- **phone**: the button goes under the text, full width

### Process Monitor

- **ui-next**: AnchorButton | variant="outline", size="base", open icon, "Process Monitor": the classic PeopleSoft page with the logs, in a new tab
- **rule**: hidden when the user has no address for it

### Loading runs

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load the run history

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the run history", message "Your runs are not affected. Check your connection and try again.", onRetry: fetches the list again

### Runs

- **ui-next**: Card
- **ui-next**: Table | columns Run control, Status, Requested, Started, Ended, Process instance
- **rule**: newest first, no sort buttons (the live page has none); the live page starts with Process instance, here the name comes first because people know it
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: EmptyState | "No runs yet"
- **phone**: below 1024px every row is a card: run control with the status top right, the rest side by side on a tablet, label and value lines on a phone

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–6 of 6" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed
