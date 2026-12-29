# Appointments calendar · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Appointments (department appointments) | Scheduling Admin › Appointments | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=default)
- [All statuses](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=statuses)
- [Advisors as rows](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=rows)
- [Many advisors](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=many)
- [Display options](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=display)
- [Busy block](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=event)
- [Change location](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=location)
- [Location, what moves](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=location-preview)
- [Location, errors](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=location-errors)
- [Location, result](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=location-done)
- [Empty day](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=empty)
- [No filter results](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=no-results)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=loading)
- [No departments](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=no-dept)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointments.html#state=error-saving)

## Page

ARM Admin — Scheduling Admin, Appointments

## For

scheduling administrators and front-desk staff who manage a department's appointments

## Purpose

Shows one day of a whole department, advisor by advisor, and is where staff add, open and move its appointments.

## Looks like

the current live page (same filters, options and actions), drawn like the advisor's own Scheduling calendar and the Advisor Availability page. All people are invented.

## URL

/arm/ui/scheduling/admin/appointments?departmentId=…&view=day&date=2026-12-09 — department and day. Not in the address: filters, Display options, "Hide advisors…"; the live page keeps those in this browser for the next visit. An open appointment is not in the address either.

## Known before load

the signed-in user, the institution chosen in Preferences, the departments this user may administer, and what they may do in each (book for others, reschedule, cancel, mark no-show, delete).

## Data 

(paths seen on the live page; what fills what is read from the names, OPEN QUESTIONS 1)
- Appointments of the department on the day: GET /scheduling/dept-appointments/by-department/&lt;id>.
- Busy time from the advisors' own calendars: …/&lt;id>/busy-times. Availability and drop-in visits: …/&lt;id>/availability (drop-ins: not confirmed).
- Advisors: GET /scheduling/lookups/organizers. Services: GET /scheduling/lookups/meeting-types. Department list and permissions: with the user's own scheduling record.
- The live page updates itself while it is open ("Live updates on" is announced to screen readers).

## Actions

choose a department; previous day, today, next day; filter by status, advisor and service; change how the calendar is drawn; hide or show advisors with no events; open an appointment; look at a busy block or drop-in visit; start an appointment from an open time; drag an appointment to a new time; add an appointment; change the location of an advisor's appointments; go to Migration or My schedule.

## Items

- Appointment block: student, time, service; when it is not Upcoming, its status in words too, never colour alone. A short block shows one line: "Name · service", or "Name · status". A group shows the first student and "+ 3 more".
    Colours: Upcoming violet; Completed green; Past amber (its time is over but nobody closed it); No-show red; Cancelled grey, struck through. Colours and words follow the advisor's own Scheduling page, not the live blue for Upcoming.
    The live block starts with the service's code ("EDUCAT · Silva"); here the student's full name comes first and the service is in words.
- Availability: a pale green background with "Available" and its time. Everything else is drawn on top of it.
- Drop-in visit: blue, "Drop-in" and its time. No student on it, as on the live page.
- Busy: grey stripes, "Busy" and its time, or "All day". It comes from the advisor's own calendar and never says what it is.
- Events at the same time are side by side, never on top of each other.

## Open questions

1. Which call fills availability and which fills drop-in visits.
2. A day without events is a blank grid on the live page. Here it says "Nothing scheduled on &lt;day>". Should a closure date say that the institution is closed?
3. A drop-in visit opens only its time on the live page. Should staff see the student and the queue here?
4. The date is plain text on the live page: staff reach a day far away one day at a time. Should it open a date picker?
5. Change location: the full list of reasons an appointment can't move, and what exactly the result says. The live window was closed before moving anything, so those words are drawn from the page's own code and may differ.
6. Change location works on the whole week, while the calendar shows one day. Is a week wanted, or the day on screen?
7. If no status is ticked, does the calendar show every status or no appointment? Here: every status.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling Admin

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Migration

- **ui-next**: AnchorButton | variant="ghost", size="base", "Migration"
- **action**: opens the scheduling migration tool (sched-migration.html)
- **rule**: seen on the live page by an administrator; who else sees it was not checked
- **phone**: icon only, same accessible name

### My schedule

- **ui-next**: AnchorButton | variant="ghost", size="base", "My schedule"
- **action**: opens the signed-in person's own Scheduling page (/arm/ui/scheduling/staff)
- **phone**: icon only, same accessible name

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Appointments

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Department

