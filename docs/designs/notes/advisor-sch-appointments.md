# My appointments · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| My appointments | Scheduling › Appointments | Advisor > Scheduling |

## States to look at

- [Upcoming](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=default)
- [Past](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=past)
- [Completed](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=completed)
- [No-show](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=no-show)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=cancelled)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=many)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=no-results)
- [Details panel](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=details)
- [Details, completed](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=details-done)
- [Change location](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=move)
- [Change location, ready](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=move-ready)
- [Change location, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=move-errors)
- [Change location, no matches](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=move-none)
- [Change location, result](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=move-done)
- [Add student](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=add-student)
- [Add student, group full](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=add-student-full)
- [Reschedule](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=reschedule)
- [Undo complete](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=undo)
- [Cancel](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=cancel)
- [Cancel, series](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=cancel-series)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=delete)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-appointments.html#state=error-saving)

## Page

Scheduling (staff), Appointments

## For

advisors

## Purpose

The advisor's own appointments by status, with everything they can do to one, and a way to move many to another location at once.

## Looks like

the live page (same five filters, period, campus, search, columns and row actions), laid out like the other HighPoint lists. The people are invented.

## URL

/arm/ui/scheduling/staff/appointments. The live address keeps nothing. Suggested: status, period, campus, search, sorting, page and rows per page, so that Back from an appointment returns to the same list.

## Known before load

the signed-in advisor and the institution.

## Seen live

all five filters, the period list, row menus of Past, Completed, No-show and Cancelled, the details panel for those four, Change location without any matching appointment, pagination. Not seen: upcoming rows (the account had none), so their menu, groups, series and online meetings come from the app's own texts. Nothing that saves was pressed.

## Data

- The list, one page at a time, with the total: /scheduling/appointments/api/as-organizer (seen on the live page)
- Campuses for the filter: /scheduling/lookups/location-campuses (seen)
- The details panel: /scheduling/appointments/api/sessions/&lt;id>, the student's /scheduling/appointments/api/students/&lt;student ID>/profile, and the reasons /scheduling/appointments/api/cancel-reasons (seen)
- What Change location matches and which appointments can move: OPEN QUESTIONS 1

## Actions

filter by status, period and campus; search; sort; change page; open an appointment's details and write its session outcome there; change one appointment from its row menu; move many to another location.

## Items

- Row: day, then time and length; Avatar, student and ID (a group: "+ 3 more"); service, and for an online meeting the link "Join meeting"; status Badge; View; More actions.
    Day: weekday, month, day; the year only when it is not this year.
    Status Badge: Upcoming violet; Checked in blue; In progress blue; Past amber (its time is over and nobody closed it); Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral".
- Row menu by status: Upcoming and Checked in: Mark started, Mark complete, Mark no-show, Reschedule, (group: Add student), Cancel, Delete. In progress: Mark complete, Mark no-show, Undo start. Past: Mark complete, Mark no-show, Reschedule, Delete. Completed: Edit summary, Undo complete. No-show: Mark complete, Undo no-show, Delete. Cancelled: Mark complete, Delete.
- Appointment in Change location: student, day and time, where it is now, and either "Can move" or the reason why not.

## Open questions

1. Where Change location gets its matches, its places to move to and the reasons an appointment can't move. The reasons drawn here ("Taken at that time", "Not used for this service") are examples.
2. Campus is always disabled on the test system. Assumed: no campuses are set up there. Hide the filter when there are fewer than two?
3. View opens a panel over the list, as on the live page, and "Open full page" goes to the same details on their own page. Are both needed?
4. How many appointments one "Change location" may move, and whether it can be undone.
5. Add student: is the student told, and do the same limits apply as when adding an appointment?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Popover | trigger Button variant="outline", bell icon, "Alerts"; title "When a student arrives", two CheckboxRow: "Play a sound", "Desktop notifications while this tab is in the background"
- **action**: each checkbox works at once, there is no Save. The second one makes the browser ask for permission first
- **rule**: when the browser blocks notifications, the second checkbox is off and disabled, with InlineAlert tone="error" under it: "Your browser blocks notifications from this site. Allow them in the browser's site settings."
- **phone**: icon only; the popover keeps 8px from the screen edge

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", plus icon, "Add appointment"
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### All time

