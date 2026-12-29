# Mappings · Automated Assignment

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Mappings | Automated Assignment › Mappings | ARM Admin > Automated Assignment |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=many)
- [New mapping](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=new)
- [New, career/program/plan](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=new-program)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=new-errors)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-aa-mappings.html#state=error-saving)

## Page

ARM Admin — Automated Assignment, Mappings

## For

administrators who decide which students get which advisors automatically

## Purpose

Lists the rules ("mappings") that match a group of students to a group of advisors, and starts a new one.

## Looks like

the current live page (same columns, actions and form), drawn like the HighPoint design pages. The sample rows are invented.

## URL

/arm/ui/assignment/automated/mappings?page={"size":100,"number":1}&sortBy={"field":"DESCRIPTION","order":"Ascending"} — sorting, page and rows per page. The open form is not kept.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

- Mappings (description, type, criteria, status), one page at a time and already sorted, and the number of active students: /assignment/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).
- Choices in the New mapping form (careers, programs, plans, level types, levels, student groups, queries): loaded when the type is chosen.

## Actions

open a mapping; sort by Description, Type or Status; change page and rows per page; create a mapping.

## Items

- Mapping row: Text description; type in words; criteria as a label with its value under it; status Badge; View.
    Type words: CAREER_PROGRAM_PLAN "Career, program or plan"; ACADEMIC_LEVEL "Academic level"; STUDENT_GROUP "Student group"; QUERY "Query". The live page prints the raw code; these are the names its own form uses.
    Criteria label: "Program" / "Plan" / "Career" (the narrowest one set), "Level", "Group" or "Query".
    Status: Enabled = tone="success"; Disabled = tone="neutral".
- New mapping, fields per type: Career/program/plan → Career, Program, Plan (each waits for the one before it); Academic level → Level type, Level; Student group → Student group; Query → Query.

## Open questions

1. Which GraphQL queries fill the list, the count and the form's choices.
2. The live form marks Plan as required, but the live list has a mapping with only a program. Can Plan be left empty?
3. What the server says when a description is already used, and the longest description allowed.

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

### Active students

- **ui-next**: Toolbar | the active students count on the left, New mapping on the right
- **phone**: stays one row

### Active students

- **ui-next**: LabelValue | label "Active students", the number next to it
- **data**: how many students are active in the institution; "–" while loading

### New mapping

- **ui-next**: Button | variant="primary", size="base", plus icon, "New mapping"
- **action**: opens the "New mapping" DialogWindow, empty. Nothing is saved yet

### Loading mappings

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load mappings

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load mappings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Mappings

- **ui-next**: Card
- **ui-next**: Table | columns Description, Type, Criteria, Status, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Description (default, A to Z), Type, Status; the header text stays grey, only the arrow of the sorted column is darker
- **action**: first click sorts A to Z, second Z to A; goes back to page 1; kept in the address
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;description>": a link to the mapping (/mappings/&lt;id>/students)
- **ui-next**: EmptyState | "No mappings yet"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: description with the status top right, Type and Criteria side by side, label above value. Phone: Type and Criteria as label and value on one line each; View full width at the bottom

### New mapping

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–4 of 4" and page buttons on the right; both kept in the address
- **rule**: hidden while the list is empty, loading or failed. The live page starts at 100 rows per page
- **phone**: centred, the two parts wrap onto two lines

### New mapping

- **ui-next**: DialogWindow | title Text as="h2" "New mapping", one line under it, Cancel and Create mapping at the bottom
- **state**: after "New mapping"
- **action**: X, Cancel, Esc or a click outside closes it and drops what was typed
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't create the mapping.

- **ui-next**: Alert | tone="danger", title "Couldn't create the mapping", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Description

- **ui-next**: Field + TextInput | label "Description", required, hint "Shown in the list of mappings."
- **rule**: empty: "Enter a description."

### Find students by

- **ui-next**: RadioGroupField | label "Find students by", required, four choices
- **action**: choosing one shows its own fields below and empties the fields of the one before
- **rule**: nothing chosen: "Choose how to find the students."

### Cancel

- **ui-next**: Field + SelectField | one per field of the chosen type (ITEMS), all required, with search inside the list
- **rule**: a field that depends on another is disabled until that one is chosen; its placeholder then says "Choose a &lt;field> first". Empty: "Choose a &lt;field>." Changing an earlier field empties the later ones

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window without saving

### Create mapping

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Creating…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Then creates the mapping, status Disabled. Worked: opens the new mapping's page, toast variant="success" "Mapping created". Failed: the window stays open with the entries and shows the Alert
- **rule**: always active; the live page keeps Save disabled without saying what is missing
