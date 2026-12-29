# Student: D2L · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: D2L | Student › D2L | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=many)
- [No grades](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=no-grades)
- [Nothing in Brightspace](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=empty)
- [No Brightspace account](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=no-user)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-d2l.html#state=error-loading)

## Page

Student record, D2L (Brightspace)

## For

advisors at a school that uses D2L Brightspace, who check how a student is doing in class

## Purpose

Shows the student's Brightspace courses and the grade of every graded assignment.

## Looks like

the live tab with the same parts. The live student has no Brightspace data, so only the headings, columns and empty messages were seen; the student facts (ID, email, last sign-in) and the fields of each row come from the page's own data request. The rows are invented: this school used Brightspace until summer 2026 and Canvas after that, so the courses are the ones of the last two terms on the Academics tab.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/d2l. The live page doesn't keep the sorting in the address.

## Known before load

the signed-in user, the institution, the student ID and career from the address, and whether the student is in Brightspace (the tab is only there then).

## Data

- All from /arm/api/graphql, brightSpace: getUserInfo (Brightspace ID, email, last sign-in), getEnrollments (code, name, semester, start and end date), getGrades (course, assignment, displayed grade, modified date).

## Actions

sort both tables; write to the student's Brightspace email address; change page and rows per page of the grades.

## Items

- Course: name, code, term, start date, end date. A missing date is "–".
- Grade: assignment, course, the grade exactly as Brightspace shows it (points, percent or letter), date it was last changed.

## Open questions

1. How the "Student information" part looks with data: live it is an empty heading. ID, email and last sign-in are assumed from the data request.
2. The data also has a release date per grade. Can staff see a grade that is not released to the student yet? If so, the row should say it.
3. The live tab is called D2L, its texts say Brightspace. Which name do schools use? The draft keeps D2L on the tab and Brightspace in the texts.
4. The live page shows no error when Brightspace doesn't answer. The error text here is new.
5. The live page sorts courses and grades by course name. The draft does the same; would newest grade first be more useful?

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

### Loading Brightspace data

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the tables; no spinner

### Couldn't load Brightspace data

- **state**: "Error loading": Brightspace didn't answer
- **ui-next**: ErrorState | title "Couldn't load Brightspace data", message "Brightspace may be busy. Try again in a moment.", onRetry: fetches it again

### Last sign-in to Brightspace

- **ui-next**: LabelValue | three in a row: "Last sign-in to Brightspace", "Brightspace ID", "Email" (a mail link)
- **rule**: a missing value is left out; with none of them the whole line is not shown (State "No Brightspace account")
- **phone**: one under the other

### Enrolled courses

- **ui-next**: Card | title Text as="h3" "Enrolled courses"
- **ui-next**: Table | columns Course name, Code, Term, Start date, End date
- **ui-next**: SortHeader | every column; opens sorted by Course name, A to Z; the header text stays grey, only the arrow changes
- **ui-next**: EmptyState | "No courses in Brightspace"
- **phone**: below 1024px every course is a card, the term top right, no sorting

### Grades

- **ui-next**: Card | title Text as="h3" "Grades"
- **ui-next**: Table | columns Course name, Assignment, Grade, Last changed
- **ui-next**: SortHeader | every column; opens sorted by Course name, A to Z
- **ui-next**: EmptyState | "No grades in Brightspace"
- **phone**: below 1024px every grade is a card: the assignment with the course under it, the grade top right, then the date

### Part of the page

- **ui-next**: TablePaginationControl | under the table of this card; only with more than 25 rows (the live page has none)
