# Action Items — mockup

Prototype: https://hp-design-brown.vercel.app/designs/advising-action-items-app.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Action Items, first version |  |

## Page

Action Items

## For

advisor / staff (signed in) — the CX "Advisor > Action Items" page, also opened from PIA (HighPoint > Advisee Relationship Mgmt > Advisor > Action Items)

## Purpose

Lets an advisor see the action items of their department (or only theirs), create new ones for a student, follow up in comments, and close, reassign or delete them.

## URL

?tab=open|overdue|closed (default open), ?scope=department|assigned|created (default department), ?q=&lt;text> (student search), ?type=&lt;id>,&lt;id>, ?dept=&lt;id>,&lt;id>, ?assignee=&lt;id>,&lt;id> (filters), ?item=&lt;id> (the action item open in the Sheet; the old /action-items/items/&lt;id>/details address redirects here). Sort, page and rows per page are not kept.

## Known before load

who the advisor is and which departments they belong to — from the sign-in session, never from the address.

## Data

- Signed-in advisor: name, ID, their departments. Source: the sign-in session.
- Action items for the selected tab and scope: id, student (name, ID, photo), type, department, assigned to (a person or a whole department), created by, created on, due date (can be empty), status (open / closed), closed on + closed by (closed only), whether the signed-in advisor may change it (see the row menu note), comment count. Source: ARM action items (same as the live page).
- Counts for the Open and Overdue tabs (follow the scope, search and filters).
- Comments of the open item: author, "Initial" flag (the comment written when the item was created), date and time with time zone, text, whether the signed-in advisor may edit / delete it.
- Action item types for the New dialog: name, department, instructions for staff (can be empty), visible to students (yes / no). Source: ARM action item type setup.
- Students for the New dialog search; departments and people for Reassign; filter options (types, departments, people).

## Actions

- Switch tabs: Open, Overdue, Closed. Pick the scope: Department, Assigned to me, Created by me.
- Search by student name or ID; filter by type, department and assignee (one filter each, several values); clear all filters.
- Sort by Action item, Student, Created, Due (Closed: Closed instead of Due); rows per page; page through.
- Open an action item in a Sheet (click the row): see details and comments, add a comment, edit / delete own comments, Close, Reassign, Delete.
- From a row's menu: Close, Reassign, Delete.
- Select rows (Open / Overdue tabs) and close them together.
- New action item (top bar button): DialogWindow → creates the item.
- Settings button in the top bar: the app's global Preferences menu (Institutions, About).
- Nothing saves automatically: everything saves on its button.

## Items

- Action item row — Table row (768px+) / card (below 768px): Checkbox (Open and Overdue tabs, only when the advisor may change the item), type + department, student (Avatar, name, ID), assigned to (Avatar + name, "You", or a department), created (date + "by &lt;name>" / "by you"), due (date + how far off / "No due date"; overdue in red), row menu. Closed tab: "Closed" (date + by) instead of Due, no checkbox, no menu.
- Comment — in the Sheet, oldest first: author, "Initial" Badge on the first one, date and time, text (keeps line breaks), Edit / Delete IconButtons when allowed. Messages in the Comments note.
- Filter option — a Checkbox row per type / department / person; any number.
- Type option (New dialog) — one per type the advisor may create, A→Z.

## Open questions

