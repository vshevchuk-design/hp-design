# Today · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-today.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Today | Scheduling › Today | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=default)
- [Nothing today](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=nothing)
- [Busy day](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=busy)
- [Session left open](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=left-open)
- [Alerts](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=alerts)
- [Alerts, blocked](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=alerts-blocked)
- [Mark complete](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=complete)
- [Mark no-show](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=mark-noshow)
- [Cancel session](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=end-session)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-today.html#state=error-saving)

## Page

Scheduling (staff), Today

## For

advisors, on the day they are working

## Purpose

Shows who is with the advisor now, who is waiting and what is left today, and lets them act on it.

## Looks like

the live page's four blocks (in progress, drop-ins waiting, today's appointments, contracted hours) plus today's open sessions, in two columns: the person in the room and the day on the left, everything waiting on the right. The people are invented.

## URL

/arm/ui/scheduling/staff/today. Nothing else is kept in the address.

## Known before load

the signed-in advisor, the institution, and which parts of Scheduling are switched on.

## Seen live

the page with nothing on it (every block empty), the header, the Alerts popover, the live-updates hint. Not seen: any row. The columns, buttons, status words and window texts of the rows come from the app's own texts; how a row looks with real data is assumed.

## Data

(paths seen on the live page; which path fills which part is read from its name, OPEN QUESTIONS 1)
- Sessions in progress: /scheduling/api/active
- Students waiting in drop-in queues: /scheduling/api/waiting
- Today's appointments: /scheduling/appointments/api/my-day
- Today's open sessions: /scheduling/open-sessions/api
- Contracted hours: /scheduling/appointments/api/me/contract-progress
- Arrivals, for the sound and the notification: /scheduling/api/me/arrivals

## Actions

complete, cancel or undo a session; mark a no-show; send a drop-in back to the queue; accept a waiting student; open an appointment and change it from its row menu; show an open session's QR code or copy its link; turn arrival alerts on or off; add an appointment.

## Items

- Session in progress: Avatar, student, what it is about, type Badge (Drop-in or Appointment, neutral), "Since 10:22 AM · 18 min". Left from an earlier day: Badge tone="warning" "Not closed" and the day it started.
- Waiting student: name, queue (a link), "Checked in 10:26 AM · 14 min". Longest wait first.
- Appointment: time and length, student and ID, service and way to meet, status, View, More actions.
    Status Badge: Upcoming violet; Checked in blue; In progress blue; Past amber; Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral". A checked-in student also shows since when.
- Row menu by status: Upcoming and Checked in: Mark started, Mark complete, Mark no-show, Reschedule, (group: Add student), Cancel, Delete. In progress: Mark complete, Mark no-show, Undo start. Past: Mark complete, Mark no-show, Reschedule, Delete. Completed: Edit summary, Undo complete. No-show: Mark complete, Undo no-show, Delete. Cancelled: Mark complete, Delete.
- Open session: time, name, location.

## Rules for the whole page

the page updates itself; nothing has to be refreshed. The live page repeats the same "Live updates on" mark in three blocks; here it is said once, at the top. Drop-ins waiting, Today's open sessions and Today's appointments are only on the page when that part of Scheduling is switched on.

## Open questions

1. Confirm which path fills which block.
2. What the page says when live updates stop. Suggested: "Updates paused · last checked 10:40 AM" with a warning icon in the same place.
3. The live page also asks for "misplaced appointments" (/scheduling/appointments/api/misplaced-appointments). Nothing was shown. What should the advisor see when there are some?
4. How long the lists on this page can get. No pagination is drawn: one advisor's day is assumed to stay under about 20 rows.
5. The hours: is "Target" always there, and when exactly are "At risk" and "Not met" set?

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

### Wednesday, December 9

- **ui-next**: Text | as="h2", the date; under it one line: how many appointments and when the next one is
- **data**: counts leave out cancelled ones. No appointments: "No appointments today". None left: "6 appointments · none left today"
- **ui-next**: Text | right: green check icon and "Live · checked 10:40 AM"
- **rule**: the time changes with every check, quietly; it is not announced to screen readers
- **phone**: the live line goes under the date

