# Add and view an appointment · Department Appointments

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department appointment detail | Department Appointments › Appointment | ARM Admin > Department Appointments |
| New department appointment | Department Appointments › Add appointment | ARM Admin > Department Appointments |

## States to look at

- [New](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=new)
- [New, choosing a time](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=new-times)
- [New, custom time](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=new-custom)
- [No student found](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=not-found)
- [Several students](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=matches)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=new-errors)
- [No free times](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=no-times)
- [Error adding](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=error-saving)
- [Upcoming](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=view-upcoming)
- [Past, no summary](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=view-past)
- [Completed](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=view-completed)
- [Cancelled](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=view-cancelled)
- [No show](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=view-noshow)
- [Actions menu](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=actions)
- [Complete, form](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=summary)
- [Cancel, dialog](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=cancel)
- [No show, dialog](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=noshow)
- [Delete, dialog](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=delete)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=edit)
- [Edit, reschedule](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=reschedule)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-dept-appointment.html#state=error-loading)

## Page

ARM Admin, Department Appointments, Add, view and edit an appointment

## For

people who run a department's front desk or its advising team, booking and looking after appointments for its advisors

## Purpose

Books a student with an advisor of the department, and shows one appointment with everything that can be done to it.

## Looks like

the current live pages (same fields, details and actions), drawn like the HighPoint design pages. Everyone here is invented.
THREE PAGES IN ONE MOCKUP, each with its own address and TopBar title:
- Add appointment: /arm/ui/departments/&lt;department id>/appointment/new
- Appointment: /arm/ui/departments/&lt;department id>/appointment/&lt;appointment id>
- Edit appointment: /arm/ui/appointments/&lt;appointment id>/edit

## URL

also startDate, endDate and returnTab (calendar or appointments), so Back returns to the same tab and dates. The form is not kept.

## Known before load

the signed-in user, the institution chosen in Preferences, the department and appointment IDs from the address.

## Data 

(GraphQL, /arm/api/graphql; query names seen on the live form, what each fills is judged from its name)
- Form lists: DepartmentAppointmentFormData, AppointmentSettings. Student search: TailwindStudentSimpleSearch.
- Advisors, the student's assigned ones first: DepartmentStudentAdvisors. Meeting types: DepartmentMeetingTypesForNew. Locations: GetDepartmentAdvisorMeetingLocations.
- Free times: GetAdvisorAvailabilities. Custom time and its conflict warning: CustomAvailabilities. Warnings about the student: StudentAppointmentWarnings (OPEN QUESTIONS 4).
- One appointment (people, details, reasons, summary): query name not read.

## Actions

Add: find a student; choose advisor, meeting type, modes; write a reason; choose a free time or type a custom one; add. View: complete it with a summary, edit the summary, message the student, add an advising note, edit, cancel, mark as no show, remove a status, delete.

## Items

