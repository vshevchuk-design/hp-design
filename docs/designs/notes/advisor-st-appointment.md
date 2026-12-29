# Student: Appointment details and reschedule · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: appointment detail | Student › Appointments › Appointment | Advisor > Student Lookup |
| Student: reschedule appointment | Student › Appointment › Reschedule appointment | Advisor > Student Lookup |

## States to look at

- [Upcoming](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=default)
- [Upcoming, video](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=online)
- [Checked in](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=checked-in)
- [In progress](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=progress)
- [Past](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=past)
- [Completed](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=completed)
- [No-show](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=no-show)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=cancelled)
- [Edit reason](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=edit-reason)
- [Reschedule](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=reschedule)
- [Reschedule, time chosen](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=reschedule-time)
- [Reschedule, another time](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=reschedule-custom)
- [Reschedule, no times](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=reschedule-none)
- [Reschedule, errors](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=reschedule-errors)
- [Mark complete](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=complete)
- [Edit summary](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=edit)
- [Mark no-show](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=mark-noshow)
- [Undo complete](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=undo)
- [Cancel](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=cancel)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=delete)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=loading)
- [No longer available](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=gone)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=error-saving)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-appointment.html#state=not-found)

## Page

Student record, Appointment details and reschedule

## For

advisors and other staff who open one appointment from the student's record

## Purpose

Everything about one appointment of this student: when, where and with whom, why it was booked, what came out of it, and the actions that fit its status.

## Looks like

the live details, regrouped like the Scheduling details page: when, where and the next step on top; reason, summary and booking in the wide column; contacts beside it. Name, ID, level and program are in the student header and not repeated. Rescheduling is a side panel instead of a page. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/appointments/&lt;id>/details, and …/&lt;id>/reschedule for the same page with the Reschedule panel open. The list's filters travel along (?status, showMyAppointmentsOnly), so Back returns to the same list.

## Known before load

the signed-in user, the institution, the student ID, the career and the appointment's id from the address.

## Seen live

one Completed, one Past and one Cancelled appointment, the Actions menus of the first two, the summary editor, and the whole edit form with Reschedule switched on (open times and custom time). Not seen: Upcoming and No-show details, and the confirm windows; drawn like the Scheduling pages. Nothing that saves was pressed.

## Data

- The appointment with its people, reason and summary; advisors, services and open times for Reschedule: /arm/api/graphql (seen; which query fills what was not checked, OPEN QUESTIONS 1)
- Reasons for cancelling and deleting: a list set up by the institution

## Actions

mark started, complete, no-show; undo each; edit the summary; edit the reason; reschedule; cancel; delete; add a note; join the video call; write an email; copy the reference.

## Items

- Status Badge: Upcoming violet; Checked in blue; In progress blue; Past amber; Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral". The live page shows "No Summary" for a Past one; here the Summary card says it.
- Buttons by status. Upcoming and Checked in: Mark started (primary), Reschedule. In progress and Past: Mark complete (primary); Past also Reschedule. No-show and Cancelled: Mark complete (outline). Completed: Edit summary (outline). Everything else that fits is in More actions, as listed in the note of st-appointments.html, plus Add note, which opens the new note form.
- Booking: "Scheduled &lt;date, time> by &lt;who>"; then Completed, No-show or Cancelled with date and who; then the reference number.

## Open questions

1. Which GraphQL queries fill the page, and whether it also opens the new Scheduling appointments. If it does, intake, session outcome and attendance from sch-appointment.html belong here too.
2. The live summary editor requires topics and notes; on the Scheduling pages it depends on the service. Which rule applies here?
3. What "AI Assist" in the editor offers. It was not opened.
4. A time outside the booking window shows a warning on the live page, and its button stays active. Is it only a warning?
5. Does the student see the reason, and are they told when it changes?
6. The live calendar lets you page through any month. How far ahead do open times go? Here 14 days, as on the Scheduling pages.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Appointment

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Appointment

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Appointments"
- **action**: a link to Appointments

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Back to Student Lookup

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Student Lookup"; it sits in the TopBar, before the title
- **action**: a link back to the search results the advisor came from, with the same filters; opened from a direct link it goes to the empty search

### ID/Email

- **ui-next**: SelectField | what to search by: ID/Email (default), Name, Phone
- **ui-next**: SearchField | placeholder follows the choice: "ID or email address", "First or last name", "Phone number"
- **ui-next**: Button | variant="outline", "Search"
- **action**: Search or Enter: opens Student Lookup with this search; exactly one student found: opens that student. OPEN QUESTION: does the live page do the same with one match
- **rule**: neither field has a visible label, on purpose; both keep an accessible one. Empty: nothing happens, focus stays in the field
- **phone**: below 1024px only an IconButton with the search icon is left; it opens the same fields in a DialogWindow

