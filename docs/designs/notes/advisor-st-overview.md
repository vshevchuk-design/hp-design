# Student: Overview · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-overview.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: overview | Student › Overview | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=default)
- [No holds](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=no-holds)
- [Other career](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=other-career)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=many)
- [Nothing on file](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=empty)
- [Add to list](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=add-list)
- [Add to new list](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=add-list-new)
- [Add to list, errors](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=add-list-errors)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=error-saving)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-overview.html#state=not-found)

## Page

Student record, Overview

## For

advisors and other staff who look up a student before or during a meeting

## Purpose

Shows at a glance whether anything blocks the student, what they study, who advises them, and which lists and campaigns they are in.

## Looks like

the current live page with the same facts, in a new order: what blocks the student comes first, then study plans and advisors; lists and campaigns are on the side. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/overview. The career in the address (UGRD, GRAD…) is the one chosen in the header, and every tab keeps it.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Data

- Everything on the page: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).
- Student header: the note on the header.

## Actions

change the career; copy the ID; send a message, add a note, an action item, an appointment; add the student to a list; open student pages as the student; email an advisor; open a student list or a campaign; find another student.

## Items

- Service indicator: name; reason; who placed it; term; start date; Badge "Hold" tone="danger" for a negative one, "Positive" tone="success" for a positive one. Negative ones first. A hold turns the header badge on.
- Academic plan: plan, sub-plan under it; program, career under it; status Badge ("Active in program" tone="success"; completed, discontinued or anything else tone="neutral"); admit term; expected graduation term. A missing value is "Not set".
- Advisor: avatar, name, email under it as a mail link; role; departments, all of them, wrapping.
- Student list: name, a link to the list. Campaign: name, a link; department; dates; status Badge tone="neutral".

## Open questions

1. Which GraphQL queries fill each part.
2. Service indicators: the live student had none, so the fields here (reason, department, term, start date, positive or negative) are assumed from PeopleSoft. Which ones does the page get?
3. Student lists: live they are plain labels. Here each one is a link to the list. What if the advisor may not open that list?
4. Active appointment campaigns: the live student had none; the status words are assumed. Are these the new campaigns only, not the old ones being retired?
5. Can any part be hidden by a permission, and what does the page then show?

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

### Loading overview

- **state**: "Loading" (another career was chosen: the header is already there) and "Loading record" (the page is opened)
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load the overview

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the overview", message "Check your connection and try again.", onRetry: fetches it again

### Student not found

- **state**: "Student not found": no student with this ID, or the advisor may not see them. The header and the tabs are not shown
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or ask an administrator if you should have access."; instead of "Try again" an AnchorButton "Back to Student Lookup"
- **rule**: the same text for both reasons, so it doesn't tell whether the student exists

### Service indicators

- **phone**: below 1440px one column in the order: service indicators, academic plans, advisors, student lists, campaigns

### Service indicators

- **ui-next**: Card | title Text as="h3" "Service indicators"
- **ui-next**: Table | columns Indicator, Placed by, Term, Since, and the kind as a Badge
- **ui-next**: EmptyState | "No service indicators"
- **phone**: below 1024px every row is a card, the badge top right

### Academic plans

- **ui-next**: Card | title Text as="h3" "Academic plans"
- **ui-next**: Table | columns Plan, Program, Admit term, Expected graduation, Status
- **data**: the plans of the career chosen in the header
- **ui-next**: EmptyState | "No academic plans in this career"
- **phone**: below 1024px every row is a card, the status top right

### Advisors

- **ui-next**: Card | title Text as="h3" "Advisors"
- **ui-next**: Table | columns Advisor, Role, Departments
- **data**: the student's advisors in the career chosen in the header
- **action**: the email address is a mail link
- **ui-next**: EmptyState | "No advisors assigned"
- **phone**: below 1024px every row is a card, the role top right

### Student lists

- **ui-next**: Card | title Text as="h3" "Student lists", Button on the right
- **ui-next**: Button | variant="outline", size="sm", plus icon, "Add", accessible name "Add to student list"
- **action**: opens the DialogWindow "Add to student list" (the same as in Actions)
- **data**: the lists this student is on, A to Z
- **action**: the name is a link to the list
- **ui-next**: EmptyState | "Not on any list"

### Active appointment campaigns

- **ui-next**: Card | title Text as="h3" "Active appointment campaigns"
- **data**: running campaigns this student is invited to: name, department, start and end date, status
- **action**: the name is a link to the campaign
- **ui-next**: EmptyState | "No active campaigns"
