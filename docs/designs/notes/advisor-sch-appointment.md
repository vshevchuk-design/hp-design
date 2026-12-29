# Appointment details · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Appointment detail | Scheduling › Appointments › Appointment | Advisor > Scheduling |

## States to look at

- [Upcoming](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=default)
- [Checked in](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=checked-in)
- [In progress](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=progress)
- [Past](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=past)
- [Completed](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=completed)
- [No-show](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=no-show)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=cancelled)
- [Online, ended](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=online)
- [Online, attendance read](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=online-pulled)
- [Confirm participants](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=participants)
- [Online, no link](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=no-link)
- [Group](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=group)
- [No intake, no confirmations](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=bare)
- [Mark complete](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=complete)
- [Edit summary](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=edit)
- [Mark no-show](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=mark-noshow)
- [Reschedule](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=reschedule)
- [Reschedule, no times](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=reschedule-none)
- [Undo complete](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=undo)
- [Cancel](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=cancel)
- [Remove from meeting](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=remove)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=delete)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=loading)
- [No longer available](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=gone)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-appointment.html#state=error-saving)

## Page

Scheduling (staff), Appointment details

## For

the advisor whose appointment it is

## Purpose

Everything about one appointment: who and when, what the student said beforehand, what came out of it, and the actions that fit its status.

## Looks like

the live details (one long list of labels) regrouped: when, where and the next step on top; intake and outcome in the wide column; the student, the booking and the history beside it. The people are invented.

## URL

/arm/ui/scheduling/staff/appointments/&lt;id>. No filters are kept. From the list the live page opens the same details in a side panel (sch-appointments.html).

## Known before load

the appointment's id, from the address.

## Seen live

the id in the brief (4064) is gone and shows only "no longer available". Four others were read: past, completed, no-show, cancelled. Not seen: upcoming, checked in, in progress, groups, series, online meetings, an intake with answers, the Mark complete form, Reschedule and every confirm window. They are drawn from the app's own texts and from ARM Admin's appointment mockup (sched-appointment.html). Nothing that saves was pressed.

## Data

- The appointment, its summary, attendance, history and intake: /scheduling/appointments/api/sessions/&lt;id> (seen on the live page)
- The student's phone, email, program and level: /scheduling/appointments/api/students/&lt;student ID>/profile (seen)
- Reasons for cancelling and deleting: /scheduling/appointments/api/cancel-reasons (seen)
- The outcome form, the open times and the online attendance report: OPEN QUESTIONS 1

## Actions

mark started, complete, no-show; undo each; edit the summary; reschedule; cancel (one meeting or the series); delete; for a group remove this student; join the online meeting, read its attendance report and say who was who; write the session outcome; open the student's record; write an email.

## Items

- Status Badge: Upcoming violet; Checked in blue; In progress blue; Past amber; Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral".
- Buttons by status. Upcoming: Mark started (primary), Reschedule. Checked in: the same. In progress and Past: Mark complete (primary); Past also Reschedule. No-show and Cancelled: Mark complete (outline). Completed: Edit summary (outline). Everything else that fits the status is in More actions; what doesn't fit is not shown (the live page shows it disabled).
- Intake answer: the question as its label, the answer under it. Yes/no questions say "Yes" or "No"; a rating "4 of 5"; files as links; not answered: "No answer".
- History line: what happened, when, by whom; a cancellation, no-show or deletion with its reason.
- Program: career, program, plan, one line per plan. "As of &lt;booking date>" and "Unchanged since booking", or the present one under "Current" when it has changed.

## Open questions

1. Where the outcome form, the open times for Reschedule and the online attendance come from.
2. The outcome form is set up per service. Only one question was seen ("Session outcome and next steps"). Which other kinds of questions can it have?
3. "Session outcome" and the "Summary" written when completing are two different things that sound alike, and a service can have both. Can they be one?
4. Until when a summary can be edited (the app knows "editable until"), and what is shown after that.
5. Prior no-shows are counted in the last 90 days. Is the number the same for every institution?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Appointment

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Appointment

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Appointments"
- **action**: a link to Appointments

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

### Loading the appointment

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the top card and the two columns

### This appointment is no longer available

- **state**: "No longer available": deleted, or the person may not see it
- **ui-next**: ErrorState | title "This appointment is no longer available", message "It may have been deleted, or you don't have access to it."; instead of "Try again" an AnchorButton variant="outline" "Back to Appointments"

### Couldn't load this appointment

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this appointment", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### No link for this online meeting.

- **ui-next**: Card + DetailHeader | Avatar, the student's name as Text as="h2" and a link to the student's record, "ID 10051877", StatusBadge; buttons on the right
- **ui-next**: Button | the next step variant="primary", others variant="outline"; which ones: ITEMS
- **action**: Mark started works at once: the status becomes In progress, toast variant="success" "&lt;student> is with you now". Mark complete, Edit summary and Reschedule open their Sheet. Failed: toast variant="destructive" "Couldn't save the change. Try again."
- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "More actions for &lt;student>": what else fits the status; Cancel and Delete red, after a line; a group also "Remove from meeting"
- **rule**: Undo start and Undo no-show work at once, with a toast. No-show, Undo complete, Cancel, Remove and Delete ask first. After Delete: back to Appointments with toast "Appointment deleted"
- **phone**: the buttons go under the student, sharing the width; More actions stays at the end of the row

### No link for this online meeting.

