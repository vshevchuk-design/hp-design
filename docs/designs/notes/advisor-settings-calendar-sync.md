# Calendar Sync · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Calendar Sync |  |

## States to look at

- [Connected](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=default)
- [Sync off](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=sync-off)
- [Not connected](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=not-connected)
- [Connection problem](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=problem)
- [Meetings ready](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=meetings-ready)
- [Meetings not ready](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=meetings-not-ready)
- [Locations shown](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=show-locations)
- [Add location](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=add-location)
- [Default already set](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=default-exists)
- [Location missing](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=location-invalid)
- [Delete location](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=delete-location)
- [Edit schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=edit-schedule)
- [Day off](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=day-off)
- [Add schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=add-schedule)
- [Delete schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=delete-schedule)
- [New link](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=new-link)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=empty)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-calendar-sync.html#state=error-saving)

## Page

Settings — Calendar Sync

## For

the signed-in advisor, for themself. This is a personal page: nothing here changes other advisors or the institution

## Purpose

Shows the advisor's connected Google or Outlook calendar, lets them choose whether new appointments are added to it, and holds their schedules, locations and scheduling link for the original appointment screens.

## Looks like

the current live page (same parts, fields and order), drawn like the HighPoint design pages. The live page has everything for the original screens in one card; here each part is its own card under one heading.

## URL

/arm/ui/settings/calendar-sync. The chosen department and schedule are not kept in the address on the live page.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page)
- The connection, the calendar's address and whether sync is on: GET /scheduling/api/me/calendar-sync
- Online meeting status: GET /scheduling/online-meeting/integration-status (likely; every settings page calls it)
- The original screens' sync, departments, link, locations and schedules: POST /arm/api/graphql (likely; no other call fits)

## Actions

turn sync on or off, for the new and for the original screens; check whether online meetings can be used; choose a department; copy or replace the scheduling link; add, edit or delete a location; choose, add, edit, copy or delete a schedule; show the schedule's locations. There is no connect or disconnect here: the institution sets up the connection.

## Items

