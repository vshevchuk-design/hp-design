# Batch Assign · Manual Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Batch assign | Batch Assign | ARM Admin > Manual Assignment |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=default)
- [File chosen](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=file)
- [No file](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=no-file)
- [Wrong file type](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=wrong-type)
- [File too large](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=too-large)
- [Can't be read](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=unreadable)
- [Submitting](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ma-batch.html#state=error-saving)

## Page

ARM Admin — Manual Assignment, Batch Assign

## For

administrators who already have a spreadsheet of who gets which advisor

## Purpose

Assigns advisors to students from a file, one student and one advisor per row.

## Looks like

the current live page (the same instructions, copy buttons and file area), drawn like the other Manual Assignment flows. All IDs in the examples are invented.

## URL

/arm/ui/assignment/manual/batch-assign — the address keeps nothing; the chosen file is lost on reload.

## Known before load

the signed-in user. The page asks the server for nothing when it opens (seen on the live page), so it has no loading or empty state.

## Data

the column names are fixed text. The largest file (10 MB on the live page) and the file types are fixed text or come from the server (OPEN QUESTIONS).

## Actions

copy the column names for a spreadsheet or for a CSV file; choose or drop a file; remove it; submit it.

## Items

- Column row: the column's exact name; what goes in it; an example; "Required" or "Optional".

## Open questions

1. What the live page does after a file is chosen was not seen: no file was uploaded, to be safe. Does it assign at once, or first show the rows to check? Here the file waits until "Upload and assign" is pressed. If there is a preview of the rows, it needs its own design.
2. Where does the administrator see rows that failed (unknown ID, wrong date, missing column)? Here nothing is said before submitting; the process in the Manual Assignment list is the likely place.
3. Should the page say how many students the file changes before it runs? It can't tell without reading the file first.
4. May the columns be in any order, and must the names match exactly? The page says "in any order" nowhere until this is known.
5. Can the file have a process label, like the other flows? The live page shows no field for it.
6. Where the file limits come from, and which request sends the file.
7. The explanations and examples in the table are new; the live page only lists the names. Check them with someone who prepares these files.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Batch Assign

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Batch Assign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Manual Assignment"
- **action**: a link to Manual Assignment

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Assigns advisors to students from a spreadsheet. Each row is one student and one

- **ui-next**: Text | as="p", secondary colour: what this flow does

### Prepare the file

- **ui-next**: Card | title Text as="h2" "Prepare the file", one line of help
- **phone**: edge to edge

### Copy for spreadsheet

- **ui-next**: Button | variant="outline", size="base", copy icon, "Copy for spreadsheet"
- **action**: copies all nine column names so that they paste into nine cells of a row (separated by tabs). Toast variant="success" "Column names copied". The browser refused: toast variant="destructive" "Couldn't copy. Select the names and copy them."

### Copy for CSV

- **ui-next**: Button | variant="outline", size="base", copy icon, "Copy for CSV"
- **action**: copies the same names separated by commas; the same toasts

### Couldn't upload the file.

- **ui-next**: Table | columns Column, What to put in it, Example, Needed; fixed text, nine rows, no sorting
- **ui-next**: Badge | in Needed: "Required" tone="primary", "Optional" tone="neutral", appearance="tint", size="sm"
- **rule**: the column names are shown exactly as the file needs them
- **phone**: below 1024px every column name is a card, its badge top right. Tablet: explanation and example side by side with the label above. Phone: explanation as a line under the name, then the example with its label

### Couldn't upload the file.

- **ui-next**: Card | title Text as="h2" "Upload the file"

### Couldn't upload the file.

- **ui-next**: Alert | tone="danger", title "Couldn't upload the file", detail "Nothing was assigned. Your file is still here. Try again."
- **state**: "Error saving"

### File

- **state**: no file chosen yet
- **ui-next**: none | needs a new component: file drop area with a "Choose a file" button inside
- **action**: dropping or choosing a file checks its type and size and shows it in place of this area (OPEN QUESTIONS 1)
- **rule**: .csv or .xlsx, one file, up to 10 MB. Wrong type: "Choose a .csv or .xlsx file." Too large: "The file is larger than 10 MB." Can't be read: "The file could not be read. Try again." "Upload and assign" without a file: "Choose a file."
- **phone**: the same area, full width

### spring-2027-advisors.xlsx

- **state**: a file is chosen
- **ui-next**: Text | the file's name (cut with "…" when long) and its size under it

### Remove spring-2027-advisors.xlsx

- **ui-next**: IconButton | variant="ghost", size="sm", trash icon, aria-label "Remove &lt;file name>"
- **action**: takes the file away and shows the drop area again. Disabled while submitting

### Upload and assign

- **ui-next**: Toolbar | bar at the bottom of the screen: the file on the left, the button on the right
- **phone**: edge to edge; the text on its own line, the button full width under it

### Upload and assign

- **ui-next**: Button | variant="primary", size="base", "Upload and assign"
- **action**: sends the file. While sending it is disabled and says "Submitting…". Worked: opens Manual Assignment, toast variant="success" "Assignment submitted"; the new process is first in the list. Failed: the "Error saving" Alert
- **rule**: always active; without a file it shows "Choose a file." by the drop area
