# Alpha Assign · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Alpha assignment | Alpha Assign | ARM Admin > Manual Assignment |

## States to look at

- [Start](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=default)
- [Select a query](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=query)
- [Prompts](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=prompts)
- [Prompt lookup](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=lookup)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=loading)
- [Query found nobody](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=error-loading)
- [Advisors loaded](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=advisors)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=no-match)
- [File or IDs](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=ids)
- [File or IDs, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=ids-error)
- [IDs, some not found](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=ids-result)
- [Nothing selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=missing)
- [Student query](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=student-query)
- [Students loaded](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=students)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=many)
- [Ranges](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=setup)
- [Ranges, many advisors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=many-setup)
- [Ranges, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=setup-errors)
- [Review](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=review)
- [Review, gaps](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=review-gaps)
- [New students](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=new-students)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-alpha.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Alpha Assign

## For

administrators who assign advisors to many students at once

## Purpose

Assigns a group of students to a group of advisors by the first letters of the students' last names.

## Looks like

the current live page (same ways to find people, same fields and actions), drawn as steps in the look of the HighPoint design pages. All people are invented.

## URL

/arm/ui/assignment/manual/alpha — the address keeps nothing; the step and the choices are lost on reload.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(all through /manual-assignment/api/graphql, seen on the live page; the names in brackets are operation names in the live app, which one fills which part was not checked)
- Queries to choose from and their prompts and lookups (ArmAssignmentAdvisorQueries, ArmAssignmentStudentPlanQueries, ArmAssignmentStudentSubPlanQueries, ArmAssignmentQueryPrompts, ArmAssignmentQueryPromptResults).
- The people a query or a list of IDs finds (ArmAssignmentQueryResultsAdvisors, ArmAssignmentQueryResultsStudents).
- Students each advisor has now (ArmAssignmentAdviseeCounts), advising roles, largest file allowed (ArmAssignmentMaximumAttachmentSizeAdvisors, ArmAssignmentMaximumAttachmentSizeStudents).

## Actions

choose advisors and students with a query, a file or a list of IDs; search, sort and page through them; leave people out; choose the role, the effective date and a label; give each advisor a last name range; check who goes to whom; submit. Nothing is assigned before the last button.

## Items

- Advisor row: Checkbox with "Last name, First name"; ID; institution.
- Student row: Checkbox with "Last name, First name"; ID; career; program; plan; status; institution.
- Range row: advisor, how many students they have now, a range field.
- Review row: advisor, students now, range, new students, View students.
- Query row: name, description, owner ("Public" or "Private"), folder; "–" where empty.
- Prompt: its own label; text with a lookup, or a list of choices; required or optional.

## Open questions

1. The set-up and review steps were not opened on the live page (its Assign button was not pressed, to be safe). Their fields, columns, messages and order come from the labels in the live app. Check them against the live window. The live page shows them in a window over the page; here they are steps 3 and 4 because the table can hold 50 advisors.
2. Does the live page fill the ranges in at first, or start them empty? Here they start empty.
3. What happens when two ranges overlap: an error, or does the first advisor get the student? No message for it was found.
4. Students or advisors outside the ranges: the app has an "Error" and a "Warning" for these. Which of them stops the assignment? Here both are warnings and the rest can still be assigned.
5. What "Preserve current advising role" does exactly, so that it can get a line of help.
6. The query returns codes (UGRD, LAU, AC) and its own columns. This page shows names (Undergraduate, Liberal Arts, Active) and always the same columns. Can the names be looked up, and what should a query with other columns show?
7. Where each part's data comes from (see DATA), above all the students an advisor has now.
8. Leaving the page (back arrow) drops the choices without asking. Should it ask first?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Alpha Assign

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Alpha Assign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Manual Assignment"
- **action**: a link to Manual Assignment

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Splits the students between advisors by last name. Each advisor takes a range of

- **ui-next**: Text | as="p", secondary colour: what this flow does

### Steps

- **ui-next**: Stepper | "Advisors", "Students", "Ranges", "Review"; the first two carry the number selected. A finished step shows a check mark, the current one is marked as current
- **action**: a finished step can be pressed to go back to it; everything chosen is kept. If Stepper can't be pressed, the Back button at the bottom does the same
- **phone**: the names sit under the numbers

### Query

- **ui-next**: Card | title Text as="h2" "Choose advisors" / "Choose students", one line of help

### Query

- **state**: nobody loaded yet

### Query

- **ui-next**: Tabs | "Query" and "File or IDs": two ways to find the same people
- **rule**: one way at a time. Once people are loaded the tabs are gone, until Clear

### Select query

- **ui-next**: Button | variant="outline", size="base", "Select query"
- **action**: opens the "Select a query" DialogWindow

### Upload a file

