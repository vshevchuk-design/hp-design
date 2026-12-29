# Look Up a Student · Student Signals Model

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Look Up a Student |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=default)
- [Searching](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=searching)
- [No student found](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=no-results)
- [Found, High](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=high)
- [Found, factors open](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=factor)
- [Found, Low](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=low)
- [Not enough data](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=not-enough)
- [Not scored yet](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=not-scored)
- [Not covered](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=no-score)
- [Recalculating](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=recalculating)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=error-loading)
- [Error searching](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=error-search)
- [Error recalculating](https://hp-design-brown.vercel.app/designs/arm-admin-ss-lookup.html#state=error-saving)

## Page

ARM Admin, Student Signals Model, Look Up a Student

## For

administrators who look after the student risk score, usually checking one student an advisor asked about

## Purpose

Finds one student and explains their risk score factor by factor, as an advisor sees it.

## Looks like

the current live page (same search, numbers, factors and trend), drawn like the HighPoint design pages. Every student here is invented.

## URL

/arm/ui/risk-scoring/admin/lookup?student=&lt;student ID>. The chosen student is kept in the address, so the link can be shared and reloading shows the same student. The search text and open factors are not kept.

## Known before load

the signed-in user, the institution chosen in Preferences and, from the address, the student ID.

## Data 

(addresses seen on the live page; what each one fills is judged from its name, OPEN QUESTIONS 1)
- Search results (name, ID): /scoring/api/students
- The student's score, tier, factors, what could not be measured and past scores: /scoring/api/students/&lt;student ID>/risk-score

## Actions

search and choose a student; read how the score works; open and close a factor; recalculate this student.

## Items

- Search result: name, student ID under it.
- Tier: Badge with the tier's name: Low tone="success", Medium amber, High tone="danger", Not enough data tone="neutral".
- Factor: name; its part of the score as a bar and a percent; its points with one decimal. Open: one sentence from the server, then Value, Band, Points "&lt;n> of 100" and Weight.
    Weight has two forms. Base factors: "&lt;weight> (&lt;share>% of measured weight)". Holds, no-shows, open action items and withdrawals: "&lt;weight> (adds &lt;n> points)".
    With not enough data: name only; open it shows the sentence, Value, Band and Weight, no points.
- Factor that could not be measured: name and the reason from the server, such as "No data on record for this student" or "Registration for next term has not opened yet".
SEEN / NOT SEEN: a Low student and one with not enough data were seen live. Recalculate was never pressed. The texts for "not scored yet" and "not covered" come from the live app's own texts.

## Open questions

1. Confirm which address fills which part.
2. Does Recalculate change the score advisors see at once? If so, should it ask first?
3. Trend: the live page shows scores without dates, so a drop can't be tied to anything. Dates are drawn here; does the data have them, and how many past scores are sent?
4. Wording when the score went up or down since the last run; only "No change" was seen. "Up 6 points" and "Down 6 points" are used here.
5. How many letters start the search, and how many students it returns at most.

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

### Find a student

- **ui-next**: Card

### Student

- **ui-next**: Field + SelectField | label "Student", placeholder "Search by name or ID", with a search box inside the list
- **data**: students matching the text, fetched after typing stops
- **action**: choosing a student closes the list, puts the ID in the address and loads their score
- **rule**: nothing typed: "Type a name or student ID." Nothing found: "No students match "&lt;text>"". The live page says "No matching students" even before anything is typed
- **state**: while searching, the list shows LoadingState with the label "Searching". Search failed: InlineAlert tone="error" "Couldn't search. Try again."
- **phone**: full width

### No student selected

- **state**: no student chosen
- **ui-next**: EmptyState | "No student selected"
- **ui-next**: Text | as="p", small, secondary, under the field: "See a student's risk score and the signals behind it, exactly as an advisor sees it."

### Loading the risk score

- **state**: "Loading", after a student is chosen
- **ui-next**: SkeletonLine | grey lines in the shape of the cards

### Couldn't load this student's score

- **state**: "Error loading"; the chosen student stays in the field
- **ui-next**: ErrorState | title "Couldn't load this student's score", message "Check your connection and try again.", onRetry: fetches the score again

### Couldn't recalculate

- **ui-next**: Alert | tone="danger", title "Couldn't recalculate", detail "The score below has not changed. Try again."
- **state**: "Error recalculating". When another run is going: detail "Another run is still going. Wait for it to finish, then try again."

### Recalculate

- **ui-next**: Card | Text as="h2" with the student's name, the ID under it, Recalculate on the right

### Recalculate

- **ui-next**: Button | variant="outline", size="sm", "Recalculate"; while it works it is disabled and says "Recalculating…"
- **action**: scores this one student again from their current record. Worked: the cards show the new result and today's date, toast variant="success" "Score recalculated". Failed: the old result stays and the Alert above shows
- **rule**: not shown for a student the score does not cover

### Not enough data for a score

- **state**: "Not scored yet": the student is covered but no run has reached them

### Not enough data for a score

- **ui-next**: Stat | five: Risk score "&lt;n> / 100", Tier (a Badge), Change since last run, Base factors that apply "&lt;n> of &lt;n>", Scored on
- **rule**: not enough data: Risk score and Change are "–" and the tier is "Not enough data"
- **phone**: the score and tier side by side, the other three as label and value on one line each

### Not enough data for a score

- **ui-next**: Alert | tone="info", title "Not enough data for a score", detail with the two numbers and the institution's minimum
- **state**: "Not enough data"

### How this score works

- **ui-next**: Card | Text as="h2" "What's driving this score" and one line under it; with not enough data "Measured factors"

### How this score works

- **ui-next**: InfoButton + Popover | "How this score works": when it was scored and with which version, what counts as a base factor, the minimum. The version, dates and minimum come from the server

### Not scored on

- **ui-next**: Accordion | one item per factor, all closed at first, several can be open; the largest contribution first. The open part is a sentence and a DefinitionList (ITEMS)
- **ui-next**: Progress | the factor's part of the whole score, thin, one blue for every factor; the percent and points stand next to it. The bars start at the same place in every row
- **action**: opens or closes the factor; nothing is saved
- **phone**: percent and points stay on the first line, the bar goes under the name; the open part is label and value on one line each

### Not scored on

- **ui-next**: Card | Text as="h2" "Not scored on", one line under it, then a DefinitionList: factor, reason
- **rule**: hidden when every factor could be measured
- **phone**: the reason goes under the factor

### Trend

- **ui-next**: Card | Text as="h2" "Trend", one line under it
- **ui-next**: none | needs a new component: one column per past score, oldest on the left, height from 0 to 100, the score written above it, coloured by the tier it was in, first and last date under the row
- **ui-next**: DefinitionList | under the columns, the tiers with their colour and range, from the live model
- **action**: pointing at a column, or moving to it with the keyboard, shows a Tooltip "&lt;date>: &lt;score>, &lt;tier>"
- **rule**: hidden with not enough data
- **phone**: the columns get narrower so all fit