- Free time: "8:00 AM", its length, and one choice per mode the advisor offers then. Only one mode in the whole list can be chosen.
- Person: Avatar with photo or initials, name (the student's is a link to their page), ID, email link, phone. "Advisor" Badge next to the advisor.
- Status Badge: Upcoming tone="primary"; "No summary" amber (time over, not completed); Completed tone="success"; Cancelled tone="neutral"; No show tone="danger".
- Actions menu by status. No summary: Send message, Add advising note, Edit, Cancel, Mark as no show, Delete. Completed: Send message, Add advising note, Delete. Cancelled: Send message, Add advising note, Mark as no show, Remove status, Delete. No show: Send message, Add advising note, Cancel, Remove status, Delete. Upcoming was not seen; here it is the same as No summary.
SEEN / NOT SEEN: the form was filled in up to "Create", which was never pressed. Cancel, Mark as no show, Remove status, Delete and Complete were never pressed: their windows are drawn from what finished appointments show and from the live "Edit summary" window.

## Open questions

1. What the live windows for Cancel, Mark as no show, Remove status and Delete ask, and whether students and advisors are told by email. The mockup asks for a reason and says nothing about emails.
2. Does "Complete appointment" open the same form as "Edit summary"? Drawn so here.
3. Actions of an upcoming appointment, and whether it can be completed before it starts.
4. Warnings about the student while booking: the page asks for them, none was shown. Wording and place are needed.
5. Can a custom time be booked over a conflict? Here yes, with a warning, as the live form only warns.
6. After adding: does it open the new appointment or go back? Here it goes back to where the user came from.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Add appointment

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to the calendar"
- **action**: a link to the calendar

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Couldn't add the appointment.

- **ui-next**: Card
- **state**: Add and Edit

### Couldn't add the appointment.

- **ui-next**: Text | as="h2": Add: the department's name; Edit: "Edit appointment with &lt;student>"

### Couldn't add the appointment.

- **ui-next**: Alert | tone="danger", title "Couldn't add the appointment", detail "Your entries are still here. Try again." If the time was taken meanwhile: detail "This time was just booked. Choose another one." Edit: title "Couldn't save the changes"
- **state**: "Error adding"

### Reschedule

- **ui-next**: SwitchRow | "Reschedule", helper "Change the advisor, meeting type or time."
- **state**: Edit only, off at first
- **action**: on shows every field below except the student, filled with what is booked now; off hides them and drops their changes. Without it only the reason can be changed

### Student

- **ui-next**: Field | label "Student", required
- **ui-next**: SelectField | what to search by: "ID/email" (at first), "Name", "Phone"; accessible label "Search by"
- **ui-next**: TextInput | placeholder by type: "Student ID or email", "First or last name", "Phone number"
- **ui-next**: Button | variant="outline", "Search"; Enter does the same
- **action**: looks for the student. One match: chosen at once. Several: a list to choose from, name and ID. Nobody: "No students match your search."
- **rule**: Add only; the three parts are joined into one field. Nobody chosen: "Find and choose a student." Search failed: "Couldn't search. Try again."
- **phone**: full width below 1024px, stays one row

### MO

- **ui-next**: Pill | the chosen student: name and ID, with a remove button (aria-label "Choose another student")
- **action**: removing brings the search back and empties advisor, type and time

### Advisor

- **ui-next**: Field + SelectField | label "Advisor", required, placeholder "Choose an advisor", search in the list
- **ui-next**: Badge | tone="primary", appearance="tint", size="sm", "Assigned advisor", in the list and in the field; the student's assigned advisors come first
- **rule**: empty: "Choose an advisor."

### Meeting type

- **ui-next**: Field + SelectField | label "Meeting type", required, search in the list
- **rule**: waits for the advisor: disabled with "Choose an advisor first". Empty: "Choose a meeting type." Changing the advisor empties it

### Meeting modes

- **ui-next**: Field + MultiSelectCombobox | label "Meeting modes", required: In person, Phone, Virtual, all ticked at first
- **action**: the free times below show only the ticked modes
- **rule**: nothing ticked: "Choose at least one mode."

### Reason

- **ui-next**: Field + TextArea | label "Reason", optional
- **rule**: the longest text allowed was not checked

### Date and time

- **ui-next**: Card

### Free times

- **ui-next**: SegmentedTabs | "Free times" (live: "Availability") and "Custom time"
- **action**: switching drops the time chosen in the other tab
- **phone**: under the heading, full width

### Choose a student, an advisor and a meeting type first

- **state**: until student, advisor and meeting type are chosen
- **ui-next**: EmptyState | "Choose a student, an advisor and a meeting type first", in both tabs

### Date

- **state**: tab "Free times". While times load: LoadingState with the label "Loading times"; failed: InlineAlert tone="error" "Couldn't load times." with a link Button "Try again"

### Date

- **ui-next**: Calendar | one month; days without free times and past days are disabled; the first day with a free time is chosen
- **action**: a day shows its times next to it
- **phone**: below 1024px the times stand under the calendar

### Date

- **ui-next**: RadioGroupField | label: the day; the choices are time and mode together (ITEMS)
- **ui-next**: EmptyState | "No free times on &lt;day>"; if the whole month has none: "No free times in &lt;month>"
- **rule**: times are in the institution's time zone, named after each day. No time chosen: "Choose a time."

### Date

- **state**: tab "Custom time"

### Date

- **ui-next**: Field + DateField | label "Date", required
- **rule**: empty: "Choose a date."

### Time

- **ui-next**: Field + TimePicker | label "Time", required, steps of 5 minutes, search in the list
- **rule**: disabled with "Choose a date first". Empty: "Choose a time." The live field fills in the computer's current time by itself; here it starts empty

### Location

- **ui-next**: Field + SelectField | label "Location", required: the advisor's places for the ticked modes
- **rule**: empty: "Choose a location."

### Clear date and time

- **ui-next**: Button | variant="link", "Clear date and time" (live: an X next to the fields)

### Schedule conflict

- **ui-next**: Alert | tone="warning", title "Schedule conflict", detail "The advisor's calendar has an event at this time."
- **state**: the chosen time overlaps something; it only warns

### Cancel

- **ui-next**: AnchorButton | variant="outline", "Cancel"
- **action**: Add: back to the tab the user came from; Edit: back to the appointment. Nothing is saved. With changes, a ConfirmDialog first: "Leave without saving?", "Your changes will be lost.", "Stay" and "Leave"

### Appointment reference: 4817

- **ui-next**: Button | variant="primary", "Add appointment" / "Save changes"; while saving it is disabled and says "Adding…" / "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Add worked: goes back, toast variant="success" "Appointment added". Edit worked: opens the appointment, toast "Changes saved". Failed: the Alert at the top, entries stay
- **rule**: always active
- **phone**: the two share the full width

### Appointment reference: 4817

- **ui-next**: Button | variant="ghost", size="sm", copy icon, "Appointment reference: 4817"
- **state**: Edit only
- **action**: copies the number, toast "Reference copied"

### Loading the appointment

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the card

### Couldn't load the appointment

- **state**: "Error loading"; also when the appointment was deleted: title "This appointment no longer exists", a link back and no "Try again"
- **ui-next**: ErrorState | title "Couldn't load the appointment", message "Check your connection and try again.", onRetry: loads it again

### Created by Dana Whitfield on Dec 2, 2026, 3:12 PM PST

- **ui-next**: Card

### Created by Dana Whitfield on Dec 2, 2026, 3:12 PM PST

- **ui-next**: DetailHeader | title Text as="h2": date, time and length; under it "Created by &lt;name> on &lt;date and time>"; status Badge (ITEMS) and Actions on the right
- **phone**: the Badge and Actions go under the title, one at each side

### Actions

- **ui-next**: Button | variant="outline", size="base", "Actions" with a down arrow
- **ui-next**: DropdownMenu | items by status (ITEMS); Delete last, red, after a Separator
- **action**: Send message: opens the Message Center's new message to this student. Add advising note: opens a new note for this student. Edit: the Edit page. Cancel, Mark as no show, Delete: their windows below. Remove status: takes the status off, the appointment is Upcoming or "No summary" again, toast "Status removed"
- **rule**: Send message and Add advising note open screens that exist already; they are not designed here

### MO

- **ui-next**: DefinitionList | student on the left, advisor on the right (ITEMS). The student's name links to /student-lookup/search/&lt;student ID>; emails open the mail program
- **ui-next**: InlineAlert | tone="status", amber, under the student's phone: "Not on a connected calendar, so this student isn't sent a confirmation or a calendar invitation."
- **state**: the appointment is on no connected calendar (seen on one no-show)
- **phone**: one under the other

### Department

- **ui-next**: LabelValue | three: "Department", "Meeting type", and the mode as the label with its place: In person: the room; Phone: the number; Virtual: the video link, as a link
- **phone**: one under the other

### Reason

- **ui-next**: LabelValue | "Reason"
- **rule**: no reason: "No reason given", secondary colour (live: "-")

### No summary yet

- **state**: Cancelled and No show
- **ui-next**: LabelValue | "Cancel reason" / "No show reason": the reason, then "Cancelled by &lt;name> on &lt;date and time>" / "Marked as no show by …"

### No summary yet

- **state**: Upcoming and No summary
- **ui-next**: Button | variant="primary", "Complete appointment", with the text above it
- **action**: opens the summary form (OPEN QUESTIONS 2)
- **phone**: full width

### Summary

- **state**: Completed
- **ui-next**: Card | title Text as="h2" "Summary", edit button on the right
- **ui-next**: HtmlContent | the summary with its formatting
- **ui-next**: PillList | topics
- **ui-next**: none | needs a new component: Attachment, file name, type and size, a download link; only when there are files

### Edit

- **ui-next**: Button | variant="outline", size="sm", pencil icon, "Edit summary"
- **action**: opens the same form, filled in, title "Edit summary"

### Appointment with Maya Ortiz

- **ui-next**: DialogWindow | title Text as="h2" "Complete appointment" / "Edit summary", under it "Appointment with &lt;student>"; a full-screen IconButton next to the X, as live
- **state**: after "Complete appointment" or "Edit"
- **action**: X, Cancel, Esc close it; with changes it asks "Leave without saving?" first
- **phone**: fills the screen width less 16px and scrolls inside

### Topics

- **ui-next**: CheckboxGroup | label "Topics", required
- **data**: the topics set up for the department
- **rule**: CheckboxGroup has no required mark, add one to the label. None ticked: "Choose at least one topic."

### Summary

- **ui-next**: none | the rich text editor of the staff Message Center, with the same buttons (undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email) and "AI Assist"; label "Summary", required. Only a few buttons are drawn here
- **rule**: starts with the headings set up for the department, if there are any. Empty: "Write a summary."
- **action**: AI Assist opens the writing assistant that exists already

### Attachments

- **ui-next**: none | needs a new component: file upload, a dashed box to drop files on, with a link that opens the file picker; chosen files are listed under it with a remove button
- **rule**: bmp, doc, docx, jpeg, jpg, ogg, pdf, png, tif, tiff or zip, up to 6 MB each. Wrong file: "&lt;file name>: this type isn't allowed." or "&lt;file name> is larger than 6 MB."

### Cancel

- **ui-next**: Button | variant="outline"

### Cancel reason

- **ui-next**: Button | variant="primary", "Complete appointment" / "Save summary"
- **action**: checks the form, saves, closes, the status becomes Completed; toast "Appointment completed" / "Summary saved". Failed: Alert tone="danger" at the top, "Couldn't save the summary", "Your text is still here. Try again."
- **rule**: always active; the live Save is disabled until something changes

### Close

- **ui-next**: DialogWindow | one window, three uses. Cancel: "Cancel this appointment?"; no show: "Mark as no show?"; delete: ConfirmDialog "Delete this appointment?"
- **state**: from the Actions menu
- **action**: "Keep it" / "Go back", X, Esc or a click outside closes it, nothing changes
- **phone**: 16px from the screen edges, the two buttons share the width

### Cancel reason

- **ui-next**: Field + SelectField | Cancel: label "Cancel reason", required, the staff cancellation reasons. Empty: "Choose a reason."

### No show reason

- **ui-next**: Field + TextArea | No show: label "No show reason", optional (OPEN QUESTIONS 1)

### Part of the page

- **ui-next**: Button | variant="danger" for Cancel and Delete, variant="primary" for "Mark as no show"
- **action**: Cancel: status Cancelled, toast "Appointment cancelled". No show: status No show, toast "Marked as no show". Delete: goes back to the tab the user came from, toast "Appointment deleted". Failed: the window stays, Alert tone="danger" "Couldn't cancel / update / delete the appointment", "Nothing has changed. Try again."
