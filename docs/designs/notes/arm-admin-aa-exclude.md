# Exclude · Automated Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Excluded students (all) | Automated Assignment › Exclude | ARM Admin > Automated Assignment |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=default)
- [Add student](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=add)
- [Add student, before typing](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=add-short)
- [Add student, nobody found](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=add-none)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-aa-exclude.html#state=error-saving)

## Page

ARM Admin — Automated Assignment, Exclude

## For

administrators who decide which students get which advisors automatically

## Purpose

Lists the students that automated assignment always skips, in every mapping, and adds or removes one.

## Looks like

the current live page (same columns and actions), drawn like the HighPoint design pages. All people are invented.

## URL

/arm/ui/assignment/automated/exclude?page={"size":100,"number":1} — page and rows per page. The open search is not kept.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(all POST /assignment/api/graphql, names taken from the live page's code)
- Excluded students (ID, first name, last name), one page at a time: GlobalExcludedStudents.
- Search in Add student: AssignmentStudentSearch.

## Actions

exclude a student; stop excluding a student; change page and rows per page.

## Items

- Excluded student row: ID, first name, last name, button "Remove".
- Search result: full name with the ID under it.

## Open questions

1. What happens when the chosen student is already on the list: hide them in the results, or show them as "Already excluded"?
2. Adding and removing take effect at once on the live page, without asking; kept that way because one step undoes the other. Is that right?
3. Does excluding a student change an advisor they already have, or only stop new assignments? The help text promises only the second.
4. The live list can't be searched or sorted, and its order is not explained. Is that enough for long lists ("Many rows")?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Automated Assignment

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Mappings

- **ui-next**: Tabs | the pages of Automated Assignment; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Automated assignment skips these students in every mapping. To skip a student in

- **ui-next**: Toolbar | help Text on the left, Add student on the right
- **phone**: the text first, the button under it at full width

### Add student

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add student"; opens a Popover under it

### Add student

- **ui-next**: Popover | a SearchField and the results under it. Closes with Esc, a click outside, or after a student is chosen; what was typed is dropped
- **phone**: as wide as the button

### Search by ID or name

- **ui-next**: SearchField | placeholder "Search by ID or name"
- **rule**: no visible label on purpose, only the icon and the placeholder; keep a label for screen readers
- **action**: searches half a second after typing stops, from 3 characters

### Couldn't load excluded students

- **rule**: fewer than 3 characters: "Type at least 3 characters." (the live page says nothing was found before anything is typed). Searching: LoadingState, label "Searching". Nothing found: "No students match your search." Failed: InlineAlert tone="error" "Couldn't search. Try again."
- **ui-next**: none | needs a new component: a list of results to choose from, each with a name and an ID under it; arrow keys move, Enter chooses
- **action**: choosing a student excludes them at once and closes the Popover. The row appears in the table, toast variant="success" "&lt;name> is excluded from every mapping". Failed: toast variant="destructive" "Couldn't exclude &lt;name>. Try again."

### Loading excluded students

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load excluded students

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load excluded students", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Excluded students

- **ui-next**: Card with Table | columns Student ID, First name, Last name, and a last column with only a screen-reader heading "Actions"; no sorting
- **ui-next**: Button | variant="outline", size="sm", "Remove", accessible name "Stop excluding &lt;name>"
- **action**: takes the student off the list at once. Toast variant="success" "&lt;name> is no longer excluded". Failed: the row stays, toast variant="destructive" "Couldn't remove &lt;name>. Try again."
- **ui-next**: EmptyState | "No excluded students"
- **phone**: below 1024px (tablet and phone) every row is a card: full name, ID under it, "Remove" on the right

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 10, 25, 50 or 100 on the left (100 at the start), "1–6 of 6" and page buttons on the right; both kept in the address
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines
