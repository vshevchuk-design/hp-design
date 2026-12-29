# Student lists · Student Lookup

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student lists | Student Lookup › Student Lists | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=default)
- [Archived](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=archived)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=many)
- [New list](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=new)
- [New, errors](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=new-errors)
- [Edit list](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=edit)
- [Duplicate](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=duplicate)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=delete)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sl-lists.html#state=error-saving)

## Page

Student Lookup, Student lists

## For

advisors who keep groups of students to follow, message or work through

## Purpose

Shows the student lists the advisor can see and opens, creates, copies, archives or deletes one.

## Looks like

the current live page (same columns, filters, actions and forms), drawn like the HighPoint design pages. Don't copy the live window's bug: its Department field is cut off at the right edge; here it is a full row. All names are invented.

## URL

/arm/ui/student-lookup/student-lists/list keeps filters (Public, Department, Private, archived), sorting, search and page. An open window is not kept.

## Known before load

the signed-in user, the institution, and whether this person may create public lists.

## Data

- Student lists, one page at a time, already filtered and sorted, with the total: /arm/api/graphql, query StudentLists (seen on the live page).
- Owners (search by name or ID) and departments for the form: /arm/api/graphql.

## Actions

open a list; switch Active / Archived; filter by visibility; search by name; sort by any column; change page and rows per page; create, edit, duplicate, archive, unarchive and delete a list.

## Items

- List row: name; owner; department (empty for lists that are not Department lists); visibility Badge appearance="tint": Private tone="neutral", Department violet, Public tone="primary"; View; menu.
- Menu: Edit and Archive only when the person may change this list. Duplicate is hidden for a Public list when the person may not create public lists. Delete is always there (OPEN QUESTIONS 1). Archived lists have Unarchive instead of Archive.

## Open questions

1. The live menu shows Delete even on lists the person can't edit. Should it be hidden there?
2. The live form asks for a description when creating, but the edit form and the pages never show it. Should it be editable and visible?
3. The one-line explanations of Private, Department and Public are our reading of the names. Are they right?
4. With no visibility picked this mockup shows every list. The live page was not tried that way.
5. What the server says when a name is already used, and the longest name allowed.
6. The app's code also puts this page's "Preferences" in the top bar's settings menu. It belongs to the shared top bar and is not drawn.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Search

- **ui-next**: Tabs | the pages of Student Lookup; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Active

- **ui-next**: Toolbar | SegmentedTabs on the left; filter, search and New list on the right
- **phone**: two rows at most, 768px and up unchanged: the tabs with New list as a plus icon beside them, then the search with a Button "Filters". Visibility goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. Tablet: the tabs on their own line, the rest under them across the full width

### Active

- **ui-next**: SegmentedTabs | Active, Archived. Replaces the live "Archived" switch: archived lists are shown instead of the active ones, not together
- **action**: shows that group from page 1; kept in the address

### All visibility

- **ui-next**: MultiSelectCombobox | placeholder "All visibility", options Public, Department, Private; accessible label "Visibility"
- **rule**: no visible label on purpose: the placeholder says what it filters. Nothing picked means all
- **action**: each tick filters at once and goes back to page 1; kept in the address

### Search by list name

- **ui-next**: SearchField | placeholder "Search by list name"
- **rule**: no visible label on purpose; keep a screen-reader label
- **action**: filters half a second after typing stops, back to page 1; kept in the address

### New list

- **ui-next**: Button | variant="primary", size="base", plus icon, "New list"
- **action**: opens the "New student list" DialogWindow. Nothing is saved yet

### Loading student lists

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load student lists

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load student lists", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the lists again

### Student lists

- **ui-next**: Card
- **ui-next**: Table | columns List, Owner, Department, Visibility and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | List (default, A to Z), Owner, Department, Visibility; only the arrow of the sorted column is darker
- **action**: first click A to Z, second Z to A; back to page 1; kept in the address
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;list>": a link to the list's page
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "More actions for &lt;list>", with DropdownMenu
- **action**: Edit, Duplicate and Delete open their windows below. Archive / Unarchive work at once: the row leaves this tab, toast variant="success" "Student list archived" / "Student list unarchived"; failed: toast variant="destructive" "Couldn't update the list. Try again."
- **ui-next**: EmptyState | "No student lists yet" (Active), "No archived lists" (Archived), "No lists match your search" (search or filter)
- **phone**: below 1024px every row is a card, the sort headers are gone. Tablet: name with the visibility top right, Owner and Department side by side. Phone: label and value on one line each; View takes the row at the bottom with the menu beside it

### New student list

- **ui-next**: TablePaginationControl | "Rows per page" 10, 25, 50 or 100 on the left, "1–9 of 9" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed. The live page starts at 10 rows; this mockup's control starts at 25

### Actions

- **ui-next**: DropdownMenu | the menu of one list or row, opened by its IconButton; destructive item red and last, after a Separator

### New student list

- **ui-next**: DialogWindow | title Text as="h2" "New student list" or "Edit student list", Cancel and one primary button at the bottom
- **state**: after "New list" (empty form) or after "Edit" (filled with the list's values)
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### New student list

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't save the list.

- **ui-next**: Alert | tone="danger", title "Couldn't save the list", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name." If the name is taken, the server's message appears here, under the field

### Description

- **ui-next**: Field + TextInput | label "Description", optional
- **rule**: only when creating. The live edit form has no description (OPEN QUESTIONS)

### Who can see it

- **ui-next**: RadioGroupField | label "Who can see it", required; Private, Department, Public, each with one line of help
- **rule**: "Public" is offered only to people allowed to create public lists, or when the list is already public. New lists start as Private
- **action**: Department shows the Department field; when editing, Private hides the Owner field

### Cancel

- **ui-next**: Field + SelectField | "Department" (required, only for Department lists) and "Owner" (required), both with search inside the list
- **data**: departments of the institution; owners are found by name or ID as you type, ten at a time. The owner starts as the signed-in person
- **rule**: empty: "Choose a department." / "Choose an owner." When editing, Owner is hidden for Private lists, as live

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window without saving

### Create list

- **ui-next**: Button | variant="primary"; "Create list" or "Save changes"; disabled while saving
- **action**: checks the fields, shows errors and moves to the first. Then saves. Worked: the window closes, the list refreshes, toast variant="success" "Student list created" / "Student list updated". Failed: the window stays open and shows the Alert

### Duplicate student list

- **ui-next**: DialogWindow | title Text as="h2" "Duplicate student list"
- **state**: after "Duplicate"

### Name of the copy

- **ui-next**: Field + TextInput | label "Name of the copy", required; starts empty
- **rule**: empty: "Enter a name." Taken name: the server's message under the field

### Duplicate list

- **ui-next**: Button | variant="primary"
- **action**: creates the copy; toast variant="success" "Student list duplicated"; the user stays where they were. Failed: toast variant="destructive" "Couldn't duplicate the list. Try again.", the window stays open

### Delete student list?

- **ui-next**: ConfirmDialog | title "Delete student list?", text names the list, Cancel and a danger Button "Delete list"
- **state**: after "Delete"
- **action**: Delete list removes it; toast variant="success" "Student list deleted"; from the list's own page the user goes back to Student lists. Failed: toast variant="destructive" "Couldn't delete the list. Try again.", nothing changes