1. Who may change an item: the mockup lets the advisor Close / Reassign / Delete items of their own department(s) and items assigned to them — items they only created for another department are view + comment only (that matches the live page's rows without a menu). Confirm.
2. Closed items: can they be reopened, commented on or deleted? The mockup shows them read only (no menu, no comment box) because the live page has nothing for them.
3. Comment in the New dialog: required or optional? The mockup makes it required, as editing a comment requires text on the live page.
4. "Notify student" for a type that isn't visible to students: should the switch be hidden? The mockup shows it for every type, as the live page does.
5. Reassign: the mockup asks for a department and then, optionally, a person in it ("Everyone in &lt;department>" = the whole department). Is that how the live reassign works?
6. Phone-width rows (below 768px): the ui-next Table doesn't stack rows; the mockup shows cards. Which component should the cards be? (Same question as on Advisors.)

## States not shown

student view (students see their own action items on the Records page, not here).

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Filters

- phone only: the Filters Sheet; the row of filters moves into it below 768px

### Action Items

- **ui-next**: TopBar | title on the left; on the right the "New action item" Button and the global Settings button
- **phone**: below 768px the bar's side padding drops to 16px on the left, 8px on the right

### Action Items

- **ui-next**: Text | as="h1"

### New action item

- **ui-next**: Button | variant="primary", size="base", icon add on the left, label "New action item". The only primary (filled) button on the page
- **action**: opens the New action item DialogWindow (see its note)
- **rule**: shown to every advisor who may create action items (at least one type available); hidden otherwise
- **phone**: below 560px it becomes an IconButton | variant="primary", icon add, aria-label "New action item"

### Preferences

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings" — the app's global header button
- **ui-next**: DropdownMenu | group label "Preferences", items "Institutions", "About"
- **action**: part of the app's global header, not tied to this page: each item opens that app page

### Open

- **ui-next**: Toolbar | two rows on the page (not in a card). First: SegmentedTabs on the left, search on the right. Second: the filters side by side, the same as on the Analytics pages. No count heading — counts are on the tabs and in the pagination
- **phone**: below 768px two rows at most: the tabs, then the search with a Button "Filters" beside it. The filters go into a Sheet (from the bottom of the screen) with title "Filters", each under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Open

- **ui-next**: SegmentedTabs | base size; tabs "Open" (CountBadge), "Overdue" (CountBadge, red fill — danger tone — whenever the count is above 0; hidden at 0), "Closed" (no count)
- **data**: tab kept in ?tab=; counts follow the scope, search and filters; "–" while loading
- **rule**: Overdue = open items whose due date is before today (in the institution's time zone). Overdue items also stay in Open
- **action**: switches the list, goes back to page 1, clears the row selection, updates ?tab=. Scope, search and filters stay

### Search students

- **ui-next**: SearchField | size base, placeholder "Search student name or ID", accessible label "Search students" (not shown)
- **rule**: no visible label on purpose: the agreed exception for search fields
- **data**: kept in ?q=
- **action**: filters as the user types (student first, last, full name or ID); X clears; page 1. Replaces the live page's "Student ID" select

### Filters

- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label ("Type: all"). A filter that is set turns blue and shows its value, or its name and a CountBadge when several are chosen. There are no filter chips
- **action**: every choice applies at once, page 1; ?scope= / ?type= / ?dept= / ?assignee= update. Closes on Esc or clicking outside. Replaces the live page's filter selects

### Show

- **ui-next**: SelectField | single, size base, accessible label "Show", options: "My departments" (default), "Assigned to me", "Created by me"
- **data**: kept in ?scope=. My departments = items of the advisor's departments + items assigned to them + items they created. Assigned to me = assigned to the advisor personally. Created by me = created by the advisor

### Type

- **ui-next**: MultiSelectCombobox | three: "All types", "All departments", "Anyone" (people and departments that have items). Each opens a Popover with a Checkbox per option, and a SearchField on top when there are more than 7
- **rule**: several values in one filter mean any of them; the filters work together

### Clear filters

- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set
- **action**: puts every filter back, also Show; the tab and the search stay

### Action items

- **ui-next**: Card | flush (no padding); holds the bulk bar and the Table (or its ErrorState / SkeletonLine rows)
- **phone**: below 768px the card loses its side borders and rounded corners

### Close

- **ui-next**: Toolbar | bulk bar at the top of the card, light blue: Text "&lt;n> selected", Button variant="outline" size="sm" "Close", Button variant="ghost" size="sm" "Clear selection"
- **state**: shown while at least one row is ticked (Open and Overdue tabs)
- **action**: Close closes every ticked item at once (no confirmation, as on the live page): toast success "&lt;n> action items closed" ("Action item closed" for one); they leave Open / Overdue; selection clears. Failing → toast destructive "Couldn't close the action items. Try again."; nothing changes
- **phone**: below 768px there are no checkboxes and no bulk bar — items are closed one at a time

### We couldn't load action items

- **ui-next**: Table | Open / Overdue columns: (Checkbox) · Action item · Student · Assigned to · Created · Due · (menu). Closed columns: Action item · Student · Assigned to · Created · Closed. 14px text, 12px second lines
- **ui-next**: Checkbox | in the header: ticks every row on this page that the advisor may change (indeterminate when some are); in a row: aria-label "Select &lt;type> for &lt;student name>". Rows the advisor may not change have no checkbox
- **ui-next**: SortHeader | (as the ui-next Table draws it: the header text stays grey; only the arrow darkens) on Action item (type A→Z), Student (last name), Created (default, newest first), Due (soonest first, no due date last) / Closed. Sorting goes back to page 1; not kept in the URL
- **data**: Action item = type name (one line, …) + department under it. Student = Avatar + name + ID. Assigned to = small Avatar + name ("You" when it's the advisor), or a department icon + department name when assigned to a whole department. Created = date + "by &lt;name>" ("by you"). Due = date + "in &lt;n> days" / "Today" / "&lt;n> days overdue" (red), or "No due date" in grey. Closed = date + "by &lt;name>"
- **ui-next**: Avatar | with AvatarFallback; 32px (student) / 24px (assignee); photo or initials on a colour picked from the name (blue, green, pink, teal, violet); decorative, aria-hidden
- **action**: clicking a row (anywhere but the checkbox and the menu) opens its Sheet and sets ?item=. The type name is the row's button for keyboard users (aria-label "Open &lt;type> for &lt;student name>"). Replaces the live "Details" button and the separate details page
- **ui-next**: IconButton | variant="ghost", size="sm", icon more_vert, aria-label "Actions for &lt;type>, &lt;student name>" + DropdownMenu: "Close" (icon check), "Reassign…" (icon swap), separator, "Delete…" (icon delete, red)
- **rule**: the menu is there only when the advisor may change the item (see OPEN QUESTIONS 1); otherwise the cell is empty. No menu on the Closed tab
- **action**: Close — closes at once, toast success "Action item closed", the row leaves Open / Overdue. Reassign… — opens the Reassign dialog. Delete… — opens the Delete ConfirmDialog
- **state**: "Loading": 5 SkeletonLine rows. Empty texts in the EmptyState note
- phone (content width): 768px+ = table. 560–767px: a card per row — type + department (+ "Overdue" Badge) and the student on the left; assigned to, created and due stacked in a 200px column on the right; the menu IconButton top right. Below 560px: the same, with assigned / created / due under the student. Clicking the card opens the Sheet

### We couldn't load action items

- **ui-next**: ErrorState | title "We couldn't load action items", message "Something went wrong on our side. Try again in a moment.", onRetry = load the list again
- **state**: "Error loading": inside the card instead of the table; scope, search, Filters and pagination are hidden; the tabs stay

### &lt;!-- data: comments, oldest first: Avatar, author ("You" for the advisor), Badge

- **ui-next**: EmptyState | on the page in place of the card. Texts: Open "No open action items", Overdue "Nothing overdue", Closed "No closed action items yet"; with search or filters on: "No action items match your search and filters"

### &lt;!-- action: Edit turns the text into a TextArea (accessible label "Edit comment

- **ui-next**: TablePaginationControl | under the card: "Rows per page" (10 / 20 / 50, default 10) on the left; "1–10 of 66" and the page buttons on the right
- **rule**: hidden while loading, on errors and when the list is empty; page buttons hidden when everything fits on one page
- **phone**: below 768px centred, wraps onto two lines

### Close panel

- **ui-next**: Sheet | side panel from the right, 560px (full width on a phone); opened by a row; closes on X, Esc or the scrim; ?item= is set while open (opening the page with ?item=&lt;id> opens it; an id the advisor can't see → the Sheet shows EmptyState "This action item isn't available" )
- **ui-next**: Text | as="h2" — the type name. Under it: StatusBadge (Open = blue tint, Overdue = red tint, Closed = neutral), the department, and Badge tone="warning" appearance="tint" icon visibility "Visible to student" when the type is shown to students
- **ui-next**: DefinitionList | Student (Avatar + name + ID), Assigned to, Created (date + "by &lt;name>"), Due ("No due date" in grey; overdue in red with "&lt;n> days overdue"), Closed (closed only: date + by). Empty rows are hidden
- **ui-next**: Text | as="h3" "Comments" + CountBadge (number of comments)
- **data**: comments, oldest first: Avatar, author ("You" for the advisor), Badge tone="neutral" "Initial" on the comment written at creation, date and time with time zone, text in a light grey box (line breaks kept)
- **rule**: the advisor sees an Edit IconButton (variant="ghost", size="sm", icon edit, aria-label "Edit comment") on their own comments and a Delete IconButton (icon delete, aria-label "Delete comment") on their own comments except the Initial one. None on closed items
- **action**: Edit turns the text into a TextArea (accessible label "Edit comment") with Cancel + primary Save (Save disabled until the text changes and while it is empty); Save → toast success "Comment saved"; failing → InlineAlert tone="error" "Couldn't save the comment. Try again." under the box. Delete removes it at once → toast success "Comment deleted"
- **ui-next**: Field + TextArea | label "Add a comment", placeholder "Write a comment for the team", 3 rows; Button variant="outline" size="sm" "Comment" under it on the right. Error "Enter a comment."
- **rule**: the composer shows on open items only (OPEN QUESTIONS 2). Anyone who can open the item may comment, even without Close / Reassign rights
- **action**: Comment adds it at the bottom, clears the box, toast success "Comment added"; failing → InlineAlert tone="error" "Couldn't add the comment. Try again." and the text stays
- **ui-next**: SkeletonLine | 6 lines in the body while the item loads; failing → ErrorState "We couldn't load this action item" / "Something went wrong on our side. Try again in a moment." with onRetry
- **phone**: below 768px full width, 16px side padding; footer buttons wrap

### Close action item

- **ui-next**: Toolbar | Sheet footer: Button variant="primary" "Close action item" (icon check), Button variant="outline" "Reassign", spacer, Button variant="danger" appearance ghost-like — use variant="ghost" with red text if the library has no ghost danger — "Delete"
- **rule**: footer only when the item is open and the advisor may change it
- **action**: Close action item → closes, Sheet stays open showing Closed, toast success "Action item closed". Reassign / Delete → their dialogs over the Sheet

### New action item

- **ui-next**: DialogWindow | "New action item"; Cancel (outline) + Create (primary) in the footer; closes on X / Cancel / Esc (no "discard?" question — nothing typed is kept)
- **ui-next**: Field + SelectField (searchable, single) | label "Student", required; placeholder "Search by name or ID"; options = students matching the text (name, ID under it); no match → "No students found". Picked → the field shows "Cait Adelson (CX0001)" with a clear X. Error "Choose a student."
- **rule**: when the dialog is opened from a page that already knows the student (e.g. Student Lookup) the field comes filled in
- **ui-next**: Field + SelectField | label "Type", required; placeholder "Select type"; options = every type the advisor may create, A→Z. hint (after a pick) "Goes to &lt;department>". Error "Choose a type."
- **ui-next**: Alert | tone="info" — the type's staff instructions; shown when the picked type has them
- **ui-next**: Alert | tone="warning", title "Visible to the student", detail "The student will see this action item and the comment below on their Records page." — shown when the picked type is visible to students
- **ui-next**: Field + TextArea | label "Comment", required (see OPEN QUESTIONS 3); 4 rows, grows; no length limit known. Error "Enter a comment."
- **ui-next**: SwitchRow | label "Notify student", hint "Send the student an email about this action item."; off by default (see OPEN QUESTIONS 4)
- **action**: Create checks the fields (errors under each, focus to the first wrong one); then saves: the button shows a spinner and the dialog stays; success → dialog closes, toast success "Action item created", the list reloads with the new item on top, briefly highlighted (if it falls outside the current scope or filters, the toast adds the link button "View" that opens its Sheet). Failing → InlineAlert tone="error" above the footer "Couldn't create the action item. Try again."
- **phone**: below 560px the dialog opens as a bottom panel, full width

### Reassign action item

- **ui-next**: DialogWindow | "Reassign action item"; a line with the item ("Advising Referral · Cait Adelson"); Field + SelectField "Department" (required, current department preselected); Field + SelectField "Assign to" (required; first option "Everyone in &lt;department>", then the department's people A→Z; the current assignee preselected). Footer Cancel + primary "Reassign"
- **action**: Reassign saves; dialog closes; toast success "Reassigned to &lt;name>"; the row / Sheet shows the new assignee (it may leave the list under "Assigned to me"). Failing → InlineAlert tone="error" "Couldn't reassign the action item. Try again."

### Delete this action item?

- **ui-next**: ConfirmDialog | title "Delete this action item?", message "&lt;type> for &lt;student name> and its comments will be deleted. This can't be undone.", confirm Button variant="danger" "Delete", cancel "Cancel"
- **action**: Delete removes it; toast success "Action item deleted"; the row leaves the list (and the Sheet closes if it was open). Failing → toast destructive "Couldn't delete the action item. Try again."
