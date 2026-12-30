# Advisor Contracts · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Advisor contracts | Settings › Advisor Contracts | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=default)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=empty)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=error-loading)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=many)
- [All statuses](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=all)
- [Past week](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=past-week)
- [Add contract](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=add)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=add-errors)
- [Edit contract](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=edit)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=unsaved)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=deactivate)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-contracts.html#state=error-saving)

## Page

Settings — Advisor Contracts

## For

staff who set and follow advisors' weekly hours (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Records how many hours a week each advisor must work, and shows every week who is below that number.

## Looks like

the current live page (same two lists, columns, form and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/advisor-contracts. Week, search, filter and sorting are not kept in the address on the live page.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Shown

only while "Advisor contracts" is on in Scheduling Features, Optional tools; otherwise the page is not in the menu (OPEN QUESTIONS 2).

## Data 

(the two lists load on their own; seen on the live page)
- Contracts: GET /scheduling/advisor-contracts
- Weekly coverage of the chosen week: GET /scheduling/advisor-contracts/coverage
- Advisors in the form's search: not seen (OPEN QUESTIONS 5)

## Actions

search and filter contracts; add, edit and deactivate a contract; change the week; search, filter and sort weekly coverage; read more about each list; open the Page guide.

## Items

- Contract row: advisor, required, target and maximum hours a week, dates, status, row menu. An advisor can have several contracts, one after another.
- Hours: "40 h", "5.5 h"; "—" when not set. A maximum that stops scheduling reads "44 h", with "Stops booking" under it.
- Dates: "Sep 21, 2026 – Dec 18, 2026", or "From Sep 21, 2026" with no end date.
- Coverage row: advisor, required, committed, booked and held hours of that week, status.
- Coverage status, a Badge: "Below required" (amber), "Met" (green), "No contract" (grey).

## Rules

weeks run Monday to Sunday in the institution's time zone. A week counts toward a contract when its Monday falls between the contract's dates.

## Open questions

1. Which roles can change contracts, and does anyone see them read-only?
2. What someone sees who opens the address while "Advisor contracts" is off, and what happens to existing contracts then.
3. No active contract exists on the live system, so the row menu (Edit, Deactivate) and the Edit form follow the page's own text ("edit it and set an end date", "a deactivated contract cannot be reactivated") and the Add form. To confirm.
4. Limits the server checks: step and range of hours, target not below required, maximum not below required, two contracts of one advisor with overlapping dates. The messages here are a proposal.
5. Who can be chosen as "Advisor" (the live field says "Please search for a student.", which looks like a mistake).
6. The badge colours of "Below required" and "Met": only "No contract", in plain grey text, was seen.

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

### Advisor Contracts

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Contracts

- **ui-next**: Card
- **data**: the institution's contracts, GET /scheduling/advisor-contracts

### Contracts

- **ui-next**: InfoButton | aria-label "About contracts"; opens a Popover

### Add contract

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add contract" Sheet with empty fields

### Active

- **ui-next**: SegmentedTabs | Active, Inactive, All; Active is chosen at first
- **action**: filters this list only. "All" lists both; inactive rows carry the red Badge "Inactive" after the name
- **phone**: full width, three equal parts

### Search contracts by advisor

- **ui-next**: SearchField | placeholder "Search advisors", a clear button once there is text
- **rule**: no visible label on purpose; it has a screen-reader label. Filters this list by name as you type and goes back to page 1
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Weekly coverage

- **ui-next**: Table | columns Advisor, Required, Target, Maximum (hours, right-aligned), Dates, row menu (header "Actions" for screen readers); headers don't sort
- **data**: one row per contract; hours are per week
- **ui-next**: DropdownMenu | on an IconButton variant="ghost", icon more, aria-label "Actions for" plus the advisor and dates: Edit, Deactivate (red)
- **rule**: an inactive contract has no menu: it is kept as history and can't be reactivated
- **phone**: below 1024px each row is a card: advisor and menu on top; tablet: the facts in columns, label above value; phone: label left, value right
- **state**: "Loading": SkeletonLine rows in the list only
- **state**: "Error loading": ErrorState in place of the list; the other list still works. Title "Couldn't load contracts", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the contracts again
- **state**: "Empty": EmptyState "No contracts yet"; "No search results" and an empty filter: EmptyState "No contracts match"
- **ui-next**: TablePaginationControl | "Rows per page" 10, 25 or 50 on the left, "1–10 of 54" and page buttons on the right; only with more than 10 rows

### Weekly coverage

- **ui-next**: Card
- **data**: one week, GET /scheduling/advisor-contracts/coverage: every advisor with a contract that week, plus anyone who published hours or had sessions without one

### Dec 21 – Dec 27, 2026

- **ui-next**: IconButton | variant="outline", size="sm", icons chevron left and right, aria-label "Previous week" and "Next week", around the week's dates (Text)
- **action**: loads that week into the table below; search, filter and sorting stay
- **phone**: the dates go on top, the three buttons share the next row

### This week

- **ui-next**: Button | variant="outline", size="sm"
- **rule**: disabled while the current week is shown

### Go to the week of

- **ui-next**: DateField | label "Go to the week of"
- **action**: choosing a date loads the week it falls in; the field then shows that week's Monday
- **phone**: full width, label above

### Everyone

- **ui-next**: SelectField | options Everyone, Below required, Met, No contract; Everyone is chosen at first
- **rule**: no visible label, as other filters in a toolbar; it has the accessible label "Status". The live page shows the label
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "Everyone" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the Status select fills the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to its right. It opens the SearchField in place of the select, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the select back. The field stays open while it has text. 768px and up unchanged

### Search weekly coverage by advisor name or ID

- **ui-next**: SearchField | placeholder "Search by name or ID"; no visible label on purpose, it has a screen-reader label

### Committed hours come from availability as it is now, so a past week changes when

- **ui-next**: Table + SortHeader | columns Advisor, Required, Committed, Booked, Held (hours, right-aligned), Status; every column sorts; by advisor A to Z at first
- **data**: "—" in Required when the advisor has no contract that week
- **ui-next**: Badge | tone="warning" "Below required", tone="success" "Met", tone="neutral" "No contract"
- **rule**: Below required: committed hours are under the required hours (to confirm with OPEN QUESTIONS 4)
- **phone**: cards as in Contracts, without a menu; the status Badge is at the top right. Sorting isn't available there: A to Z
- **state**: "Loading", also while another week loads: SkeletonLine rows in place of the table. "Error loading": ErrorState title "Couldn't load weekly coverage"
- **state**: EmptyState "No advisors match this week" when search or filter leaves nothing; "No contracts or sessions this week" when the week has nobody
- **ui-next**: TablePaginationControl | as above; the live page starts with 25 rows, so does this one. Always shown when there are more than 10 rows

### Committed hours come from availability as it is now, so a past week changes when

- **rule**: always under the table

### Add contract

- **ui-next**: Sheet | title "Add contract", or "Edit contract" with the advisor's name under it
- **state**: after "Add contract", or Edit in a row menu
- **phone**: the panel takes the full width; fields go under each other; the two buttons share the bottom row

### Advisor

- **ui-next**: SelectField | label "Advisor", required, placeholder "Search for an advisor"; type to search by name or ID
- **rule**: only when adding: a contract stays with its advisor. Error on save: "Choose an advisor."

### Starts

- **ui-next**: DateField | label "Starts", required (live: "Effective from"). Error: "Enter a start date."

### Ends

- **ui-next**: DateField | label "Ends", optional (live: "Effective until"). Error: "The end date must be after the start date."

### Required

- **ui-next**: NumberField | labels "Required" (required), "Target" and "Maximum" (optional), unit "h"
- **rule**: half hours allowed. Errors: "Enter the required hours."; "Enter a number."; "Can't be less than required."

### Stop booking at the maximum

- **ui-next**: CheckboxRow | label and one line of help; off for a new contract
- **rule**: disabled, with the help "Set a maximum to use this.", while Maximum is empty; clearing Maximum also unchecks it

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; with changes it asks first (Discard changes)

### Add contract

- **ui-next**: Button | variant="primary"; "Add contract" when adding, "Save changes" when editing
- **action**: checks the fields, then saves. Worked: the panel closes, both lists load again, toast variant="success" "Contract added" or "Contract saved". Failed: the panel stays open with everything entered, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Cancel

- **ui-next**: ConfirmDialog | title "Deactivate [advisor]'s contract?", buttons "Cancel" (variant="outline") and "Deactivate" (variant="danger")
- **state**: Deactivate in a row menu
- **rule**: the message: "The contract [dates] stops counting and stays under Inactive as history. It can't be reactivated. To end it on a date, edit it instead."
- **action**: Deactivate saves at once: the row leaves the Active list, weekly coverage loads again, toast variant="success" "Contract deactivated". Failed: the window stays open, toast variant="destructive" "Couldn't deactivate the contract. Try again."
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
