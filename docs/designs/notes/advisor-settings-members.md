# Members · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-members.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department: members | Settings › Members | ARM Admin > Department Settings |
| Department: member settings | Settings › Members › Edit member | ARM Admin > Department Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=default)
- [Row menu](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=menu)
- [Department list](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=departments)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=many)
- [Add member](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=add)
- [Add member, finding a person](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=person-search)
- [Add member, errors](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=add-errors)
- [Edit member](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=edit)
- [Edit guest](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=edit-guest)
- [Remove](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=remove)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=empty)
- [No departments](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=no-departments)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=error-saving)
- [Changed by someone else](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=conflict)
- [Can't edit](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=read-only)
- [Original scheduling](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old)
- [Original scheduling, empty](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-empty)
- [Add location](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-location)
- [Edit schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-schedule)
- [Schedule errors](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-schedule-errors)
- [Copy schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-copy)
- [Delete schedule](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-delete)
- [New link](https://hp-design-brown.vercel.app/designs/advisor-settings-members.html#state=old-new-link)

## Page

Settings — Members

## For

administrators of a department (its members) or of the whole institution

## Purpose

Decides who belongs to a department and what they may do there.

## Looks like

the current live page (same card, columns, fields and order), drawn like the HighPoint design pages. Every person in the sample is invented.

## URL

/arm/ui/settings/members?dept=&lt;id>&q=&lt;search>&sort=name|employeeId|role|membership&dir=asc|desc&page=&lt;from 0>&size=25|50|100. Values that are the default are left out. A form that is open is not kept. "Original scheduling" is a page of its own: /arm/ui/settings/members/old-scheduling?dept=&lt;id>&member=&lt;ID>&name=&lt;name>; the mockup shows it as States "Original scheduling" and after.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Departments this user may open, and whether they may open role pages and other people's away messages: GET /arm/api/settings/members (seen on the live page).
- The members of the chosen department, one page at a time, already searched and sorted, with the roles that can be given and whether this user may edit: the same settings API, under /members/departments/{id}. Not seen as a separate call on the first load; from the live page's code it comes with the call above.
- Calendar sync status per person: a separate call for the people on the page (OPEN QUESTIONS 2).
- People for "Add member": searched by ID or name as the user types.

## Actions 

(paths from the live page's code; none was called while studying it)
- Choose a department; search; sort by Name, ID, Role or Membership; change page and rows per page.
- Add a member (POST …/members/departments/{id}), edit role and membership (PUT …/{id}/{employeeId}), remove (DELETE …/{id}/{employeeId}).
- Open the role's permissions, or a member's calendar sync, away message or original scheduling settings; these are other pages.
- Original scheduling, for one member: copy, create or replace the scheduling link; add or delete a location; choose, add, edit, duplicate, copy to another department or delete a schedule.
- Nothing saves by itself.

## Items

- Original scheduling, location: way of meeting (in person, phone, virtual), the place, number or link, then a Badge if it is a default. Only the member's own have a menu; the department's are changed in Original Appointment Screens.
- Original scheduling, day: one table row per day with hours; a day with several slots has one line per slot. Days off are not listed.
- Member row: name (the ID if there is no name); ID; role: its name, with the PeopleSoft role ID under it, and a warning line when the role has no effect; "Member" or Badge "Guest"; Badge for calendar sync; a menu.
- Role warnings, any number per row: the person's PeopleSoft profile lacks the role: "The member's PeopleSoft profile doesn't hold this role, so it grants nothing until it does." The role has no ARM permissions: "&lt;role ID> grants no ARM permissions." A member (not a guest) without a role: "No role, so this membership grants no permissions here."

## Open questions

1. Closing a form with changes throws them away without asking, as on the live page. Should it ask first?
2. Which call fills Calendar sync: it runs separately from the member list, but the exact path wasn't identified.
3. What happens to a removed member's open appointments and action items. The confirm window says only that they lose the role's permissions in this department.
4. The live page confirms Remove with a second click in the menu ("Confirm: Remove?"). The mockup uses a ConfirmDialog that names the person and the department. Confirm the change.
5. Original scheduling: does an administrator edit a member's own location, or only delete it? The live menu was not opened. And what happens to schedules that use a deleted location?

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

### Members

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading members

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the card; no spinner

### Couldn't load members

- **state**: "Error loading", when the list couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load members", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Department members

- **ui-next**: Card

### Add member

- **ui-next**: Button | variant="outline", size="sm", add icon
- **action**: opens the empty "Add member" Sheet; the person is added to the department chosen below
- **rule**: only for users who may edit this department's members (State "Can't edit" is without it)

### Department

- **ui-next**: Toolbar | department and search on one row
- **phone**: the two stack, each full width, the Department label above its field

### Department

- **ui-next**: Field + SelectField | label "Department", on the left of the field
- **data**: the departments this user may open, A to Z; a deactivated one ends with "(deactivated)". Kept in ?dept=; the first is chosen when the address names none
- **action**: loads that department's members from page 1; search and sorting stay. While loading, SkeletonLine rows replace the table
- **rule**: only one department: its name as plain text instead of the field

### Filter members

- **ui-next**: SearchField | placeholder "Filter members"
- **action**: searches the whole department, not only this page, 0.3 seconds after typing stops; goes back to page 1; kept in ?q=. The X clears it. While searching, the old rows stay
- **rule**: matches part of a name, or a whole employee ID. No visible label on purpose (agreed exception for search); accessible label "Filter members"

### There are no departments you can open yet

- **ui-next**: Table | columns Name, ID, Role, Membership, Calendar sync, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | on Name (default, A to Z), ID, Role, Membership; the header text stays grey, only the arrow of the sorted column is darker
- **action**: a first click sorts A to Z, a second Z to A; page 1; kept in the address
- **ui-next**: Text | the role's name is a link to /roles/&lt;role ID>/permissions, only for users who may open role pages; otherwise plain text. No role: "–"
- **ui-next**: none | needs a new component: warning line — small amber text with a warning icon, under the role. Texts in ITEMS
- **ui-next**: Badge | "Guest" tone="neutral"; calendar sync "Active" tone="success", "Inactive" tone="neutral"; all appearance="tint"
- **rule**: the Calendar sync column is there only for an institution that uses the new scheduling. While its status loads: "Loading…" in the cell; a person with no status: "–"
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for &lt;name>", with a DropdownMenu: "Edit", "Calendar sync", "Away message", "Original scheduling", a line, "Remove" (red)
- **rule**: Edit and Remove only for users who may edit members. Calendar sync only when the person has a status; Away message only for users who may manage other people's; Original scheduling only until the institution retires the original screens. With no items there is no menu button
- **action**: Edit opens the Sheet. The next three are links: /settings/calendar-sync?advisorId=&lt;ID>, /settings/out-of-office?employee=&lt;ID>, /settings/members/old-scheduling?dept=&lt;id>&member=&lt;ID>&name=&lt;name>. Remove asks first (ConfirmDialog note)
- **ui-next**: EmptyState | the department has nobody: "There are no members yet. Add the people who work in this department."; without the second sentence for a user who can't add. Search finds nobody: "No members match these filters"
- **ui-next**: TablePaginationControl | only when there are more than 25 members: "Rows per page" 25, 50 or 100 on the left, "1–25 of 63" and the page buttons on the right; kept in the address
- **phone**: below 1024px every row is a card and the sort headers are gone (A to Z by name unless the address says otherwise). Tablet: the name, then ID, Role, Membership and Calendar sync side by side, label above value. Phone: the name, ID as label and value on one line, Role with its warnings under its label, then Membership and Calendar sync as label and value. The menu button stays top right

### There are no departments you can open yet

- **ui-next**: EmptyState
- **state**: State "No departments": there are no departments this user may open; the button and the toolbar are hidden. "There are no departments you can open yet". If the institution has no departments at all and the user may add them: "No department has been added yet", with an AnchorButton variant="link" "Open Departments" under it

### Members

- **ui-next**: DetailHeader | back link "Members" (AnchorButton variant="link", chevron left), title Text as="h1" "Original scheduling", then the member's name and the department
- **data**: the member and department from the address; their link, locations and schedules in that department. While they load, SkeletonLine cards. Couldn't load: ErrorState "Couldn't load this member's scheduling settings"
- **action**: the link goes back to the member list with the same department, search and page
- **rule**: only while the institution uses the original appointment screens. Nothing here changes the new Scheduling

### Scheduling link

- **ui-next**: Card
- **data**: the advisor's own scheduling link in the chosen department

### No scheduling link is set up.

- **phone**: the link takes the full width, the two buttons share the row under it
- **state**: no link yet (State "Original scheduling, empty"): the text and a Button variant="outline" "Create scheduling link", which makes one at once; toast variant="success" "Scheduling link created". A user who may not create one sees only "You don't have permission to create a scheduling link."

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
- **rule**: only the advisor's own locations have the menu; the department's are changed in Original Appointment Screens (OPEN QUESTIONS 5)
- **state**: no locations: EmptyState "No locations" (State "Original scheduling, empty")
- **phone**: below 1024px each location is a card: the location on top with its menu on the right, then way of meeting and default as label and value; without a default that line is left out

### Schedule

- **ui-next**: Card
- **data**: the advisor's schedules in the chosen department; the current one is shown first

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: opens the schedule form with the schedule shown below

### More

- **ui-next**: DropdownMenu | Button variant="outline", size="sm", "More"
- **action**: "Duplicate schedule" opens the schedule form as a new schedule with these hours. "Copy to another department" opens the same form with a department to choose first (State "Copy schedule"). "Delete schedule" opens the ConfirmDialog

### Add schedule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the schedule form for a new schedule: today as the start, Monday to Friday 8:00 AM to 5:00 PM, the default locations

### No schedules

- **state**: no schedules in this department: EmptyState "No schedules"; Edit, More and everything below are left out (State "Original scheduling, empty")

### Schedule shown

- **ui-next**: SelectField | label "Schedule shown"; each option has its name and a Badge: "Current" tone="success", "Past" tone="neutral", "Future" tone="primary"; with search in the list; nothing found: "No schedules match your search"
- **action**: shows that schedule below. Nothing is saved
- **phone**: full width; the dates and time zone go under it

### Dates

- **ui-next**: DefinitionList

### Show locations

- **ui-next**: Button | variant="link", "Show locations" / "Hide locations"
- **action**: shows or hides the list of the places this schedule uses. Nothing is saved

### In person: Hall B, Room 329

- **state**: after "Show locations"
- **ui-next**: DefinitionList | way of meeting and the place; a virtual link opens in a new tab

### Add member

- **ui-next**: Table | "Day", "Appointment hours", "Locations" (ways of meeting), "Meeting types" (how many), "Max appointments" (a number or "Unlimited"); not sortable
- **phone**: below 1024px each day is a card with its hours and the rest as label and value

### Add member

- **ui-next**: Sheet | side panel from the right; title Text as="h2": "Add member" or "Edit &lt;name>"; Cancel and Save at the bottom
- **state**: after "Add member" (empty) or Edit in a row's menu (filled, without the Person field)
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes, as on the live page (OPEN QUESTIONS 1)
- **phone**: the panel covers the whole width; the two buttons share the row

### A member's role grants their permissions in this department.

- **phone**: this line stands at the top of the form and scrolls with it, so the bar holds only the title

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Person

- **ui-next**: Alert | tone="danger"
- **state**: after a failed save. State "Error saving": "These settings couldn't be saved. Please try again." State "Changed by someone else": "Someone else changed this member while you were editing. Close it and open it again." No permission: "You don't have permission to change these settings." If the server names a field, its message goes under that field instead

### Person

- **ui-next**: Field + SelectField | label "Person", required, placeholder "Search by ID or name", with search inside the list
- **data**: the server searches as the user types; each result is "&lt;name> (&lt;ID>)". Before typing: "Type a name or ID"; nothing found: "No matches"
- **rule**: nobody chosen: "Select the person to add." Already a member, or another message from the server: shown under this field
- **state**: only in "Add member"; the person can't be changed later

### Role

- **ui-next**: Field + SelectField | label "Role", placeholder "Select a role"
- **data**: the institution's ARM roles, each "&lt;role ID>: &lt;role name>", or only the ID if it has no name. For a guest the list starts with "No role"
- **rule**: required for a member: "Select a role. A member's role is what grants their permissions here." Not required for a guest, and the red * goes away

### Department member

- **ui-next**: SwitchRow | "Department member", on for a new person; help "Turn this off to make them a guest: left out of this department's pickers. Their role, if any, still grants its permissions."
- **action**: turning it off makes Role optional (State "Edit guest")

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel without saving

### Save

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Then saves the member. Worked: the panel closes, the row appears in its place in the sorted list or changes, toast variant="success" "&lt;Name> added" or "&lt;Name> saved". Failed: the panel stays open with the entries and shows the Alert at its top

### Cancel

- **ui-next**: ConfirmDialog | "Cancel" (variant="outline") and the action (variant="danger")
- **state**: after Remove in a row's menu
- **data**: texts: title "Remove &lt;name>?"; text "They leave &lt;department> and lose the permissions their role gives them there. You can add them again later."; button "Remove"
- **action**: Cancel changes nothing. The red button does it: the row goes away, toast variant="success" "&lt;Name> removed from &lt;department>". Failed: the window closes, nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Add location

- **ui-next**: Sheet | title "Add location" or "Edit location"
- **state**: State "Add location"
- **rule**: closing it with changes asks first, as when leaving the page: ConfirmDialog "Leave without saving?", "Keep editing" / "Leave"
- **phone**: the panel is full width

### Way of meeting

- **ui-next**: SelectField in Field | label "Way of meeting" (live: "Meeting Mode"), required; In person, Phone, Virtual
- **action**: changes the hint of the next field and whether "Make this the default" can be used

### Location

- **ui-next**: TextInput in Field | label "Location", required; hint by way of meeting: "For example, 123 Example St." / "For example, 123-456-7890" / "For example, https://zoom.us/myzoomroom"
- **rule**: required. Error by way of meeting: "Enter an address or room." / "Enter a phone number." / "Enter a meeting link." (shown after Save location)

### Make this the default

- **ui-next**: SwitchRow | "Make this the default"
- **rule**: disabled when this way of meeting already has a default; then the Alert under it says why (state shown when that way of meeting has one)

### This way of meeting already has a default location.

- **ui-next**: Alert | tone="info"

### Save location

- **ui-next**: Button | variant="primary"
- **action**: checks the fields, then saves the location. Worked: the form closes, the list shows it, toast variant="success" "Location saved". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Edit schedule

- **ui-next**: Sheet | title "Add schedule", "Edit schedule" or "Copy schedule to another department", wider than the location form
- **state**: States "Edit schedule", "Schedule errors" and "Copy schedule"
- **phone**: the panel is full width; fields one per row; the day tabs scroll sideways

### Copy to department

- **ui-next**: SelectField in Field | label "Copy to department", required, placeholder "Choose a department", with search; only when copying
- **data**: the member's other departments
- **rule**: error "Choose a department." After choosing, places and meeting types that department doesn't have are taken out, and an Alert tone="warning" names them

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
- **state**: a day off: EmptyState "Unavailable"
- **action**: all of these only change the form; saved with "Save schedule"

### Save schedule

- **ui-next**: Button | variant="primary"
- **rule**: when editing, disabled until something changes
- **action**: checks the fields, then saves this schedule only. An error on another day opens that day. Worked: the form closes, the table shows it, toast variant="success" "Schedule saved", when copying "Schedule copied to &lt;department>". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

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
