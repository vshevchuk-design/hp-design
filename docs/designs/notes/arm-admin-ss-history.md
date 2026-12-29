# History · Student Signals Model

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | History |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=default)
- [Versions open](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=open)
- [Run in progress](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=running)
- [Many versions and runs](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=many)
- [Never published](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=loading)
- [Error, versions](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=error-versions)
- [Error, runs](https://hp-design-brown.vercel.app/designs/arm-admin-ss-history.html#state=error-runs)

## Page

ARM Admin, Student Signals Model, History

## For

administrators who look after the student risk score

## Purpose

Shows every published version of the scoring model with what changed in it, and every scoring run.

## Looks like

the current live page (same two lists, same facts), drawn like the HighPoint design pages. Versions, users and figures are invented.

## URL

/arm/ui/risk-scoring/admin/history. Which versions are open is not kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(addresses seen on the live page; what each one fills is judged from its name, OPEN QUESTIONS 1)
- Versions, their rules and publisher: /scoring/api/models and /scoring/api/models/&lt;id>/versions
- Factor names used in the change lines: /scoring/api/factor-catalog
- Runs: /scoring/api/runs

## Actions

open and close a version. The page only shows history: the live one has no restore, compare or delete, and none was added.

## Items

- Version: "Version &lt;number>"; Badge "Live" tone="success" (one at most) or "Retired" tone="neutral"; the template it follows: "Balanced", "Custom", or "Custom (based on Balanced)"; "Published &lt;date and time> by &lt;user>"; an optional comment, such as "Upgraded to the updated Balanced template". A version published by the system has no user.
- Change lines, compared with the version before: "&lt;Factor> weight &lt;old> → &lt;new>", "&lt;Factor> thresholds changed", "&lt;Factor> added (weight &lt;n>)", "Tier &lt;old name> renamed &lt;new name>". There may be more kinds (a factor removed, a tier range changed): OPEN QUESTIONS 2.
- Run: see the note on the Scoring runs table.

## Open questions

1. Confirm which address fills which part.
2. The full list of change lines the server or page can produce.
3. "Thresholds changed" does not say from what to what. Should it?
4. The live page lists every run with no pages. With a run each night that is 365 rows a year; pages of 25 are drawn here for more than 25 runs. Are all runs kept?
5. The live page shows the publisher's user ID. Can it be the person's name?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Signals Model

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Overview

- **ui-next**: Tabs | the pages of Student Signals Model; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Your institution's scoring rules: which factors count, how much each weighs, how

- **ui-next**: Text | as="p", secondary colour. The same sentence opens every Student Signals Model tab

### Model versions

- **ui-next**: Card | Text as="h2" "Model versions", one line under it, then the versions edge to edge with hairlines

### Loading versions

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load the versions

- **state**: "Error, versions"; the runs below still work
- **ui-next**: ErrorState | title "Couldn't load the versions", message "Check your connection and try again.", onRetry: fetches the versions again

### No published versions yet

- **ui-next**: EmptyState | "No published versions yet"

### Scoring runs

- **ui-next**: Accordion | one item per version, all closed at first, several can be open. The heading (h3) holds the version, its Badge and the facts from ITEMS
- **action**: opens or closes that version's changes; nothing is saved
- **rule**: an open version shows a bullet list of its changes. No scoring changes: "There are no scoring changes from version &lt;number before>." The oldest: "The first version of this model."
- **phone**: the facts go under the version and its badge, one per line

### Scoring runs

- **ui-next**: Card | Text as="h2" "Scoring runs", one line under it, then the table edge to edge

### Couldn't load the runs

- **state**: "Error, runs"; the versions above still work
- **ui-next**: ErrorState | title "Couldn't load the runs", message "Check your connection and try again.", onRetry: fetches the runs again

### Part of the page

- **ui-next**: Table | columns Started, Run, Status, Scored (right), Moved tier (right). Newest first, no sorting
- **ui-next**: Badge | the status, size="sm": "Done" tone="success", "Failed" tone="danger", "Running" tone="primary"
- **rule**: a failed run has a second line across the whole row: "Stopped after scoring &lt;n> students. Everyone else keeps their previous score.", then "Error for your PeopleSoft administrator: &lt;error text>". No error text: "No reason was recorded."
- **rule**: while a run is "Running", Scored and Moved tier show "–"
- **ui-next**: EmptyState | "No runs yet"
- **phone**: below 1024px every run is a card: Started with the status top right; Run, Scored and Moved tier side by side with the label above (tablet) or label and value on one line each (phone); the failure text is at the bottom of the card
- **rule**: the live page repeats each error below the table with a link to Oracle's help; here it is only in its row

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 63" and page buttons on the right
- **rule**: only when there are more than 25 runs
- **phone**: centred, the two parts wrap onto two lines
