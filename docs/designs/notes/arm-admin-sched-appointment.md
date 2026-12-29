# Add and view an appointment · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Add and view an appointment |  |

## States to look at

- [Upcoming](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=upcoming)
- [Past](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=past)
- [Completed](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=completed)
- [No-show](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=noshow)
- [Cancelled](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=cancelled)
- [Group](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=group)
- [Add](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add)
- [Add, from a time](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add-slot)
- [Add, filled](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add-filled)
- [Add, outside hours](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add-outside)
- [Add, errors](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add-errors)
- [Add, student limit](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=add-limit)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=error-saving)
- [Reschedule](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=reschedule)
- [Reschedule, time chosen](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=reschedule-pick)
- [Reschedule, no times](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=reschedule-none)
- [Dragged to a time](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=reschedule-drag)
- [Mark complete](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=complete)
- [Mark no-show](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=mark-noshow)
- [Undo complete](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=undo)
- [Cancel](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=cancel)
- [Cancel, series](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=cancel-series)
- [Delete](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=delete)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-appointment.html#state=error-loading)

## Page

ARM Admin — an appointment on the department calendar: open, add, reschedule, complete, cancel

## For

scheduling administrators and front-desk staff who manage a department's appointments

## Purpose

Shows one appointment with everything staff can do to it, and adds a new one for a student.

## Looks like

the current live windows (same fields, options and actions), drawn as the side panel of the advisor's own Scheduling page (advisor-scheduling.html). All people are invented.

## URL

none of its own. These are panels and windows over /arm/ui/scheduling/admin/appointments (sched-appointments.html), so the address stays the calendar's. The calendar behind them here is a simple copy, and the back arrow in the top bar exists only in this mockup.

## Known before load

the department, the day and the appointment pressed on the calendar; for a new one also the advisor and the time, when it starts from an open time; what this user may do in the department.

## Data 

(paths seen on the live page; what fills what is read from the names)
- The appointment: it comes with the calendar, GET /scheduling/dept-appointments/by-department/&lt;id>.
- Services: GET /scheduling/lookups/meeting-types. Advisors: GET /scheduling/lookups/organizers. Student search: GET /scheduling/lookups/students.
- Locations for the chosen advisor, service and time: GET /scheduling/appointments/api/on-behalf/candidate-locations.
- Is the online meeting ready: GET /scheduling/appointments/api/online-meeting-precheck.
- Open times for Reschedule: GET /scheduling/appointments/api/slots, the next 14 days.
- Saving: not seen, because nothing was saved.

## Actions

read an appointment; mark it complete with notes, or a no-show; undo either; reschedule it; cancel one meeting or a whole series; delete one entered by mistake; add or remove a student in a group; add an appointment for a student, also outside the advisor's posted hours and, where allowed, over a student limit.

## Items

- Which actions an appointment has. Live page: Upcoming: mark complete, mark no-show, reschedule, cancel, delete. Past (its time is over, nobody closed it): mark complete, mark no-show, reschedule, delete. Completed: undo complete, delete. Cancelled: mark complete, delete. From the page's code, not seen: No-show: undo no-show, delete. Group: also add a student, remove a student, edit the series, open the session.
- Each action also needs its own permission; one the user may not use is not shown. No action at all: the bottom of the panel is not shown.
- Appointment fields: student and ID, service, day and time, location and way to meet, advisor, reason, status. A topic or class shows only when the service asks for it.
- All times are Pacific Time, 12-hour.

## Open questions

1. Words and fields of these parts come from the page's code, because pressing them would change somebody's appointment: no-show, undo, cancel, series, delete, group, moving by dragging, the student limit. Please check them against the real windows.
2. The live Reschedule books a time the moment it is pressed, with the first advisor listed. Here staff choose the time, see and can change the advisor, and then press Reschedule. Is that all right?
3. Reschedule tells the student by calendar invite. Do Cancel and Add appointment also tell the student? The live windows don't say, so nothing is promised here.
4. A cancelled appointment, even a future one, can be marked complete on the live page. Is that on purpose?
5. An upcoming appointment can be marked complete or a no-show before it starts; only Mark complete warns about it. Should both wait until the start time?
6. The live form also opens for a day in the past. Is adding a past appointment wanted? If yes, should the form say so?
7. A student limit: which people may override it, and must they give a reason?
8. Which limits do the attached files have (type, size, number)?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling Admin

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling Admin

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Appointments"
- **action**: a link to Appointments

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

