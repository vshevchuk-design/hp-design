# Calendar · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Calendar | Scheduling › Calendar | Advisor > Scheduling |

## States to look at

- [Week](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=default)
- [Day](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=day)
- [Month](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=month)
- [Event open](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=event)
- [Busy time open](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=busy)
- [All hours and weekend](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=all-hours)
- [Display menu](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=display)
- [Alerts open](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=alerts)
- [New appointment](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=add)
- [New appointment, filled](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=add-filled)
- [New appointment, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=add-errors)
- [Many events](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=many)
- [Nothing this week](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=empty)
- [All kinds off](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=hidden)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-calendar.html#state=error-saving)

## Page

Advisor, Scheduling, Calendar

## For

advisors and other staff who take appointments

## Purpose

Shows the signed-in person's own appointments, workshops, drop-ins, open sessions and busy times by day, week or month.

## Looks like

the current live page (same kinds, views and options), drawn like the HighPoint design pages. Everyone and everything in it is invented. Three things differ on purpose: the colour key and the "Layers" of the Display menu are one row of FilterChips; on a phone there is no time grid but lists, because its blocks were too small to tap; the period opens a small calendar (live: text only).

## URL

/arm/ui/scheduling/staff/calendar?view=week&date=2026-12-09 : the view (day, week, month) and a date inside it. Without them: this week.

## Known before load

the signed-in user, the institution and its time zone, the view and the date.

## Data 

(paths seen on the live page)
- The person's own appointments, workshops, drop-ins and open sessions: /scheduling/api/my-sessions.
- Busy times from the connected calendar: /scheduling/api/external-busy.
- Whether titles of busy times are shown: /scheduling/api/me/calendar-sync (syncTitles).
- Services in the New appointment form: /scheduling/appointments/api/meeting-types. Which paths give the students, free times and locations was not checked (OPEN QUESTIONS 7).

## Actions

change the period and the view; show or hide a kind; show titles of busy times, all hours, weekends; open an event; add an appointment at a chosen time.

## Items

