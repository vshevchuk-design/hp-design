# Committee Assign · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Committee assignment | Committee Assign | ARM Admin > Manual Assignment |

## States to look at

- [Start](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=default)
- [Select a query](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=query)
- [Prompts](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=prompts)
- [Prompt lookup](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=lookup)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=loading)
- [Query found nobody](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=error-loading)
- [Students loaded](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=loaded)
- [No search results](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=no-match)
- [File or IDs](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=ids)
- [File or IDs, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=ids-error)
- [IDs, some not found](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=ids-result)
- [Nothing selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=missing)
- [Some selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=students)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=many)
- [Committees](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=setup)
- [Some set](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=some)
- [All set](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=ready)
- [Committees, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=setup-errors)
- [Committees, many](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=many-set)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-committee.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Committee Assign

## For

administrators who assign committees to many students at once

## Purpose

Gives a group of students a committee, one for all of them or a different one for some.

## Looks like

the current live page (same ways to find students, same fields and actions), drawn as steps like the other Manual Assignment flows. All people are invented.

## URL

/arm/ui/assignment/manual/committee — the address keeps nothing; the step and the choices are lost on reload.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(operation names seen on the live page; which one fills which part follows from when they ran)
- Queries to choose from, their prompts and lookups: /manual-assignment/api/graphql (ArmAssignmentStudentPlanQueries, ArmAssignmentQueryPromptsDialog, ArmAssignmentPromptRecordProperties, ArmAssignmentTranslateValues, ArmAssignmentQueryPromptResults).
- Students the query finds: /manual-assignment/api/graphql (CommitteeQueryResults).
- Committees: /manual-assignment/api/graphql (ArmAssignmentAllCommittees). Roles: /arm/api/graphql (CommitteeAdvisorRoles).
- Largest file allowed: /manual-assignment/api/graphql (CommitteeMaximumAttachmentSize). Also seen: ManualAssignmentUserLabels, probably the labels used before.

## Actions

choose students with a query, a file or a list of IDs; leave people out; choose the effective date, the role and a label; set a committee for the selected students; submit. Nothing is assigned before the last button.

## Items

- Student row, step 1: Checkbox with "Last name, First name"; ID. The live page has only these.
- Student row, step 2: the same, and the new committee, "Not set" until one is set.
- Query row: name, description, owner ("Public" or "Private"), folder; "–" where empty.
- Prompt: its own label; text with a lookup, or a list of choices; required or optional.

## Open questions

1. "Assign to Committee" and "Assign" were not pressed on the live page, to be safe. Read from the screen: the first fills the New committee column for the ticked students, the second submits. Is that right, and does the first save nothing?
2. Can students without a committee be submitted and just be skipped? Here the page asks to set one or leave them out.
3. Does the live page ask for a confirmation before it assigns? If not, should it, for hundreds of students? Here only the button names the number.
4. The live page has one screen; here choosing students and setting committees are two steps, as in the other flows. Is that fine?
5. On the live page nobody is selected after loading, while the other flows start with everyone selected. Should they all work the same?
6. The live list here has no search, sorting or pages (it scrolls through everyone, 4,382 in one test). Here it works like the other flows.
7. The live list of committees also has names such as "Committee - Inactive" and "Expired Committee Members". Should inactive committees be hidden?
8. The live page shows prompts as codes (AC, LAU) and two of them as "bind4" and "bind5" instead of their names. Here they show the names. Can the names be looked up?
9. Leaving the page (back arrow) drops the choices without asking. Should it ask first?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Committee Assign

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Committee Assign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Manual Assignment"
- **action**: a link to Manual Assignment

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Gives the selected students a committee. Everyone can get the same one, or some 

- **ui-next**: Text | as="p", secondary colour: what this flow does

### Steps

- **ui-next**: Stepper | "Students", "Committees"; the first carries the number selected. A finished step shows a check mark, the current one is marked as current
- **action**: a finished step can be pressed to go back to it; everything chosen is kept. If Stepper can't be pressed, the Back button at the bottom does the same
- **phone**: the names sit under the numbers

### Query

