# Advisor Availability · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Availability windows | Settings › Advisor Availability | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=default)
- [Advisors as rows](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=rows)
- [Many advisors](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=many)
- [Empty day](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=empty)
- [No filter results](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=no-results)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=error-loading)
- [Add window](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=add)
- [Missing answers](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=missing)
- [Edit window](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=edit)
- [Blocked time](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=blocked)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=unsaved)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=error-saving)
- [Open drop-in hours](https://hp-design-brown.vercel.app/designs/advisor-settings-advisor-availability.html#state=dropin)

## Page

Settings — Advisor Availability

## For

staff who manage scheduling for a department (which permission exactly: OPEN QUESTIONS 2)

## Purpose

Shows one day of every advisor's availability side by side, and lets staff add or change the recurring windows it comes from.

## Looks like

the calendar, filters and forms of the live page, placed in the settings pages' frame (OPEN QUESTIONS 1).

## URL

the live address is /arm/ui/scheduling/admin/availability-windows and keeps departmentId, view (day) and date. The filters are not in it.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page; which field fills what is read from the names, not from the responses)
- Recurring windows: GET /scheduling/availability-windows. What they come to on the chosen day: most likely GET /scheduling/availability-windows/projections.
- Advisors: GET /scheduling/lookups/organizers.
- Services and their lengths: GET /scheduling/services. Locations of the department: GET /scheduling/lookups/locations.
- Also called there, use not known: /scheduling/meeting-types, /scheduling/activity-codes, /scheduling/admin/migration/state.

## Actions

choose a department; go to the day before or after, or today; filter by service, mode and kind; change how the calendar is drawn; hide or show advisors without availability; add a window; open a window and change it; open a shared drop-in queue; open the Page guide.

## Items

- Window block: the services it covers (the first one, then "+ 3 more"), its time, its mode, and Badge "Drop-ins" when it also takes drop-ins. Coloured by mode: in-person green, virtual blue, phone violet. Always with the mode in words too, never colour alone. Pressing it opens the "Edit availability" Sheet.
- Blocked time: grey stripes, "Blocked" and the time. Pressing it opens the same Sheet with type "Blocked".
- Out of office: amber stripes, "Out of office" and the time. Not a window, so it can't be opened here (OPEN QUESTIONS 6).
- Blocks at the same time in one advisor's day are drawn side by side, never on top of each other.
- Required choice in a form: InlineAlert under it, "Choose …"; required date or time: "Enter …". The texts are in the notes of each field.

## Open questions

1. The live page is not a settings page: it is the Availability tab of "Scheduling Admin", with its own header (Migration, My Schedule) and tabs (Appointments, Availability, Open Sessions, Settings, Exports: MIS-SS, VAR). The settings menu leads out of Settings to it. Should it move into the settings frame, as drawn here, or stay there and the menu say so? If it moves, where do the other tabs go?
2. Who can open this page and change windows: department staff, or only institution admins?
3. The live form has no way to delete a window; only "Effective until" ends it. Is that on purpose?
4. Type "Blocked" was not chosen on the live system. Here it hides services, ways to meet and the daily limit, because the live form asks for those only on "working windows".
5. A window that offers several ways to meet: is it drawn as one block per mode, as drawn here, or as one block?
6. Out of office and Blocked are in the live colour key, but no advisor had any that day: their look and what opens them are proposed. Does Out of office come from My Settings?
7. On a closure date the live calendar is simply empty, like a weekend. Should it say that the institution is closed?
8. Pressing or dragging on an empty time was not tried on the live system. Does it start a new window?
9. What does "Advising 2026" after the advisor's name in the live edit form mean? It is left out here.
10. After "Open queue", where do staff see or close the open queue? It wasn't opened on the live system.
11. Are the Display choices kept for the next visit? And what do the "Availability" layer and turning it off help with, when it is the only layer?
12. What the live API answers when a save fails or windows overlap.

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

### Advisor Availability

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved. It replaces the help line with "Got it" on the live page

### Department

- **ui-next**: SelectField | label "Department" to the left of the field
- **data**: the departments this user can choose
- **action**: loads that department's advisors and windows for the same day; the calendar shows SkeletonLine meanwhile. Kept in the page address. Clears the service filter, because services belong to a department
- **phone**: the label goes above the field, full width

### Open drop-in hours

- **phone**: under the department, one under the other, full width

### Open drop-in hours