- **ui-next**: Toolbar | status tabs on the left; period, campus, search and Change location on the right
- **rule**: from 1280px one row. From 768 to 1279px two rows: the tabs, then everything else, where the search field takes the width that is left. The order never changes
- **phone**: two rows at most, 768px and up unchanged: the tabs (they scroll sideways), then the search, a Button "Filters" and Change location as an icon. Date range and Campus go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Status

- **ui-next**: SegmentedTabs | Upcoming, Past, Completed, No-show, Cancelled
- **action**: loads that status from page 1. Upcoming sorts by the nearest first, the others by the latest first

### All time

- **ui-next**: SelectField | "All time", "This week", "This month"; "All time" at first
- **rule**: no visible label on purpose, the value says what it is; accessible label "Date range"
- **action**: filters at once, back to page 1

### All campuses

- **ui-next**: SelectField | "All campuses" and the campuses
- **rule**: no visible label on purpose; accessible label "Campus". Disabled when no campus is set up (OPEN QUESTIONS 2)

### Search appointments

- **ui-next**: SearchField | placeholder "Name, ID or service"
- **rule**: no visible label on purpose; accessible label "Search appointments". Searches inside the chosen status, after typing stops

### Change location

- **ui-next**: Button | variant="outline", size="base", pin icon, "Change location"
- **phone**: IconButton variant="outline", aria-label "Change location", with a Tooltip
- **action**: opens the Sheet "Change location"

### Loading appointments

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load your appointments

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load your appointments", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again with the same filters

### Appointments

- **ui-next**: Card
- **ui-next**: Table | columns When, Attendee, Service, Status, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | all four columns; the header text stays grey, only the arrow of the sorted column is darker
- **action**: first click sorts up, second down; goes back to page 1
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View &lt;student>, &lt;day>"
- **action**: opens the details panel over the list
- **ui-next**: AnchorButton | variant="link", "Join meeting", only for an online meeting that has a link: opens it in a new tab. No link: Text "Online meeting unavailable"
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon, aria-label "More actions for &lt;student>"; items by status in ITEMS; Cancel and Delete red, after a line
- **action**: Mark started, Undo start and Undo no-show work at once, with a toast variant="success": "&lt;student> is with you now", "The appointment is no longer in progress", "Appointment is no longer a no-show". The others open their own panel or question. A row whose status changed leaves the list of the old status
- **ui-next**: EmptyState | "No upcoming appointments" (by status: "No past appointments", "No completed appointments", "No no-shows", "No cancelled appointments"); with a search or filter "No appointments match your filters"
- **phone**: below 1024px every row is a card without sort headers: when, with the status top right, then the student and the service. Tablet: Attendee and Service side by side, label above value. Phone: the student without a label, Service as label and value on one line; View and the menu at the bottom

### &lt;div class="

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 47" and page buttons on the right
- **phone**: centred, the two parts wrap onto two lines

### Change location

- **ui-next**: Sheet | 560px. Top: Avatar, the student's name as Text as="h2", "ID 10051877", StatusBadge, IconButton close
- **state**: after View. The same details as the page sch-appointment.html, in one column: when, service, place, summary (completed), session outcome (from the start of the session, if the service has one), intake, student, booking, history. The notes for each part are on that page
- **ui-next**: Button | variant="outline", size="sm", "Save outcome"
- **action**: saves only the outcome, the panel stays open. Worked: toast variant="success" "Outcome saved", the Badge changes. Failed: the text stays, toast variant="destructive" "Couldn't save the outcome. Try again."
- **ui-next**: EmptyState | intake: the whole part is left out when the service has no intake form (live: a box saying so); a form without answers: "No answers yet"
- **ui-next**: AnchorButton | variant="link", "Open full page", next to the ID: a link to the appointment's own page
- **state**: while it loads SkeletonLine rows under the name; failed: ErrorState title "Couldn't load this appointment", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again
- **phone**: covers the whole screen