- **ui-next**: DefinitionList | three facts with icons: when and how long (with the time zone), service and department, place or way to meet
- **rule**: phone meeting: "Phone call" and the number to call. Online: "Online meeting"
- **ui-next**: AnchorButton | variant="outline", size="sm", "Join meeting": opens the online meeting in a new tab. Only online, while the appointment is still open
- **phone**: the facts go under each other; tablet: they stay side by side

### No link for this online meeting.

- **ui-next**: Alert | tone="warning", title "No link for this online meeting", detail "Check your online meeting setup in Settings, or ask an administrator." with a link to Settings (calendar sync)
- **state**: "Online, no link"

### Group session with 3 other students.

- **ui-next**: Alert | tone="info", title "Group session with 3 other students", detail "This page is about this student only. Remove from meeting takes just them out; Cancel meeting cancels it for everyone."
- **state**: "Group". Tells apart "Remove from meeting" (only this student) and "Cancel meeting" (everyone)

### Online attendance

- **ui-next**: Card | title Text as="h3" "Online attendance"
- **state**: an online appointment whose time is over
- **ui-next**: Button | variant="outline", size="base", "Read attendance" (live: "Pull attendance"); "Reading…" and disabled while it works
- **action**: reads the meeting's report and marks the students who were there. Results, shown as an Alert in this card: found: tone="success" "Priya was in the meeting from 11:02 to 11:31 AM" (when the service asks for notes: "Attendance is recorded when you mark it complete; the times are filled in") not found: tone="warning" "Priya wasn't found in the meeting", "If you met somewhere else, mark it yourself." someone unknown: tone="warning" "1 person couldn't be matched to a student", Button "Confirm who it was" no report yet: tone="info" "There is no report yet. It appears a few minutes after the meeting ends." already recorded: tone="info" "Attendance was already recorded and is unchanged."

### Summary

- **ui-next**: Card | title Text as="h3" "Summary", on the right "Saved Dec 9, 11:34 AM · editable until Dec 16"
- **state**: Completed, or any status with a saved summary
- **ui-next**: HtmlContent | the notes; under them DefinitionList: Outcome, Topics (PillList), Files (links). "you can edit it until" only when there is a limit (OPEN QUESTIONS 4)
- **rule**: empty parts are not shown. No notes at all: "No summary yet"

### Session outcome

- **ui-next**: Card | title Text as="h3" "Session outcome", Badge "Not filled in" tone="neutral" or "Filled in" tone="success"
- **state**: from the moment the session has started; only when the service has an outcome form
- **ui-next**: Field + TextArea | "Session outcome and next steps"; the form's questions are set up per service (OPEN QUESTIONS 2)
- **rule**: the question seen live is not required. A required one has the red * and its message: text "Enter your answer.", choice "Choose an answer." Some services must have them answered before the session can be completed; then Text under the title "Fill this in before you mark the appointment complete."
- **rule**: locked by the service's rules: the answers as plain text, "This can no longer be edited.", no button
- **ui-next**: Button | variant="outline", "Save outcome"; always active; "Saving…" while it saves
- **action**: saves only this card. Worked: toast variant="success" "Outcome saved", the Badge changes. Failed: the text stays, toast variant="destructive" "Couldn't save the outcome. Try again."
- **state**: the form can't be loaded: ErrorState title "Couldn't load the outcome form", message "Try again in a moment.", onRetry: fetches it again

### Intake

- **ui-next**: Card | title Text as="h3" "Intake", under it "Sent Dec 3, 8:49 AM"
- **ui-next**: DefinitionList | question above, answer under it; ITEMS
- **ui-next**: EmptyState | "No intake form for this appointment"; a form without answers: "No answers yet"
- **state**: while it loads SkeletonLine rows

### Student

- **ui-next**: Card | title Text as="h3" "Student"
- **ui-next**: DefinitionList | Program, Level, Phone, Email (a mailto link), Prior no-shows
- **rule**: Prior no-shows only when there are any: "2 in the last 90 days". A field without a value is not shown
- **ui-next**: Alert | tone="warning", title "This student doesn't get confirmations", detail "There is no Google email on file, so no confirmations or calendar invites are sent." The word Google is the calendar the institution uses. The student can still have another email, shown in Email
- **state**: "No intake, no confirmations"

### Booking

- **ui-next**: Card | title Text as="h3" "Booking"
- **ui-next**: DefinitionList | Advisor, Scheduled by, Covering for, Limit overridden, Attendance
- **rule**: Scheduled by: "The student", or "&lt;staff> for &lt;student>". Covering for: only when this advisor stands in for another. Limit overridden: who allowed it and why, only when it happened. Attendance: "Checked in 10:10 AM, started 10:22 AM, ended 10:51 AM (29 min)", only what is known; from an online report also "From the online meeting"

### History

- **ui-next**: Card | title Text as="h3" "History", newest at the bottom, as on the live page
- **ui-next**: DefinitionList | what happened, when and by whom

### Who was in the meeting?

- **ui-next**: DialogWindow | title Text as="h2" "Who was in the meeting?", under it "Some people joined without signing in to a school account. Say who each one was, so their attendance counts."
- **state**: after "Confirm who it was"
- **ui-next**: SelectField | one per unknown person, the label is the name they used; choices: the students of this appointment and "Not a student on this appointment"
- **rule**: "Choose who this was." A person who can't be matched to any student has no field, only Text "Can't be matched to a student"
- **ui-next**: Button | variant="primary", "Confirm"
- **action**: records their attendance and closes: toast variant="success" "Attendance recorded". Failed: the window stays, toast variant="destructive" "Couldn't save. Try again."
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
