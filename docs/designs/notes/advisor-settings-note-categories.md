# Note Categories · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department: note categories | Settings › Note Categories | ARM Admin > Department Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=default)
- [Row menu](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=menu)
- [Department list](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=departments)
- [Inactive](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=inactive)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=many)
- [Add category](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=add)
- [Add category, errors](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=add-errors)
- [Edit category](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=edit)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=deactivate)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=empty)
- [No departments](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=no-departments)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=error-saving)
- [Changed by someone else](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=conflict)
- [Can't edit](https://hp-design-brown.vercel.app/designs/advisor-settings-note-categories.html#state=read-only)

## Page

Settings — Note Categories

## For

administrators of a department (its own categories) or of the whole institution

## Purpose

Sets up the categories and topics staff choose from when they write an advising note, one department at a time.

## Looks like

the current live page (same card, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/note-categories. The chosen department is probably kept as ?dept=, as on Members and Messaging (not checked). Search, status and an open form are not kept.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Departments this user may open, and in which of them they may edit: GET /arm/api/settings/advising-notes (seen on the live page).
- The chosen department's categories with their topics, note template, whether they are shared, and whether they are active: GET /arm/api/settings/advising-notes/categories (seen on the live page). Fetched again when the department changes.

## Actions 

(paths from the live page's code; none was called while studying it)
- Choose a department; search; show active, inactive or all.
- Add a category (POST …/categories), edit one (PUT …/categories/{id}), deactivate or reactivate one (POST …/categories/{id}/deactivate, /activate). Categories can't be deleted.
- Nothing saves by itself.

## Items

- Category row: name (Badge "Deactivated" when off), its topics in the order saved, each one a Chip that only shows the name (no remove button, not clickable; "–" on a wide screen when there are none; the line is left out on a card), Badge "All departments" when shared, a menu.
- Topic (in the form): a chip with an X; written by the user, not chosen from a fixed list.

## Open questions

1. Closing a form with changes throws them away without asking, as on the live page. Should it ask first?
2. A category shared with all departments: which department owns it, and may an administrator of another department edit or deactivate it? On the live page it appears in the list with the same menu.
3. What staff see in an existing note when its category is deactivated. The live page only says that a removed topic stays on the notes filed under it.
4. The live page confirms Deactivate with a second click in the menu ("Confirm: Deactivate?"). The mockup uses a ConfirmDialog that names the category. Confirm the change.
5. What the envelope button in the note template's toolbar does (it wasn't tried).
6. More than 25 rows: the live list here has no pages. The mockup adds the same pagination as Members.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Settings

- **ui-next**: TopBar | title "Settings" with the institution name under it; search and the global Settings button on the right
- **data**: the institution chosen in Preferences
- **rule**: the menu button of the app's general navigation will stand at the left end of this bar; it is not part of this page and is not drawn here. The settings sections open from the page title, never from that button
- **phone**: side padding 16px; the line under "Settings" is cut with "…"; a tap on it shows all of it. Phone and tablet: search shows only its icon (40×40, with an aria-label), white like the button beside it

### PeopleSoft University · switch institutions in Preferences

- **ui-next**: Popover | the institution line, one line, cut with "…" when it doesn't fit; a tap or click on a cut line opens the whole text under it. When it fits, it is plain text and not a button

### Search settings, lists and guides

- **ui-next**: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K
- **action**: opens the settings search window (Command, at the end of this file)

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Setup Checklist

- **ui-next**: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text)
- **data**: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule
- **rule**: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge
- **action**: a group title closes or opens its group; a closed group shows how many pages it holds. Closed groups stay closed on the next page; the group of the open page starts open
- **phone**: below 1024px the same menu drops down from the page title, 8px under it. Phone: as wide as the screen less 16px on each side. Tablet: 320px. It scrolls inside when long and opens at the current page. A tap outside or Escape closes it, choosing a page opens that page

### Note Categories

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading note categories

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the card; no spinner

### Couldn't load note categories

- **state**: "Error loading", when the list couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load note categories", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Categories

- **ui-next**: Card

### Add category

- **ui-next**: Button | variant="outline", size="sm", add icon
- **action**: opens the empty "Add note category" Sheet; the category is added to the department chosen below
- **rule**: only for users who may edit this department's categories (State "Can't edit" is without it)

### Department

- **ui-next**: Toolbar | department, status and search on one row
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: Department takes the first row; in the second one the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Department

- **ui-next**: Field + SelectField | label "Department", on the left of the field
- **data**: the departments this user may open, A to Z; a deactivated one ends with "(deactivated)". The first is chosen when the address names none
- **action**: loads that department's categories; search and status stay. While loading, SkeletonLine rows replace the table
- **rule**: only one department: its name as plain text instead of the field

### Active

- **ui-next**: SegmentedTabs | "Active" (default), "Inactive", "All"; accessible label "Status"
- **action**: changes which rows are listed, at once. Not kept in the address

### Filter categories

- **ui-next**: SearchField | placeholder "Filter categories"
- **action**: filters the rows as you type, by category name and topic; the X clears it
- **rule**: no visible label on purpose (agreed exception for search); accessible label "Filter categories"

### There are no departments you can open yet

- **ui-next**: Table | columns Name, Topics, Shared, and a last column with only a screen-reader heading "Actions". Not sortable; in the server's order (A to Z)
- **ui-next**: Badge | tone="danger", appearance="tint", "Deactivated", after the name of a category that is off; that row's text is grey. Badge tone="primary", appearance="tint", "All departments" in Shared; "–" for a category of one department
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for &lt;category name>", with a DropdownMenu: "Edit"; "Deactivate" (red), or "Reactivate" for a category that is off
- **rule**: no menu button for users who may not edit this department's categories
- **action**: Edit opens the Sheet with this category. Deactivate asks first (ConfirmDialog note). Reactivate works at once: toast variant="success" "&lt;Category name> reactivated"; failed: toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **ui-next**: EmptyState | the department has none: "There are no note categories for &lt;department> yet. Add one so staff can file notes under it."; for a user who can't add: "&lt;Department> has no note categories yet." Search or status finds nothing: "No note categories match these filters"
- **ui-next**: TablePaginationControl | only when there are more than 25 rows: "Rows per page" 25, 50 or 100 on the left, "1–25 of 63" and the page buttons on the right
- **phone**: below 1024px every row is a card. Tablet: the name, then Topics and Shared side by side, label above value. Phone: the name, then Topics under its label, full width, and Shared as label and value on one line. Facts that are empty are left out. The menu button stays top right

### There are no departments you can open yet

- **ui-next**: EmptyState
- **state**: State "No departments": there are no departments this user may open; the button and the toolbar are hidden. "There are no departments you can open yet". If the institution has no departments at all and the user may add them: "No department has been added yet", with an AnchorButton variant="link" "Open Departments" under it

### Add note category

- **ui-next**: Sheet | side panel from the right; title Text as="h2": "Add note category" or "Edit &lt;category name>"; Cancel and Save at the bottom
- **state**: after "Add category" (empty) or Edit in a row's menu (filled)
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes, as on the live page (OPEN QUESTIONS 1)
- **phone**: the panel covers the whole width; the two buttons share the row

### Staff choose the category, then a topic, when they write a note.

- **phone**: this line stands at the top of the form and scrolls with it, so the bar holds only the title

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Name

- **ui-next**: Alert | tone="danger"
- **state**: after a failed save. State "Error saving": "These settings couldn't be saved. Please try again." State "Changed by someone else": "Someone else changed this category while you were editing. Close it and open it again." No permission: "You don't have permission to change these settings." If the server names a field, its message goes under that field instead

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name." Over 50 characters: "Use 50 characters or fewer." Errors show after Save is pressed and go away as the user types

### Offer to all departments

- **ui-next**: SwitchRow | "Offer to all departments", help "Staff in every department can file notes under it, not only this one."; off for a new category

### Topics

- **ui-next**: Field + MultiSelectCombobox | label "Topics", optional; free entries: each one becomes a chip with an X; placeholder "Add topics"; hint "Type a topic and press Enter. A topic removed here stays on the notes filed under it."
- **rule**: Enter adds the typed topic; an empty or repeated one is ignored. Text typed but not entered is not saved. A message from the server shows under the field
- **phone**: chips wrap onto more lines

### Note template

- **ui-next**: none | needs a new component: rich text editor — label "Note template", toolbar: undo, redo, paragraph style, bold, italic, underline, strikethrough, code, align, link, envelope (OPEN QUESTIONS 5); placeholder "Starts every note in this category."
- **rule**: optional. The live page shows no visible label here; it needs one
- **phone**: the toolbar wraps onto two lines

### New categories start active.

- **state**: only in "Add note category"

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel without saving

### Save

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Then saves the category. Worked: the panel closes, the row appears or changes, toast variant="success" "&lt;Category name> added" or "&lt;Category name> saved". Failed: the panel stays open with the entries and shows the Alert at its top

### Cancel

- **ui-next**: ConfirmDialog | "Cancel" (variant="outline") and the action (variant="danger")
- **state**: after Deactivate in a row's menu
- **data**: texts: title "Deactivate &lt;name>?"; text "Staff can no longer choose it for new notes. You can reactivate it later."; for a shared category "Staff in every department can no longer choose it for new notes. You can reactivate it later."; button "Deactivate"
- **action**: Cancel changes nothing. The red button does it: the row leaves Active and is listed under Inactive, toast variant="success" "&lt;Name> deactivated". Failed: the window closes, nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### How to

- **ui-next**: Accordion | one guide open at a time, the first one open; steps are a numbered list
- **action**: "Show" scrolls to that setting and outlines it for 2.4 seconds; the panel closes first. A step about another page opens that page at the setting

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
