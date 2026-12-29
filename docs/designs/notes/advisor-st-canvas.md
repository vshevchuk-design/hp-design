# Student: Canvas · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: Canvas | Student › Canvas | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=default)
- [Course details open](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=details)
- [Nothing past due](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=no-past-due)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=many)
- [No courses](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=empty)
- [Never signed in](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=never)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-canvas.html#state=error-loading)

## Page

Student record, Canvas

## For

advisors who check how a student is doing in class between grade reports

## Purpose

Shows what the student hasn't handed in on time, the current score in every Canvas course, and when they were last in Canvas.

## Looks like

the live tab with the same three parts and the same facts. Changed: past due assignments and scores lead, the last sign-in and Canvas ID are one line above them, "Unlock at" and "Lock at" are called Opened and Closes. The student and all scores are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/canvas. The live page doesn't keep the sorting in the address.

## Known before load

the signed-in user, the institution, the student ID and career from the address, and whether the student is in Canvas (the tab is only there then).

## Data

- Canvas user (last sign-in, Canvas ID), past due assignments, courses with scores: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

sort both tables; open an assignment in Canvas; open and close the details of a course.

## Items

- Past due assignment: name, a link to it in Canvas in a new tab; course code; state Badge; due date with the time under it; when it opened; when it closes ("–" when there is no such date).
- State: "Not submitted" tone="danger", "Submitted late" tone="warning"; any other state in plain words, tone="neutral".
- Course: code, name, term; current and final score, each with its letter grade when Canvas has one. No score yet: "–".
- Course details: SIS course ID, role, state, type; plain words for Canvas codes ("Student" for StudentEnrollment, "Active" for active). A missing value is "Not set".

## Open questions

1. Which GraphQL queries fill each part, and does the page read Canvas live or a stored copy? If stored, it should say how old it is.
2. The live student had nothing past due, so the state values here are assumed. Which ones does Canvas send?
3. The live query also reads a link per assignment, but it is not clear how the live page shows it. The draft makes the name a link.
4. Role and Type say nearly the same for a student ("StudentEnrollment", "student"). Do advisors need both?
5. The live page prints "Default Term" for courses without a term. The draft shows whatever term name Canvas sends.
6. Does Current leave out ungraded work and Final count it as zero, as in Canvas itself? The line under "Courses" says so.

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

### Loading Canvas data

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the tables; no spinner

### Couldn't load Canvas data

- **state**: "Error loading": Canvas didn't answer
- **ui-next**: ErrorState | title "Couldn't load Canvas data", message "Canvas may be busy. Try again in a moment.", onRetry: fetches it again

### Last sign-in to Canvas

- **ui-next**: LabelValue | two in a row: "Last sign-in to Canvas", "Canvas ID"
- **rule**: never signed in: "Never"
- **phone**: one under the other

### Past due assignments

- **ui-next**: Card | title Text as="h3" "Past due assignments"
- **ui-next**: Table | columns Assignment, Course, State, Due, Opened, Closes
- **ui-next**: SortHeader | every column; opens sorted by Due, oldest first; the header text stays grey, only the arrow changes
- **ui-next**: Badge | the state, size="sm"; tones in ITEMS
- **action**: the assignment name opens it in Canvas in a new tab
- **ui-next**: EmptyState | "Nothing past due"
- **phone**: below 1024px every row is a card, the state top right, no sorting

### Courses

- **ui-next**: TablePaginationControl | under the table of this card; only with more than 25 rows (the live page has none)

### Courses

- **ui-next**: Card | title Text as="h3" "Courses", under it "Current leaves out work that isn't graded yet. Final counts it as zero."
- **ui-next**: Table | columns Course, Name, Term, Current score, Final score
- **ui-next**: SortHeader | every column; opens sorted by Course, A to Z
- **ui-next**: IconButton | variant="ghost", size="sm", chevron, aria-label "Show details of &lt;course>" / "Hide details of &lt;course>"
- **action**: opens the details (DefinitionList, four in a row) under the course; several can be open
- **ui-next**: EmptyState | "No courses in Canvas"
- **phone**: below 1024px every course is a card: the code with the name under it, the term top right, then both scores; details under it two in a row
