# Overview · Student Signals Model

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Overview |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=default)
- [Recompute, confirm](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=confirm)
- [Run in progress](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=running)
- [Another run is going](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=busy)
- [Last nightly run failed](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=failed)
- [Nightly run stopped](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=overdue)
- [No nightly schedule](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=no-schedule)
- [Nightly run not installed](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=not-installed)
- [Never scored](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=never-scored)
- [Never published, draft](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=draft)
- [Not set up](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=setup)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=error-loading)
- [Error starting](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=error-saving)
- [No access](https://hp-design-brown.vercel.app/designs/arm-admin-ss-overview.html#state=no-access)

## Page

ARM Admin, Student Signals Model, Overview

## For

administrators who look after the student risk score

## Purpose

Shows which version of the scoring model is live, how students are spread over its tiers, and whether the scoring runs work.

## Looks like

the current live page (same numbers, bar, table and button), drawn like the HighPoint design pages. All figures are invented.

## URL

/arm/ui/risk-scoring/admin. Nothing on this page is kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(addresses seen on the live page; what each one fills is judged from its name, OPEN QUESTIONS 1)
- Live version, who published it and when: /scoring/api/models
- Number of students per tier: /scoring/api/tier-distribution
- Runs: /scoring/api/runs
- Nightly schedule and its health: /scoring/api/nightly-run
- What the user may do: /scoring/api/me

## Actions

recompute every student (after a confirmation); go to Model when nothing is published yet.

## Items

- Tier: a colour, its name, the number of students and their share. Low green, Medium amber, High red, Not enough data grey. Names and number of tiers come from the published model; the name is always written next to the colour.
- Run: see the note on the Recent runs table. The page shows the six newest; the full list is on History.
- Nightly run problem: one warning at a time, see the notes on the Alerts.
SEEN / NOT SEEN: the normal page and a failed run were seen live. Recompute Now was never pressed: the wording of the confirmation, running, not set up, never scored and nightly-problem states comes from the live app's own texts, shortened; how they look is new.

## Open questions

1. Confirm which address fills which part.
2. Does the page refresh itself while a run is going, and is there any progress (students done so far) to show? Here it only says it is running.
3. The live page shows the publisher's user ID. Can it be the person's name?
4. Colours if an institution sets up more or fewer than three tiers.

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

### Loading the Student Signals model

- **state**: "Loading", while the page's data is fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load the Student Signals model

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the Student Signals model", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the data again

### You don't have access to this page

- **state**: "No access", the user has no permission for risk scoring
- **ui-next**: Alert | tone="warning", title "You don't have access to this page", detail "Ask an administrator to add the risk scoring permission to your role."

### Set up your Student Signals model

- **state**: "Not set up", the institution has no model at all; nothing else is on the page
- **ui-next**: Card | Text as="h2", Text as="p", AnchorButton

### Set up the model

- **ui-next**: AnchorButton | variant="primary", size="base", "Set up the model"
- **action**: a link to the Model tab

### The model is not published yet

- **state**: "Never published", rules were saved as a draft but never published

### Continue setting up

- **ui-next**: AnchorButton | variant="primary", size="base", "Continue setting up"
- **action**: a link to the Model tab, where the draft is

### The last nightly run failed

- **ui-next**: Alert | tone="danger", one title and one detail
- **state**: "Last nightly run failed", until a later run works

### The nightly run has stopped

- **ui-next**: Alert | tone="warning", one title and one detail; only one of these three can show
- **state**: "Nightly run stopped", the time of the next run has passed and it did not start. The date is that missed time

### No nightly schedule is set

- **state**: "No nightly schedule", the process is there but is not scheduled

### Scores don't refresh on their own

- **state**: "Nightly run not installed". The live text also names the PeopleSoft process; the server sends that name

### Live version

- **ui-next**: Card | one row: the version Badge, then the facts
- **ui-next**: Badge | tone="success", size="base", "Published version &lt;number>"
- **ui-next**: DefinitionList | Published "&lt;date> by &lt;user>"; Last scored "&lt;date and time>", or "Not scored yet"; Nightly run "&lt;how often>, next &lt;date and time>", or "Not scheduled"
- **state**: while a run is going, Last scored says "Scoring every student now…"
- **phone**: the badge on its own line, then one fact per line, label left and value right

### Students scored

- **ui-next**: Card with four Stat | the number, its label under it
- **data**: students with a score; students without enough data; students in the highest tier ("In " and that tier's name); students whose tier changed in the last finished run
- **state**: "Never scored": every number is "–". While a run is going, the numbers are from the run before
- **phone**: two by two

### Tier distribution

- **phone**: below 1200px the two cards are one under the other, Tier distribution first

### Tier distribution

- **ui-next**: Card | Text as="h2" "Tier distribution", one line under it with the total

### Students by tier

- **ui-next**: none | needs a new component: one horizontal bar, 16px high, split into one part per tier, 2px gaps, rounded ends, in the order Low, Medium, High, Not enough data
- **data**: the part's width is the tier's share of all students; a tier with students is never thinner than 4px; a tier with none is not drawn
- **action**: pointing at a part, or moving to it with the keyboard, shows a Tooltip "&lt;tier>: &lt;n> students (&lt;share>)"

### No one is scored yet

- **ui-next**: DefinitionList | the legend and the numbers in one: colour square, tier, students, share with one decimal

### No one is scored yet

- **ui-next**: EmptyState | "No one is scored yet"

### Recent runs

- **ui-next**: Card | Text as="h2" "Recent runs", the button on the right; the table below, edge to edge

### Recompute now

- **ui-next**: Button | variant="outline", size="sm", "Recompute now"
- **action**: opens the confirmation; nothing starts yet
- **rule**: disabled and says "Recomputing…" while a run is going, whoever started it

### Recompute every student now?

- **ui-next**: Table | columns Started, Run, Status, Scored (right), Moved tier (right). Newest first, no sorting
- **ui-next**: Badge | the status, size="sm": "Done" tone="success", "Failed" tone="danger", "Running" tone="primary"
- **rule**: a failed run has a second line across the whole row: "Stopped after scoring &lt;n> students. Everyone else keeps their previous score.", then "Error for your PeopleSoft administrator: &lt;error text>". No error text: "No reason was recorded."
- **rule**: while a run is "Running", Scored and Moved tier show "–"
- **ui-next**: EmptyState | "No runs yet"
- **phone**: below 1024px every run is a card: Started with the status top right; Run, Scored and Moved tier side by side with the label above (tablet) or label and value on one line each (phone); the failure text is at the bottom of the card

### Recompute every student now?

- **ui-next**: ConfirmDialog | title "Recompute every student now?"
- **state**: after "Recompute now". The live page asks too; it was not opened there
- **data**: the number of active students and the live version
- **action**: Cancel, Esc or a click outside closes it, nothing starts
- **phone**: 16px from the screen edges

### Cancel

- **ui-next**: Alert | tone="danger"
- **state**: another run is already going: title "Another run is still going", detail "Wait for it to finish, then try again."
- **state**: "Error starting", anything else: title "Couldn't start the run", detail "Nothing has changed. Try again."

### Cancel

- **ui-next**: Button | variant="outline"

### Recompute every student

- **ui-next**: Button | variant="primary"; while it is being started it is disabled and says "Starting…"
- **action**: starts a run for every active student. Worked: the window closes, a "Running" row appears on top of Recent runs, toast variant="success" "Recompute started". Failed: the window stays open and shows the Alert