- **ui-next**: none | needs a new component: file drop area with a "Choose a file" button inside
- **action**: dropping or choosing a file reads the IDs and looks the people up at once, the same as Find {people}
- **rule**: .txt or .csv, one file, at most the size the server allows (6 MB on the live page; ask the server, don't hard-code). Wrong type: "Choose a .txt or .csv file." Too large: "The file is larger than 6 MB." Can't be read: "The file could not be read. Try again."
- **phone**: the same area, full width

### Separate the IDs with commas.

- **ui-next**: Field + TextArea | label "Advisor IDs" / "Student IDs", hint "Separate the IDs with commas."
- **rule**: empty on Find: "Enter at least one ID." The lookup failed: "Couldn't look up the IDs. Try again."

### Edit

- **ui-next**: Button | variant="outline", "Find advisors" / "Find students"
- **action**: looks the IDs up. Nothing is assigned. Shows the result below and the list of people found

### Edit

- **state**: people were loaded with a query

### Edit

- **ui-next**: DefinitionList | the query's name, then every prompt with its value. An optional prompt left empty is not listed
- **phone**: one fact under another

### Edit

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the query window at "Enter prompts" with the values filled in

### Reload

- **ui-next**: Button | variant="outline", size="sm"
- **action**: runs the query again; everyone it finds is selected again

### Clear

- **ui-next**: Button | variant="outline", size="sm"
- **action**: removes the query and its people from this step; the other step is kept

### 2 IDs not found.

- **state**: people were loaded from a file or typed IDs

### 2 IDs not found.

- **ui-next**: Alert | tone="success", title "&lt;n> advisors found" / "&lt;n> students found". Not shown when none were found

### 2 IDs not found.

- **ui-next**: Alert | tone="danger", title "&lt;n> IDs not found", detail: the IDs, separated by commas
- **state**: when some IDs match nobody

### Copy IDs

- **ui-next**: Button | variant="outline", size="sm", "Copy IDs"
- **action**: copies them, toast "IDs copied"

### Edit IDs

- **ui-next**: Button | variant="outline", size="sm"
- **action**: back to the IDs box with the same IDs in it

### Clear

- **ui-next**: Button | variant="outline", size="sm"
- **action**: the same as Clear on a query

### Couldn't run the query

- **state**: "Loading", while the query or the ID lookup runs. A query can take several seconds
- **ui-next**: LoadingState | label "Finding advisors" / "Finding students"

### Couldn't run the query

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't run the query", message "Your query and its prompts are kept. Try again.", onRetry: runs it again

### Select all ·

- **state**: people are loaded

### Select all ·

- **ui-next**: Toolbar | "Select all" on the left, search on the right
- **phone**: search goes under it, full width

### Select all ·

- **ui-next**: CheckboxRow | "Select all", then "&lt;selected> of &lt;all> selected"
- **rule**: everyone is selected right after loading, as on the live page. Applies to all pages of the list. Some selected: half-filled box

### Search

- **ui-next**: SearchField | placeholder "Search advisors" / "Search students"
- **rule**: no visible label on purpose; keep a screen-reader label. Filters the loaded people while typing and doesn't change who is selected

### Couldn't submit the assignment.

- **ui-next**: Card + Table | columns in ITEMS; the name cell starts with a Checkbox, accessible name "Select &lt;name>"
- **ui-next**: SortHeader | every column. The header text stays grey, only the arrow of the sorted column is darker
- **action**: the checkbox adds or removes that person; the count above, the step and the bottom bar change at once
- **ui-next**: EmptyState | the query found nobody: "This query found no advisors" / "This query found no students". Nothing matches the search: "No advisors match your search" / "No students match your search"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: checkbox and name, the other values side by side with the label above. Phone: label and value on one line each

### Couldn't submit the assignment.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 148" and page buttons on the right
- **phone**: centred, the two parts wrap onto two lines

### Couldn't submit the assignment.

- **ui-next**: Card | Text as="h2" for each part

### Couldn't submit the assignment.

- **ui-next**: Alert | tone="danger", title "Couldn't submit the assignment", detail "Your choices are still here. Try again."
- **state**: "Error saving"

### Effective date

- **phone**: the fields go one under another; on a tablet two in a row

### Effective date

- **ui-next**: Field + DateField | label "Effective date", required
- **rule**: empty: "Enter the effective date."

### Role

- **ui-next**: Field + SelectField | label "Role", required; the advising roles of the institution
- **rule**: empty: "Choose a role."

### Process label

- **ui-next**: Field + TextInput | label "Process label", optional, hint "Helps you find it in the list of processes."
- **rule**: longer than 50 characters: "Use 50 characters or fewer."

### Preserve current advising role

- **ui-next**: CheckboxRow | "Preserve current advising role" (OPEN QUESTIONS: what it does exactly)

### Couldn't submit the assignment.

- **ui-next**: Table | columns Advisor, Students now, Last name range
- **ui-next**: Field + TextInput | in the last column; the label "Last name range for &lt;advisor>" is for screen readers only, because the column heading names it
- **rule**: letters, a dash, letters; capital or small letters both work. Wrong format: "Use letters, a dash and letters, such as A-BA." An advisor may be left without a range; Review then warns about it. No ranges at all: "Enter a range for at least one advisor." by the first field
- **phone**: below 1024px every advisor is a card: name, then Students now and the range as label and value

### Couldn't submit the assignment.

- **ui-next**: Card | title Text as="h2" "Review", one line with the role, the date and the label

### Couldn't submit the assignment.

- **ui-next**: Alert | the same as in step 3
- **state**: "Error saving"

### They won't be assigned. Go back and change the ranges to include them.

- **ui-next**: Alert | tone="warning", title "&lt;n> students are not in any range", detail "They won't be assigned. Go back and change the ranges to include them."
- **state**: when some selected students' last names fall outside every range

### They won't get any students.

- **ui-next**: Alert | tone="warning", title "&lt;n> advisors have no range", detail "They won't get any students."
- **state**: when some advisors were left without a range

### New students

- **ui-next**: Table | columns Advisor, Students now, Last name range ("–" when empty), New students, and a last column with only a screen-reader heading "Actions"
- **ui-next**: Button | variant="tint", size="sm", "View students", accessible name "View new students of &lt;advisor>"
- **action**: opens the Sheet with their names
- **rule**: not shown when the advisor gets nobody
- **phone**: below 1024px every advisor is a card, View students full width at the bottom

### New students

- **ui-next**: Sheet | title Text as="h2" "New students", the advisor and the range under it
- **phone**: full width

### Search students

- **ui-next**: SearchField | placeholder "Search students"
- **rule**: no visible label on purpose; keep a screen-reader label

### Back

- **ui-next**: Text | one row per student: name, then the ID in the secondary colour
- **ui-next**: EmptyState | "No students match your search"

### Back

- **ui-next**: Toolbar | bar at the bottom of the screen: what is chosen on the left, Back and the next step on the right
- **phone**: edge to edge; the text on its own line, the buttons share the line below

### Back

- **ui-next**: InlineAlert | tone="error"
- **state**: Continue was pressed with nobody selected: "Select at least one advisor." / "Select at least one student."

### Back

- **ui-next**: Button | variant="outline", "Back"
- **action**: the step before, everything kept
- **state**: not on the first step

### Select a query

- **ui-next**: Button | variant="primary"; its text per step: step 1 "Continue to students", step 2 "Continue to ranges", step 3 "Review", last step "Assign &lt;n> students"
- **action**: checks the step; if something is missing, shows the message by it and moves there. Otherwise opens the next step
- **action**: on the last step it sends the assignment (live operation AssignAdvisors). While sending it is disabled and says "Submitting…". Worked: opens Manual Assignment, toast variant="success" "Assignment submitted"; the new process is first in the list. Failed: the "Error saving" Alert
- **rule**: always active; the live page keeps Assign disabled without saying what is missing

### Select a query

- **ui-next**: DialogWindow | wide, title Text as="h2" "Select a query"
- **action**: X, Cancel, Esc or a click outside closes it; the people already loaded stay as they were
- **phone**: 16px from the screen edges, scrolls inside

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Query kind

- **ui-next**: Stepper | "Query", "Prompts"

### Query kind

- **state**: first step

### Query kind

- **ui-next**: Field + SelectField | label "Query kind", required, choices "Plan" and "Subplan"
- **state**: students only
- **rule**: until one is chosen the list says "Choose a query kind first"

### Show private queries

- **ui-next**: CheckboxRow | "Show private queries"
- **action**: adds the signed-in user's own private queries to the list

### Search queries

- **ui-next**: SearchField | placeholder "Search queries"
- **rule**: no visible label on purpose; keep a screen-reader label

### Cancel

- **ui-next**: Table | columns Name, Description, Owner, Folder, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Name, Description, Owner, Folder
- **ui-next**: Button | variant="tint", size="sm", "Select", accessible name "Select &lt;query name>"
- **action**: goes to "Prompts" for that query
- **ui-next**: EmptyState | "No queries match your search", "No queries yet" or "Choose a query kind first"
- **phone**: below 1024px every query is a card, Select full width at the bottom

### Cancel

- **state**: second step, and Edit on a loaded query

### Cancel

- **ui-next**: Field + TextInput or SelectField | one per prompt of the query, in the query's order. Label: the prompt's own text. Required or optional as the query says
- **ui-next**: IconButton | variant="outline", icon search, aria-label "Look up &lt;prompt>", after a prompt that has a list of allowed values
- **action**: opens the "Look up &lt;prompt>" window
- **rule**: required and empty: "Enter &lt;prompt>." for a text prompt, "Choose &lt;prompt>." for a list. A query without prompts shows "This query has no prompts."

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window

### Look up institution

- **ui-next**: Button | variant="primary", "Find advisors" / "Find students"
- **action**: runs the query, closes the window and loads the people. Nothing is assigned

### Look up institution

- **ui-next**: DialogWindow | on top of the query window, title Text as="h2" "Look up &lt;prompt>"
- **phone**: 16px from the screen edges, scrolls inside

### Institution

- **ui-next**: Field + TextInput | one per search field of the prompt's lookup (code and description for an institution)

### Look up

- **ui-next**: Button | variant="outline", "Look up"
- **action**: searches the allowed values; the first results are there when the window opens

### Part of the page

- **ui-next**: Table | the lookup's own columns, then "Select" (Button variant="tint", size="sm")
- **action**: puts the value in the prompt and closes this window
- **ui-next**: EmptyState | "No values match your search"
- **phone**: below 1024px every value is a card
