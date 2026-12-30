# Codes and Reasons · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Cancellation reasons | Settings › Codes and Reasons › Student and Staff cancellation reasons | ARM Admin > Institution Settings |
| Outcome codes | Settings › Codes and Reasons › Outcome codes | ARM Admin > Scheduling |
| Reason codes | Settings › Codes and Reasons › Reason codes | ARM Admin > Scheduling |
| Removal reasons | Settings › Codes and Reasons › Removal reasons | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=default)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=empty)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=error-loading)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=many)
- [All statuses](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=all)
- [Add reason code](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=add-reason)
- [Add outcome code](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=add-outcome)
- [Add cancellation reason](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=add-text)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=add-errors)
- [Edit](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=edit)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=unsaved)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=deactivate)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-codes-and-reasons.html#state=error-saving)

## Page

Settings — Codes and Reasons

## For

staff who manage scheduling settings for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Keeps the short lists staff and students pick from: why a meeting is booked, what it achieved, and why it was cancelled or someone was removed.

## Looks like

the current live page (same five lists, columns, forms and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/codes-and-reasons; an anchor per list (#reason-codes, #outcome-codes, #student-cancellation, #staff-cancellation, #removal). Search, status filter and page number are not kept in the address on the live page.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(each list loads on its own, so one can fail while the others work; all seen on the live page)
- Reason codes: GET /scheduling/reason-codes
- Outcome codes: GET /scheduling/outcome-codes
- Student and staff cancellation reasons: GET /scheduling/cancel-reasons
- Removal reasons: GET /scheduling/removal-reasons

## Actions

search and filter each list; add, edit, deactivate and reactivate an item; read more about a list; open the Page guide; jump to a list.

## Items

- Reason code: code, name, who can pick it ("Anyone" or "Staff only"), how many services use it, row menu.
- Outcome code: code, name, how many services use it, row menu.
- Cancellation or removal reason: the reason text, row menu.
- An inactive item has a red Badge "Inactive" right after its name; active items have no badge and there is no Status column.

## Open questions

1. Which roles can change these lists, and does anyone see them read-only?
2. The menu of an inactive item: the live system has no inactive items here, so "Reactivate" is taken from the Eligibility page.
3. Does the live page ask before deactivating? A confirmation is added here because the item disappears for everyone at once. Also to confirm: past meetings keep the code.
4. How long a code, a name and a reason may be, which characters a code may have, and what the server answers when a code already exists.
5. The live page lists every row without pages. Pages of 10 are used here because five lists share the page.
6. What the live list shows for a code students can't pick (every code was "Anyone"); "Staff only" is used here.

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

### Codes and Reasons

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | needs a new component: "On this page" links — a small grey label and one text link per card
- **action**: scrolls to that card
- **phone**: hidden

### Reason codes

- **ui-next**: Card | the same card for all five lists: title with an InfoButton, one line of help, the add button, status tabs and search, the list, pagination
- **data**: the institution's reason codes, GET /scheduling/reason-codes

### Reason codes

- **ui-next**: InfoButton | aria-label "About" plus the list's name; opens a Popover with the longer explanation

### Add reason

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add reason code" Sheet with empty fields

### Active

- **ui-next**: SegmentedTabs | Active, Inactive, All; Active is chosen at first
- **action**: filters this list only. "All" lists both; inactive rows carry the red Badge "Inactive" after the name
- **phone**: full width, three equal parts

### Search reason codes

- **ui-next**: SearchField | placeholder "Search code or name", a clear button once there is text
- **rule**: no visible label on purpose; it has a screen-reader label. Filters this list by code or name as you type, not case-sensitive, and goes back to page 1
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Outcome codes

- **ui-next**: Table | columns Code, Name, Who can pick, Used by, row menu (header "Actions" for screen readers); sorted by code, headers don't sort
- **data**: one row per code; "Used by" is the number of services that offer it, "1 service" / "13 services"; "—" when none do
- **ui-next**: DropdownMenu | on an IconButton variant="ghost", icon more, aria-label "Actions for" plus the name. Active item: Edit, Deactivate (red). Inactive item: Edit, Reactivate
- **action**: Edit opens the item's Sheet filled in; Deactivate opens the ConfirmDialog; Reactivate saves at once: toast variant="success" "[Name] is active again"
- **phone**: below 1024px each row is a card: name and menu on top; tablet: the other facts in columns, label above value; phone: one fact per line, the values in one column right after the labels, not at the right edge
- **state**: "Loading": SkeletonLine rows in the list only; the title, help and add button are already there
- **state**: "Error loading": ErrorState in place of this list; the other lists still work. Title "Couldn't load reason codes" (the list's own name), message "Nothing has changed. Check your connection and try again.", onRetry: fetches this list again
- **state**: "Empty": EmptyState "No reason codes yet"; "No search results" and an empty filter: EmptyState "No reason codes match" (the list's own name)
- **ui-next**: TablePaginationControl | "Rows per page" 10, 25 or 50 on the left, "1–10 of 24" and page buttons on the right
- **rule**: only when the list has more than 10 rows. Phone: centred, in two lines

### Outcome codes

- **ui-next**: Card | as Reason codes
- **data**: the institution's outcome codes, GET /scheduling/outcome-codes. Columns Code, Name, Used by, row menu

### Add outcome

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add outcome code" Sheet

### Student cancellation reasons

- **ui-next**: Card | as Reason codes
- **data**: reasons a student can choose from when cancelling, GET /scheduling/cancel-reasons. Columns Reason, row menu
- **state**: with nothing in it: EmptyState "No reasons yet. Students cancel without giving one."

### Add reason

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add student cancellation reason" Sheet

### Staff cancellation reasons

- **ui-next**: Card | as Student cancellation reasons
- **data**: reasons staff can choose from when cancelling, GET /scheduling/cancel-reasons
- **state**: with nothing in it: EmptyState "No reasons yet. Staff cancel without giving one."

### Add reason

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add staff cancellation reason" Sheet

### Removal reasons

- **ui-next**: Card | as Student cancellation reasons
- **data**: GET /scheduling/removal-reasons
- **state**: with nothing in it: EmptyState "No reasons yet. Staff remove people without giving one."

### Add reason

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add removal reason" Sheet

### Add reason code

- **ui-next**: Sheet | side panel on the right; title "Add reason code" / "Add outcome code", or "Edit reason code" / "Edit outcome code"
- **state**: after "Add reason", "Add outcome", or Edit in a code's row menu
- **phone**: the panel takes the full width; the two buttons share its bottom row

### Code

- **ui-next**: Field + TextInput | label "Code", required, hint
- **rule**: turned into capitals as you type. Checked on save: "Enter a code."; "This code is already used. Enter another one." (OPEN QUESTIONS 4)

### Name

- **ui-next**: Field + TextInput | label "Name", required, hint: for a reason "What people see when booking a service that offers this reason."; for an outcome "What advisors see when closing a meeting of a service that offers this outcome."
- **rule**: checked on save: "Enter a name."

### Staff only

- **ui-next**: CheckboxRow | label and one line of help; off for a new code
- **rule**: reason codes only, hidden for outcome codes

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; with changes it asks first (Discard changes)

### Add reason

- **ui-next**: Button | variant="primary"; "Add reason" / "Add outcome" when adding, "Save changes" when editing
- **action**: checks the fields, then saves. Worked: the panel closes, the list shows the item, toast variant="success" "[Name] added" or "[Name] saved". Failed: the panel stays open with everything entered, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Add student cancellation reason

- **ui-next**: Sheet | one form for the three reason lists; title "Add" or "Edit" plus "student cancellation reason", "staff cancellation reason" or "removal reason"
- **state**: after "Add reason" on one of those lists, or Edit in its row menu

### Reason

- **ui-next**: Field + TextInput | label "Reason", required, hint with an example for that list
- **rule**: checked on save: "Enter a reason."

### Cancel

- **ui-next**: ConfirmDialog | title "Deactivate [name]?", buttons "Cancel" (variant="outline") and "Deactivate" (variant="danger")
- **state**: Deactivate in a row menu
- **rule**: message by kind. Code used by services: "[N] services offer it now. Nobody will be able to pick it for new meetings."; code no service uses: "No service offers it now. Nobody will be able to pick it."; reason: "Nobody will be able to pick it." Then always: "You can find it again under Inactive."
- **action**: Deactivate saves at once: the row leaves the Active list, toast variant="success" "[Name] deactivated". Failed: the window stays open, toast variant="destructive" "Couldn't deactivate [name]. Try again."
- **phone**: the two buttons share the full width

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", buttons "Keep editing" (variant="outline") and "Discard changes" (variant="danger")
- **state**: Cancel, the X, Escape or a click outside a side panel in which something was changed. With no changes the panel just closes
- **action**: "Discard changes" closes the panel, nothing is saved; "Keep editing" goes back to it
- **phone**: the two buttons share the full width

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