### Wed, Dec 9, 2026

- **ui-next**: Card | the calendar behind the panels, simplified; the real one is described in sched-appointments.html
- **action**: here too a block opens its appointment, and an open time opens the new appointment

### Add appointment

- **ui-next**: Button | variant="primary", plus icon, "Add appointment"
- **action**: opens the Sheet "New appointment", empty

### &lt;!-- action: Mark complete, Reschedule: open their Sheet in place of this one. N

- **ui-next**: Sheet | 560px. Top: Avatar with initials, the student's name as Text as="h2", "ID · 10051877", StatusBadge, IconButton close. A group: the service's name and "4 of 8 seats taken" instead of a person
- **state**: any appointment on the calendar. StatusBadge: Upcoming violet, Past amber, Completed green, No-show red, Cancelled grey
- **data**: the appointment from the calendar
- **rule**: X, Esc or a click outside closes it. The live page shows the same things in a small popover on the calendar; a side panel has room for the actions, and is what the advisor's own page uses
- **state**: Loading: SkeletonLine rows under the student's name, if the details come separately. Error loading: ErrorState title "Couldn't load this appointment", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again
- **phone**: the panel covers the whole screen

### &lt;!-- state: after "Add appoint

- **ui-next**: Alert | tone="warning", only on Past: "This appointment is over" and "Mark it complete, or a no-show if the student didn't come."
- **ui-next**: DefinitionList | with icons: day and time (length, Pacific Time), service, location and way to meet, advisor
- **rule**: way to meet: In person, Video or Phone, each with its icon
- **ui-next**: Text | "Reason", the student's reason with its code; Completed also "Notes"; No-show also "Reason given to the student" (proposed; the live popover doesn't show the last two)
- **ui-next**: PillList | group only: "Students", each with name and ID, and an IconButton x, aria-label "Remove &lt;name>"
- **action**: Remove opens ConfirmDialog "Remove &lt;name>?", "The meeting goes ahead for the others."

### New appointment

- **ui-next**: Button | variant="primary" "Mark complete"; variant="outline" "No-show" and "Reschedule"; Completed: "Undo complete"; No-show: "Undo no-show"; group: "Add student"
- **action**: Mark complete, Reschedule: open their Sheet in place of this one. No-show, Undo complete: ask first. Undo no-show: works at once, as on the live page; the badge changes to Past, toast "Appointment is no longer a no-show". Add student: opens the Sheet "New appointment" with this group's service, advisor, time and location fixed
- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "More actions": "Cancel appointment", "Delete appointment" with "For an appointment entered by mistake"; group also "Edit series", "Open session"
- **action**: Cancel and Delete ask first. Edit series and Open session: go to the session in Open Sessions (sched-open-sessions.html); where exactly they go was not seen
- **rule**: Cancel and Delete are kept away from the everyday buttons, because they look alike and Delete can't be undone
- **phone**: Mark complete takes its own row; the others share the next one. A single button shares the row with More actions

### New appointment

- **ui-next**: Sheet | 560px, title Text as="h2" "New appointment"; from an open time also "From the calendar: Wed, Dec 9, 1:00 PM"
- **state**: after "Add appointment", an open time on the calendar, or "Add student" in a group
- **rule**: closing with something typed asks first: "Discard this appointment?"
- **phone**: covers the whole screen; Date and Time stay side by side

### Posted hours

- **ui-next**: Alert | tone="danger", title "Couldn't add the appointment", detail by cause: "Your entries are still here. Try again." / "That time was just taken. Choose another." / "The advisor already has something at that time. Choose another."
- **ui-next**: Alert | tone="warning", student limit: "&lt;student> has reached the no-show limit" (also: cancellation limit, appointment limit, or "doesn't meet the scheduling policy"), then "Message shown to the student" when there is one, then Button variant="outline", size="sm" "Schedule anyway"
- **state**: "Error saving" and "Add, student limit", after pressing Add appointment
- **action**: Schedule anyway adds the appointment in spite of the limit
- **rule**: people who may not override see "You can't override this limit." and no button

