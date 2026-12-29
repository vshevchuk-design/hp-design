# Appointments · Department Appointments

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department appointment list | Department Appointments › Appointments | ARM Admin > Department Appointments |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=default)
- [All statuses](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=all-statuses)
- [Two selected](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=selected)
- [Cancel, dialog](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=cancel)
- [Cancel, no reason](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=cancel-error)
- [Cancel failed](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=cancelling-failed)
- [Date picker](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=date-picker)
- [Nothing matches](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=filtered)
- [No appointments](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=empty)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointments.html#state=error-loading)

## Page

ARM Admin, Department Appointments, Appointments (list)

## For

people who run a department's front desk or its advising team, and may see and cancel appointments for all its advisors

## Purpose

Lists a department's appointments between two dates, to find one or cancel several at once.

## Looks like

the current live page (same filters, dates, columns and action), drawn like the HighPoint design pages. The live "Actions" menu holds one item, "Cancel"; here that item is the button itself. Everyone here is invented.

## URL

/arm/ui/departments/&lt;department id>/appointments?startDate=…&endDate=…&status=[…] : the dates and the statuses. Whether the other filters, sorting and page are kept was not checked.

## Known before load

the signed-in user, the institution chosen in Preferences, the dates.

## Data 

(GraphQL, /arm/api/graphql; query names seen on the live page)
- Department name: DepartmentName. Departments this user may open: DepartmentListForLayout.
- Appointments, one page at a time: AppointmentsList.
- Department members in the filter: DepartmentMembersWithAppointments (members with appointments; the calendar's filter uses another list).
- Reasons in the cancel window: StaffCancellationReasons. They are edited in Settings, Codes and Reasons.

## Actions

change the dates; filter by status, meeting type, mode and department member; sort; change page and rows per page; open an appointment; add one; tick appointments and cancel them together.

## Items

- Appointment row: tick box; student (Avatar with photo or initials, name, ID); advisor (the same); date with the time under it, "9:00 AM PST (30 min)", in the institution's time zone; meeting type with the mode and its icon under it (In person, Phone, Virtual); status Badge, appearance="tint", size="sm"; View.
- Status: Completed tone="success"; Past amber (the time is over, no summary yet); Upcoming tone="primary"; Cancelled tone="neutral"; No show tone="danger".
- Tick box: Past, Upcoming and No show can be ticked. Completed and Cancelled can't, their box is disabled.
SEEN / NOT SEEN: the Cancel item was seen but never pressed, so its window is drawn from what a cancelled appointment shows (a reason) and from the reasons the page loads (OPEN QUESTIONS 1).

## Open questions

1. What the live cancel window asks (only a reason, or also a message?), whether it names the number of appointments, and whether students and advisors are told by email. The mockup asks for one reason for all and says nothing about emails.
2. Can a past appointment really be cancelled? The live page lets you tick it.
3. What the arrows next to the dates do when the dates are not one week. Here they move by as many days as are shown.
4. Several departments: how to switch. Not designed here; see the Calendar page.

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
- **action**: a link to /departments/&lt;id>/appointment/new with the dates and returnTab=appointments in the address, so Back returns here

### &lt;!-- ui-n

- **ui-next**: Toolbar | dates on the left, three filters on the right
- **phone**: dates on one row across the full width, without icons and without the year (kept when it is not this year), filters stacked under them

### Earlier

- **ui-next**: IconButton | variant="outline", size="base", aria-label "Earlier" / "Later"
- **action**: moves both dates back or forward and loads the list; kept in the address (OPEN QUESTIONS 3)

### From

- **ui-next**: DateField | two, accessible labels "From" and "To", shown as "Dec 6, 2026"; each opens its own Calendar
- **action**: picking a day loads the list
- **rule**: at first the current week, Sunday to Saturday. A From after To moves To to the same day, and the other way round. No visible labels on purpose

### This week

- **ui-next**: Button | variant="outline", size="base", "This week" (live: "Current")
- **action**: puts the current week back

### Clear

- **ui-next**: MultiSelectCombobox | "All meeting types", "All meeting modes", "All members"; search, "Select all" and "Clear all" in each list. Accessible labels "Meeting types", "Meeting modes", "Department members"; no visible labels on purpose, the text names what each one filters
- **action**: filters at once and goes back to page 1
- **rule**: nothing ticked means all. One ticked shows its name, more show "2 members"

### Statuses

- **ui-next**: FilterChip | one per status, several can be on
- **action**: filters at once; kept in the address
- **rule**: at first Completed, Past and Upcoming are on
- **ui-next**: IconButton | variant="ghost", size="sm", undo icon, aria-label "Reset to the usual statuses"
- **action**: puts the three back on and the other two off
- **phone**: one row that scrolls sideways

### Clear

- **ui-next**: Toolbar | "&lt;n> selected", Clear, "Cancel appointments"
- **state**: while at least one appointment is ticked; it stands above the table and pushes it down
- **rule**: changing the page, a filter or the dates clears the ticks
- **ui-next**: Button | variant="link", "Clear"
- **action**: clears the ticks
- **ui-next**: Button | variant="outline", size="base", red label, "Cancel appointment" for one, "Cancel appointments" for more
- **action**: opens the ConfirmDialog

### Loading appointments

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load appointments

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load appointments", message "Check your connection and try again.", onRetry: loads the list again; "Copy details" next to it as on the Calendar page

### Select all on this page

- **ui-next**: Card
- **ui-next**: Table | columns Student (live: Advisee), Advisor, Time, Type, Status, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | all five; Time first, latest first. The header text stays grey, only the arrow of the sorted column is darker
- **ui-next**: Checkbox | in the first column and in its header; accessible names "Select &lt;student>, &lt;date and time>" and "Select all on this page"
- **rule**: the header box ticks only what can be ticked on this page (ITEMS)
- **ui-next**: none | needs a new component: Avatar, a round photo or initials, 32px
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;student>, &lt;date and time>": a link to /departments/&lt;id>/appointment/&lt;appointment id>
- **ui-next**: EmptyState | "No appointments in these dates"; with filters "No appointments match these filters"
- **phone**: below 1024px each row is a card and the sort headers are gone; "Select all on this page" stands in a row above the cards. Tablet: student with the status top right, then Advisor, Time and Type side by side, label above value. Phone: the same three as label and value on one line each; View full width at the bottom

### Couldn't cancel the appointments.

- **ui-next**: TablePaginationControl | "Rows per page" on the left, "1–10 of 14" and page buttons on the right
- **rule**: the live page starts at 10 rows. Hidden while the list is empty, loading or failed
- **phone**: centred, the two parts wrap onto two lines

### Couldn't cancel the appointments.

- **ui-next**: DialogWindow | title Text as="h2" "Cancel 2 appointments?" ("Cancel this appointment?" for one)
- **state**: after "Cancel appointments"
- **action**: X, "Keep them", Esc or a click outside closes it; the ticks stay
- **phone**: 16px from the screen edges, the two buttons share the width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't cancel the appointments.

- **ui-next**: Alert | tone="danger", title "Couldn't cancel the appointments", detail "Nothing was cancelled. Try again."
- **state**: "Cancel failed"
- **rule**: if only some fail, the window closes, the failed ones stay ticked and the Alert shows above the table: title "Couldn't cancel 1 of 2 appointments", detail "It is still selected. Try again."

### Cancel reason

- **ui-next**: Text | as="p", what will be cancelled: up to 3 as "&lt;student>, &lt;date>, &lt;time>", then "and 4 more"

### Cancel reason

- **ui-next**: Field + SelectField | label "Cancel reason", required, placeholder "Choose a reason"
- **data**: the staff cancellation reasons in use
- **rule**: one reason for all. Empty: "Choose a reason."

### Part of the page

- **ui-next**: Button | variant="outline", "Keep them" ("Keep it" for one)

### Part of the page

- **ui-next**: Button | variant="danger", "Cancel 2 appointments" ("Cancel appointment" for one); while it works it is disabled and says "Cancelling…"
- **action**: cancels them with the reason. Worked: the window closes, ticks cleared, list loaded again, toast variant="success" "2 appointments cancelled" / "Appointment cancelled". Failed: the Alert above
