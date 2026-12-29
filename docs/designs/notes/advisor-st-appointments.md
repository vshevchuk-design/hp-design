# Student: Appointments · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: appointments | Student › Appointments | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=default)
- [All statuses](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=all)
- [Only with me](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=mine)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=no-results)
- [Nothing on file](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=empty)
- [Mark complete](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=complete)
- [Reschedule](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=reschedule)
- [Mark no-show](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=mark-noshow)
- [Undo complete](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=undo)
- [Cancel](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=cancel)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=delete)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=error-saving)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-appointments.html#state=not-found)

## Page

Student record, Appointments

## For

advisors and other staff who look up a student before or during a meeting

## Purpose

All appointments of one student, with any advisor: what is coming up, what happened, and the actions for each.

## Looks like

the current live tab (same status filters, "only with me", columns, row actions and pages), with the words, status colours and windows of the staff Scheduling pages. Changed: When comes first, the way of meeting is written out with the place, View is the tinted button of other lists. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/appointments?status=[…]&showMyAppointmentsOnly=true|false. The live address already keeps the statuses and "only with me", and passes them on to the details and back. Suggested: also sorting, page and rows per page.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Seen live

Completed, Past and Cancelled rows, the filters, the row menus of these three statuses, the empty list, the Add appointment window. Not seen: rows and menus of Upcoming and No-show, and every confirm window (their buttons may work at once, so they were not pressed); drawn like the Scheduling pages.

## Data

- The list, one page at a time: /arm/api/graphql (seen on the live page; which query was not checked, OPEN QUESTIONS 1)
- Reasons for cancelling and deleting: a list set up by the institution

## Actions

filter by status; show only the appointments with me; sort; change page; open an appointment; add one; change one from its row menu.

## Items

- Row: day, then time and length; service, way of meeting and place under it; the advisor's Avatar, name and ID; status Badge; View; More actions. The day has a year only when it is not this year; "Today" for today.
- Status Badge, the same as on the Scheduling pages: Upcoming violet; Checked in blue; In progress blue; Past amber (its time is over and nobody closed it); Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral".
- Row menu by status. Upcoming and Checked in: Mark started, Mark complete, Mark no-show, Reschedule, Edit reason, Cancel, Delete. In progress: Mark complete, Mark no-show, Undo start. Past: Mark complete, Mark no-show, Reschedule, Edit reason, Cancel, Delete. Completed: Edit summary, Undo complete, Delete. No-show: Mark complete, Undo no-show, Delete. Cancelled: Mark complete, Mark no-show, Delete.
    Live names: "Edit Appointment" is split into Reschedule and Edit reason. Cancel on a Past one, No-show on a Cancelled one and Delete on a Completed one exist on this live page but not in the Scheduling mockup.

## Open questions

1. Which GraphQL query fills the list, and whether it also returns the new Scheduling appointments or only the older ones. This decides whether Mark started, Checked in and In progress exist here.
2. Cancel on a Past appointment and No-show on a Cancelled one: are they really wanted? The Scheduling pages don't offer them.
3. Who may change an appointment of another advisor? The live page offers the same menu on all rows.
4. The live Add appointment is a window over this page with the student already known. The draft goes to the Scheduling page Add appointment. Can that page open with the student filled in?
5. Does the list follow the career chosen in the header? Here it shows all of the student's appointments.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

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

### Clear

- **ui-next**: Toolbar | status chips on the left, "Only with me" and Add appointment on the right
- **rule**: from 1024px one row; from 768 to 1023px two rows, chips above; the order never changes
- **phone**: two rows: the chips scroll sideways, then "Only with me" and Add appointment

### Clear

- **ui-next**: FilterChip | Upcoming, Past, Completed, No-show, Cancelled; several can be on. On at first: Upcoming, Past, Completed
- **action**: each click filters at once and goes back to page 1; kept in the address
- **ui-next**: Button | variant="ghost", size="sm", "Clear": turns all off, which shows all statuses, as on the live page; only while one is on
- **ui-next**: Button | variant="ghost", size="sm", "Reset": back to the three that are on at first; only when the choice differs (live: an arrow icon)

### Only with me

- **ui-next**: CheckboxRow | "Only with me" (live: "Show Only Appt with Me"), off at first
- **action**: filters at once, back to page 1; kept in the address

### Add appointment

- **ui-next**: AnchorButton | variant="primary", plus icon, "Add appointment"
- **action**: a link to Add appointment with this student filled in (OPEN QUESTIONS 4)

### Loading appointments

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Student not found

- **state**: "Student not found": no student with this ID, or the advisor may not see them. The header and the tabs are not shown
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or ask an administrator if you should have access."; instead of "Try again" an AnchorButton "Back to Student Lookup"
- **rule**: the same text for both reasons, so it doesn't tell whether the student exists

### Couldn't load the appointments

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the appointments", message "Check your connection and try again.", onRetry: fetches the list again with the same filters

### Appointments

- **ui-next**: Card + Table | columns When, Service, Advisor, Status, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | all four columns; latest first at the start. First click sorts up, second down; goes back to page 1
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;service>, &lt;day>"
- **action**: a link to the appointment's details (st-appointment.html); Back returns to this list with the same filters
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon, aria-label "More actions for &lt;service>, &lt;day>"; items by status in ITEMS; Cancel and Delete red, after a line
- **action**: Mark started, Undo start and Undo no-show work at once, with a toast variant="success": "&lt;student> is with you now", "The appointment is no longer in progress", "Appointment is no longer a no-show"; failed: toast variant="destructive" "Couldn't save the change. Try again." Edit reason opens the details with the reason field open. The others open their own panel or question. A row whose status is not among the chosen ones leaves the list
- **ui-next**: EmptyState | "No appointments yet"; with filters on "No appointments match these filters"
- **phone**: below 1024px every row is a card without sort headers: when, with the status top right, then Service and Advisor (tablet: side by side, label above value; phone: label left, value right, no avatar); View and the menu at the bottom

### Mark complete

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 47" and page buttons on the right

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