### Student

- **ui-next**: DetailHeader | Avatar with initials or photo, the student's name as="h2", pronouns, ID; facts under it; Career, Send message and Actions on the right
- **data**: the student record of the ID and career in the address (/student-lookup/search/&lt;ID>/&lt;career>/&lt;tab>)
- **state**: "Loading record": grey lines in the same shape (SkeletonLine), the tabs stay; "Student not found": the header and the tabs are not shown
- **phone**: below 1024px Send message is only in Actions. Below 768px: avatar, name and Actions on one row, then one summary line ("Junior · GPA 2.746 · 60 units") that opens the career and all facts

### ID

- **ui-next**: Badge | tone="warning", size="sm", warning icon, "1 hold" / "&lt;n> holds"
- **data**: how many negative service indicators the student has
- **action**: a link to Overview, where they are listed first
- **rule**: hidden when there are none

### ID

- **ui-next**: IconButton | variant="ghost", size="sm", copy icon, aria-label "Copy student ID"
- **action**: copies the ID; toast "Student ID copied"

### Career

- **ui-next**: SelectField | the student's careers, no visible label (the value names it), accessible label "Career"
- **action**: loads the header, Overview and Academics for that career; kept in the address, so every tab opens with it
- **rule**: with one career it is plain text, not a select

### Send message

- **ui-next**: Button | variant="outline", chat icon
- **action**: opens the new message form over the page (drawn on the Messages tab)

### Actions

- **ui-next**: DropdownMenu | trigger Button variant="outline" "Actions" with a chevron
- **action**: Send message, Add note and New action item open their forms over the page (drawn on the Messages and Notes tabs). Add appointment opens the booking page with this student chosen. Add to student list opens the DialogWindow below
- **action**: "Act as student" links open that student page in a new tab, signed in as the student
- **rule**: an action the advisor has no permission for is not shown; no "Act as student" links, no group heading

### Term

- **ui-next**: LabelValue | six in a row: Term, Level, Cumulative GPA, Total units, In progress, Open action items
- **data**: the student's latest started term in the chosen career; future terms are left out, a graduate keeps the final term. Open action items count all careers
- **rule**: a fact with no value shows "Not set"; the live page leaves the place empty
- **phone**: one per line, label left, value right, only when opened

### Where these numbers come from

- **ui-next**: InfoButton | Popover with "Where these numbers come from"

### Open action items

- **action**: the number is a link to the open action items on the Notes and Action Items tab

### Find a student

- **ui-next**: DialogWindow | "Find a student", only below 1024px

### Add to student list

- **ui-next**: DialogWindow | "Add to student list", the student's name and ID under the title
- **action**: X, Cancel, Esc or a click outside closes it and drops the entries
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Existing list

- **ui-next**: SegmentedTabs | "Existing list" (default), "New list"

### Couldn't add the student.

- **ui-next**: Alert | tone="danger", title "Couldn't add the student.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Student list

- **ui-next**: Field + SelectField | label "Student list", required, with search inside the list
- **data**: lists the advisor may change; the ones the student is already on are left out
- **rule**: empty: "Choose a list."

### Name

- **ui-next**: Field + TextInput | "Name" and "Description", both required
- **rule**: empty: "Enter a name." / "Enter a description."

### Owner

- **ui-next**: Field + SelectField | "Owner", the signed-in advisor by default; the live field has no label

### Visibility

- **ui-next**: Field + SelectField | "Visibility", required: Public, Private, Department
- **rule**: empty: "Choose who can see the list."

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Add to list", or "Create list and add" for a new one
- **action**: checks the fields, then adds the student (and creates the list first). Worked: closes, toast variant="success" "Added to &lt;list>", and the list shows on Overview. Failed: stays open with the Alert
- **rule**: always active; the live page keeps Add disabled without saying what is missing

### Overview

- **ui-next**: Tabs | the pages of Student record; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Loading the appointment

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the top card

### This appointment is no longer available

- **state**: "No longer available": deleted, or the person may not see it
- **ui-next**: ErrorState | title "This appointment is no longer available", message "It may have been deleted, or you don't have access to it."; instead of "Try again" an AnchorButton variant="outline" "Back to Appointments"

### Student not found

- **state**: "Student not found": no student with this ID, or the advisor may not see them. The header and the tabs are not shown
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or ask an administrator if you should have access."; instead of "Try again" an AnchorButton "Back to Student Lookup"
- **rule**: the same text for both reasons, so it doesn't tell whether the student exists

