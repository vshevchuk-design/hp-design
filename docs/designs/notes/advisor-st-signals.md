# Student: Signals · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-signals.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Student: Signals |  |

## States to look at

- [Default (Low)](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=default)
- [Factors open](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=open)
- [Medium](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=medium)
- [High](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=high)
- [Tier raised](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=raised)
- [First score](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=first)
- [Score 0](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=zero)
- [Not enough data](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=not-enough)
- [Not scored yet](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=not-scored)
- [Not covered](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=not-covered)
- [Recalculating](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=recalculating)
- [Error recalculating](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=error-saving)
- [Another run going](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=busy)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=error-loading)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-signals.html#state=not-found)

## Page

Student record, Signals

## For

advisors and other staff who look up a student before or during a meeting

## Purpose

Shows the student's risk score, what drives it, and where in the record to go next, so the advisor can offer help early.

## Looks like

the current live page "Student Signals" with the same numbers, factors, reasons and trend. Changed: factors that add nothing stand under their own heading; the bars are one blue, because red on a small part of a low score alarms without reason; the trend has dates. Added: the sentence on how to read the score and the card "Next steps" (links to parts of the record that already exist, OPEN QUESTIONS 1). The student and all numbers are invented; in Medium, High and Not enough data the header shows other numbers so that both agree.

## Same model

words, bands, weights and tiers come from ARM Admin, Student Signals Model (../arm-admin/ss-model.html, ss-lookup.html). Nothing about the model is fixed in this page: tier names and ranges, factor names, bands and the minimum come from the server.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/risk. Open factors are not kept in the address.

## Known before load

the signed-in user, the institution, the student ID and career from the address, and whether the user may see this tab (it is not shown otherwise).

## Data

- Score, tier, factors, what could not be measured, past scores with their dates, model version, number of base factors and the minimum: /scoring/api/students/&lt;student ID>/risk-score (seen on the live page).
- The user's rights: /scoring/api/me (seen on the live page).
- The score belongs to the student, not to a career: changing the career in the header changes nothing here.

## Actions

read how the score works; open and close a factor; recalculate; go to the part of the record a factor is about.

## Items

- Tier: Badge with the tier's name; lowest tier tone="success", middle amber, highest tone="danger", "Not enough data" tone="neutral".
- Factor: name; its part of the score as a bar and a percent; its points with one decimal. Open: one sentence from the server, then Value, Band, Points "&lt;n> of 100" and Weight.
    Weight has two forms. Base factors: "&lt;weight> (&lt;share>% of measured weight)". Holds, no-shows, open action items and withdrawals: "&lt;weight> (adds &lt;n> points)".
    With not enough data: name only; open it shows the sentence, Value, Band and Weight, no points.
- Factor that could not be measured: name and the reason from the server; without a reason "No data on record for this student".
- Next step: a link and, under it, "&lt;page it opens> · &lt;the factors it is about>". One per place, only for factors that add points, largest first:
    Cumulative GPA, term-over-term GPA change, credit completion ratio: "Look through the grades" (Academics)
    Credits this term: "Check this term's class load" (Academics). Withdrawals: "See what was withdrawn" (Academics)
    Holds: "See what the hold is for" (Overview). Days since last contact: "Book a meeting" (Add appointment, student chosen)
    No-shows: "Look at missed appointments" (Appointments). Open action items: "Go through open action items" (Notes and Action Items). Registered for next term: "Ask about registration" (a new message)
SEEN / NOT SEEN: one student in the Low tier was seen live, with the info text and several factors opened. Recalculate was not pressed. The other states follow the live app's own texts and its admin pages. How the page looks when a tier is raised was not seen.

## Open questions

1. "Next steps" is new. Keep it? Should an institution be able to change these texts?
2. Who may recalculate: every advisor who sees the tab, or only some? Is the button hidden for the others?
3. A tier can be raised without changing the score. Does the server say which factor did it, so the page can name it?
4. Next steps for withdrawals and holds: should several be named one by one here, or is the link enough?
5. Can the student see this score, or ask for it? If so, the texts here need a check by the institution.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Back to Student Lookup

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Student Lookup"; it sits in the TopBar, before the title
- **action**: a link back to the search results the advisor came from, with the same filters; opened from a direct link it goes to the empty search

### ID/Email