### Posted hours

- **ui-next**: none | needs a new component: searchable select — a SelectField with a search field in its list. Used for "Student" and "Service"
- **data**: Student: found on the server by name or ID, shown as name and ID. Service: the department's services
- **action**: Service also loads its advisors, and shows the topics, reason or class if the service asks for them
- **rule**: both required: "Choose a student.", "Choose a service." No match: "No students found"

### Posted hours

- **ui-next**: SelectField | label "Advisor", required, two groups: "Offer this service" with "Next open Wed, Dec 9, 1:00 PM", and "Other advisors" with "No posted hours for this service"
- **rule**: needs a service: until then disabled, "Choose a service first". Required: "Choose an advisor."

### Posted hours

- **ui-next**: ChipSelect | "Posted hours", up to a few of the advisor's next open days. Shown once service and advisor are chosen; none: Text "No posted hours for this service. Choose any date and time."
- **action**: fills in Date and Time with the start of those hours

### Date

- **ui-next**: DateField | label "Date", required: "Choose a date."

### Time

- **ui-next**: TimePicker | label "Time", required: "Choose a time."
- **rule**: any time is allowed, also outside the posted hours. The server still checks other appointments, blocked time, time off and the shortest notice

### You can still add it. Other appointments and time off are checked when you save.

- **ui-next**: Alert | tone="warning": "Outside &lt;advisor>'s posted hours", "You can still add it. Other appointments and time off are checked when you save."
- **state**: "Add, outside hours"

### Topics

- **ui-next**: SelectField | label "Location", required, groups "Free at this time" and "Other department locations"; each with its way to meet, as in "Student Center 214 (In person)" and "advisor's room"
- **data**: depends on advisor, service, date and time; while it loads: "Loading locations…"
- **rule**: until those are chosen disabled: "Choose a service first", then "Choose a date and time first". Required: "Choose a location." None: "No location is free at this time"

### Topics