### Couldn't load this appointment

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this appointment", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### Part of the page

- **ui-next**: Card + DetailHeader | day and time as Text as="h3" ("Thu, Nov 19, 10:00 – 10:30 AM"; with the year when it is not this year), StatusBadge, under it length, time zone and how far away it is; buttons on the right
- **ui-next**: Button | the next step variant="primary", others variant="outline"; which ones: ITEMS
- **action**: Mark started works at once: the status becomes In progress, toast variant="success" "&lt;student> is with you now". Mark complete, Edit summary and Reschedule open their Sheet. Failed: toast variant="destructive" "Couldn't save the change. Try again."
- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "More actions for &lt;service>, &lt;day>": what else fits the status; Cancel and Delete red, after a line
- **rule**: Undo start and Undo no-show work at once, with a toast. No-show, Undo complete, Cancel and Delete ask first. After Delete: back to the list with toast "Appointment deleted"
- **phone**: the buttons go under the time, sharing the width; More actions stays at the end of the row

### Part of the page

- **ui-next**: DefinitionList | three facts with icons: service and department, place or way to meet, advisor
- **rule**: phone: "Phone call" and the student's number. Video: "Video call" and the provider
- **ui-next**: AnchorButton | variant="outline", size="sm", "Join meeting": opens the video call in a new tab. Only while the appointment is still open
- **phone**: the facts go under each other; tablet: they stay side by side

### &lt;section class="card" i

- **ui-next**: Alert | tone="info": Cancelled: title "Cancelled by &lt;who>, &lt;date, time>", detail "Reason: &lt;reason>"; No-show: title "Marked as a no-show by &lt;who>, &lt;date, time>", detail the reason
- **state**: Cancelled and No-show

### Booking

- **ui-next**: Card | title Text as="h3" "Reason", the text the appointment was booked with; Button variant="outline", size="sm", "Edit" (nothing written: "Add")
- **ui-next**: EmptyState | "No reason given"
- **rule**: Edit only for Upcoming, Checked in and Past, as on the live page
- **state**: "Edit reason": Field + TextArea with a screen-reader label "Reason for the meeting", optional; Button variant="outline" "Cancel" and variant="primary" "Save reason"; meanwhile the button at the top is variant="outline", so there is one primary button
- **action**: Save reason saves only this text. Worked: back to the text, toast variant="success" "Reason saved". Failed: the field stays open, toast variant="destructive" "Couldn't save the reason. Try again."

### Booking

- **ui-next**: Card | title Text as="h3" "Summary", under it "Saved Oct 26, 2:41 PM by &lt;who>"
- **state**: every status except Upcoming, Checked in and Cancelled. After Undo complete the saved summary stays here for staff
- **ui-next**: HtmlContent | the notes with their formatting; under them DefinitionList: Outcome, Topics (PillList), Files (links); empty parts are not shown
- **ui-next**: EmptyState | "No summary yet"; Mark complete at the top is where it is written

### Booking

- **ui-next**: Card | title Text as="h3" "Booking", DefinitionList: ITEMS
- **ui-next**: IconButton | variant="ghost", size="sm", copy icon, aria-label "Copy reference": copies the number, toast "Reference copied"

### Contacts

- **ui-next**: Card | title Text as="h3" "Contacts": the student and the advisor, each with Avatar, name, role, then Email (a mailto link) and Phone
- **phone**: below 1100px Contacts goes under the other cards, on a tablet with the two people side by side; phone: one column
- **rule**: a missing email or phone says "Not set"

### Mark complete

- **ui-next**: Sheet | 720px, title Text as="h2" "Mark complete", or "Edit summary" for a completed appointment; under it "&lt;student> · &lt;service>"
- **state**: after "Mark complete" or "Edit summary"; Edit summary, and Mark complete after an undo, open with what was saved, files included
- **rule**: closing with changes asks first: "Discard your notes?"
- **phone**: covers the whole screen, fields under each other

### This appointment hasn't started yet.

- **ui-next**: Alert | tone="warning", only before the start time: "This appointment hasn't started yet", "Mark it complete only if it already took place."

### Actual start

- **ui-next**: DateTimeField | "Actual start" and "Actual end", both required, filled in from check-in and the booked time; hint "This records a 30-minute meeting."
- **rule**: "Choose the start.", "Choose the end.", "The end must be after the start." Not shown in "Edit summary"

### Notes