- **ui-next**: Button | variant="outline"
- **action**: opens the Sheet "Open drop-in hours". Nothing is open yet

### Add availability

- **ui-next**: Button | variant="primary", plus icon
- **action**: opens the Sheet "Add availability". Nothing is saved yet

### Today

- **ui-next**: Card
- **data**: the advisors of the department and their windows on the chosen day

### Today

- **ui-next**: Toolbar | IconButton previous, Button "Today", IconButton next, then the day as Text as="h2" and the time zone
- **ui-next**: IconButton | variant="ghost", size="sm", icons chevron left and right, aria-label "Previous day" / "Next day"
- **action**: previous, next and Today load that day. The day is kept in the page address
- **rule**: opens on today unless the address names a day
- **phone**: the time zone goes under the day

### Display

- **ui-next**: Popover | opened by Button variant="outline", size="sm", tune icon, "Display"
- **action**: every choice works at once and changes only how the calendar is drawn. Whether it is kept for the next visit is OPEN QUESTIONS 11
- **phone**: hidden, because phones show a list instead of the calendar

### Show

- **ui-next**: CheckboxGroup | label "Show": Availability, All hours of the day
- **rule**: "All hours of the day" off: 7 AM to 8 PM; on: 24 hours

### Layout

- **ui-next**: RadioGroupField | label "Layout"

### Time lines every

- **ui-next**: RadioGroupField | label "Time lines every"

### All services

- **ui-next**: MultiSelectCombobox | "All services", with a search field and "Select all" in the list; closed it shows the service's name, or "3 services"
- **data**: the department's services
- **action**: shows only windows that cover at least one chosen service, at once
- **rule**: no visible label on purpose, because "All services" names what it filters; accessible label "Services". Nothing found in the list: "No services found"
- **phone**: the three filters go under each other, full width

### All modes

- **ui-next**: SelectField | "All modes", In-person, Phone, Virtual
- **action**: shows only windows of that mode, at once
- **rule**: no visible label on purpose; accessible label "Mode"

### Appointments and drop-ins

- **ui-next**: SelectField | "Appointments and drop-ins", "Appointments only", "Drop-ins only"
- **action**: shows only windows that take them, at once
- **rule**: no visible label on purpose; accessible label "Kind of availability". Out of office and blocked time always stay

### Hide advisors with no availability this day

- **ui-next**: CheckboxRow
- **action**: shows or hides advisors who have nothing on the chosen day, at once
- **rule**: on at every visit. With it on, advisors whose windows are all filtered out are hidden too

### In-person

- **ui-next**: none | needs a new component: colour key — a small square and a word for each kind of block
- **rule**: the live key also has a dot for "Handles drop-ins"; here the Badge "Drop-ins" on the block says it in words
- **phone**: hidden; the list says every mode in words

### Add availability

- **ui-next**: DayCalendar | one column per advisor, time down the side; or, after Display, one row per advisor with time across the top
- **data**: see ITEMS in the page note
- **action**: pressing a window opens the Sheet "Edit availability" for that window
- **rule**: advisors in alphabetical order. A column gets wider when the advisor has windows side by side, so their text stays readable; the calendar scrolls sideways and down inside the card, with the advisor names and the times always in view. It opens scrolled to the first hour in use
- **phone**: below 768px a list instead: each advisor's name, then one row per window in time order with a coloured line, the time, the mode, the services and a chevron; pressing a row opens the same Sheet
- **state**: Loading: SkeletonLine rows, no spinner. Empty: EmptyState "No availability on &lt;day>" when no advisor has any and advisors without it are hidden. No filter results: EmptyState "No availability found". Error loading: ErrorState title "Couldn't load availability", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the day again

### Add availability

- **ui-next**: Sheet | title "Add availability" or "Edit availability"; when editing, the advisor, days and time under it; a close IconButton (variant="ghost", icon close, aria-label "Close")
- **state**: after "Add availability", or pressing a window
- **rule**: closing it any way with changes asks first: ConfirmDialog "Discard your changes?"
- **phone**: full screen; the buttons share the full width

### Changes apply to future availability only. Appointments and drop-ins that are al

- **ui-next**: Alert | tone="info"
- **state**: only when editing

### Advisor

- **ui-next**: SelectField | label "Advisor", required
- **data**: the advisors of the chosen department
- **state**: only when adding; the advisor of a window can't be changed afterwards
- **rule**: required: "Choose an advisor."