- **ui-next**: SelectField | what to search by: ID/Email (default), Name, Phone
- **ui-next**: SearchField | placeholder follows the choice: "ID or email address", "First or last name", "Phone number"
- **ui-next**: Button | variant="outline", "Search"
- **action**: Search or Enter: opens Student Lookup with this search; exactly one student found: opens that student. OPEN QUESTION: does the live page do the same with one match
- **rule**: neither field has a visible label, on purpose; both keep an accessible one. Empty: nothing happens, focus stays in the field
- **phone**: below 1024px only an IconButton with the search icon is left; it opens the same fields in a DialogWindow

### Student

- **ui-next**: DetailHeader | Avatar with initials or photo, the student's name as="h2", pronouns, ID; facts under it; Career, Send message and Actions on the right
- **data**: the student record of the ID and career in the address (/student-lookup/search/&lt;ID>/&lt;career>/&lt;tab>)
- **state**: "Loading record": grey lines in the same shape (SkeletonLine), the tabs stay; "Student not found": the header and the tabs are not shown
- **phone**: below 1024px Send message is only in Actions. Below 768px: avatar, name and Actions on one row, then one summary line ("Junior · GPA 2.746 · 60 units") that opens the career and all facts

### ID

- **ui-next**: Badge | tone="warning", size="sm", warning icon, "1 hold" / "&lt;n> holds"
- **data**: how many negative service indicators the student has
- **action**: a link to Overview, where they are listed first
- **rule**: hidden when there are none

### ID

- **ui-next**: IconButton | variant="ghost", size="sm", copy icon, aria-label "Copy student ID"
- **action**: copies the ID; toast "Student ID copied"

### Career

- **ui-next**: SelectField | the student's careers, no visible label (the value names it), accessible label "Career"
- **action**: loads the header, Overview and Academics for that career; kept in the address, so every tab opens with it
- **rule**: with one career it is plain text, not a select

### Send message

- **ui-next**: Button | variant="outline", chat icon
- **action**: opens the new message form over the page (drawn on the Messages tab)

### Actions

- **ui-next**: DropdownMenu | trigger Button variant="outline" "Actions" with a chevron
- **action**: Send message, Add note and New action item open their forms over the page (drawn on the Messages and Notes tabs). Add appointment opens the booking page with this student chosen. Add to student list opens the DialogWindow below
- **action**: "Act as student" links open that student page in a new tab, signed in as the student
- **rule**: an action the advisor has no permission for is not shown; no "Act as student" links, no group heading

### Term

- **ui-next**: LabelValue | six in a row: Term, Level, Cumulative GPA, Total units, In progress, Open action items
- **data**: the student's latest started term in the chosen career; future terms are left out, a graduate keeps the final term. Open action items count all careers
- **rule**: a fact with no value shows "Not set"; the live page leaves the place empty
- **phone**: one per line, label left, value right, only when opened

### Where these numbers come from

- **ui-next**: InfoButton | Popover with "Where these numbers come from"

### Open action items

- **action**: the number is a link to the open action items on the Notes and Action Items tab

### Find a student

- **ui-next**: DialogWindow | "Find a student", only below 1024px

### Add to student list

- **ui-next**: DialogWindow | "Add to student list", the student's name and ID under the title
- **action**: X, Cancel, Esc or a click outside closes it and drops the entries
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Existing list

- **ui-next**: SegmentedTabs | "Existing list" (default), "New list"

### Couldn't add the student.

- **ui-next**: Alert | tone="danger", title "Couldn't add the student.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Student list

- **ui-next**: Field + SelectField | label "Student list", required, with search inside the list
- **data**: lists the advisor may change; the ones the student is already on are left out
- **rule**: empty: "Choose a list."

### Name

- **ui-next**: Field + TextInput | "Name" and "Description", both required
- **rule**: empty: "Enter a name." / "Enter a description."

### Owner

- **ui-next**: Field + SelectField | "Owner", the signed-in advisor by default; the live field has no label

### Visibility

- **ui-next**: Field + SelectField | "Visibility", required: Public, Private, Department
- **rule**: empty: "Choose who can see the list."

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Add to list", or "Create list and add" for a new one
- **action**: checks the fields, then adds the student (and creates the list first). Worked: closes, toast variant="success" "Added to &lt;list>", and the list shows on Overview. Failed: stays open with the Alert
- **rule**: always active; the live page keeps Add disabled without saying what is missing

### Overview

- **ui-next**: Tabs | the pages of Student record; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Loading the risk score

- **state**: "Loading record" (the page is opened) and "Loading" (the tab is opened, the header is already there)
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load the risk score

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the risk score", message "Check your connection and try again.", onRetry: fetches it again

### Student not found

- **state**: "Student not found": the same as on Overview; the header and the tabs are not shown
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or ask an administrator if you should have access."; instead of "Try again" an AnchorButton "Back to Student Lookup"

