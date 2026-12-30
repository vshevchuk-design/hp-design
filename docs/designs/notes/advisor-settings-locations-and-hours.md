# Locations and Closures · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Locations | Settings › Locations and Closures › Locations | ARM Admin > Scheduling |
| Excluded dates | Settings › Locations and Closures › Closure dates | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=default)
- [Inactive](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=inactive)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=many)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=no-results)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=error-loading)
- [Add location](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=add)
- [Add virtual](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=add-virtual)
- [Edit location](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=edit)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=unsaved)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=error-saving)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=deactivate)
- [Add date](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=add-date)
- [Remove date](https://hp-design-brown.vercel.app/designs/advisor-settings-locations-and-hours.html#state=remove-date)

## Page

Settings — Locations and Closures

## For

staff who manage scheduling settings for a department or the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Keeps the list of places, phone numbers and online rooms where advisors meet students, and the days when nothing can be scheduled.

## Looks like

the current live page (same cards, filters, columns, forms and row actions), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/locations-and-hours. The live address keeps none of the filters; keeping department, status, mode and search in it would be new (OPEN QUESTIONS 2)

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page; which field fills what is read from the names, not from the responses)
- Locations of the chosen department: GET /scheduling/locations/search, with the department, status, mode, search text, sorting and page.
- Departments this user can choose: most likely GET /scheduling/locations/scopes.
- Campuses: GET /scheduling/lookups/campus. Buildings and rooms (from PeopleSoft): the call was not seen; it runs only after a campus is chosen (OPEN QUESTIONS 3).
- Whether an online meeting provider is connected, and which: GET /scheduling/online-meeting/integration-status.
- Closure dates: GET /scheduling/excluded-dates.

## Actions

choose a department; filter by status and mode; search; sort by mode or label; change page or rows per page; add, edit, deactivate or reactivate a location; make a location the default for its mode; add or remove a closure date; open the Page guide.

## Items

- Location row: Table row. Mode (icon and word), label (what students see), Badge "Default" on the one default of each mode, campus, detail, row menu. Detail is the address (in-person), the phone number (phone) or the meeting link (virtual); "New link for each booking" for a virtual location that makes its own links, where the live page shows a dash. A missing campus or detail is a dash on desktop.
- Inactive location: the same row in grey text with Badge "Inactive" (tone="danger"). Menu: Edit, Reactivate.
- Closure row: date, reason, and how many appointments were already scheduled on that day ("None" when there are none).
- Required text or choice in a form: InlineAlert under the field, "Enter a label." / "Choose a date."

## Open questions

1. Which roles can change these lists? Do department staff see only their own departments, and can they change closure dates, which look institution-wide?
2. Should the page address keep the department and filters?
3. Which call fills Building and Room, and what is shown when a campus has no rooms?
4. What happens to availability windows, drop-in hours and booked appointments that use a location when it is deactivated? The dialog text here is proposed. Can a default be deactivated without choosing another one, and what do windows on "Department default" use then?
5. "Set as default" was not pressed on the live system. Here it works at once, without asking first.
6. When a closure date already has appointments: are they cancelled, are students told, or do they stay? The live page shows only a count, and only a dash was visible, so the count's look is proposed.
7. Can a closure cover several days, part of a day or one department? The live form takes one full day at a time.
8. When no online meeting provider is connected, can "New link for each booking" still be chosen? Not seen.
9. The rows-per-page choices: the live page starts at 25; its other choices were not seen.
10. What the live API answers when a save fails, and whether two people can edit the same location at once.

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

### Locations and Closures

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: Text | small label "On this page" with links to the two cards
- **phone**: hidden

### Locations

- **ui-next**: Card
- **data**: the locations of the department chosen below

### Add location

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add location" Sheet for the department chosen below. Nothing is saved yet

### Department

- **ui-next**: SelectField | label "Department" to the left of the field
- **data**: the departments this user can choose
- **action**: loads that department's locations and goes back to page 1; the table shows SkeletonLine rows meanwhile. New locations are added to this department
- **rule**: always has a value; it is not a filter that can be cleared
- **phone**: the label goes above the field, full width

### Active

- **ui-next**: SegmentedTabs | Active, Inactive, All, each with a CountBadge
- **data**: how many locations the department has in each group. The live page shows these numbers under the table ("22 locations", "7 inactive"); here they are on the tabs; on a phone the tabs show no numbers
- **action**: shows that group, page 1. "Active" is chosen on every visit