- **ui-next**: Card | title Text as="h2" "Choose students", one line of help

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
- **action**: dropping or choosing a file reads the IDs and looks the people up at once, the same as Find students
- **rule**: .txt or .csv, one file, at most the size the server allows (6 MB on the live page; ask the server, don't hard-code). Wrong type: "Choose a .txt or .csv file." Too large: "The file is larger than 6 MB." Can't be read: "The file could not be read. Try again."
- **phone**: the same area, full width

### Separate the IDs with commas.

- **ui-next**: Field + TextArea | label "Student IDs", hint "Separate the IDs with commas."
- **rule**: empty on Find: "Enter at least one ID." The lookup failed: "Couldn't look up the IDs. Try again."

### Edit

- **ui-next**: Button | variant="outline", "Find students"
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
- **action**: removes the query and its people from this step

### 2 IDs not found.

- **state**: people were loaded from a file or typed IDs

### 2 IDs not found.

- **ui-next**: Alert | tone="success", title "&lt;n> students found". Not shown when none were found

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
- **ui-next**: LoadingState | label "Finding students"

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
- **rule**: nobody is selected right after loading, as on the live page. Applies to all pages of the list. Some selected: half-filled box

### Search

- **ui-next**: SearchField | placeholder "Search students"
- **rule**: no visible label on purpose; keep a screen-reader label. Filters the loaded people while typing and doesn't change who is selected

### Couldn't submit the assignment.

- **ui-next**: Card + Table | columns in ITEMS; the name cell starts with a Checkbox, accessible name "Select &lt;name>"
- **ui-next**: SortHeader | every column. The header text stays grey, only the arrow of the sorted column is darker
- **action**: the checkbox adds or removes that person; the count above, the step and the bottom bar change at once
- **ui-next**: EmptyState | the query found nobody: "This query found no students". Nothing matches the search: "No students match your search"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: checkbox and name, the other values side by side with the label above. Phone: label and value on one line each

### Couldn't submit the assignment.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 148" and page buttons on the right
- **phone**: centred, the two parts wrap onto two lines

### Couldn't submit the assignment.

- **ui-next**: Card | Text as="h2" "Role and date"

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

### Committees

- **ui-next**: Text | as="h2" "Committees", one line of help

### Select all ·

- **ui-next**: Toolbar | "Select all" on the left; Committee and "Set committee" on the right
- **phone**: Select all on its own line, Committee and the button under it, full width

### Select all ·

- **ui-next**: CheckboxRow | "Select all", then "&lt;selected> of &lt;all> selected"
- **rule**: everyone from step 1 is selected at first. Applies to all pages of the list. Some selected: half-filled box

### Committee

- **ui-next**: Field + SelectField | label "Committee", with search inside the list
- **data**: all committees (ArmAssignmentAllCommittees)
- **rule**: "Set committee" pressed with none chosen: "Choose a committee." With no student ticked: "Select at least one student."

### Set committee

- **ui-next**: Button | variant="outline", size="base", "Set committee"; the live page calls it "Assign to Committee"
- **action**: puts the chosen committee in the New committee column of the ticked students and unticks them. Replaces the one they had. Nothing is saved yet (OPEN QUESTIONS 1)

### Committees

- **ui-next**: Card + Table | columns Student, ID, New committee; the name cell starts with a Checkbox, accessible name "Select &lt;name>"
- **ui-next**: SortHeader | every column; sorting by New committee puts those without one first
- **phone**: below 1024px every row is a card and the sort headers are gone: checkbox and name, then ID and New committee with their labels

### Back

- **ui-next**: TablePaginationControl | the same as in step 1

### Back

- **ui-next**: Toolbar | bar at the bottom of the screen: what is chosen on the left, Back and the next step on the right
- **phone**: edge to edge; the text on its own line, the buttons share the line below

### Back

- **ui-next**: InlineAlert | tone="error"
- **state**: Continue was pressed with nobody selected: "Select at least one student." Assign was pressed and some have no committee: "&lt;n> students have no committee. Set one, or go back and leave them out."

### Back

- **ui-next**: Button | variant="outline", "Back"
- **action**: the step before, everything kept
- **state**: not on the first step

### Select a query

- **ui-next**: Button | variant="primary"; step 1 "Continue to committees", step 2 "Assign &lt;n> students"
- **action**: checks the step; if something is missing, shows the message by it and moves there. Otherwise opens the next step
- **action**: on the last step it sends the assignment. While sending it is disabled and says "Submitting…". Worked: opens Manual Assignment, toast variant="success" "Assignment submitted"; the new process is first in the list. Failed: the "Error saving" Alert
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

- **ui-next**: Button | variant="primary", "Find students"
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