### Change location

- **ui-next**: Button | variant="primary" the next step: "Mark started" for Upcoming and Checked in, otherwise "Mark complete" (Completed: no primary, "Edit summary" variant="outline"); variant="outline" "Reschedule"; the rest in DropdownMenu "More actions"
- **action**: opens that panel or question in place of this one
- **rule**: what isn't possible in the status is not shown; the live page shows it disabled

### Change location

- **ui-next**: Sheet | 720px, title Text as="h2" "Change location", under it "Times and advisors stay the same. Students are told the new location. Advisors get an email unless they turned off rescheduling emails."
- **state**: after "Change location"
- **phone**: covers the whole screen; dates and times stay two in a row

### From

- **ui-next**: SelectField | label "Department", required: "Choose a department."
- **rule**: only shown to people who work in more than one department

### From

- **ui-next**: DateField | "From" (today) and "Through" (30 days later), both required: "Choose the first day.", "Choose the last day.", "The last day must be on or after the first."

### More filters

- **ui-next**: SelectField | label "Now at", "Any location (5)" and each location with its count

### More filters

- **ui-next**: CollapsiblePanel | "More filters (optional)", closed at first: TimePicker "Starting from" and "Starting before", CheckboxGroup "Services", hint "All services when none is ticked"

### No upcoming appointments match

- **ui-next**: EmptyState | "No upcoming appointments match"
- **state**: nothing matches the filters above; "Move to" and the list are hidden then

### Cancel

- **ui-next**: SelectField | label "Move to", required: "Choose the new location."; hint before a choice "5 appointments match. Choose where they move to, to see which can move."
- **action**: checks every matching appointment against that location and shows the list below; nothing is moved yet

### Cancel

- **ui-next**: Text | "4 of 5 can move", then the list: student, when, where now; tone="success" Badge "Can move" or tone="warning" Badge with the reason
- **ui-next**: SkeletonLine | while it checks

### Cancel

- **ui-next**: Alert | tone="success", title "4 appointments moved to Library 204", detail "The students have been told."; the ones that stayed are listed under it with the reason
- **state**: after Move, inside the same panel; the only button is then "Done"

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; nothing is moved

### Move

- **ui-next**: Button | variant="primary", "Move", after the check "Move 4 appointments"; "Moving…" and disabled while it saves
- **action**: moves the ones that can move and shows the result; the list behind refreshes. Failed: the panel stays, toast variant="destructive" "Couldn't move the appointments. Nothing has changed."
- **rule**: hidden when nothing matches

### Add a student

- **ui-next**: DialogWindow | title Text as="h2" "Add a student", under it "Transfer planning, today, 1:00 PM · 4 of 8 seats taken"
- **state**: "Add student" in the row menu of a group
- **ui-next**: none | needs a new component: searchable select — the same student search as on Add appointment (sch-add.html); label "Student", required: "Choose a student."
- **ui-next**: Alert | tone="warning", group full: "This meeting is full (8 of 8)", "You can still add the student."; the button then says "Add anyway". People who may not go over the limit see "You can't override this limit." and no button
- **action**: Add student: toast variant="success" "&lt;student> added to the meeting". Failed: the window stays, toast variant="destructive" "Couldn't add the student. Try again."
- **phone**: 16px from the screen edges

### Mark complete

- **ui-next**: Sheet | 720px, title Text as="h2" "Mark complete", or "Edit summary" for a completed appointment; under it "&lt;student> · &lt;service>"
- **state**: after "Mark complete", "Complete" or "Edit summary"
- **rule**: closing with changes asks first: "Discard your notes?"
- **phone**: covers the whole screen, fields under each other

### This appointment hasn't started yet.

- **ui-next**: Alert | tone="warning", only before the start time: "This appointment hasn't started yet", "Mark it complete only if it already took place."

### Actual start