- **ui-next**: SelectField | label "Department" to the left of the field
- **data**: the departments this user may administer. The live page has no visible label; here it has one, because it decides everything below
- **action**: loads that department for the same day, kept in the address. Clears the advisor and service filters, because they belong to a department (proposed)
- **phone**: the label goes above the field, full width

### Change location

- **phone**: under the department, the two buttons share the row

### Change location

- **ui-next**: Button | variant="outline", size="base", "Change location"
- **action**: opens the DialogWindow "Change location" for the week of the day on screen. Nothing moves yet
- **rule**: shown only to people who may reschedule in this department

### Add appointment

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add appointment"
- **action**: opens the Sheet "New appointment", empty, over this page. In these mockups it is drawn in sched-appointment.html
- **rule**: shown only to people who may book for others in this department

### You have no departments to administer.

- **state**: "No departments", when the user administers none
- **ui-next**: Alert | tone="warning", title "You have no departments to administer", detail "Contact your institution administrator." It replaces the whole page under the tabs

### Today

- **ui-next**: Card

### Today

- **ui-next**: Toolbar | IconButton previous, Button "Today", IconButton next, then the day as Text as="h2" and the time zone
- **ui-next**: IconButton | variant="ghost", size="sm", icons chevron left and right, aria-label "Previous day" / "Next day"
- **ui-next**: Button | variant="outline", size="sm", "Today"
- **action**: loads that day; kept in the address. The filters stay
- **rule**: opens on today unless the address names a day. The new day is announced to screen readers
- **phone**: the time zone goes under the day

### Display

- **ui-next**: MultiSelectCombobox | three filters, each with a search field and "Select all" in the list. Closed: the one choice's name, "3 statuses", or "All …" when none or all are chosen
- **data**: Status: Completed, Past, Upcoming, Cancelled, No-show. Advisors: the department's advisors with their ID. Services: the department's services
- **action**: narrows the calendar at once; kept in this browser for the next visit
- **rule**: no visible label on purpose, because "All advisors" names what it filters; accessible labels "Status", "Advisors", "Services". First visit: Completed, Past and Upcoming are chosen. Status and service touch appointments only; availability, busy time and drop-ins stay. Nothing found in a list: "No statuses found", "No advisors found", "No services found"
- **phone**: one row under the day: a Button "Filters" and Display, half each. The three filters go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. 768 to 1279px: the filters and Display are the second line under the day

### Display

- **ui-next**: Popover | opened by Button variant="outline", size="base", tune icon, "Display"
- **state**: "Display options"
- **action**: every choice works at once, changes only how the calendar is drawn, and is kept in this browser for the next visit
- **phone**: only "Hide advisors with no events this day" is left in it, because phones show a list instead of the calendar

### Hide advisors with no events this day

- **ui-next**: CheckboxRow
- **action**: shows or hides advisors who have nothing on this day, at once; kept in this browser
- **rule**: on at the first visit. Busy time alone also counts as an event, as on the live page

### Show

- **ui-next**: CheckboxGroup | label "Show": Availability, Appointments, Busy time, All hours of the day
- **rule**: the first three are on at the first visit. "All hours of the day" off: 7 AM to 8 PM, starting earlier when an event does; on: 24 hours

### Layout

- **ui-next**: RadioGroupField | label "Layout": Advisors as columns (first visit), Advisors as rows

### Time lines every

- **ui-next**: RadioGroupField | label "Time lines every": 15, 30 (first visit) or 60 minutes
- **rule**: 15 minutes is disabled for Advisors as rows; if it was chosen, it changes to 30

### Upcoming

- **ui-next**: none | needs a new component: colour key — a small square and a word for each kind of block; the same one as on Advisor Availability
- **phone**: hidden; the list says every kind in words

### Change location

- **ui-next**: DayCalendar | one column per advisor with time down the side; or, after Display, one row per advisor with time across the top
- **data**: see ITEMS in the page note. A red line marks the time now, only on today; appointments are drawn over it
- **action**: an appointment opens its Sheet (sched-appointment.html). An open time — availability or an empty part of a column — opens the Sheet "New appointment" with that advisor, day and time filled in, rounded down to the half hour. With the keyboard, Enter on "Available" fills in its start time
- **action**: dragging an Upcoming or Past appointment to another time of the same advisor opens the Sheet "Reschedule appointment, confirm new time" (sched-appointment.html); nothing changes until it is confirmed. Dragging was not tried on the live system
- **rule**: advisors in alphabetical order. A column gets wider when events are side by side, so names stay readable. The calendar scrolls sideways and down inside the card; the advisor names and the times stay in view. Opening an empty time does nothing for people who may not book for others
- **phone**: below 768px a list instead: each advisor's name, then one row per event in time order with a coloured line, the time, the name, the service and the status, and a chevron. Rows open the same things. No dragging; Reschedule is in the appointment
- **state**: Loading: SkeletonLine rows, no spinner. Empty day: EmptyState "Nothing scheduled on &lt;day>", when every advisor is hidden because the day is empty. No filter results: EmptyState "No advisors match the filters". Error loading: ErrorState title "Couldn't load the calendar", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the day again