### Couldn't recalculate

- **ui-next**: Alert | tone="danger", title "Couldn't recalculate", detail "The score below has not changed. Try again."
- **state**: "Error recalculating". "Another run going": detail "Scores are being recalculated for the whole institution. Wait for it to finish, then try again."

### Risk score

- **ui-next**: Card | title Text as="h3" "Risk score" with an InfoButton; under it the sentence "A hint about where support may help, not a judgement of the student. Read it together with what you know."

### A hint about where support may help, not a judgement of the student. Read it tog

- **ui-next**: InfoButton | Popover "How this score works"
- **data**: scored date and time, model version, the exact sum and the minimum come from the server
- **rule**: hidden when there is no result yet

### Recalculate

- **ui-next**: Button | variant="outline", size="sm", "Recalculate"; while it works it is disabled and says "Recalculating…"
- **action**: scores this student again from the current record. Worked: the page shows the new result and time, toast variant="success" "Score recalculated". Failed: the old result stays and the Alert above shows; pressing again tries again and the Alert goes away while it works
- **rule**: not shown for a student the score does not cover

### The tier is higher than the score alone would give. A very low result in academi

- **state**: "Not scored yet": "This student has not been scored yet. Use Recalculate to score them from their current record."
- **state**: "Not covered": "This student has no risk score. It covers students whose program status is active or on leave at this institution."
- **ui-next**: Text | as="p"

### The tier is higher than the score alone would give. A very low result in academi

- **ui-next**: Stat | five: Score "&lt;n> / 100", Tier (a Badge), Change since last run, Base factors that apply "&lt;n> of &lt;n>", Scored on
- **data**: Change = this score minus the one before it: "No change", "Up &lt;n> points", "Down &lt;n> points", with 1 "point"
- **rule**: "–" for Change when there is no earlier score; not enough data: Score and Change are "–" and the tier is "Not enough data"
- **phone**: tablet: three in the first row, two in the second. Below 768px Score and Tier side by side, the other three as label and value on one line each

### The tier is higher than the score alone would give. A very low result in academi

- **ui-next**: Text | as="p", secondary: "The tier is higher than the score alone would give. A very low result in academic standing, such as two or more withdrawals, raises it."
- **state**: "Tier raised": the score is outside the range of the tier shown

### Not enough data for a score

- **ui-next**: Alert | tone="info", title "Not enough data for a score", detail "&lt;n> of the model's &lt;n> base factors apply to this student so far, and your institution's minimum is &lt;n>. A score built on that little would look precise without meaning much. What could be measured is below."
- **state**: "Not enough data"

### &lt;!-- chart: Recharts BarChart | d

- **phone**: below 1440px one column in the order: what drives this score, next steps, trend, not scored on

### &lt;!-- chart: Recharts BarChart | data = past scores with their dates, oldest firs

- **ui-next**: Card | title Text as="h3" "What drives this score", under it "Each factor's part of the score, largest first. The points add up to the score." With not enough data: "Measured factors", "They add up to a score only when enough base factors apply."

### Trend

- **ui-next**: Accordion | one item per factor, all closed at first, several can be open. The open part is a sentence and a DefinitionList (ITEMS)
- **ui-next**: Progress | the factor's part of the whole score, thin, one blue for every factor; percent and points next to it. The bars start at the same place in every row
- **ui-next**: Text | as="h4", small, grey row "No effect on the score": factors with 0 points stand under it. Left out when no factor adds points
- **ui-next**: EmptyState | "No factor could be measured"
- **action**: opens or closes the factor; nothing is saved
- **phone**: percent and points stay on the first line, the bar goes under the name; the open part is label and value on one line each

### Trend

- **ui-next**: Card | title Text as="h3" "Trend", under it "The score each time it was calculated, up to the last 12."
- **ui-next**: DefinitionList | under the chart: each tier with its colour and range
- **rule**: hidden with fewer than two scores and with not enough data. A list of the same dates and scores is there for screen readers
- **phone**: all bars stay, some dates are left out

### Next steps

- **ui-next**: Card | title Text as="h3" "Next steps", under it "Places in the record behind this score."
- **data**: made from the factors that add points (ITEMS)
- **action**: every step is a link; nothing is done or saved here
- **rule**: hidden when no factor adds points and with not enough data

### Not scored on

- **ui-next**: Card | title Text as="h3" "Not scored on", under it "Factors that could not be measured for this student, and why."
- **ui-next**: DefinitionList | factor, reason under it
- **rule**: hidden when every factor could be measured