### Search locations by label, address, phone, link or notes

- **ui-next**: SearchField | placeholder "Search locations"
- **action**: filters the list a moment after typing stops, by label, address, phone, link and notes; goes back to page 1
- **rule**: no visible label on purpose, only a screen-reader label "Search locations by label, address, phone, link or notes"

### All modes

- **ui-next**: SelectField | "All modes", In-person, Phone, Virtual
- **action**: filters the list by mode, page 1
- **rule**: no visible label on purpose, because "All modes" names what it filters; accessible label "Mode"
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged
- **phone**: right of the search button, an IconButton "Filters" (variant="outline", filter icon). Mode goes into a Sheet (from the bottom of the screen) with title "Filters", under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. Department stands on its own row above

### Closure dates

- **ui-next**: Table | columns Mode, Label, Campus, Detail and the row menu; SortHeader on Mode and Label
- **data**: see ITEMS in the page note: Location row, Inactive location
- **action**: Mode or Label in the header sorts by that column, then the other way round; it starts sorted by mode, then label. The arrow of the sorted column is dark grey, the others light grey
- **phone**: below 1024px the table becomes cards. Tablet: the label with its Badge on top, the row menu top right, and under them mode, campus and detail side by side, each with its name above. Phone: the same facts as rows, name on the left and value on the right. Campus or detail that is missing is left out
- **ui-next**: IconButton | in each row: variant="ghost", size="sm", more icon, aria-label "Actions for &lt;label>"; opens a DropdownMenu
- **action**: "Set as default for in-person" (or phone, virtual) saves at once and takes the Badge from the old default; toast variant="success" "“&lt;label>” is now the default for in-person". "Edit" opens the "Edit location" Sheet. "Deactivate" (red) opens a ConfirmDialog. "Reactivate" saves at once; toast "“&lt;label>” is active again". When a save fails: toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **rule**: "Set as default" only on active locations that aren't the default; "Deactivate" only on active ones, "Reactivate" only on inactive ones
- **state**: Loading: SkeletonLine rows, no spinner. No search results: EmptyState "No locations found" when a search or the mode filter hides everything. Empty: EmptyState "No locations" when the department has none ("No inactive locations" on the Inactive tab). Error loading: ErrorState title "Couldn't load locations", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again; Closure dates still work on their own

### Closure dates

- **ui-next**: TablePaginationControl | "Rows per page" with a small select on the left (25 to start with), "1–25 of 60" and the page buttons on the right
- **action**: another page or number of rows loads that part of the list; the number of rows goes back to 25 on the next visit
- **rule**: shown whenever the list has rows; the page buttons are hidden when everything fits on one page
- **phone**: centred, on two lines if needed

### Closure dates

- **ui-next**: Card
- **data**: closure dates, the soonest first
- **rule**: not tied to the department chosen above

### Add date

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the form right under the header, in place, and moves the focus to Date
- **rule**: hidden while the form is open

### Date

- **state**: after "Add date" (State "Add date")

### Date

- **ui-next**: DateField | label "Date", required
- **rule**: required: "Choose a date." A day that is already on the list: "This date is already on the list."

### Reason

- **ui-next**: TextInput | label "Reason", optional; placeholder "Holiday or closure name"
- **rule**: optional

### Cancel

- **phone**: the fields go under each other; the buttons share the full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the form; what was typed is lost

### Add date

- **ui-next**: Button | variant="primary"
- **action**: saves the date. Worked: the form closes, the date appears in the list, toast variant="success" "Closure date added". Failed: the form stays with what was typed, toast variant="destructive" "Couldn't add the date. Try again."

### Add location

- **ui-next**: Table | columns Date, Reason, Already scheduled and the row menu
- **data**: see ITEMS in the page note: Closure row
- **phone**: below 1024px cards, as in Locations: the date on top, the row menu top right, reason and already scheduled under it
- **ui-next**: IconButton | in each row: variant="ghost", size="sm", more icon, aria-label "Actions for &lt;date>"; a DropdownMenu with "Remove" (red)
- **action**: "Remove" opens a ConfirmDialog
- **state**: Loading: SkeletonLine rows. Empty: EmptyState "No closure dates". Error loading: ErrorState title "Couldn't load closure dates", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the dates again

