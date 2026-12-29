# Reassign · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Re-assign | Reassign | ARM Admin > Manual Assignment |

## States to look at

- [Start](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=default)
- [Select a query](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=query)
- [Prompts](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=prompts)
- [Prompt lookup](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=lookup)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=loading)
- [Query found nobody](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=error-loading)
- [Advisor selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=loaded)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=no-match)
- [File or IDs](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=ids)
- [File or IDs, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=ids-error)
- [IDs, some not found](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=ids-result)
- [Nothing selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=missing)
- [Many advisors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=many)
- [Students](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=students)
- [Students, one role](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=role)
- [Students loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=students-loading)
- [No students](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=no-students)
- [Students, error](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=students-error)
- [No student selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=students-missing)
- [Many students](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=many-students)
- [New advisors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=alpha)
- [Balanced](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=balanced)
- [Direct](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=direct)
- [Direct, none selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=direct-missing)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-reassign.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Reassign

## For

administrators who move an advisor's students to other advisors, for example when an advisor leaves

## Purpose

Takes students from one advisor and gives them to one or more others.

## Looks like

the current live page (same three steps, fields and actions), drawn like the other Manual Assignment flows. All people are invented.

## URL

/arm/ui/assignment/manual/reassign — the address keeps nothing; the step and the choices are lost on reload.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(operation names seen on the live page; which one fills which part follows from when they ran)
- Queries to choose from, their prompts and lookups: /manual-assignment/api/graphql (ArmAssignmentAdvisorQueries, ArmAssignmentQueryPromptsDialog, ArmAssignmentPromptRecordProperties).
- Advisors the query finds: /manual-assignment/api/graphql (ArmAssignmentQueryResultsAdvisors, ArmAssignmentStudentAdvisors).
- The students of the chosen advisor: /manual-assignment/api/graphql (ArmAssignmentAdvisorAdvisees, ArmAssignmentAdviseeCount). Roles: /arm/api/graphql (ReassignAdvisorRoles).
- Largest file allowed: /manual-assignment/api/graphql (ArmAssignmentMaximumAttachmentSizeAdvisors). Also seen: ManualAssignmentUserLabels, although the three steps show no label field.

## Actions

find advisors with a query, a file or a list of IDs; choose the one to take students from; choose which of their assignments to move, one role or all; choose the new advisors and how the students are shared out; submit. Nothing moves before the last button.

## Items

- Advisor row: Radio (step 1, and Direct in step 3) or Checkbox (Alpha and Balanced in step 3) with "Last name, First name"; ID; institution.
- Assignment row: Checkbox with the student's name; ID; career; program; plan; subplan; "–" where empty. One student can have several rows, one for each role or plan this advisor has them in.
- Query row: name, description, owner ("Public" or "Private"), folder; "–" where empty.
- Prompt: its own label; text with a lookup, or a list of choices; required or optional.

## Open questions

1. "Re-Assign advisees to advisors" was not pressed on the live page, to be safe. Does it run at once, or first open the same set-up as the other flows (ranges for Alpha, weights for Balanced, effective date, label)? If it opens the set-up, add the "Ranges" and "Review" steps from Alpha Assign here.
2. If it runs at once, how are the students split with Alpha, from which date, and does the role stay the same? Nothing on the live steps says so.
3. In step 3 the live page selects every advisor at first, including the one the students are taken from. Should that advisor be left out of the list? Should nobody be selected at first?
4. On the live page the last button sits exactly where Continue was and is active at once, so a double click on Continue reassigns everyone. Here the text names the number of students. Is a confirmation needed as well?
5. When a role is chosen in step 2, are the rows of the other roles left out of the move? Here they are.
6. Two rows of one student can look the same, because the live table has no role column. Should it have one?
7. Is the list in step 3 the same list as in step 1, so that clearing one also clears the other? Here they are separate after step 3 opens.
8. Leaving the page (back arrow) drops the choices without asking. Should it ask first?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Reassign

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Reassign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Manual Assignment"
- **action**: a link to Manual Assignment

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Moves some or all of an advisor's students to other advisors.

- **ui-next**: Text | as="p", secondary colour: what this flow does

### Steps

- **ui-next**: Stepper | "Current advisor", "Students", "New advisors"; the last two carry the number selected. A finished step shows a check mark, the current one is marked as current
- **action**: a finished step can be pressed to go back to it; everything chosen is kept. If Stepper can't be pressed, the Back button at the bottom does the same
- **phone**: the names sit under the numbers

### How to share them out

- **state**: step 3 only
- **ui-next**: Card | title Text as="h2" "How to share them out"
- **ui-next**: SegmentedTabs | "Alpha", "Balanced", "Direct"; the line under it explains the chosen one: "Splits the students between the advisors by last name.", "Shares the students out evenly between the advisors.", "Moves all the students to one advisor."
- **action**: changes how the advisors below are chosen: Alpha and Balanced take several (all selected at first), Direct takes one (nobody selected at first). The selection starts again

### Couldn't reassign the students.

- **ui-next**: Alert | tone="danger", title "Couldn't reassign the students", detail "They are still with their current advisor. Try again."
- **state**: "Error saving"

### Query

