# Student: Academics · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-academics.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: academics | Student › Academics | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=default)
- [One term](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=one-term)
- [Filtered](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=filtered)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=no-results)
- [Other career](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=other-career)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=many)
- [Nothing on file](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=empty)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=error-loading)
- [Download failed](https://hp-design-brown.vercel.app/designs/advisor-st-academics.html#state=error-download)

## Page

Student record, Academics

## For

advisors who plan classes with a student or check how the last terms went

## Purpose

Shows what the student takes this term, all grades by term, and the student's groups, honors and awards.

## Looks like

the current live page with the same four parts and the same facts. Changed: the parts of one class meeting stay together (day, room, instructor, dates on one line), the three column filters of Grades are in one row above the table, and Grades opens with all terms. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/academics. The live page does not keep the terms or the filters in the address.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Data

- Class schedule per term, grades per term, student groups, honors and awards: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

change the career (header); change the term of the schedule; filter grades by term, grade, grade points and repeat code; download grades.

## Items

- Class: code and section, class number and title under it; one line per meeting (days and time, room, instructor, dates); units; Badge tone="warning" "Waitlist 3" when waitlisted. A missing room, time or instructor is "Not set". An online class says "Online".
- Grade row: code and section, class number and title under it; grade ("In progress" when there is none yet); grading basis; grade points per unit ("–" when the grade gives none); repeat code in words; units.
- Term heading: the term, its GPA and units. GPA is left out while the term has no grades. The cumulative GPA is in the header and not repeated.
- Student group: name, code; Active tone="success" or Inactive tone="neutral" (live: the letters A and I); as-of date.
- Honor or award: name, description under it only when it differs from the name; who gave it; date received.

## Open questions

1. Which GraphQL queries fill each part, and whether all terms can be loaded at once.
2. Download was not pressed: which file it makes, and whether it follows the chosen term and filters. The draft says it does.
3. The repeat code filter opened nothing for the live student (no codes on file). The words here are examples; which codes are there?
4. The live page opens Grades with the current term. Is opening with all terms right?
5. A term without grades shows GPA 0.0 on the live page. The draft leaves it out. Is that correct for a term of only non-graded classes too?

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

### Loading academics

- **state**: "Loading" (another career was chosen) and "Loading record" (the page is opened)
- **ui-next**: SkeletonLine | grey lines in the shape of the tables; no spinner

### Couldn't load academics

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load academics", message "Check your connection and try again.", onRetry: fetches it again

### Class schedule

- **ui-next**: Card | title Text as="h3" "Class schedule", under it "Times in Pacific Time"

### Fall 2026

- **ui-next**: SelectField | the student's terms in this career, newest first; opens with the current term
- **action**: loads the classes of that term; only this card changes
- **rule**: no visible label, the value names it; accessible label "Term of the class schedule"

### Grades

- **ui-next**: Table | columns Class, Days and times, Room, Instructor, Dates, Units; a class with several meetings has one line per meeting inside its row
- **ui-next**: Badge | tone="warning", size="sm", "Waitlist &lt;position>"
- **ui-next**: EmptyState | "No classes in this term"
- **phone**: below 1024px every class is a card: class and title, units top right, then each meeting as its own block (tablet: two columns, phone: one line each)

### Grades

- **ui-next**: Card | title Text as="h3" "Grades"

### All terms

- **ui-next**: SelectField | All terms (default), then the student's terms, newest first
- **action**: shows only that term

### Download

- **ui-next**: Button | variant="outline", download icon, "Download"
- **action**: downloads the grades shown (term and filters). Failed: toast variant="destructive" "Couldn't download the grades. Try again."
- **rule**: disabled when no grades are shown

### Any grade

- **ui-next**: Toolbar | filters of the grades table
- **ui-next**: SelectField | "Any grade", then the grades this student has; "Any repeat code", then the codes this student has
- **ui-next**: NumberField | label inside the field "Points up to", 0 to 4, one decimal: classes with that many grade points per unit or fewer
- **action**: filters at once on each change (the number after typing stops); nothing is saved
- **ui-next**: Button | variant="ghost", "Clear filters"; only while a filter is on
- **rule**: a class without grade points is hidden while the points filter is on. A term with no matching class is hidden
- **phone**: Grade and Repeat code side by side, Points under them, full width

### Student groups

- **ui-next**: Table | columns Class, Grade, Grading basis, Points per unit, Repeat code, Units; one heading row per term with its GPA and units
- **ui-next**: EmptyState | "No grades on file"; with a filter on: "No grades match these filters"
- **phone**: below 1024px every class is a card with the grade top right; the term rows stay as grey headings between them. On a phone, points and repeat code are left out when there are none

### Student groups

- **ui-next**: Card | title Text as="h3" "Student groups"
- **ui-next**: Table | columns Group, Status, As of
- **ui-next**: EmptyState | "Not in any group"
- **phone**: below 1024px every group is a card, the status top right

### Honors and awards

- **ui-next**: Card | title Text as="h3" "Honors and awards"
- **ui-next**: Table | columns Name, Given by, Received
- **ui-next**: EmptyState | "No honors or awards"
- **phone**: below 1024px every award is a card