### Schedule

- **ui-next**: Text | as="h3" with one line of help

### Type

- **ui-next**: SelectField | label "Type": Appointments, Drop-ins, Appointments and drop-ins, Blocked (vacation, meetings, prep)
- **action**: "Blocked" hides Coverage (State "Blocked time"; OPEN QUESTIONS 4)

### Effective from

- **ui-next**: DateField | label "Effective from", required, today at first
- **rule**: required: "Enter a start date."

### Effective until

- **ui-next**: DateField | label "Effective until", optional
- **rule**: empty means it goes on with no end. Before the start date: "This must be after the start date."

### Days

- **ui-next**: ChipSelect | label "Days", required, several can be chosen: Sun to Sat
- **rule**: at least one: "Choose at least one day."

### Repeats

- **ui-next**: SelectField | label "Repeats": Every week, Every other week, Every 3 weeks, Every 4 weeks

### Start time

- **phone**: start and end side by side, the time zone under them

### Start time

- **ui-next**: TimePicker | labels "Start time" and "End time", both required; 8:00 AM and 5:00 PM at first
- **rule**: required: "Enter a start time." / "Enter an end time." End not after start: "This must be after the start time."

### Time zone

- **ui-next**: SelectField | label "Time zone": Pacific, Mountain, Central, Eastern, Alaska, Hawaii, UTC
- **rule**: starts with the institution's time zone

### Coverage

- **state**: every type except "Blocked"

### Services

- **ui-next**: CheckboxGroup | label "Services"; each row a CheckboxRow with the service and its length
- **ui-next**: NumberField | "Max a day" at the end of a row, only while that service is checked; placeholder "No limit"
- **data**: the department's services and their lengths
- **rule**: at least one: "Choose at least one service." CheckboxGroup has no required mark, so the red star is drawn next to the label. "Max a day" is optional, a whole number from 1; empty means no limit

### Ways to meet

- **ui-next**: CheckboxGroup | label "Ways to meet": In-person, Phone, Virtual; next to each a SelectField with the department's locations of that mode, "Department default" at first
- **rule**: at least one: "Choose at least one way to meet." A location can be chosen only while its mode is checked. "Department default" uses the default set in Locations and Closures

### Most appointments a day

- **ui-next**: NumberField | label "Most appointments a day", optional, placeholder "No limit"
- **rule**: a whole number from 1; empty means no limit

### No changes to save yet.

- **ui-next**: Text | small, "No changes to save yet."
- **state**: only when editing, until something changes; Save is disabled meanwhile, as on the live page

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the Sheet; with changes it asks first

### Add availability

- **ui-next**: Button | variant="primary"; "Add availability" or "Save availability"
- **action**: saves the window. Worked: the Sheet closes, the calendar shows it, toast variant="success" "Availability added" or "Availability saved". Failed: the Sheet stays with everything entered, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")
- **rule**: when adding it is always enabled; pressing it with something missing shows an error under each field that needs an answer (State "Missing answers") and goes to the first one

### Open drop-in hours

- **ui-next**: Sheet | title "Open drop-in hours", the department under it, a close IconButton
- **state**: after "Open drop-in hours"
- **phone**: full screen

### Services

- **ui-next**: MultiSelectCombobox | label "Services", required, placeholder "Choose drop-in services"
- **data**: the department's services that take drop-ins
- **rule**: at least one: "Choose at least one service."

### Open for

- **ui-next**: SelectField | label "Open for": 1 hour, 2 hours (chosen at first), 4 hours

### Ways to meet

- **ui-next**: CheckboxGroup | label "Ways to meet", hint; In-person (chosen at first), Phone, Virtual. Under each chosen one a SelectField "Where" with the department's locations of that mode, the default first
- **rule**: at least one: "Choose at least one way to meet." "Where" shows only while its mode is checked

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the Sheet; nothing is opened

### Open queue

- **ui-next**: Button | variant="primary"
- **action**: opens the queue at once; students can join it. Worked: the Sheet closes, toast variant="success" "Drop-in queue open until &lt;time>". Failed: the Sheet stays as it was, toast variant="destructive" "Couldn't open the queue. Try again."

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", buttons "Keep editing" and "Discard changes" (variant="danger")
- **state**: closing the availability Sheet with changes (State "Unsaved")
- **action**: "Discard changes" closes the Sheet and saves nothing

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
