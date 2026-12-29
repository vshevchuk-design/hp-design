# Unassign · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Un-assign | Unassign | ARM Admin > Manual Assignment |

## States to look at

- [Start](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=default)
- [Choosing advisors](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=advisors)
- [No filter chosen](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=filters-missing)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=loading)
- [Results](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=results)
- [Some selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=selected)
- [No assignments](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=error-loading)
- [Nothing selected](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=missing)
- [Label too long](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=label-error)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=many)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-unassign.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Unassign

## For

administrators who take advisors off many students at once

## Purpose

Finds the assignments of an advisor or a role and removes the selected ones.

## Looks like

the current live page (same filters, columns and actions), drawn like the other Manual Assignment flows. All people are invented.

## URL

/arm/ui/assignment/manual/unassign?assignedAdvisorIds=["ADV1042"]&advisorRoleId=null&pagination={"pageIndex":0,"pageSize":10}&sorting={"dir":"Ascending","field":"STUDENT_ID"} — keeps the filters, the page, rows per page and sorting, so a reload shows the same results. Selected rows and the label are not kept.

## Known before load

the signed-in user and the institution chosen in Preferences. With filters in the address the search runs at once.

## Data 

(operation names seen on the live page)
- Roles and advisors for the filters: /arm/api/graphql (UnassignBootstrapData).
- Assignments found, one page at a time and already sorted, and their number: /arm/api/graphql (AssignedStudents).
- Also seen: /manual-assignment/api/graphql (ManualAssignmentUserLabels), probably the process labels used before.

## Actions

filter by role, by advisors, or both; reset the filters; sort and page through the assignments; select them; add a process label; unassign them.

## Items

- Assignment row: Checkbox with the student's "Last name, First name"; ID; career; program; plan; the advisor's name and ID; the advisor's role; "–" where empty. One student has a row for every advisor, role and plan.
- Advisor choice: Checkbox, "Last name, First name (ID)".

## Open questions

1. "Unassign" was not pressed on the live page, to be safe. Does it ask before it runs? If not, a ConfirmDialog is worth adding: "Unassign &lt;n> students? They lose this advisor. This can't be undone here." with "Unassign" and "Cancel".
2. From which date are the students unassigned? The other flows have an effective date, this one doesn't. If it is the same day, the page should say so.
3. Which assignments can't be unassigned? The live page only says that the number is "not the advisor's total advisee count". For one advisor this page found 7 rows and Reassign 10.
4. Does "Select all" take every page of the results or only the rows shown? Here it takes all of them, and the count says how many.
5. Can the search run with only a role and no advisor? It could return thousands of rows. Here one of the two is enough.
6. Are selected rows kept when going to another page or sorting? Here they are.
7. The students' and advisors' names are "First Last" on the live page. Here they are "Last, First", as in the other flows. Is that fine?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Unassign

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Unassign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Manual Assignment"
- **action**: a link to Manual Assignment

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Takes advisors off students. Find the assignments first, then select the ones to

- **ui-next**: Text | as="p", secondary colour: what this flow does

### Find assignments

- **ui-next**: Card | the filters; title Text as="h2" "Find assignments"
- **phone**: edge to edge; the fields one under another, Search and Reset share a line

### Advisor role

- **ui-next**: Field + SelectField | label "Advisor role", first choice "Any role", with search inside the list
- **data**: the institution's advising roles (UnassignBootstrapData)

### Assigned advisors

- **ui-next**: Field + MultiSelectCombobox | label "Assigned advisors"; inside: search, "&lt;n> selected" with "Clear all", "Select all", then the advisors. The field shows the first name and "+&lt;n>" for the rest
- **data**: advisors with their IDs (UnassignBootstrapData)
- **rule**: "Select all" takes only the names the search inside the list shows. Nothing found: "No advisors match your search"

### Search

- **ui-next**: Button | variant="outline", size="base", "Search"
- **action**: finds the assignments that match, on page 1, and keeps the filters in the address. The selection starts again
- **rule**: always active. With no role and no advisor: "Choose a role or an advisor." under the fields; the live page keeps it disabled without saying why

### Reset

- **ui-next**: Button | variant="ghost", size="base", "Reset"
- **action**: empties both filters, the results and the selection

### Search to see who can be unassigned

- **ui-next**: InlineAlert | tone="error"

### Search to see who can be unassigned

- **state**: "Start", nothing searched yet
- **ui-next**: EmptyState | "Search to see who can be unassigned"

### Finding assignments

- **state**: "Loading", while the search runs
- **ui-next**: LoadingState | label "Finding assignments"

### Couldn't load the assignments

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the assignments", message "Your filters are kept. Try again.", onRetry: runs the same search

### Assignments

- **state**: the search is done

### Couldn't unassign the students.

- **ui-next**: Alert | tone="danger", title "Couldn't unassign the students", detail "Nothing has changed. Your selection is still here. Try again."
- **state**: "Error saving"

### Select all ·

- **ui-next**: Toolbar | "Select all" and the info button

### Select all ·

- **ui-next**: CheckboxRow | "Select all", then "&lt;selected> of &lt;all> assignments selected"
- **rule**: nothing is selected at first. Some selected: half-filled box. Which rows it takes: OPEN QUESTIONS 4

### Only assignments that can be removed are counted. The advisor may have more stud

- **ui-next**: InfoButton | accessible name "About this number"; text: "Only assignments that can be removed are counted. The advisor may have more students."

### Assignments

- **ui-next**: Card + Table | columns Student, ID, Career, Program, Plan, Advisor, Advisor role; the name cell starts with a Checkbox, accessible name "Select &lt;student>, &lt;role>"
- **ui-next**: SortHeader | every column; ID, smallest first, when the page opens. Goes back to page 1; kept in the address
- **ui-next**: EmptyState | "No assignments match your filters"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: checkbox and name, the other values side by side with the label above. Phone: label and value on one line each

### Process label

- **ui-next**: TablePaginationControl | "Rows per page" on the left, "1–7 of 7" and page buttons on the right; both kept in the address. The live page starts at 10 rows per page
- **phone**: centred, the two parts wrap onto two lines

### Process label

- **ui-next**: Toolbar | bar at the bottom of the screen: what is selected, the process label, Unassign
- **state**: only when the search found something
- **phone**: edge to edge; one under another: what is selected, the label with its field, the button full width. Tablet: what is selected on its own line

### Process label

- **ui-next**: InlineAlert | tone="error"
- **state**: Unassign was pressed with nothing selected: "Select at least one assignment."

### Process label

- **ui-next**: Field + TextInput | label "Process label", optional; the label sits in front of the field
- **rule**: longer than 50 characters: "Use 50 characters or fewer." It names the process in the Manual Assignment list
- **phone**: the label sits above the field

### Unassign

- **ui-next**: Button | variant="danger", size="base"; "Unassign", and with a selection "Unassign &lt;n> students" (students, not rows)
- **action**: submits the selected assignments (OPEN QUESTIONS 1). While sending it is disabled and says "Submitting…". Worked: opens Manual Assignment, toast variant="success" "Assignment submitted"; the new process is first in the list. Failed: the "Error saving" Alert
- **rule**: always active; the live page keeps it disabled until a row is selected
