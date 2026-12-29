# Calendar · Department Appointments

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department calendar | Department Appointments › Calendar | ARM Admin > Department Appointments |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=default)
- [All days open](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=all-open)
- [Week picker](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=week-picker)
- [Advisors filter](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=advisor-filter)
- [All statuses](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=all-statuses)
- [Nothing matches](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=filtered)
- [No appointments](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=empty)
- [No advisors](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=no-advisors)
- [Many advisors](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-calendar.html#state=error-loading)

## Page

ARM Admin, Department Appointments, Calendar

## For

people who run a department's front desk or its advising team, and may see and book appointments for all its advisors

## Purpose

Shows one week of a department's appointments, advisor by advisor, on a timeline.

## Looks like

the current live page (same filters, statuses and timeline), drawn like the HighPoint design pages. Two things differ on purpose: hour labels stand on their hour line (live: in the middle of the hour), and the count of appointments next to a day is new, so a closed day still says something (OPEN QUESTIONS 2). Everyone here is invented.

## URL

/arm/ui/departments/&lt;department id>/calendar?startDate=…&endDate=…&status=[…] : the week and the statuses. Opening /arm/ui/departments goes straight to the department. Which other filters the address keeps was not checked.

## Known before load

the signed-in user, the institution chosen in Preferences, the week.

## Data 

(GraphQL, /arm/api/graphql; query names seen on the live page)
- Department name: DepartmentName. Departments this user may open: DepartmentListForLayout.
- Advisors in the filter and in the rows: DepartmentMembersWithActiveSchedulesOrAppointments. The list changes from week to week.
- Appointments of the week: DepartmentCalendarAppointments. Busy times: BusyTimes.

## Actions

change the week; filter by meeting type, mode, advisor and status; show or hide busy times; open or close days; open an appointment; add an appointment.

## Items

- Day row: weekday and date, count of appointments shown, a chevron. Today is marked.
- Advisor row (under an open day): the advisor's name, then their blocks. Sorted by first name, the same order every day. An advisor with nothing that day keeps an empty row.
- Appointment block: student name, as wide as it is long, coloured by status. Shorter than 45 minutes: the name on up to two lines. Longer: the name on one line and the start time under it. Cut with "…"; the accessible name gives everything: "&lt;student>, &lt;type>, &lt;start> to &lt;end>, &lt;mode>, &lt;status>".
- Busy block: "Busy" only, grey, not clickable. It comes from the advisor's own calendar and never says what it is.
- Statuses: Completed (green), Past = the time is over and there is no summary yet (amber), Upcoming (blue), Cancelled (grey), No show (red).

## Open questions

1. Several departments: this user has one, so the live page never showed how to switch. Is it a list before this page, items in the side menu, or a select next to the department name? Not designed here.
2. Is the count next to each day wanted? The live page does not have it.
3. Time zone: on the live page appointments stand at the institution's time (Pacific), but the red "now" line followed the computer's own clock. The mockup puts everything in the institution's time zone. Please confirm.
4. Two appointments of one advisor at the same time: here the row grows and they stack. Not seen live.
5. With no advisor ticked, does the live page show nobody or everybody? Here: nobody.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Department Appointments

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Calendar

- **ui-next**: Tabs | the pages of Department Appointments; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Academic Advising

- **ui-next**: Text | as="h2"
- **data**: the department's name

### Add appointment

- **ui-next**: AnchorButton | variant="primary", size="base", plus icon, "Add appointment"
- **action**: a link to /departments/&lt;id>/appointment/new with the week and returnTab=calendar in the address, so Back returns to the same week

### This week&lt;/bu

- **ui-next**: Toolbar | week on the left, three filters on the right
- **state**: with "Error loading" the week and the filters stay, so another week can be tried
- **phone**: the week takes the full width (no calendar icon, 16px chevron), the filters stack under it, full width

### Previous week

- **ui-next**: IconButton | variant="outline", size="base", aria-label "Previous week" / "Next week"
- **action**: moves one week, loads it and writes it to the address

### Week

- **ui-next**: DateField | shows the week as "Dec 6 – 12, 2026", calendar icon on the left; opens a Popover with a Calendar, the whole week marked and today outlined. Accessible label "Week"
- **rule**: no visible label on purpose, the value says what it is. A week over a month end reads "Nov 29 – Dec 5, 2026"
- **action**: choosing any day picks its week, Sunday to Saturday, and closes the calendar

### This week

- **ui-next**: Button | variant="outline", size="base", "This week"
- **action**: goes to the week of today and opens today
- **rule**: always active, as on the live page

### Show busy times

- **ui-next**: MultiSelectCombobox | "All meeting types"; search, "Select all" and "Clear all" in the list
- **data**: meeting types of the department (a sample: Change of Major, Education Plan, Outreach, Probation)
- **action**: filters at once, with every tick
- **rule**: nothing ticked means all. One ticked shows its name, more show "2 types". No visible label on purpose, the text names what it filters; the accessible label is "Meeting types"

### Show busy times

- **ui-next**: MultiSelectCombobox | "All meeting modes": In person, Phone, Virtual. Same rules, accessible label "Meeting modes"

### Show busy times

- **ui-next**: MultiSelectCombobox | "All advisors", accessible label "Available advisors"; each choice is "&lt;name> (&lt;ID>)"
- **rule**: here everybody is ticked at first; clearing a tick removes the advisor's rows. Nobody ticked shows "No advisors"

### Statuses

- **ui-next**: FilterChip | one per status, several can be on; a dot in the status colour, so the chips also explain the colours in the calendar
- **action**: shows or hides that status at once; kept in the address
- **rule**: at first Completed, Past and Upcoming are on
- **ui-next**: IconButton | variant="ghost", size="sm", undo icon, aria-label "Reset to the usual statuses"
- **action**: puts the three back on and the other two off
- **phone**: one row that scrolls sideways

### Show busy times

- **ui-next**: CheckboxRow | "Show busy times", ticked at first
- **action**: shows or hides the grey Busy blocks

### Loading appointments

- **state**: "Loading"; also while another week loads. The week and the filters can still be used
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load the calendar

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the calendar", message "Check your connection and try again.", onRetry: loads the week again. The live page adds "Copy details", which copies the error for support: keep it as a Button variant="outline"

### &lt;!-- ui-next: EmptyState | "No appointme

- **state**: "No advisors": nobody has open hours or appointments that week, or no advisor is ticked
- **ui-next**: EmptyState | "No advisors with hours or appointments this week"; when nobody is ticked: "No advisors chosen"

### Day

- **phone**: the days of the week as seven buttons, with weekday, date and count; today is chosen in this week, Sunday in another
- **ui-next**: ChipSelect | seven days, one chosen; shown only below 768px
- **action**: shows that day below

### Appointments by day and advisor

- **ui-next**: Card
- **ui-next**: none | needs a new component: a week timeline with one row per advisor. Rows are days that open into advisors, the columns are the 24 hours. The name column and the hour row stay in place while the rest scrolls. A half-hour block is 72px wide
- **rule**: opens scrolled so that 8 AM is the first hour; this week only, if it is earlier than 8 AM or later than 4 PM, so that the current time is in view
- **rule**: today is open at first and the other days closed. Which days are open is remembered on this computer, as on the live page
- **phone**: below 768px there is no timeline. The chosen day is a list: each advisor with their appointments and busy times in order, or "No appointments". Tablet keeps the timeline with narrower names and hours, scrolling sideways

### Timeline, scrolls sideways

- **state**: "No appointments" / "Nothing matches"; the timeline stays under it, so free time can still be seen
- **ui-next**: EmptyState | "No appointments this week", or with filters "No appointments match these filters"

### Timeline, scrolls sideways

- **ui-next**: IconButton | variant="ghost", size="sm": aria-label "Close all days" and "Open all days", in the top left corner
- **action**: closes or opens the seven days
- **ui-next**: CollapsiblePanel | a day row: the whole name cell opens or closes it; CountBadge with the number of appointments shown, hidden when 0
- **ui-next**: none | part of the new component: an appointment block, light fill and a 4px bar in the status colour (ITEMS); a cancelled name is struck through
- **action**: a block is a link to the appointment (/departments/&lt;id>/appointment/&lt;appointment id>). Busy blocks do nothing
- **rule**: the red line marks the current time through today's rows only and moves every minute; not shown in other weeks
