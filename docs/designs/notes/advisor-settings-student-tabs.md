# Custom Student Tabs · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Custom tabs | Settings › Custom Student Tabs | ARM Admin > Institution Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=default)
- [Add tab](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=add)
- [Edit tab](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=edit)
- [Query list loading](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=list-loading)
- [Query list, no results](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=list-none)
- [Query list failed](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=list-error)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=form-errors)
- [Discard changes](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=discard)
- [Delete tab](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=delete)
- [Many tabs](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=many)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=no-results)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-student-tabs.html#state=error-saving)

## Page

Settings — Custom Student Tabs

## For

staff who set up the student details page for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Adds extra tabs to the student details page and says which PeopleSoft queries fill them and who sees each one.

## Looks like

the current live page (same list, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/student-tabs; the search isn't kept in the address

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Tabs with their queries, permission lists and which query is first: GET /arm/api/settings/student-tabs (seen on the live page).
- Choices for Query and Permission list: public PeopleSoft queries and permission lists; the call wasn't identified (OPEN QUESTIONS 2).
- Whether this user may open the page: GET /arm/api/settings/access.

## Actions

search the tabs; add, edit or delete a tab; add or remove queries inside a tab; choose which query is shown first; open the Page guide.

## Items

- Tab row: name, all its queries, row menu. On tablet and phone the queries are folded under "6 queries". Long names wrap; nothing is cut off.
- Query in a row: "name: description", its permission list under it, "Shown first" Badge on one of them.
- Query block in the form: Query, Permission list, "Shown first" Switch, "Remove query". Each required field has its own message, in the note on that field.

## Open questions

1. Which roles can change these tabs, and does anyone see them read-only?
2. Which call fills the Query and Permission list choices, and whether it searches on the server (the live list is long).
3. If no query is marked "Shown first", does the first in the list open, or is one required? Whether marking a second one clears the first was not tried on the live page.
4. The longest tab name, whether two tabs may share a name, and whether the same query may be in a tab twice.
5. Whether the search looks at query names as well as tab names.
6. Does the live list have paging when there are many tabs, and can the order of tabs or of queries in a tab be changed? The live page shows no way to do it.
7. Whether deleting a tab really can't be undone; the live confirmation was not opened.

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

### Custom Student Tabs

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading tabs

- **state**: "Loading", while the tabs are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the card and three rows; no spinner

### Couldn't load custom student tabs

- **state**: "Error loading", when the tabs couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load custom student tabs", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the tabs again

### Tabs

- **ui-next**: Card
- **data**: every custom tab of the institution, with its queries

### Add tab

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add tab" Sheet, empty, with one query block. Nothing is saved yet

### Search tabs

- **ui-next**: SearchField | placeholder "Search tabs", clear button once something is typed
- **action**: filters the list while typing, by tab name (whether it also matches query names: OPEN QUESTIONS 5) and goes back to page 1. Nothing is saved; the search isn't kept in the address
- **rule**: no visible label on purpose; keep the screen-reader label "Search tabs". Hidden while there are no tabs at all
- **phone**: full width

### Tab name

- **ui-next**: Table | columns Tab name, Queries, and an unnamed one for the row menu (screen readers hear "Actions"); no sorting
- **data**: one row per tab. Queries: every query as "name: description", with "For" and its permission list under it, in the tab's order; the one that opens first has a grey Badge "Shown first"
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for" and the tab's name; opens a DropdownMenu: "Edit", "Delete" (red)
- **action**: "Edit" opens the "Edit tab" Sheet with the tab's values. "Delete" opens the ConfirmDialog below
- **phone**: below 1024px (tablet and phone) each row becomes a card: tab name, row menu top right, under it a quiet line "6 queries" with a chevron. The card itself isn't clickable
- **ui-next**: CollapsiblePanel | below 1024px only: title "6 queries" ("1 query"), closed at first; a tap shows or hides that tab's queries. Several can be open at once. Desktop shows the queries in the table with nothing to open

### Rows per page

- **ui-next**: EmptyState | "No custom tabs" when the institution has none (State "Empty"); "No tabs found" when the search finds nothing (State "No search results")

### Rows per page

- **ui-next**: TablePaginationControl | "Rows per page" on the left (10, 25, 50; starts at 10), range and page buttons on the right
- **rule**: shown only with more than 10 tabs (State "Many tabs"). The live page showed one tab and no paging: OPEN QUESTIONS 6
- **phone**: centred, on two lines

### Add tab

- **ui-next**: Sheet | title "Add tab", or "Edit" and the tab's name; one line under it; Close, "Save tab" and "Cancel"
- **state**: States "Add tab", "Edit tab", "Form errors" and "Error saving"
- **phone**: covers the full width

### A tab on the student details page and the queries it shows.

- **phone**: this line stands at the top of the form and scrolls with it, so the bar holds only the title

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Name

- **ui-next**: TextInput | label "Name", required, hint "The tab's label on the student details page."
- **rule**: required; error "Enter a name." Longest name allowed: OPEN QUESTIONS 4

### Query 1

- **ui-next**: none | needs a new component: grouped fields on a light grey fill, with a "Query 1", "Query 2"… heading (Text as="h3"). A group named by that heading, not a fieldset with a legend: Safari draws a legend on the top edge of the fill

### Query

- **ui-next**: SelectField | label "Query", required, placeholder "Search public queries", a search box at the top of its list; each option is the query's name and description
- **data**: public PeopleSoft queries
- **state**: the last row of the open list says what is going on, as in the DS Select. While options load (State "Query list loading"): a small spinner and "Loading…". Nothing fits the search (State "Query list, no results"): "No results". It failed (State "Query list failed"): "Couldn't load" and a "Retry" link, which loads the options again. The search box stays on top and keeps what was typed
- **rule**: required; error "Choose a query."

### Permission list

- **ui-next**: SelectField | label "Permission list", required, placeholder "Search permission lists", a search box at the top of its list
- **data**: PeopleSoft permission lists, name and description
- **state**: loading, no results and a failed load work as in the Query list
- **rule**: required; error "Choose a permission list."

### Shown first when the tab opens

- **ui-next**: Switch | label "Shown first when the tab opens", on the right of it; a click on the label works too
- **rule**: one query per tab. Turning it on here turns it off on the other queries. If it is off on all of them: OPEN QUESTIONS 3

### Remove query

- **ui-next**: Button | variant="ghost", size="sm", trash icon, "Remove query"; its aria-label adds the query's number
- **action**: takes this block out of the form; nothing changes in the tab until "Save tab"
- **rule**: disabled while the tab has only one query, because a tab needs at least one

### Add query

- **ui-next**: Button | variant="outline", size="base", plus icon
- **action**: adds an empty query block at the end and moves the focus to its Query field

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"; to the right of it variant="primary", "Save tab"
- **action**: "Save tab" checks every field, then saves the tab with all its queries. Worked: the panel closes, the list shows the tab, toast variant="success" "Tab saved". Something missing: the panel stays, each field shows its own error, focus goes to the first one. Failed: the panel stays open with the changes, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")
- **action**: "Cancel" closes the panel; with changes it asks first

### Delete tab?

- **ui-next**: ConfirmDialog | title "Delete" and the tab's name in quotes, danger confirm "Delete tab", cancel "Cancel"
- **state**: State "Delete tab", after "Delete" in a row menu
- **action**: "Delete tab" deletes it at once. Worked: the row goes, toast variant="success" "Tab deleted". Failed: the row stays, toast variant="destructive" "Couldn't delete the tab. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", danger confirm "Discard changes", cancel "Keep editing"
- **state**: closing any side panel on this page (Cancel, X, Escape or a click outside) after something in it was changed; a panel with no changes closes at once
- **action**: "Discard changes" closes the panel and saves nothing. "Keep editing" goes back to the panel as it was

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
