# Mapping details · Automated Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Mapping detail | Automated Assignment › Mappings › the mapping | ARM Admin > Automated Assignment |
| Mapping: advisors | Automated Assignment › the mapping › Advisors | ARM Admin > Automated Assignment |
| Mapping: students | Automated Assignment › the mapping › Students | ARM Admin > Automated Assignment |
| Mapping: excluded students | Automated Assignment › the mapping › Exclude | ARM Admin > Automated Assignment |

## States to look at

- [Students](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=default)
- [A student's advisors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=student-advisors)
- [Advisors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisors)
- [Advisor menu](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-menu)
- [Add advisor](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-new)
- [Add advisor, searching](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-search)
- [Add the first advisor](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-first)
- [Add advisor, errors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-errors)
- [Edit advisor](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-edit)
- [Advisees](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisees)
- [Remove advisor](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=advisor-remove)
- [Exclude](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=exclude)
- [Exclude, add student](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=exclude-add)
- [Exclude, nobody found](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=exclude-none)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=many)
- [Just created](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=created)
- [Disabled](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=disabled)
- [Edit mapping](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=edit)
- [Edit mapping, errors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=edit-errors)
- [Remove mapping](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=remove)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=loading)
- [No students](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mapping.html#state=error-saving)

## Page

ARM Admin — Automated Assignment, one mapping

## For

administrators who decide which students get which advisors automatically

## Purpose

Shows who one mapping covers, which advisors share those students and how many each can take, and which students it skips.

## Looks like

the current live page (same alert, header, three tabs, fields and actions), drawn like the HighPoint design pages. All people are invented.

## URL

/arm/ui/assignment/automated/mappings/&lt;mapping id>/students, /advisors or /exclude, plus the page and rows per page (?page={"size":100,"number":1}). Students and Advisors also keep the sorted column and direction (?field=STUDENT_ID&order=Ascending). Open windows are not kept.

## Known before load

the mapping id from the address, the signed-in user and the institution.

## Data 

(all POST /assignment/api/graphql, query names seen on the live page)
- Header, and the choices of the Edit window: MappingShow.
- Students tab: MappingStudents. One student's advisors: StudentInformation, fetched when the window opens.
- Advisors tab and the list of roles: MappingAdvisors. Advisees window: its own query, fetched when it opens, one page at a time.
- Exclude tab: ExcludedStudents. Search in Add student: AssignmentStudentSearch.

## Actions

go back to Mappings; edit, enable, disable or remove the mapping; change tab; sort; change page and rows per page; see a student's advisors; add, edit or remove an advisor; see an advisor's advisees; exclude a student; stop excluding a student.

## Items

- Header fact: LabelValue. Type first, in words ("Career, program or plan", "Academic level", "Student group", "Query"; the live page prints the raw code), then only the facts this mapping has: Career, Program, Plan / Level type, Level / Student group / Query. Mapping ID last.
- Student row: ID, first name, last name, button "Advisors".
- Advisor row: ID, first name, last name, role, assigned students (number), capacity (number, or "Unlimited" when none is set), menu.
- Excluded student row: ID, first name, last name, button "Remove".
- Tab with nothing in it: Students "No students match this mapping"; Advisors "No advisors yet"; Exclude "No excluded students".

## Open questions

1. On the live page Enable, Disable, both Remove actions and adding a student take effect at once, without asking. This mockup asks before the two that delete something (the mapping, an advisor). Should Enable also ask, and name how many students it covers?
2. "Assigned students" appears to count all students of that advisor, not only the ones from this mapping (live: 217 assigned with a capacity of 3). Which number does the capacity limit, and should the column say so?
3. What happens to students already assigned when a mapping or an advisor is removed? The two confirmations make no promise about it.
4. Plan is marked required in the live form, but a mapping with only a program exists. Can Plan stay empty? (Same question on the Mappings page.)
5. What happens when the chosen student is already excluded, or the chosen advisor is already in the mapping?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Automated Assignment

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Automated Assignment

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Mappings"
- **action**: a link to Mappings

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### To make sure every student gets an advisor, at least one advisor in this mapping

- **ui-next**: Alert | tone="info", title "To make sure every student gets an advisor, at least one advisor in this mapping must have unlimited capacity."
- **state**: always shown, on every tab

### Loading mapping

- **state**: "Loading", first load of the page. When only the tab changes, the header stays and just the table is replaced by these lines
- **ui-next**: SkeletonLine | grey lines in the shape of the header and the rows; no spinner

### Couldn't load this mapping

- **state**: "Error loading". If only a tab fails, the same box replaces that tab's table and the header stays
- **ui-next**: ErrorState | title "Couldn't load this mapping", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### BA Liberal Arts

- **ui-next**: DetailHeader | in a Card: the mapping's description Text as="h2", status Badge, menu on the right, facts below a line
- **phone**: name and status wrap, the menu stays top right; every fact is a row, label on the left, value on the right

### Edit

- **ui-next**: Badge | "Enabled" tone="success", "Disabled" tone="neutral"; appearance="tint", size="sm"

### Mapping actions

- **ui-next**: DropdownMenu | opened by IconButton variant="outline", size="base", three dots, aria-label "Mapping actions"
- **rule**: while an action is being saved the button shows a spinner and can't be pressed

### Edit

- **action**: opens "Edit mapping", filled in

### Remove

- **action**: turns the mapping on or off at once. The Badge changes, toast variant="success" "Mapping enabled" / "Mapping disabled". Failed: toast variant="destructive" "Couldn't enable the mapping. Try again." / "Couldn't disable the mapping. Try again." (OPEN QUESTIONS 1)
- **rule**: "Enable" when disabled, "Disable" when enabled. Enable is disabled while the mapping has no advisors, with "Add an advisor first" under it

### Remove

- **action**: opens the confirmation "Remove this mapping?"

### Students

- **ui-next**: DefinitionList | the facts in ITEMS, label above value, in columns; Mapping ID in small text
- **data**: MappingShow

### Students

- **ui-next**: Tabs | Students, Advisors, Exclude; underlined
- **action**: every tab has its own address, so it can be shared and Back returns to the previous tab. Sorting starts over on a new tab
- **phone**: all three fit in one row

### Students

- **ui-next**: Text | as="h3" "Students", for screen readers only: the tab already names it

### Students

- **ui-next**: Card with Table | columns Student ID, First name, Last name, and a last column with only a screen-reader heading "Actions"
- **data**: MappingStudents: the students the criteria find
- **ui-next**: SortHeader | all three; Student ID A to Z at the start. The header text stays grey, only the arrow of the sorted column is darker
- **action**: first click sorts A to Z, second Z to A; kept in the address
- **ui-next**: Button | variant="tint", size="sm", "Advisors", accessible name "Advisors of &lt;name>"
- **action**: opens the window "Advisors" for this student. The live page has an (i) icon here
- **ui-next**: EmptyState | "No students match this mapping"
- **phone**: below 1024px (tablet and phone) every row is a card: full name, ID under it, "Advisors" on the right. No sort headers

### Advisors

- **ui-next**: TablePaginationControl | "Rows per page" 10, 25, 50 or 100 on the left (100 at the start), "1–8 of 8" and page buttons on the right; kept in the address. The same on all three tabs
- **rule**: hidden while the list is empty
- **phone**: centred, the two parts wrap onto two lines

### Add advisor

- **ui-next**: Toolbar | one Button on the right
- **phone**: the button takes the full width

### Add advisor

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add advisor"
- **action**: opens "Add advisor", empty

### Advisors

- **ui-next**: Card with Table | columns Advisor ID, First name, Last name, Role, Assigned students, Capacity, and a last column with only a screen-reader heading "Actions"
- **data**: MappingAdvisors. Assigned students and Capacity: numbers aligned right; no capacity set = "Unlimited"
- **ui-next**: SortHeader | all but Assigned students; Advisor ID A to Z at the start
- **ui-next**: DropdownMenu | opened by IconButton variant="ghost", three dots, aria-label "Actions for &lt;name>": Advisees, Edit, Remove
- **action**: Advisees opens the window with this advisor's students; Edit opens "Edit advisor", filled in; Remove opens the confirmation "Remove &lt;name>?"
- **rule**: Remove is disabled for the only advisor with unlimited capacity, with "The only one with unlimited capacity" under it. Check all advisors of the mapping, not only the ones on this page
- **ui-next**: EmptyState | "No advisors yet"
- **phone**: below 1024px every row is a card: full name with the ID under it, menu top right. Tablet: Role, Assigned students and Capacity side by side, label above value. Phone: each on its own line, label and value

### This mapping skips these students. To skip a student in every mapping, use

- **ui-next**: Toolbar | help Text on the left, Add student on the right
- **phone**: the text first, the button under it at full width

### Add student

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add student"; opens a Popover under it

### Add student

- **ui-next**: Popover | a SearchField and the results under it. Closes with Esc, a click outside, or after a student is chosen; what was typed is dropped

### Search by ID or name

- **ui-next**: SearchField | placeholder "Search by ID or name"
- **rule**: no visible label on purpose, only the icon and the placeholder; keep a label for screen readers
- **action**: searches half a second after typing stops, from 3 characters: AssignmentStudentSearch

### &lt;!-- data: StudentInformation: every advisor the student has now, with the role.

- **rule**: fewer than 3 characters: "Type at least 3 characters." Searching: LoadingState, label "Searching". Nothing found: "No students match your search." Failed: InlineAlert tone="error" "Couldn't search. Try again."
- **ui-next**: none | needs a new component: a list of results to choose from, each with a name and an ID under it; arrow keys move, Enter chooses
- **action**: choosing a student excludes them at once and closes the Popover. The row appears in the table, toast variant="success" "&lt;name> is excluded from this mapping". Failed: toast variant="destructive" "Couldn't exclude &lt;name>. Try again."

### Excluded students

- **ui-next**: Card with Table | columns Student ID, First name, Last name, and a last column with only a screen-reader heading "Actions"; no sorting
- **data**: ExcludedStudents
- **ui-next**: Button | variant="outline", size="sm", "Remove", accessible name "Stop excluding &lt;name>"
- **action**: takes the student off the list at once. Toast variant="success" "&lt;name> is no longer excluded from this mapping". Failed: the row stays, toast variant="destructive" "Couldn't remove &lt;name>. Try again."
- **ui-next**: EmptyState | "No excluded students"
- **phone**: below 1024px cards: full name, ID under it, "Remove" on the right

### Advisors

- **phone**: every window sits 16px from the screen edges and scrolls inside when taller than the screen
- **ui-next**: DialogWindow | title Text as="h2" "Advisors", under it the student's name and ID
- **state**: after "Advisors" in a student row
- **data**: StudentInformation: every advisor the student has now, with the role. Loading: LoadingState, label "Loading advisors". None: EmptyState "No advisors". Failed: ErrorState "Couldn't load the advisors", message "Try again.", onRetry

### Advisees

- **ui-next**: none | needs a new component: a person row: initials in a circle, name, ID under it, role on the right

### Advisees

- **ui-next**: DialogWindow | title Text as="h2" "Advisees", under it "All students assigned to &lt;advisor>"
- **state**: after Advisees in an advisor's menu
- **ui-next**: Table | columns Student ID, Name; no sorting. None: EmptyState "No advisees"
- **ui-next**: TablePaginationControl | 10 rows at the start; 10, 25, 50 or 100

### Close

- **ui-next**: DialogWindow | title Text as="h2": "Add advisor", or "Edit advisor" with the advisor's name under it
- **state**: after "Add advisor", or Edit in an advisor's menu

### Couldn't save the advisor.

- **ui-next**: Alert | tone="danger", title "Couldn't save the advisor", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Advisor

- **ui-next**: Field + SelectField | label "Advisor", required, placeholder "Choose an advisor", with a search inside the list ("Search by ID or name")
- **action**: searches half a second after typing stops. Each result: name, ID under it
- **rule**: only when adding; the advisor can't be changed later. Nothing chosen: "Choose an advisor." Before typing, and when nothing is found, the list explains: "An ID must match exactly. In a name you can use * for any letters, for example Rob*." with "No advisors match your search." above it when nothing is found

### Advisor role

- **ui-next**: Field + SelectField | label "Advisor role", required, placeholder "Choose a role"; the institution's roles, with a search inside the list on the live page
- **rule**: nothing chosen: "Choose a role."

### Capacity

- **ui-next**: Field + TextInput | label "Capacity", optional, placeholder "Unlimited", numbers only keyboard; hint "The most students this advisor can have. Leave empty for unlimited."
- **rule**: disabled and empty while no other advisor in the mapping has unlimited capacity; the hint then says "Stays unlimited until another advisor in this mapping has unlimited capacity."
- **rule**: anything but a whole number of 1 or more: "Enter a whole number of 1 or more, or leave it empty for unlimited." Over 2,147,483,647: "Enter a smaller number."

### Edit mapping

- **ui-next**: Button | variant="primary"; "Add advisor", or "Save changes" when editing. While saving it is disabled and says "Adding…" / "Saving…"
- **action**: checks the fields, shows the errors and moves to the first one. Worked: closes, the table shows the change, toast variant="success" "Advisor added" / "Advisor updated". Failed: stays open with the Alert
- **rule**: always active

### Edit mapping

- **ui-next**: DialogWindow | title Text as="h2" "Edit mapping"
- **state**: after Edit in the mapping's menu
- **rule**: the same form as "New mapping" on the Mappings page (see its notes for every field), filled in with what is saved. The Career of a mapping must be filled in too: the live form leaves it empty when only a program is saved

### Couldn't save the mapping.

- **ui-next**: Alert | tone="danger", title "Couldn't save the mapping", detail "Your changes are still here. Try again."
- **state**: when saving failed

### Description

- **ui-next**: Field + TextInput | label "Description", required, hint "Shown in the list of mappings."
- **rule**: empty: "Enter a description."

### Find students by

- **ui-next**: RadioGroupField | label "Find students by", required, four choices
- **action**: another choice shows its own fields and empties the ones before

### Cancel

- **ui-next**: Field + SelectField | the fields of the chosen type, each waits for the one before it; empty: "Choose a &lt;field>."

### Save changes

- **ui-next**: Button | variant="primary", "Save changes"; while saving disabled, "Saving…"
- **action**: checks the fields. Worked: closes, header and students are fetched again, toast variant="success" "Mapping updated". Failed: stays open with the Alert
- **rule**: always active; the live page keeps Save disabled without saying what is missing

### Remove this mapping?

- **ui-next**: ConfirmDialog | title "Remove this mapping?", text "&lt;description> stops assigning students, and its advisors and excluded students are removed with it. You can't undo this.", buttons Cancel and "Remove mapping" (variant="danger")
- **state**: after Remove in the mapping's menu
- **action**: removes the mapping. Worked: goes to Mappings, toast variant="success" "Mapping removed". Failed: closes, toast variant="destructive" "Couldn't remove the mapping. Try again."

### This mapping no longer gives them new students.

- **ui-next**: ConfirmDialog | title "Remove &lt;advisor>?", text "This mapping no longer gives them new students.", buttons Cancel and "Remove advisor" (variant="danger")
- **state**: after Remove in an advisor's menu
- **action**: removes the advisor from this mapping. Worked: the row goes, toast variant="success" "&lt;advisor> removed". Failed: closes, toast variant="destructive" "Couldn't remove &lt;advisor>. Try again."