- **ui-next**: CheckboxGroup | label "Topics", optional; only when the service has topics
- **rule**: a service may also ask for a Reason (SelectField) or a Class (SelectField with the student's classes), each required or optional by its settings. Seen in the page's code only

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; asks first if something was typed

### Add appointment

- **ui-next**: Button | variant="primary", "Add appointment", in a group "Add student"; "Adding…" and disabled while it saves
- **action**: checks the fields; if one is missing shows its message and moves to it. Then adds the appointment. Worked: closes, the calendar refreshes, toast "Appointment added" (in a group "Student added"). Failed: the Alert at the top
- **rule**: always active; the live page keeps it disabled without saying what is missing

### Reschedule appointment

- **ui-next**: Sheet | 560px, title Text as="h2" "Reschedule appointment", under it "&lt;student> · now &lt;day, time> with &lt;advisor>"
- **state**: after "Reschedule", or after dragging an appointment on the calendar ("Dragged to a time": only the old time, the new time and who is told; no times to choose)
- **phone**: covers the whole screen; the days scroll sideways

### Cancel

- **ui-next**: SegmentedTabs | "Any time", "Morning", "Afternoon", "Evening"; a part of the day without open times is disabled
- **ui-next**: ChipSelect | days with open times in the next 14 days: weekday, date, "14 times"
- **ui-next**: ChipSelect | the start times of the chosen day
- **data**: open times for this service, of every advisor who offers it. While loading: SkeletonLine rows
- **action**: a time shows the fields "Advisor" and the way to meet below it; nothing is saved yet
- **ui-next**: SelectField | label "Advisor": those free at that time, each with the ways to meet; the present advisor is chosen when free, otherwise the first
- **ui-next**: Text | "The student gets a calendar invite with the new time."
- **state**: "Reschedule, no times": EmptyState "No open times for this service in the next 14 days". Times could not be loaded: ErrorState title "Couldn't load the open times", message "The appointment has not changed.", onRetry: fetches them again

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; the appointment stays as it was, and a dragged block goes back

### Reschedule

- **ui-next**: Button | variant="primary"; "Rescheduling…" and disabled while it saves
- **action**: moves the appointment. Worked: closes, the calendar refreshes, toast "Appointment moved to Thu, Dec 10, 10:30 AM". Failed: toast.error "Couldn't reschedule the appointment. Choose another time."
- **rule**: no time chosen: InlineAlert "Choose a time." under the times. Not shown when there are no open times

### Mark complete

- **ui-next**: Sheet | 720px, title Text as="h2" "Mark complete", under it "&lt;student> · &lt;service>"
- **state**: after "Mark complete"
- **rule**: closing with changes asks first: "Discard your notes?"
- **phone**: covers the whole screen, fields under each other

### This appointment hasn't started yet.

- **ui-next**: DefinitionList | two columns: ID, Academic program, Academic level, Phone, Email
- **data**: the student's record; the program is as it was when the appointment was booked, with "Unchanged since scheduling" or the present one

### This appointment hasn't started yet.

- **ui-next**: Alert | tone="warning", only before the start time: "This appointment hasn't started yet", "Mark it complete only if it already took place."

### Actual start

- **ui-next**: DateTimeField | "Actual start" and "Actual end", both required, filled in from the booked time; hint under them "This records a 30-minute meeting."
- **rule**: "Choose the start.", "Choose the end.", "The end must be after the start." They are kept as proof of attendance

### Notes

- **ui-next**: none | needs a new component: rich text editor — bold, italic, list, link; label "Notes", optional; "What did you discuss? What are the next steps?"
- **rule**: the student can read the notes once the appointment is complete (the live Undo window says so)

### Topics

- **ui-next**: CheckboxGroup | label "Topics", optional; the service's topics. A service may also have "Outcome" (SelectField); seen in the page's code only

### Files

- **ui-next**: none | needs a new component: file picker — label "Files", Button variant="outline", size="sm" "Add files", then each file with its name and an x, aria-label "Remove &lt;file>"
- **action**: opens the computer's file window; the files are sent with the notes. x takes a file off

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; nothing is saved

### Save notes

- **ui-next**: Button | variant="outline", "Save notes"
- **action**: keeps what is typed and leaves the status as it is. Worked: toast "Notes saved", the panel stays. Failed: toast.error "Couldn't save the notes. Try again."

### Mark complete

- **ui-next**: Button | variant="primary"; "Completing…" and disabled while it saves
- **action**: checks the times, then marks it complete. Worked: closes, the block turns green, toast "Appointment marked complete". Failed: toast.error "Couldn't mark it complete. Your notes are still here."

### Part of the page

- **ui-next**: ConfirmDialog | one per question, all with a button that keeps things as they are on the left
- **state**: No-show: "Mark &lt;student> as a no-show?", "The student is told they missed the appointment, with the reason you give here.", TextArea "Reason", required, up to 2000 characters: "Write a reason."; "Keep appointment" / "Mark no-show"
- **state**: Undo complete: what changes, that the notes are kept but hidden from the student, that the student is not told; "Keep as completed" / "Undo complete"
- **state**: Cancel: SelectField "Reason", required when the department has reasons: "Choose a reason."; "Keep appointment" / "Cancel appointment". One meeting of a series: first RadioGroupField "Cancel": "Only this meeting", "This and all remaining meetings"
- **state**: Delete: it goes from every list, calendar and report and can't be restored; SelectField "Reason", required; "Keep appointment" / "Delete appointment"
- **data**: the reasons for Cancel and Delete are lists set up by the institution; the ones here are samples
- **action**: the right button does it and closes both the window and the panel, with a toast: "Marked as a no-show", "Appointment is no longer complete", "Appointment cancelled", "Meeting cancelled", "Series cancelled", "Appointment deleted", "&lt;name> removed". Failed: toast.error "Couldn't save the change. Try again.", the window stays
- **phone**: 16px from the screen edges; the two buttons share the row or stack when they don't fit