- Event block: title (the service or the event's name), time, then how and where: mode icon with the location, or "Group, 25 places" for more than one place. Colours: appointment blue, workshop magenta, drop-in teal, open session amber, busy grey stripes. The kind is also in its accessible name and in the details.
- Outcome: Completed = green check, No show = amber warning sign, on the block, with the word in the accessible name, in the details and in the phone list as Badge tone="success" / tone="warning".
- Busy time: "Busy", or the event's title when that option is on; all-day ones stand under the date.
- Details link: appointment "Open appointment", workshop "Open workshops", open session "Open session"; drop-ins and busy times have none, as live.
- Block height is its real length: an hour is 96px, so 15 minutes is 24px, the smallest target. Events at the same time stand side by side.

## Open questions

1. The live blocks name the service but not the student. Should an appointment show the student's name? It is the first thing an advisor looks for.
2. Are cancelled appointments in this calendar? None was seen, and the live colour key has no such status.
3. Workshops open the list of workshops on the live page, not the workshop itself. Can the link go to that workshop?
4. What the page says when no calendar is connected: live simply shows no busy times.
5. Mondays start the week on the live page, while the department calendar starts on Sundays. Which one is right?
6. Where the students, free times and locations of the form come from, and what the server says when the time was taken meanwhile.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Popover | trigger Button variant="outline", bell icon, "Alerts"; title "When a student arrives", two CheckboxRow: "Play a sound", "Desktop notifications while this tab is in the background"
- **action**: each checkbox works at once, there is no Save. The second one makes the browser ask for permission first
- **rule**: when the browser blocks notifications, the second checkbox is off and disabled, with InlineAlert tone="error" under it: "Your browser blocks notifications from this site. Allow them in the browser's site settings."
- **phone**: icon only; the popover keeps 8px from the screen edge

### Add appointment

- **ui-next**: AnchorButton | variant="primary", size="base", "Add appointment"; primary here because it is this page's main action
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Today

- **ui-next**: IconButton | variant="outline", size="base", chevrons, aria-label "Previous week" / "Next week" (day, month by the view)
- **action**: moves one day, week or month; the view and the date are written to the address

### Today

- **ui-next**: Button | variant="outline", size="base", "Today"
- **action**: goes to today in the same view

### Go to date

- **ui-next**: none | needs a new component: DateNavigator (hp-design has it): the period as Text as="h2" in a ghost button with a chevron, which opens a Popover with a Calendar. Until then: Button variant="ghost" + Popover + Calendar
- **action**: choosing a day goes to it, or to its week or month; live has only the text, without the calendar
- **phone**: the period comes first and the buttons go to the right end

### Pacific Time

- **ui-next**: Text | small, secondary
- **data**: the institution's time zone
- **phone**: hidden here, it stands under the calendar, also from 1024 to 1199px

### Day

- **ui-next**: SegmentedTabs | Day, Week, Month; accessible label "Calendar view"
- **action**: redraws the same date in that view; kept in the address
- **phone**: takes the free width of the second row; beside it one IconButton, aria-label "Filters", for what is shown and the display options, in a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Display

- **ui-next**: Button | variant="outline", size="base", eye icon, "Display"
- **ui-next**: Popover | three SwitchRows, each works at once
- **action**: "Titles of busy times" is saved to the person's calendar sync settings at once; failed: the switch goes back, toast variant="destructive" "Couldn't change this. Try again." "All hours" and "Weekends" are remembered on this computer only
- **rule**: all three are off at first. Off: 7 AM to 8 PM, Monday to Friday. The month always has weekends
- **phone**: icon only; "All hours" and "Weekends" are hidden, the list always has every hour and weekend days that have something

### Shown in the calendar

- **ui-next**: FilterChip | five: Appointments, Workshops, Drop-ins, Open sessions, Busy times; a dot in the kind's colour, so the row is also the colour key
- **action**: shows or hides that kind at once; remembered on this computer
- **rule**: all on at first
- **phone**: in the Filters Sheet, on as many lines as they need

### Day

- **ui-next**: ChipSelect | the seven days of the week, one chosen: weekday, date, number of events; only on a phone, only in the Day view
- **action**: shows that day

### Loading your calendar

- **state**: "Loading"; also while another period loads. The bar above can still be used
- **ui-next**: SkeletonLine | grey blocks in the shape of the calendar

### Couldn't load your calendar

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load your calendar", message "Check your connection and try again.", onRetry: loads the period again
- **rule**: when only the busy times fail, the calendar is shown with Alert tone="warning" above it: "Busy times from your connected calendar couldn't be loaded. Check it before you book."

### Calendar

- **ui-next**: Card

### &lt;!-- ui-next: Text | small, s

- **state**: "Nothing this week" / "All kinds off"; the calendar stays under it, so a free time can be chosen
- **ui-next**: EmptyState | "Nothing scheduled this week" (this day, this month); every chip off: "Everything is hidden. Turn a kind on above."

### Times are in Pacific Time

- **ui-next**: WeekSchedule | the Week view: days across, hours down; the day row and the hours stay in place while the rest scrolls
- **ui-next**: DayCalendar | the Day view: the same with one day
- **ui-next**: Calendar | the Month view: up to three events a day, more: two and "+2 more", which opens that day, like the day's number. If the library's Calendar can't hold events: needs a new component
- **rule**: opens at 8 AM; a red line marks the current time in today's column and moves every minute
- **action**: a block opens its details next to it. Pointing at an empty half hour shows "+ 1:00 PM"; pressing it opens New appointment with that date and time. Keyboard users have "Add appointment" in the TopBar
- **rule**: people who can't take appointments (appointmentsEnabled off) don't get the "+"
- **phone**: below 768px lists instead of the grid. Week: every day with its events in order, "Nothing scheduled" for an empty weekday. Day: the seven day buttons, then the list. Month: small days with up to three dots; choosing one shows its list under the month. Each row is at least 64px high: start and end, a colour line, title, place, outcome; a row with a page is a link to it, the others only show text. "Add appointment" under the chosen day opens the form for that day

### Times are in Pacific Time

- **ui-next**: Text | small, secondary: "Times are in Pacific Time"
- **state**: below 768px and from 1024 to 1199px, where the bar above has no room for the time zone

### New appointment

- **ui-next**: Popover | the details of one event: title Text as="h3", kind, date and time, mode and place, outcome Badge, close IconButton
- **ui-next**: AnchorButton | variant="outline", size="base": the link by kind (ITEMS)
- **phone**: not used, the list row has it all

### New appointment

- **ui-next**: Sheet | title Text as="h2" "New appointment", the chosen date and time under it
- **state**: after an empty time was pressed
- **action**: X, Cancel, Esc or a click outside closes it; with something filled in it asks first: ConfirmDialog "Discard this appointment?"
- **phone**: full screen, the two buttons share the width

### Couldn't add the appointment.

- **ui-next**: Alert | tone="danger", title "Couldn't add the appointment", detail "Your entries are still here. Try again." Time taken meanwhile: detail "This time was just booked. Choose another one."
- **state**: "Error saving"

### Advisor

- **ui-next**: LabelValue | "Advisor": always the signed-in person, can't be changed here

### Student

- **ui-next**: Field + SelectField | label "Student", required, placeholder "Find a student", search by name or ID in the list; each choice: name and ID
- **rule**: empty: "Choose a student." Nobody found: "No students match your search."

### Service

- **ui-next**: Field + SelectField | label "Service", required, placeholder "Choose a service"; each choice: name and length, search in the list
- **rule**: empty: "Choose a service." Changing it empties the time, the location, the topics and the reason

### Time

- **ui-next**: RadioGroupField | label "Time", required: free times of the next 14 days for this service, by day, drawn as ChipSelect; the last choice is "Another time"
- **state**: before a service is chosen: EmptyState "Choose a service to see free times"
- **rule**: the pressed time is chosen if it is free; otherwise "Another time" is chosen and filled with it. None free: "No free times in the next 14 days", and "Another time" stays. No time: "Choose a time."

### Date

- **ui-next**: Field + DateField "Date", Field + TimePicker "Start time", both required
- **ui-next**: InlineAlert | tone="status", amber: "This is outside your availability. Minimum notice, blocked times and conflicts are still checked."
- **state**: "Another time" is chosen
- **rule**: empty: "Enter a date." / "Enter a time."

### Location

- **state**: after a service is chosen

### Location

- **ui-next**: Field + SelectField | label "Location": groups "Free at this time" and "Other department locations"; the advisor's own room is chosen at first

### Topics

- **ui-next**: CheckboxGroup | label "Topics", optional
- **data**: the topics of the chosen service; hidden when it has none

### Reason

- **ui-next**: Field + SelectField | label "Reason", optional, "No reason" at first
- **data**: the reason codes set up for the service
- **rule**: hidden when the service has none

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the Sheet without saving

### Add appointment

- **ui-next**: Button | variant="primary", "Add appointment"; while saving it is disabled and says "Adding…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Worked: the Sheet closes, the appointment stands in the calendar, toast variant="success" "Appointment added". Failed: the Sheet stays with the entries and shows the Alert
- **rule**: always active; live keeps Save disabled without saying what is missing

### Discard this appointment?

- **ui-next**: ConfirmDialog | title "Discard this appointment?", text "What you entered will be lost.", buttons "Keep editing" and "Discard" (variant="danger")
- **state**: closing the form after something was entered
- **action**: "Discard" closes both and saves nothing