- **ui-next**: DateTimeField | "Actual start" and "Actual end", both required, filled in from check-in and the booked time; hint "This records a 30-minute meeting."
- **rule**: "Choose the start.", "Choose the end.", "The end must be after the start." Not shown in "Edit summary"

### Notes

- **ui-next**: none | needs a new component: rich text editor — bold, italic, lists; label "Notes" (the same one as in ARM Admin, sched-appointment.html)
- **rule**: required only when the service asks for notes: "Write a few words about the meeting."

### Topics

- **ui-next**: SelectField | label "Outcome", optional; the outcomes set up for the service
- **rule**: hidden when the service has no outcomes

### Topics

- **ui-next**: CheckboxGroup | label "Topics", the service's topics
- **rule**: hidden when the service has none; when the service requires them: "Choose at least one topic."

### Files

- **ui-next**: none | needs a new component: file picker — label "Files", Button variant="outline", size="sm" "Add files", then each file with its name and an x, aria-label "Remove &lt;file>"
- **action**: opens the computer's file window. While a file uploads its row says "Uploading…"

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; nothing is saved

### Mark complete

- **ui-next**: Button | variant="primary", "Mark complete" or "Save summary"; "Saving…" and disabled while it saves
- **action**: checks the fields, saves the times and the summary, and sets the status to Completed. Worked: closes, toast variant="success" "Appointment marked complete" ("Summary saved"). Failed: the panel stays with the entries, toast variant="destructive" "Couldn't save. Your notes are still here."

### Reschedule appointment

- **ui-next**: Sheet | 560px, title Text as="h2" "Reschedule appointment", under it "&lt;student> · now &lt;day, time> with &lt;advisor>"
- **state**: after "Reschedule"
- **data**: open times for this service in the next 14 days. While loading: SkeletonLine rows. Failed: ErrorState title "Couldn't load the open times", message "The appointment has not changed.", onRetry: fetches them again. None: EmptyState "No open times for this service in the next 14 days", without the Reschedule button
- **ui-next**: ChipSelect | the days with open times: weekday, date, "9 times"; below it a second ChipSelect with the start times of that day
- **ui-next**: Text | after a time is chosen: "The student gets a calendar invite with the new time."
- **phone**: covers the whole screen; the days scroll sideways

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; the appointment stays as it was

### Reschedule

- **ui-next**: Button | variant="primary"; "Rescheduling…" and disabled while it saves
- **action**: moves the appointment. Worked: closes, toast variant="success" "Appointment moved to Thu, Dec 10, 10:30 AM". Failed: toast variant="destructive" "Couldn't reschedule. Choose another time."
- **rule**: no time chosen: InlineAlert tone="error" "Choose a time." under the times

### Part of the page

- **ui-next**: ConfirmDialog | one per question, always with a button that keeps things as they are on the left
- **state**: No-show: "Mark &lt;student> as a no-show?", "The student is told they missed the appointment, with the reason you give here.", TextArea "Reason", required: "Write a reason."; "Keep appointment" / "Mark no-show"
- **state**: Undo complete: the text below the title says what changes; "Keep as completed" / "Undo complete"
- **state**: Cancel: SelectField "Reason for cancelling", required: "Choose a reason."; "Keep appointment" / "Cancel appointment". One meeting of a series: first RadioGroupField "Cancel": "Only this meeting", "This and all remaining meetings"; the red button then says "Cancel meeting" or "Cancel series"
- **state**: Delete: SelectField "Reason for deleting", required: "Choose a reason."; "Keep appointment" / "Delete appointment"
- **data**: the reasons for Cancel and Delete are lists set up by the institution (/scheduling/appointments/api/cancel-reasons); the ones here are samples
- **action**: the right button does it and closes the window, with a toast variant="success": "Marked as a no-show", "Appointment is no longer complete", "Appointment cancelled", "Meeting cancelled", "Series cancelled", "Appointment deleted". Failed: the window stays, toast variant="destructive" "Couldn't save the change. Try again."
- **phone**: 16px from the screen edges; the two buttons share the row, or stack when they don't fit
