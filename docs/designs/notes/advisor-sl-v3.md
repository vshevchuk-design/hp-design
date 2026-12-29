# Student Lookup v3 · Student Lookup

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student lookup v3 | Student Lookup v3 | Advisor > Student Lookup v3 |

## States to look at

- [Results](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=default)
- [Before a search](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=start)
- [Stacked](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=stacked)
- [Flat lists](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=flat)
- [Details open](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=details)
- [Add filter](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=add)
- [Filter: list](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-list)
- [Filter: student IDs](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-ids)
- [Filter: units](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-units)
- [Filter: GPA](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-gpa)
- [Filter: GPA, error](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-gpa-error)
- [Filter: enrollment](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=ed-enrollment)
- [Not applied yet](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=changed)
- [Saved filters](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=saved)
- [Saved filters, none](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=saved-empty)
- [Saved filters, error](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=save-error)
- [Delete saved filters](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=delete)
- [Columns](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=columns)
- [All columns](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=all-columns)
- [Find by name](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=find)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=loading)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=error-loading)
- [No access](https://hp-design-brown.vercel.app/designs/advisor-sl-v3.html#state=no-access)

## Page

Student Lookup v3

## For

advisors and other staff who look after students, where the institution has turned this version on

## Purpose

Finds a group of students with filters added one at a time and shows each student once, with the columns the user chose.

## Looks like

the current live page (same filters, columns, views) in our hierarchy. Sample students are invented.
HOW IT DIFFERS FROM STUDENT LOOKUP (sl-search.html), kept as its own page:
- One row per student, not per program. Three views show the programs: Primary, Stacked, Flat lists.
- Filters are added one by one above the list and run with "Apply filters"; there is no Filters panel and no default filters, only Status "Active in program" is added with the first filter.
- More filters: Earned units, Term GPA, enrollment status, Risk tier. More columns: Status, Holds, Cumulative GPA and four optional ones. The user chooses the columns.
- Not there on the live page: ticking students and acting on them (message, email, note, list, action item, campaign), the row menu, releasing service indicators, "Data as of", Student Lists.

## URL

/arm/ui/student-lookup-v3?programStatusIds=["AC"]&careerIds=["GRAD"]&sortCol=StudentId. Without sortCol the list is sorted by name. The address keeps the applied filters and the sorted column; keep page, rows per page and view there too.

## Known before load

the signed-in user, the institution chosen in Preferences.

## Data 

(seen on the live page)
- Whether the user may use this version: /arm/api/student-lookup-v3/access.
- Saved filters: /arm/api/student-lookup-v3/saved-filters. They are not the saved filters of the other version.
- The filter choices: /arm/api/graphql. Risk tier may come from /scoring/api/me; not checked. The path that returns the results was not caught (OPEN QUESTIONS 1).

## Actions

find one student; add, change, remove and apply filters; use, save and delete saved filters; change the view; choose columns; sort; open details; open a student; download the list; change page and rows per page.

## Items

- Filter = a chip "&lt;filter>: &lt;first value>", "+&lt;n>" when more values are chosen. The live chip shows only a number, "Career (1)". Pressing the chip opens its editor, × removes it.
- Filter editors, by kind. List with checkboxes and search: Student groups, Assigned advisors, Advisor roles, Status, Career, Program, Plan, Sub-plan, Admit term, Expected graduation term, Service indicators, Risk tier (Low, Medium, High). Text: First name, Last name. Several IDs: Student ID. Term, comparison and number: Enrolled units, Earned units. Term and range: Cumulative GPA, Term GPA. Enrollment history: status, subject, catalog number, term.
- Row = one student. Name, with a star when the user advises the student; ID; career, program and plan by view; admit term; status Badge tone="success" for "Active in program", tone="neutral" for others; holds as Badge tone="danger" "&lt;n> holds" or "None"; cumulative GPA with two decimals, "–" when unknown.

## Left open or assumed

the editors of First name, Last name, Earned units, Term GPA and the plain lists other than Career and Risk tier were not opened; they are drawn like their nearest neighbour.

## Open questions

1. Which address returns the results and the student details.
2. Will this version replace Student Lookup? Then it needs bulk actions and the row menu; they are not drawn because the live page has none.
3. How a saved filter looks in the list, and whether it can be renamed or deleted: the live account had none. Name and Delete are assumed.
4. Are the chosen columns and the view remembered for the user?
5. "Holds" and "Service indicators" are separate columns. Are holds only the negative indicators?
6. The live page says how many students were found but not how many pages there are. Drawn with page numbers, like every list.
7. Program and term lists: does Sub-plan wait for a plan, as in Student Lookup?
8. What a user without access sees. Drawn as a short message.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup v3

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### You don't have access to this version

- **state**: "No access"
- **ui-next**: EmptyState | "You don't have access to this version" and an AnchorButton variant="outline" "Go to Student Lookup" under it

### Find one student

- **ui-next**: Toolbar | find one student: SelectField, then SearchField, then Search
- **phone**: the first of two rows: the select (as wide as its value) and the search field; no Search button and no info button, the Search key of the keyboard starts it

### ID or email

- **ui-next**: SelectField | accessible label "Find a student by": ID or email (default), Name, Phone
- **rule**: no visible label on purpose, the choice names itself. Changing it empties the search field and closes the results

### Use * after part of a name: Alex* finds Alex, Alexander and Alexis.

- **ui-next**: SearchField | placeholder "Student ID or email", "Phone number"; for Name two fields side by side, "First name" and "Last name"
- **rule**: the missing label is on purpose (search field); keep a screen-reader label with the same words as the placeholder
- **ui-next**: Popover | the results, under the field: one link per student, name on the left and ID on the right; more than 8 scroll inside
- **action**: a result opens that student's record; the filters below are not touched
- **state**: while searching LoadingState "Searching…"; nobody found: EmptyState "No students match your search"; failed: InlineAlert tone="error" "Couldn't search. Try again."

### Use * after part of a name: Alex* finds Alex, Alexander and Alexis.

- **ui-next**: InfoButton | text "Use * after part of a name: Alex* finds Alex, Alexander and Alexis."
- **state**: only when searching by name

### Search

- **ui-next**: Button | variant="outline", size="base"
- **action**: shows the matching students under the field; Enter does the same. With nothing typed it moves to the field

### Add filter

- **ui-next**: Toolbar | "Add filter", then one chip per filter, then Apply filters and Clear all
- **phone**: the second row: Add filter as a plus icon, the filters in one line that scrolls sideways, Clear all. Apply filters appears under them only when something has changed. Programs (Primary, Stacked, Flat lists) moves to the top of the Columns panel

### Add filter

- **ui-next**: Button | variant="outline", size="base", plus icon, "Add filter", with a DropdownMenu of all filters in groups: Student information, Assigned staff, Academic information, Academic milestones, Performance, Enrollment, Student signals
- **action**: choosing a filter opens its editor. Nothing runs yet
- **rule**: filters already added are not in the menu; the menu scrolls

### Filters

- **ui-next**: FilterChip | "&lt;filter>: &lt;value>" (ITEMS): the text is a button that opens the editor, the × removes the filter, accessible name "Remove filter &lt;filter>"
- **rule**: with the first filter the app adds Status "Active in program" by itself, as on the live page

### Couldn't load students

- **ui-next**: Button | variant="primary", size="base", "Apply filters"; "Clear all" variant="link"; and Text small "Changes not applied yet"
- **action**: Apply filters loads the list from page 1 and keeps the filters in the address. Clear all removes every filter and goes back to "Before a search"
- **state**: Apply filters and the text only while there are filters that have not run; Clear all while there is any filter

### Couldn't load students

- **ui-next**: Popover | one filter editor, under the button that opened it; title Text as="h3" with the name of the filter
- **ui-next**: MultiSelectCombobox (lists), Field + TextArea (IDs), Field + TextInput (names), Field + SelectField + NumberField (units, GPA, enrollment)
- **action**: ticking a choice in a list counts at once and the chip changes. The editors with fields have Clear and Done; Done puts the filter in the row. Esc or a click outside closes the editor
- **rule**: IDs: "One per line or separated by commas". Units: term starts with the current one, comparison with "Greater than or equal to"; empty number: "Enter a number." GPA: from 0 to 4; outside: "Enter a GPA from 0 to 4."; from above to: "The first number can't be above the second." Catalog number is disabled until a subject is chosen
- **phone**: as wide as the screen with 16px at the sides

### Couldn't load students

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load students", message "Your filters are still here. Check your connection and try again.", onRetry: loads the list again

### students

- **ui-next**: LabelValue | how many students were found
- **state**: hidden before a search; "–" while loading

### Programs

- **ui-next**: SegmentedTabs | label "Programs": "Primary", "Stacked", "Flat lists"
- **action**: changes only how career, program and plan are shown. Primary: the main one, and "+&lt;n>" for the rest. Stacked: one "Academic structure" column with plans under their program. Flat lists: every value as a Badge, the ones that match a filter in blue
- **phone**: its own line

### Saved filters

- **ui-next**: Button | variant="outline", "Saved filters", opens a Popover: title Text as="h3", the list, and "Save this search as" with Save
- **ui-next**: Button | variant="ghost" per saved search: its name; and IconButton "Delete &lt;name>"
- **action**: the name replaces the filters with the saved ones and runs them. Delete opens the ConfirmDialog
- **ui-next**: Field + TextInput | label "Save this search as"; Button variant="outline" "Save"
- **action**: saves the applied filters for this user. Worked: it appears in the list, toast variant="success" "Search saved". Failed: InlineAlert "Couldn't save the search. Try again.", the name stays
- **rule**: the field is disabled until filters have run, with the hint "Apply your filters first." Empty name: "Enter a name."
- **ui-next**: EmptyState | "No saved filters yet"

### Columns

- **ui-next**: Button | variant="outline", columns icon, "Columns", opens a Popover with CheckboxGroup "Main columns" and "More columns", and Button variant="outline" size="sm" "Reset"
- **action**: a tick shows or hides the column at once. Reset puts back the starting ones
- **rule**: Name can't be turned off ("Always on")

### Download CSV

- **ui-next**: IconButton | variant="outline", size="base", download icon, aria-label "Download CSV", with a Tooltip
- **action**: downloads all students found, with the shown columns, as a CSV file. Worked: the browser saves it, toast "The file is downloading". Failed: toast variant="destructive" "Couldn't download the list. Try again."
- **rule**: disabled before a search, while loading and with no results

### Loading students

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### You can no longer choose this saved search. The list on the page does not change

- **ui-next**: Table | the chosen columns, and a last column with only a screen-reader heading "Actions". When they don't fit, the table scrolls sideways and the first column stays
- **ui-next**: SortHeader | Name, Student ID, Career, Program, Plan, Admit term, Cumulative GPA; the arrow of the sorted column is darker
- **rule**: career, program and plan can be sorted only in the Primary view, as on the live page
- **ui-next**: IconButton | variant="ghost", size="sm", chevron, aria-label "Show details of &lt;name>"
- **action**: opens a row with contact (none: "No phone or email"), advisors with their role (none: "No advisors"), and all programs with career, program, plan, sub-plan and the GPA in that program ("–" when unknown); the primary plan has the "Primary" Badge
- **ui-next**: Tooltip | on a small amber star icon after the name, text and accessible name "You advise this student"
- **state**: only when the signed-in user is one of the student's assigned advisors
- **phone**: the same star; the details list the advisors, so the tooltip is not needed on touch
- **ui-next**: Badge + Tooltip | "+&lt;n>", tone="neutral"; the tooltip lists the other values
- **phone**: no tooltip on touch, the details show everything
- **ui-next**: AnchorButton | variant="tint", size="sm", "Open", accessible name "Open &lt;name>": a link to the student record
- **ui-next**: EmptyState | before a search "Add a filter to find students"; nothing found "No students match these filters"
- **phone**: below 1024px every row is a card without sort headers. Tablet: name and Open on top, the values in columns, label above value. Phone: label and value on one line, Open full width at the bottom

### You can no longer choose this saved search. The list on the page does not change

- **ui-next**: TablePaginationControl | "Rows per page" 25 (default), 50 or 100 on the left, "1–8 of 8" and page buttons on the right
- **rule**: hidden while there is nothing to show
- **phone**: centred, the two parts wrap onto two lines

### You can no longer choose this saved search. The list on the page does not change

- **ui-next**: ConfirmDialog | title "Delete &lt;name>?", text "You can no longer choose this saved search. The list on the page does not change.", Cancel and Delete variant="danger"
- **action**: Delete removes it, toast variant="success" "Saved search deleted"