- Location: way of meeting (in person, phone, virtual) as an icon and a word, then the place, number or link, then a Badge if it is a default. The advisor's own have a menu with Edit and Delete; the department's have none.
- Schedule day: one table row per day with hours; a day with several slots has one line per slot. Days off are not listed.
- Schedule in the list: its name and a Badge: "Current" or "Past" (one that hasn't started: OPEN QUESTIONS 6).

## Open questions

1. When do the two sync switches save? Nothing on the live page says; every other card says "Changes save when you press Save." This mockup assumes they save at once. They were not pressed.
2. What does an advisor see when the institution hasn't connected a calendar, or when the connection stops working? Only a working Google connection could be seen, so both states and their texts are proposals. While it is broken, do old busy times still block bookings?
3. What do the readiness check's results look like? It was not pressed, so "Ready" and "Not ready" are proposals.
4. The page has two sync switches for the same calendar. Are they separate settings, and can they become one?
5. Does a new scheduling link stop the old one from working? The refresh button was not pressed. The confirmation here is a proposal.
6. What do "Duplicate schedule", "Copy to another department" and the delete button do next, and what is a schedule that hasn't started called? They were not pressed.
7. Are the original-screens cards hidden when the institution doesn't use those screens?
8. Can an advisor make their own location the default when the department already has one for that way of meeting? The live form refuses it, so "Your default" may be rare.
9. What the live API answers when a save fails, and the real validation messages of both forms.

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

### Calendar Sync

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading your calendar settings

- **state**: "Loading", while the connection and the original screens' settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load your calendar settings

- **state**: "Error loading", when the calendar settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load your calendar settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again
- **rule**: if only the original screens' part fails, the first card stays and an ErrorState with the title "Couldn't load your schedules and locations" replaces the cards under "Original appointment screens"

### Calendar sync

- **ui-next**: Card | title with a Badge after it
- **data**: the advisor's connection. Badge: "Active" tone="success"; "Off" tone="neutral"; "Not connected" tone="neutral"; "Connection problem" tone="danger"

### We can't reach your Google calendar

- **ui-next**: Alert | tone="danger", title "We can't reach your Google calendar", detail the rest
- **state**: State "Connection problem". The title names the provider: Google or Outlook
- **rule**: no reconnect button: the institution manages the connection

### No calendar is connected for you yet

- **ui-next**: Alert | tone="info"
- **state**: State "Not connected": the institution hasn't connected a calendar for this advisor. Replaces the switch and "Online meetings"

### Sync my Google calendar

- **ui-next**: SwitchRow | "Sync my Google calendar" ("Sync my Outlook calendar"), the calendar's address after it, an InfoButton, one line of help
- **action**: saves at once (assumed: OPEN QUESTIONS 1). While saving the switch is disabled. Worked: the Badge changes, toast variant="success" "Calendar sync turned off" / "Calendar sync turned on". Failed: the switch goes back, toast variant="destructive" "Couldn't save. Calendar sync hasn't changed. Try again." (State "Error saving"). Leaving the page while it saves doesn't stop the save
- **phone**: the address goes under the name

### Online meetings

- **ui-next**: LabelValue | "Online meetings" with an InfoButton; on the right the status and a Button
- **data**: the last check: "Not checked"; "Ready" Badge tone="success"; "Not ready" Badge tone="warning"
- **phone**: status and button go under the text

### Check readiness

- **ui-next**: Button | variant="outline", size="sm"
- **action**: asks the provider whether the advisor's mailbox can be used. While it runs: "Checking…" and the button is disabled. Then the status changes in place. Failed: toast variant="destructive" "Couldn't check online meetings. Try again."

### Original appointment screens

- **ui-next**: Text | as="h2" and one line; the cards below belong to it, their titles are as="h3"

### Google calendar syncing

- **ui-next**: Card
- **data**: the original screens' own sync setting for the same calendar. The live page has this in a part that folds away
- **rule**: hidden while no calendar is connected

### Google calendar syncing

- **ui-next**: SwitchRow
- **action**: as the switch above, for the original screens only. Same messages, starting "Original screens sync…"

### Department

- **ui-next**: SelectField | label "Department"
- **data**: the departments the advisor belongs to
- **action**: shows that department's link, locations and schedule in the cards below. Nothing is saved. While they load, the cards show SkeletonLine
- **phone**: full width

### Scheduling link

- **ui-next**: Card
- **data**: the advisor's own scheduling link in the chosen department

### Copy

- **phone**: the link takes the full width, the two buttons share the row under it

### Scheduling link

- **ui-next**: TextInput | read-only; label for screen readers "Scheduling link" (the card's title names it)

### Copy

- **ui-next**: Button | variant="outline", copy icon
- **action**: copies the link; toast variant="success" "Link copied". Failed: toast variant="destructive" "Couldn't copy the link. Select it and copy it yourself."

### New link

- **ui-next**: Button | variant="outline", refresh icon (the live page calls it "Refresh Link")
- **action**: opens the ConfirmDialog "Get a new link?"

### Locations

- **ui-next**: Card
- **data**: the department's locations and the advisor's own ones in it

### Add location

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the location form, empty

### Schedule

- **ui-next**: Table | "Way of meeting" (icon and word), "Location", "Default" (Badge tone="neutral" "Department default" or tone="primary" "Your default"; empty otherwise), menu; not sortable. All rows are shown
- **ui-next**: DropdownMenu | IconButton variant="ghost", more icon, aria-label "Actions for Library, Room 214"; items Edit, Delete (red)
- **action**: Edit opens the form with this location; Delete opens the ConfirmDialog
- **rule**: only the advisor's own locations have the menu; the department's are changed by its administrators
- **state**: no locations: EmptyState "No locations" (State "Empty")
- **phone**: below 1024px each location is a card: the location on top with its menu on the right, then way of meeting and default as label and value; without a default that line is left out

### Schedule

- **ui-next**: Card
- **data**: the advisor's schedules in the chosen department; the current one is shown first

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: opens the schedule form with the schedule shown below

### More

- **ui-next**: DropdownMenu | Button variant="outline", size="sm", "More"
- **action**: "Duplicate schedule" and "Copy to another department": next step not seen, not designed here (OPEN QUESTIONS 6). "Delete schedule" opens the ConfirmDialog

### Add schedule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the schedule form for a new schedule: today as the start, Monday to Friday 8:00 AM to 5:00 PM, the default locations

### No schedules

- **state**: no schedules in this department: EmptyState "No schedules"; Edit, More and everything below are left out (State "Empty")

### Schedule shown

- **ui-next**: SelectField | label "Schedule shown"; each option has its name and a Badge: "Current" tone="success", "Past" tone="neutral"
- **action**: shows that schedule below. Nothing is saved
- **phone**: full width; the dates and time zone go under it

### Dates

- **ui-next**: DefinitionList

### Show locations

- **ui-next**: Button | variant="link", "Show locations" / "Hide locations"
- **action**: shows or hides the list of the places this schedule uses. Nothing is saved

### In person: Hall B, Room 329

- **state**: after "Show locations" (State "Locations shown")
- **ui-next**: DefinitionList | way of meeting and the place; a virtual link opens in a new tab

### Add location

- **ui-next**: Table | "Day", "Appointment hours", "Locations" (ways of meeting), "Meeting types" (how many), "Max appointments" (a number or "Unlimited"); not sortable
- **phone**: below 1024px each day is a card with its hours and the rest as label and value

### Add location

- **ui-next**: Sheet | title "Add location" or "Edit location"
- **state**: State "Add location"
- **rule**: closing it with changes asks first, as when leaving the page: ConfirmDialog "Leave without saving?", "Keep editing" / "Leave"
- **phone**: the panel is full width

### Way of meeting

- **ui-next**: SelectField in Field | label "Way of meeting" (live: "Meeting Mode"), required; In person, Phone, Virtual
- **action**: changes the hint of the next field and whether "Make this my default" can be used

### Location

- **ui-next**: TextInput in Field | label "Location", required; hint by way of meeting: "For example, 123 Example St." / "For example, 123-456-7890" / "For example, https://zoom.us/myzoomroom"
- **rule**: required. Error by way of meeting: "Enter an address or room." / "Enter a phone number." / "Enter a meeting link." (State "Location missing")

### Make this my default

- **ui-next**: SwitchRow | "Make this my default"
- **rule**: disabled when this way of meeting already has a default; then the Alert under it says why (State "Default already set")

### This way of meeting already has a default location.

- **ui-next**: Alert | tone="info"

### Save location

- **ui-next**: Button | variant="primary"
- **action**: checks the fields, then saves the location. Worked: the form closes, the list shows it, toast variant="success" "Location saved". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Edit schedule

- **ui-next**: Sheet | title "Add schedule" or "Edit schedule", wider than the location form
- **state**: States "Edit schedule", "Day off", "Add schedule"
- **phone**: the panel is full width; fields one per row; the day tabs scroll sideways

### Schedule name

- **ui-next**: TextInput in Field | label "Schedule name", required
- **rule**: error "Enter a name."

### Time zone

- **ui-next**: SelectField in Field | label "Time zone", required; all time zones, with search; a new schedule starts with the advisor's own

### Start date

- **ui-next**: DateField in Field | labels "Start date" and "End date", both required
- **rule**: the end is not before the start. Errors: "Choose a date." and "Choose a date on or after the start date."

### Day

- **ui-next**: SegmentedTabs | one tab per day, Sunday to Saturday: the day and its hours, or "Off"
- **action**: shows that day's slots below. Nothing is saved

### Cancel

- **ui-next**: Card | the chosen day: its name as="h3", its slots and its buttons
- **rule**: the end is later than the start, and a day's slots don't overlap. Errors under the field: "Choose a time.", "Choose a time after the start.", "Choose at least one location.", "Choose at least one meeting type.", "This overlaps another slot."
- **ui-next**: Button | variant="ghost", size="sm": "Copy to weekdays" puts this day's slots on Monday to Friday, replacing what is there; "Mark unavailable" makes it a day off; on a day off "Mark available" adds one slot, and "Copy to weekdays" is disabled
- **ui-next**: Button | variant="outline", size="sm", plus icon: "Add another slot" adds an empty slot to this day. A slot after the first has a remove IconButton
- **state**: a day off: EmptyState "Unavailable" (State "Day off")
- **action**: all of these only change the form; saved with "Save schedule"

### Save schedule

- **ui-next**: Button | variant="primary"
- **rule**: when editing, disabled until something changes
- **action**: checks the fields, then saves this schedule only. An error on another day opens that day. Worked: the form closes, the table shows it, toast variant="success" "Schedule saved". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Delete Library, Room 214?

- **ui-next**: ConfirmDialog | title "Delete Library, Room 214?" (the location's name); "Cancel", and "Delete location" variant="danger"
- **action**: deletes it. Worked: the row goes away, toast variant="success" "Location deleted". Failed: toast variant="destructive" "Couldn't delete the location. Try again."
- **rule**: what happens to schedules that use the location is not known; the text must say it once it is

### Delete Advising 2026?

- **ui-next**: ConfirmDialog | title "Delete Advising 2026?" (the schedule's name); "Cancel", and "Delete schedule" variant="danger"
- **action**: deletes it. Worked: the next schedule is shown, toast variant="success" "Schedule deleted". Failed: toast variant="destructive" "Couldn't delete the schedule. Try again."

### Get a new link?

- **ui-next**: ConfirmDialog | title "Get a new link?"; "Cancel" and "Get new link"
- **action**: replaces the link in the field. Toast variant="success" "New link ready". Failed: toast variant="destructive" "Couldn't get a new link. Your current link hasn't changed."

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
