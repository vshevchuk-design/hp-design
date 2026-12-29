# Student: Custom tab · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-custom.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: custom tab | Student › Advisor Notes (Historical) | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=default)
- [Full text](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=full-text)
- [Several queries](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=queries)
- [Many columns](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=wide)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=many)
- [No records](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=empty)
- [One query empty](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=empty-query)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=loading)
- [Loading a query](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=loading-query)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=error-loading)
- [Error, one query](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=error-query)
- [Tab not available](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=no-tab)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-custom.html#state=not-found)

## Page

Student record, custom tab (sample: Advisor Notes (Historical))

## For

advisors and other staff who look up a student; each query only for staff with its permission list

## Purpose

Shows the results of the institution's own PeopleSoft queries for this student.

## One page for every custom tab

the institution makes these tabs in Settings, Custom Student Tabs (../settings/student-tabs.html): a name and one or more queries. The number of columns, their names and their values are not known in advance. "Several queries" and "Many columns" show other tabs an institution could have.

## Looks like

the current live page (a table with the query's own columns, sorting, long values cut and opened in a window), drawn like the HighPoint design pages. All people and texts are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/custom/&lt;tab name>. Which query is chosen should be kept in the address too (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution, the student ID, career and tab name from the address.

## Data

/arm/api/graphql (seen on the live page). For the tab name: its queries (name, title, which one is first); for the chosen query, the student and the career: title, column names, rows. Every value is text.

## Actions

choose a query; sort by a column; read a long value in full; open a link; change page and rows per page; change the career (header), which runs the query again.

## Items

- Query: its title from the server. The one marked "Shown first" in Settings opens.
- Column: its name exactly as the query gives it. A click sorts, first ascending, then descending; before that the rows are in the query's own order.
- Value, one of four: short text, as sent, wraps. Long text (over 50 characters): two lines, then "…" and "Read more", which opens the full text. When all of it fits in two lines there is no "Read more". A web address (http or https): a link in a new tab, long ones cut. Nothing: "–".
SEEN / NOT SEEN: the live student had no records, so only the empty page was seen. The table, the sorting, the four kinds of value and the choice between queries are taken from the live app's own code, not from the screen.

## Open questions

1. How the live page lets you choose between several queries was not seen. SegmentedTabs are used here; is there a limit on the number of queries?
2. Can the query's rows be very many? The draft has pages; the live app seems to show all rows at once.
3. Do column names and dates come ready to read, or as PeopleSoft sends them (codes, 2025-04-16)? Dates must also sort as dates.
4. If the user has the permission for only some of the queries, are the others left out? And if for none, is the whole tab hidden?
5. The first column is the title of a card below 1024px. Is the first column always the one that tells rows apart?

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

### Loading the records

- **state**: "Loading record" (the page is opened) and "Loading" (the tab is opened or another career was chosen)
- **ui-next**: SkeletonLine | grey lines in the shape of the table; no spinner

### Couldn't load Advisor Notes (Historical)

- **state**: "Error loading": the tab's queries could not be fetched
- **ui-next**: ErrorState | title "Couldn't load &lt;tab name>", message "Check your connection and try again.", onRetry: fetches it again

### This tab isn't available

- **state**: "Tab not available": the address names a tab that was renamed or deleted, or the user has no permission for any of its queries. No tab is marked as current
- **ui-next**: ErrorState | title "This tab isn't available", message "It may have been renamed or removed, or you may not have access."; instead of "Try again" an AnchorButton "Go to Overview"

### Student not found

- **state**: "Student not found": the same as on Overview; the header and the tabs are not shown
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or ask an administrator if you should have access."; instead of "Try again" an AnchorButton "Back to Student Lookup"

### Queries

- **ui-next**: SegmentedTabs | one per query, its title
- **action**: runs that query and shows its table; the other results are dropped, and the sorting and page start again
- **rule**: only when the tab has more than one query
- **phone**: the row scrolls sideways

### Lo

- **ui-next**: Card | title Text as="h3" with the query's title; with several queries the title is already in the tabs and is there only for screen readers

### Loading

- **ui-next**: Table | columns and rows from the query; SortHeader on every column. A column of short values is as wide as its longest value; columns with long values share the rest, 240px at least
- **ui-next**: Button | variant="link", "Read more" under a long value that does not fit in two lines, accessible name "Read more: &lt;column>, &lt;first value of the row>". On the live page the cut value itself opens the window
- **action**: opens the DialogWindow below
- **ui-next**: AnchorButton | variant="link", open icon, opens a new tab: for a value that is a web address
- **rule**: when the columns don't fit, the table scrolls sideways inside the card, the first column stays in place and a soft shadow on the right edge shows there is more
- **ui-next**: EmptyState | "No records for this student". The live page says "No results match your search", though there is no search
- **phone**: below 1024px every row is a card: the first column is its title. Tablet: the rest label above value, three in a row, a long text across the whole card, still two lines at most. Below 560px one under another, a long text under its label

### Loading

- **state**: "Loading a query"
- **ui-next**: LoadingState | label "Loading"

### Couldn't load Requirements still open

- **state**: "Error, one query": the tabs stay, so the other queries can still be opened
- **ui-next**: ErrorState | title "Couldn't load &lt;query title>", message "Try again, or choose another query.", onRetry: runs this query again

### Close

- **ui-next**: TablePaginationControl | Rows per page 25, 50 or 100; hidden when there are no rows
- **phone**: centred under the cards

### Close

- **ui-next**: DialogWindow | title: the column's name; under it the row's first value; then the full text with its own line breaks
- **action**: X, Close, Esc or a click outside closes it; nothing can be changed
- **phone**: 16px from the screen edges; a long text scrolls inside