- **ui-next**: none | needs a new component: rich text editor, the same as on the student's notes (st-note.html): undo, redo, text style (Normal, Heading, Subheading, Bulleted list, Numbered list), bold, italic, underline, strikethrough, code, align, link, email template, and Button variant="tint" "AI assist" at the end of the bar; label "Notes"
- **action**: the buttons change the chosen text. "Email template" puts a ready text into the notes; "AI assist" helps to write or shorten them; both were seen on the live page and not opened (OPEN QUESTIONS)
- **rule**: required only when the service asks for notes: "Write a few words about the meeting." The live editor of the student record always requires both notes and topics (OPEN QUESTIONS)
- **phone**: the bar wraps to more lines; AI assist follows the other buttons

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

- **ui-next**: Sheet | 720px, title Text as="h2" "Reschedule appointment", under it "Now &lt;day, time> with &lt;advisor>"
- **state**: after "Reschedule"; the live page has its own address for it (…/appointments/&lt;id>/reschedule), keep that address: it opens the details with this Sheet on top
- **rule**: closing with changes asks first: ConfirmDialog "Discard your changes?", "Keep editing" / "Discard"
- **phone**: covers the whole screen; all fields and the times go under each other

### Ways to meet

- **ui-next**: Field + SelectField | "Advisor", required, filled in; the student's own advisors carry Badge "Assigned advisor"
- **action**: another advisor or service loads their open times and drops the chosen time

### Ways to meet

- **ui-next**: Field + SelectField | "Service" (live: "Meeting type"), required, filled in; the services this advisor offers

### Ways to meet

- **ui-next**: CheckboxGroup | "Ways to meet" (live: "Meeting modes"), required: In person, Video call, Phone; all on at first. Only times and locations for these are offered
- **rule**: none chosen: "Choose at least one way to meet."

### Open times

- **ui-next**: SegmentedTabs | "Open times" and "Another time" (live: "Availability" and "Custom")
- **action**: switching keeps nothing from the other tab: only one time can be chosen

### Reason for the meeting

- **ui-next**: Calendar | one month with arrows; only days with open times can be picked, today has a ring; next to it the times of the chosen day
- **ui-next**: ChipSelect | one choice, the start times of that day, accessible name "Times on &lt;weekday, date>"
- **data**: this advisor's open times for the service. While loading: SkeletonLine. Failed: ErrorState title "Couldn't load the open times", message "The appointment has not changed.", onRetry: fetches them again
- **ui-next**: EmptyState | "No open times for this service. Use Another time."
- **rule**: the first day with open times is already chosen, no time is. Save without one: InlineAlert tone="error" "Choose a time."
- **ui-next**: Field + DateField, Field + SelectField | for "Another time": "Date", and "Time" every 15 minutes; both required, filled in with the present date and time
- **ui-next**: Alert | tone="warning", title "This time is outside the department's booking window", detail "Check with the department before you book it." It appears as soon as such a date or time is chosen; it does not block saving (live: the button stays active)
- **rule**: no date: "Choose a date."

### Reason for the meeting

- **ui-next**: RadioGroupField | "Location", required: way of meeting and place; for open times it appears once a time is chosen, with the first one picked
- **rule**: nothing chosen: "Choose a location."

### Reason for the meeting

- **ui-next**: Field + TextArea | "Reason for the meeting", optional, filled in with the present reason

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; the appointment stays as it was

### Reschedule

- **ui-next**: Button | variant="primary"; "Rescheduling…" and disabled while it saves
- **action**: moves the appointment. Worked: closes, toast variant="success" "Appointment moved to Thu, Nov 19, 1:00 PM". Failed: the panel stays, toast variant="destructive" "Couldn't reschedule. Choose another time."

### Part of the page

- **ui-next**: ConfirmDialog | one per question, always with a button that keeps things as they are on the left
- **state**: No-show: "Mark &lt;student> as a no-show?", "The student is told they missed the appointment, with the reason you give here.", TextArea "Reason", required: "Write a reason."; "Keep appointment" / "Mark no-show"
- **state**: Undo complete: the text below the title says what changes; "Keep as completed" / "Undo complete"
- **state**: Cancel: SelectField "Reason for cancelling", required: "Choose a reason."; "Keep appointment" / "Cancel appointment".
- **state**: Delete: SelectField "Reason for deleting", required: "Choose a reason."; "Keep appointment" / "Delete appointment"
- **data**: the reasons for Cancel and Delete are lists set up by the institution (/scheduling/appointments/api/cancel-reasons); the ones here are samples
- **action**: the right button does it and closes the window, with a toast variant="success": "Marked as a no-show", "Appointment is no longer complete", "Appointment cancelled", "Appointment deleted". Failed: the window stays, toast variant="destructive" "Couldn't save the change. Try again."
- **phone**: 16px from the screen edges; the two buttons share the row, or stack when they don't fit