### Close

- **ui-next**: Popover | anchored to the block: Text "Busy" or "Drop-in", then the date and the time; IconButton close
- **state**: "Busy block", after pressing a busy block or a drop-in visit
- **data**: the block itself; there is nothing to do in it, as on the live page
- **phone**: the width of the screen less 16px on each side, under the row

### Change location

- **ui-next**: DialogWindow | title Text as="h2" "Change location", one line under it, Cancel and Move at the bottom
- **state**: after "Change location"
- **rule**: X, Cancel, Esc or a click outside closes it; nothing moves
- **phone**: 16px from the screen edges, fields under each other; it scrolls inside

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't move the appointments.

- **ui-next**: Alert | tone="danger", title "Couldn't move the appointments", detail "Your choices are still here. Try again."
- **state**: "Error saving"

### Students are told the new location. Advisors are emailed too, unless they turned

- **ui-next**: Alert | tone="info": who is told. The live page says it in the line under the title

### &lt;!-- action: narrows the appointments by their start time and ref

- **ui-next**: Text | the week, from the day on screen: "Week of Mon, Dec 7 – Sun, Dec 13, 2026. To change it, move the calendar to another week."

### Only these

- **ui-next**: SelectField | label "Advisor", required; "Choose an advisor"
- **data**: the department's advisors
- **action**: looks up the advisor's upcoming appointments that week and shows the fields below
- **rule**: required: "Choose an advisor."

### Only these

- **state**: from here on, only when the chosen advisor has upcoming appointments that week. Otherwise EmptyState "No upcoming appointments that week"

### Only these

- **ui-next**: SelectField | label "Move appointments at": "Any location (6 appointments)", then each location in use with its number

### Only these

- **ui-next**: SelectField | label "To", required; each location with its way to meet, as in "Student Center 214 (In person)"
- **data**: the department's locations, without the one in "Move appointments at"
- **action**: checks which appointments can move there and lists them below. Nothing moves yet. While checking: LoadingState label "Checking the appointments"
- **rule**: required: "Choose where they move to."

### Only these

- **ui-next**: Field + TimePicker | "Starting from" and "Starting before", both optional, under the Text "Only these"
- **action**: narrows the appointments by their start time and refreshes the list below
- **rule**: before must be after from: "This must be after the first time."

### Services

- **ui-next**: CheckboxGroup | label "Services", hint "All services when none is ticked."
- **rule**: shown only when these appointments have more than one service

### Cancel

- **ui-next**: Text | before "To" is chosen: "6 upcoming appointments match. Choose where they move to, to see which can move."
- **ui-next**: CheckboxGroup | after it: "Select all" with "3 of 4 selected", then the appointments under their day: start time, "service · student", "Now at &lt;location>". All are ticked at first
- **ui-next**: CheckboxGroup | "Recurring series", with one line of help; a series moves as a whole and is not ticked at first. Shown only when there is one
- **ui-next**: Text | "Can't move" with the number; each appointment with its day, time and the reason. No checkbox. Shown only when there is one
- **rule**: Move with nothing ticked: "Tick at least one appointment." under the list
- **phone**: the time goes above the service

### Cancel

- **ui-next**: Alert | tone="success", "3 appointments moved to &lt;location>"; and, when some could not be moved, Alert tone="warning" with each one and why
- **state**: "Location, result", in the same window after Move. Only "Done" is left at the bottom; it closes the window

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window; nothing moves

### Move

- **ui-next**: Button | variant="primary"; "Move", or "Move 3 appointments", "Move 3 appointments and 1 series"; "Moving…" and disabled while it works
- **action**: checks the fields; if one is missing shows its message and moves to it. Then moves the ticked ones and tells the students. Worked: the result in this window, and the calendar refreshes. Failed: the Alert at the top
- **rule**: always active; the live page keeps it disabled without saying what is missing