### With you now

- **ui-next**: Card | title Text as="h3" "With you now" (live: "Active and In Progress"), the number of sessions on the right
- **ui-next**: Badge | the type; tone="warning" "Not closed" when the session was started on an earlier day
- **ui-next**: Button | variant="primary", "Complete"
- **action**: opens the Sheet "Mark complete". If the appointment can't be loaded: toast variant="destructive" "Couldn't open this appointment. Open it from Appointments."
- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon: "Mark no-show" (The student never met with you); drop-in: "Send back to queue" (Frees you up for someone else); appointment: "Undo start"; "Cancel session" (It started, but it shouldn't count), red
- **action**: Mark no-show and Cancel session ask first. Send back to queue and Undo start work at once: toast variant="success" "&lt;student> is back in the queue" / "The appointment is no longer in progress". Failed: toast variant="destructive" "Couldn't save the change. Try again."
- **ui-next**: EmptyState | "No sessions in progress"
- **state**: Loading: SkeletonLine rows, here and in every card on this page
- **phone**: Complete takes the width left of the menu, under the student

### Today's appointments

- **ui-next**: Card | title Text as="h3" "Today's appointments", "5 scheduled · 2 checked in" on the right
- **ui-next**: Table | columns Time, Attendee, Service, Status, and a last column with only a screen-reader heading "Actions"
- **rule**: earliest first; no sorting and no pagination, it is one day
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;student>": a link to the appointment
- **rule**: a checked-in student has Button variant="outline", size="sm" "Start" instead of View, because that is the next step; View is then the first item of the menu
- **action**: Start marks the meeting as in progress and moves the student to "With you now": toast variant="success" "&lt;student> is with you now". Failed: toast variant="destructive" "Couldn't save the change. Try again."
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon, aria-label "More actions for &lt;student>"; items by status in ITEMS
- **ui-next**: EmptyState | "No appointments today"
- **ui-next**: ErrorState | title "Couldn't load today's appointments", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again; the other cards stay
- **phone**: below 1024px each row is a card: the time with the status top right, then the student and the service. Tablet: Attendee and Service side by side, label above value. Phone: the student without a label, Service as label and value on one line; the button and the menu at the bottom

### Drop-ins waiting

- **ui-next**: Card | title Text as="h3" "Drop-ins waiting" with a CountBadge, and AnchorButton variant="link" "All queues", a link to Drop-Ins
- **ui-next**: Button | variant="tint", size="sm", "Accept", accessible name "Accept &lt;student>"
- **action**: takes the student out of the queue and moves them to "With you now": toast variant="success" "&lt;student> is with you now". While it saves "Accepting…". Failed, for example a colleague was first: toast variant="destructive" "Couldn't accept &lt;student>. They may already be with someone else."
- **ui-next**: AnchorButton | variant="link", the queue's name: a link to that queue (live: "View Queue")
- **ui-next**: EmptyState | "No one is waiting"

### Today's open sessions

- **ui-next**: Card | title Text as="h3" "Today's open sessions"
- **rule**: hidden when there are none today
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon: "Display QR code" (opens in a new tab), "Copy display link"
- **action**: Copy display link: toast variant="success" "Display link copied"; failed: toast variant="destructive" "Couldn't copy the link"

### Contracted hours

- **ui-next**: Card | title Text as="h3" "Contracted hours", "Week of Dec 7" on the right
- **ui-next**: Stat | hours held out of the hours required
- **ui-next**: Badge | "Met" tone="success", "At risk" tone="warning", "Not met" tone="danger"
- **ui-next**: Progress | held out of required
- **ui-next**: DefinitionList | Booked, Published availability (live: "Committed"), Target
- **ui-next**: EmptyState | "No contracted hours set", and under it Text "Your administrator sets contracted hours for each advisor."
- **ui-next**: ErrorState | title "Couldn't load your hours", message "Try again in a moment.", onRetry: fetches them again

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