### Add location

- **ui-next**: Sheet | title "Add location" or "Edit location"; under it the department, and when editing also the mode; a close IconButton (variant="ghost", icon close, aria-label "Close")
- **state**: after "Add location" or a row's "Edit"
- **rule**: closing it any way with changes asks first: ConfirmDialog "Discard your changes?"
- **phone**: full screen; one field per row; the buttons share the full width

### Mode

- **ui-next**: RadioGroupField | label "Mode": In-person, Phone, Virtual
- **action**: changes which fields follow; what was typed in Label, Campus and Notes stays
- **rule**: only when adding. The mode of a location can't be changed afterwards, as on the live page

### Room

- **ui-next**: RadioGroupField | label "Room": "Pick from PeopleSoft" (chosen at first), "Type it in"
- **state**: in-person, only when adding

### Choosing a room fills in the label and address below. You can still change them.

- **ui-next**: SelectField | three in a row: Campus, Building, Room
- **data**: PeopleSoft campuses; the buildings of the chosen campus; the rooms of the chosen building
- **state**: in-person with "Pick from PeopleSoft"
- **action**: choosing a room fills in Label, Address below; both can still be changed
- **rule**: Building is disabled until a campus is chosen, Room until a building is chosen; changing one clears those after it. These three only help to fill in the form; none is required
- **phone**: under each other

### Meeting link

- **ui-next**: RadioGroupField | label "Meeting link": "Same link every time", "New link for each booking"; under it a hint for the chosen one
- **state**: virtual, only when adding

### Meeting provider

- **ui-next**: RadioGroupField | label "Meeting provider": the institution's calendar provider with its name, Zoom
- **data**: which provider the institution's calendar uses
- **state**: virtual with "New link for each booking"
- **rule**: the provider must be connected first; the hint has a link to Settings, Integrations

### Label

- **ui-next**: TextInput | label "Label", required, with a hint
- **rule**: required: "Enter a label.", shown when Save is pressed and on leaving the empty field

### Address

- **ui-next**: TextInput | label "Address", hint
- **state**: in-person

### Phone number

- **ui-next**: TextInput | label "Phone number"
- **state**: phone

### Link

- **ui-next**: TextInput | label "Link"
- **state**: virtual with "Same link every time"

### Campus

- **ui-next**: SelectField | label "Campus", optional, "No campus" at first
- **data**: PeopleSoft campuses

### Notes

- **ui-next**: TextInput | label "Notes", optional

### Default for in-person meetings in Academic Advising

- **ui-next**: CheckboxRow | label with the mode in it, one line of help
- **rule**: one default for each department and mode; saving with it checked takes the default from the other location

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the Sheet; with changes it asks first

### Add location

- **ui-next**: Button | variant="primary"; "Add location" or "Save location"
- **action**: saves the location. Worked: the Sheet closes, the list shows it, toast variant="success" "Location added" or "Location saved". Failed: the Sheet stays with everything typed, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")
- **rule**: always enabled; pressing it with something missing shows the errors and moves the focus to the first one

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", buttons "Keep editing" and "Discard changes" (variant="danger")
- **state**: closing the location Sheet with changes (State "Unsaved")
- **action**: "Discard changes" closes the Sheet and saves nothing

### It can't be chosen for new availability. You can reactivate it at any time.

- **ui-next**: ConfirmDialog | title "Deactivate “&lt;label>”?", buttons "Cancel" and "Deactivate" (variant="danger")
- **state**: after "Deactivate" in a row's menu
- **action**: "Deactivate" saves. Worked: the location moves to Inactive, toast variant="success" "“&lt;label>” deactivated". Failed: the dialog stays open, toast variant="destructive" "Couldn't deactivate the location. Try again."
- **rule**: the second paragraph only when the location is a default. What happens to bookings is OPEN QUESTIONS 4

### Cancel

- **ui-next**: ConfirmDialog | title "Remove &lt;date>?", buttons "Cancel" and "Remove" (variant="danger")
- **state**: after "Remove" in a closure's menu
- **action**: "Remove" deletes the date. Worked: the row disappears, toast variant="success" "Closure date removed". Failed: the dialog stays open, toast variant="destructive" "Couldn't remove the date. Try again."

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