- **ui-next**: Card | title Text as="h2" "Choose the current advisor" in step 1, "Choose the new advisors" in step 3, one line of help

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
- **action**: dropping or choosing a file reads the IDs and looks the people up at once, the same as Find advisors
- **rule**: .txt or .csv, one file, at most the size the server allows (6 MB on the live page; ask the server, don't hard-code). Wrong type: "Choose a .txt or .csv file." Too large: "The file is larger than 6 MB." Can't be read: "The file could not be read. Try again."
- **phone**: the same area, full width

### Separate the IDs with commas.

- **ui-next**: Field + TextArea | label "Advisor IDs", hint "Separate the IDs with commas."
- **rule**: empty on Find: "Enter at least one ID." The lookup failed: "Couldn't look up the IDs. Try again."

### Edit

- **ui-next**: Button | variant="outline", "Find advisors"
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
- **action**: runs the query again; the selection starts again

### Clear

- **ui-next**: Button | variant="outline", size="sm"
- **action**: removes the query and its people from this step; the other step is kept

### 2 IDs not found.

- **state**: people were loaded from a file or typed IDs

### 2 IDs not found.

- **ui-next**: Alert | tone="success", title "&lt;n> advisors found". Not shown when none were found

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
- **ui-next**: LoadingState | label "Finding advisors"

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
- **rule**: where only one can be chosen (step 1, and Direct in step 3) this is Text with the number found, "&lt;n> advisors", and the rows have a Radio, nobody chosen at first. Alpha and Balanced: everyone is selected at first, as on the live page. Applies to all pages of the list. Some selected: half-filled box

### Search

- **ui-next**: SearchField | placeholder "Search advisors"
- **rule**: no visible label on purpose; keep a screen-reader label. Filters the loaded people while typing and doesn't change who is selected

### Choose students

- **ui-next**: Card + Table | columns in ITEMS; the name cell starts with a Radio or a Checkbox (rule above), accessible name "Select &lt;name>"
- **ui-next**: SortHeader | every column. The header text stays grey, only the arrow of the sorted column is darker
- **action**: the radio chooses that advisor, the checkbox adds or removes them; the count above, the step and the bottom bar change at once
- **ui-next**: EmptyState | the query found nobody: "This query found no advisors". Nothing matches the search: "No advisors match your search"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: checkbox and name, the other values side by side with the label above. Phone: label and value on one line each

### Choose students

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 148" and page buttons on the right
- **phone**: centred, the two parts wrap onto two lines

### Choose students

- **ui-next**: Text | as="h2" "Choose students", under it who they are with now

### Finding students

- **state**: while the advisor's students are being fetched, after Continue. The bar at the bottom has only Back, here and in the error below
- **ui-next**: LoadingState | label "Finding students"

### Couldn't load the students

- **state**: they could not be fetched
- **ui-next**: ErrorState | title "Couldn't load the students", message "Your choice of advisor is kept. Try again.", onRetry: fetches them again

### Select all ·

- **ui-next**: Toolbar | "Select all" and the number of students on the left, the role on the right
- **phone**: the role goes under it, full width

### Select all ·

- **ui-next**: CheckboxRow | "Select all", then "&lt;selected> of &lt;all> assignments selected, &lt;n> students"
- **rule**: every row is selected at first. Applies to all pages of the list. A student with two rows counts as two assignments and one student

### All roles

- **ui-next**: SelectField | accessible label "Role", first choice "All roles", then the roles this advisor has
- **rule**: no visible label on purpose, "All roles" says what it is. The live page shows four of the seven roles; that they are this advisor's own is a guess
- **action**: shows only that role's rows; only the rows shown are moved (OPEN QUESTIONS 5)

### Students

- **ui-next**: Card + Table | columns Student, ID, Career, Program, Plan, Subplan; the name cell starts with a Checkbox, accessible name "Select &lt;name>, &lt;plan>"
- **ui-next**: SortHeader | every column
- **ui-next**: EmptyState | "This advisor has no students"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: checkbox and name, the other values side by side with the label above. Phone: label and value on one line each

### Back

- **ui-next**: TablePaginationControl | the same as in step 1

### Back

- **ui-next**: Toolbar | bar at the bottom of the screen: what is chosen on the left, Back and the next step on the right
- **phone**: edge to edge; the text on its own line, the buttons share the line below

### Back

- **ui-next**: InlineAlert | tone="error"
- **state**: the button was pressed with nothing chosen: step 1 "Select an advisor.", step 2 "Select at least one assignment.", step 3 "Select at least one advisor.", with Direct "Select an advisor."

### Back

- **ui-next**: Button | variant="outline", "Back"
- **action**: the step before, everything kept
- **state**: not on the first step

### Select a query

- **ui-next**: Button | variant="primary"; step 1 "Continue to students", step 2 "Continue to new advisors", step 3 "Reassign &lt;n> students" (students, not rows). Choosing another advisor in step 1 loads their students and selects all of them again
- **action**: checks the step; if something is missing, shows the message by it and moves there. Otherwise opens the next step
- **action**: on the last step it sends the reassignment (OPEN QUESTIONS 1). While sending it is disabled and says "Submitting…". Worked: opens Manual Assignment, toast variant="success" "Assignment submitted"; the new process is first in the list. Failed: the "Error saving" Alert
- **rule**: always active; the live page keeps Continue disabled without saying what is missing

### Select a query

- **ui-next**: DialogWindow | wide, title Text as="h2" "Select a query"
- **action**: X, Cancel, Esc or a click outside closes it; the people already loaded stay as they were
- **phone**: 16px from the screen edges, scrolls inside

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Show private queries

- **ui-next**: Stepper | "Query", "Prompts"

### Show private queries

- **state**: first step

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
- **ui-next**: EmptyState | "No queries match your search" or "No queries yet"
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

- **ui-next**: Button | variant="primary", "Find advisors"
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
