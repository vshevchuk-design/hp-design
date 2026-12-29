# User settings · User Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-us-settings.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| User settings | User settings | Advisor > User Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=default)
- [Sync off](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=sync-off)
- [Not connected](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=not-connected)
- [Locations shown](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=show-locations)
- [Add location](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=add-location)
- [Default already set](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=default-exists)
- [Location missing](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=location-invalid)
- [Edit location](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=edit-location)
- [Delete location](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=delete-location)
- [Edit schedule](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=edit-schedule)
- [Day off](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=day-off)
- [Add schedule](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=add-schedule)
- [Schedule, errors](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=schedule-errors)
- [Delete schedule](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=delete-schedule)
- [New link](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=new-link)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=empty)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=loading)
- [No permission](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=no-permission)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-us-settings.html#state=error-saving)

## Page

User Settings (one advisor's settings, seen by an administrator)

## For

administrators of a department or the institution who set up scheduling for someone else

## Purpose

Shows one advisor's calendar sync, and lets an administrator manage that advisor's scheduling link, locations and schedules in one department.

## Looks like

the current live page, drawn like our Settings, Calendar Sync mockup, which holds the same cards for the signed-in advisor. The two must stay the same: one set of components, only the wording changes from "your" to "this advisor's".
The old address /arm/ui/user-settings/&lt;member>/&lt;department> answers "Page Not Found" today. What it held now opens from Members, the menu of a person: Calendar Sync, Away Message and Old Scheduling are three separate pages. Here they are one: calendar sync as a line, the away message as a link, the rest in full.

## URL

/arm/ui/settings/members/old-scheduling?dept=&lt;id>&member=&lt;id>&name=&lt;name>. The schedule chosen in "Schedule shown" is not kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences; the advisor and the department from the address.

## Data

from /arm/api/graphql (the live app has a userSettings query by person and institution; which part fills which card: OPEN QUESTIONS 7).
- Calendar sync status, who last changed the advisor's availability and when.
- The scheduling link; the department's locations and the advisor's own; the schedules with their weekly hours.

## Actions

copy or replace the scheduling link; add, edit or delete a location; choose, add, edit, copy or delete a schedule; show the schedule's locations; open the away message. Nothing saves by itself.

## Items

- Location: way of meeting (in person, phone, virtual) as an icon and a word, then the place, number or link, then a Badge if it is a default. The advisor's own have a menu with Edit and Delete; the department's have none.
- Schedule day: one table row per day with hours; a day with several slots has one line per slot. Days off are not listed.
- Schedule in the list: its name and a Badge: "Current" or "Past".

## Open questions

1. The three cards serve only the original appointment screens, which are being retired. When those are switched off, does this page go away, leaving calendar sync and the away message in the Members menu?
2. Is one page per advisor right, or should the three stay separate pages as they are live?
3. The live Out of Office page opened for another advisor still says "you". Does saving there change that advisor's message or the administrator's own? It was not tried.
4. Is the advisor told when an administrator changes their link, locations or hours?
5. What do "Duplicate schedule", "Copy to another department" and the delete button do next? They were not pressed. The schedule form was opened and read on the live page; nothing was saved in it.
6. Does a new scheduling link stop the old one from working? The confirmation text is a proposal.
7. Which query fills which card, what the server answers when a save fails, and the real validation messages.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### User settings

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### User settings

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Members"
- **action**: a link to Members

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### You don't have permission to manage this advisor

- **state**: "No permission": the server refused this advisor to the user
- **ui-next**: EmptyState | "You don't have permission to manage this advisor" (the live app's own text). Nothing else on the page

### MB

- **ui-next**: Avatar + Text | the advisor: name as="h2", then ID and department on one line
- **data**: name, ID and department come with the address, so they show while the rest is loading
- **rule**: everything on the page is about this advisor in this one department. For another department go back to Members
- **phone**: the same row

### Loading this advisor's settings

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load this advisor's settings

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this advisor's settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again

### Calendar and away message

- **ui-next**: Card | two rows, no title of its own

### Calendar sync

- **ui-next**: LabelValue | "Calendar sync"; under it who last changed the advisor's availability and when; on the right a Badge
- **data**: Badge "Active" tone="success", "Off" or "Not connected" tone="neutral", "Connection problem" tone="danger", the same words as on Settings, Calendar Sync. The last line is left out when nothing was ever changed
- **rule**: read only, as on the live page: the advisor turns it on or off in their own settings

### Away message

- **ui-next**: LabelValue | "Away message", with an AnchorButton variant="outline", size="sm" on the right
- **action**: a link to Out of Office for this advisor (/arm/ui/settings/out-of-office?advisorId=&lt;id>), OPEN QUESTIONS 3
- **rule**: only for users who may open other people's away messages, as in the Members menu
- **phone**: the button goes under the text

### Original appointment screens

- **ui-next**: Text | as="h2" and one line; the three cards below belong to it, their titles are as="h3"
- **rule**: hidden with its cards while the original appointment screens are off (OPEN QUESTIONS 1)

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

- **ui-next**: Table | "Way of meeting" (icon and word), "Location", "Default" (Badge tone="neutral" "Department default" or tone="primary" "Advisor default"; empty otherwise), menu; not sortable. All rows are shown
- **ui-next**: DropdownMenu | IconButton variant="ghost", more icon, aria-label "Actions for Library, Room 214"; items Edit, Delete (red)
- **action**: Edit opens the form with this location; Delete opens the ConfirmDialog
- **rule**: only the advisor's own locations have the menu; the department's are changed in the department's settings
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
- **action**: "Duplicate schedule" and "Copy to another department": next step not seen, not designed here (OPEN QUESTIONS 5). "Delete schedule" opens the ConfirmDialog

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
- **action**: changes the hint of the next field and whether "Make this the advisor's default" can be used

### Location

- **ui-next**: TextInput in Field | label "Location", required; hint by way of meeting: "For example, 123 Example St." / "For example, 123-456-7890" / "For example, https://zoom.us/myzoomroom"
- **rule**: required. Error by way of meeting: "Enter an address or room." / "Enter a phone number." / "Enter a meeting link." (State "Location missing")

### Make this the advisor's default

- **ui-next**: SwitchRow | "Make this the advisor's default"
- **rule**: disabled when this way of meeting already has a default; then the Alert under it says why (State "Default already set")

### This way of meeting already has a default location.

- **ui-next**: Alert | tone="info"

### Save location

- **ui-next**: Button | variant="primary"
- **action**: checks the fields, then saves the location. Worked: the form closes, the list shows it, toast variant="success" "Location saved". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Edit schedule

- **ui-next**: Sheet | title "Add schedule" or "Edit schedule", wider than the location form
- **state**: States "Edit schedule", "Day off", "Add schedule", "Schedule, errors"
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

### Changes apply to this schedule only.

- **ui-next**: Card | the chosen day: its name as="h3", its slots and its buttons
- **rule**: the end is later than the start, and a day's slots don't overlap. Errors under the field: "Choose a time.", "Choose a time after the start.", "Choose at least one location.", "Choose at least one meeting type.", "This overlaps another slot."
- **ui-next**: Button | variant="ghost", size="sm": "Copy to weekdays" puts this day's slots on Monday to Friday, replacing what is there; "Mark unavailable" makes it a day off; on a day off "Mark available" adds one slot, and "Copy to weekdays" is disabled
- **ui-next**: Button | variant="outline", size="sm", plus icon: "Add another slot" adds an empty slot to this day. A slot after the first has a remove IconButton
- **state**: a day off: EmptyState "Unavailable" (State "Day off")
- **action**: all of these only change the form; saved with "Save schedule"

### Changes apply to this schedule only.

- **ui-next**: Text | as="p", "Changes apply to this schedule only.", on the left
- **phone**: on its own line above the buttons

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
