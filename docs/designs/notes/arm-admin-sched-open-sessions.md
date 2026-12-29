# Open Sessions · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Open sessions | Scheduling Admin › Open Sessions | ARM Admin > Scheduling |
| Open session detail | Scheduling Admin › Open Sessions › the session | ARM Admin > Scheduling |
| Open session attendance | Scheduling Admin › Open Sessions › the session › a date | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=default)
- [Inactive shown](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=inactive)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=many)
- [Deactivate](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=deactivate)
- [New, one time](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=new)
- [New, repeating](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=new-repeat)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=new-errors)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=error-saving)
- [Discard changes](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=discard)
- [Session](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=detail)
- [Dates on a calendar](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=calendar)
- [A date, upcoming](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=date)
- [A date, in progress](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=date-live)
- [A date, past](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=date-past)
- [A date, nobody came](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=date-empty)
- [Release a seat](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=release)
- [Check in, error](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=check-error)
- [Cancel a date](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=cancel-date)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=edit)
- [Upload roster](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=roster)
- [Roster changes](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=roster-review)
- [New session, no roster](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=detail-empty)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-open-sessions.html#state=error-loading)

## Page

Scheduling Admin — Open Sessions

## For

scheduling administrators who set up study halls, tutoring hours and other sessions students can walk into

## Purpose

Lists open sessions, creates and edits them, and shows the dates and the roster of each one.

## Looks like

the current live page (same columns, fields, order and actions), drawn like the HighPoint design pages. Three addresses in one mockup: the list, the New open session form and one session. Sample data is invented.

## URL

/arm/ui/scheduling/admin/open-sessions (list), /open-sessions/new (form), /open-sessions/&lt;id> (one session). "Show inactive" and an open date are not kept.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(seen on the live page)
- List: /scheduling/open-sessions. One session: /scheduling/open-sessions/&lt;id>, its dates /scheduling/series/api/&lt;id>/sessions, its roster /scheduling/series/api/&lt;id>/roster.
- Choices in the form (services, departments, organizers, locations) and the conflicts in the calendar: OPEN QUESTIONS 1.

## Actions

show or hide inactive; add, open, edit, deactivate and reactivate a session; copy its display link; open it in the staff Scheduling page; look at a date and who came; check a student in or out, release a seat, take someone off the attendance, write a summary; cancel a date; see the dates on a calendar; show the roster and replace it.

## Items

- Session row: name (a link) with its description under it, service, QR rotation in seconds, status Badge, actions. Status: Active = tone="success"; Inactive = tone="neutral", with Reactivate instead of Deactivate.
- Date row: day and time (opens the date), location or "No location", status Badge. Past and Cancelled = tone="neutral", Upcoming = tone="primary".
- Day in the preview calendar: a session date (blue), a date with a conflict (coloured by its first reason, the reasons in words in the list under the calendar), or a skipped date (grey, struck through). Reasons on the live page: "Busy on calendar", "Overlaps: &lt;name of the hours>", and a holiday's own name.
- Roster row: student ID, name, day registered.
- Person on a date: name, how they came (Badge "On roster", "Reserved" or "Kiosk"), and for a visit how long it was: "Here for 25 min" (live: "In 25m"), "1 h 5 min, left" or "No check-out, closed when the session ended". Buttons: Check out and Remove for a visit; Check in and Release for someone who hasn't come.

## Open questions

1. Which calls fill the form's choices and the calendar's conflicts, and whether locations depend on the department.
2. Active sessions couldn't be seen (every live session is inactive). To confirm: the Deactivate button and its confirmation, and the "Upcoming" dates.
3. What deactivating does to upcoming dates and to students who reserved a seat. Both live inactive sessions have cancelled dates, so it may cancel them. Are students and the organizer told? The confirmation must say it. (Cancelling one date does notify the registered students; that text is the live one.)
4. On the live admin page the panel of a past date is empty, while the staff Scheduling page shows attendance and a summary for the same date; the same content is drawn here. To confirm: that administrators should have it here too; what an upcoming date shows and when check-in opens; the look of a date in progress (none could be opened); whether Remove asks first; whether files can be attached to the summary.
5. Can a session be created on dates with conflicts? The live page only counts them. The mockup allows it.
6. What "Review changes" shows and which IDs it refuses. The mockup shows who is added and removed. Must it be used before saving, and does saving an empty list clear the roster?
7. Can a past date still be cancelled? The live page offers it.
8. "Term" on a session is always empty and the form has no such field. Keep it?
9. The live table shows five past dates; older ones are only on the calendar. Is that intended, and how many upcoming dates are listed?
10. The live list has no search, sorting or pages. Is that enough for 50 and more sessions?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling Admin

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Migration

- **ui-next**: AnchorButton | variant="ghost", two links: "Migration" and "My schedule"
- **action**: Migration opens Scheduling Migration; My schedule opens the advisor's own Scheduling page (/arm/ui/scheduling/staff)
- **phone**: both move into a DropdownMenu behind an IconButton "More"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Appointments

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Show inactive

- **ui-next**: Toolbar | two buttons on the right
- **phone**: both buttons share the row

### Show inactive

- **ui-next**: Button | variant="outline", "Show inactive" or "Hide inactive"
- **action**: adds the inactive sessions to the list, or takes them out; nothing is saved

### Add open session

- **ui-next**: AnchorButton | variant="primary", plus icon, "Add open session"
- **action**: a link to the New open session form (/open-sessions/new)

### Loading open sessions

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load open sessions

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load open sessions", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again. The same for one session, with title "Couldn't load this session"

### Open sessions

- **ui-next**: Card
- **ui-next**: Table | columns Name, Service, QR rotation, Status and a last column with only a screen-reader heading "Actions"; no sorting
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: Button | variant="outline", size="sm", "Deactivate" (active rows) or "Reactivate" (inactive rows), accessible name with the session's name
- **action**: Deactivate asks first (ConfirmDialog below). Reactivate makes the session active at once, toast variant="success" "&lt;name> is active again"; failed: toast variant="destructive" "Couldn't reactivate &lt;name>. Try again."
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;name>": a link to the session, like its name
- **ui-next**: EmptyState | "No open sessions yet"; when there are only inactive ones: "No active open sessions"
- **phone**: below 1024px every row is a card: name and description with the status top right, Service and QR rotation (side by side on a tablet, label and value lines on a phone), the buttons at the bottom

### All open sessions

- **ui-next**: AnchorButton | variant="link", back arrow, "All open sessions"
- **action**: a link to the list; with changes in the form it asks first, like Cancel

### Couldn't create the open session.

- **ui-next**: Alert | tone="danger", title "Couldn't create the open session", detail "Your entries are still here. Try again."
- **state**: "Error saving", at the top of the form, focused

### Details

- **ui-next**: Card | title Text as="h3" "Details"

### Name

- **ui-next**: Field + TextInput | "Name", required, placeholder "Math 101 open session"
- **rule**: empty: "Enter a name."

### Description

- **ui-next**: Field + SelectField | "Service", required, search inside the list
- **data**: the institution's services
- **rule**: empty: "Choose a service."

### Description

- **ui-next**: Field + SelectField | "Department", required
- **data**: departments the user can schedule for
- **action**: loads the organizers of that department and empties the organizer chosen before
- **rule**: empty: "Choose a department."

### Description

- **ui-next**: Field + TextArea | "Description", optional, placeholder "Tue and Thu 6–8 PM, Room 234, tutor Jane"

### Seats per date

- **ui-next**: Field + NumberField | "Seats per date", optional, hint "Leave empty for no limit."
- **rule**: a whole number from 1: "Enter 1 or more, or leave it empty." The live form calls it Capacity and the session page Seats per date: one name now

### QR code changes every

- **ui-next**: Field + NumberField | "QR code changes every", unit "seconds", required, starts at 60
- **rule**: from 15 to 600: "Enter 15 to 600 seconds."

### Let students reserve a seat in upcoming sessions

- **ui-next**: CheckboxRow | "Let students reserve a seat in upcoming sessions", hint "Reserved seats count toward the same limit as walk-ins."; off at first

### Schedule

- **ui-next**: Card | title Text as="h3" "Schedule"

### How often

- **ui-next**: RadioGroupField | label "How often", choices "One time" (chosen at first) and "Repeats", in one row
- **action**: Repeats adds the fields for the pattern; the calendar follows at once

### Length

- **ui-next**: Field + SelectField | "Organizer", required, search inside the list
- **data**: people in the chosen department
- **rule**: disabled with "Choose a department first" until there is one. Empty: "Choose an organizer."
- **action**: loads the organizer's busy times into the calendar

### Length

- **ui-next**: Field + SelectField | "Location", optional, first choice "No location"; each location shows its kind (in person, phone, virtual)

### Length

- **ui-next**: Field + DateTimeField | "Date and start time" (One time) or "First date and start time" (Repeats), required; starts at tomorrow 9:00 AM
- **rule**: empty or not a date: "Enter a date and time."

### Length

- **ui-next**: Field + NumberField | "Length", unit "minutes", required, starts at 60
- **rule**: from 1: "Enter how many minutes it lasts."

### Repeat

- **state**: these four only when Repeats is chosen

### Repeat

- **ui-next**: RadioGroupField | "Repeat", choices "Weekly" (chosen at first) and "Daily"

### Every

- **ui-next**: Field + NumberField | "Every", unit "week" / "weeks" or "day" / "days", starts at 1
- **rule**: from 1: "Enter 1 or more."

### On

- **ui-next**: ChipSelect | label "On", seven round day chips, several can be chosen; accessible names are the full day names
- **state**: Weekly only
- **rule**: none chosen: "Choose at least one day." The live form starts with Monday and Wednesday chosen

### Ends

- **ui-next**: RadioGroupField | "Ends": "After" with a NumberField "sessions" (12 at first), or "On date" with a DateField
- **rule**: the field of the choice that isn't chosen is disabled. Wrong: "Enter how many sessions." or "Enter an end date after the first date."

### &lt;div id="f-cf

- **ui-next**: Text | the pattern in one sentence, such as "Every Monday and Wednesday for 12 sessions"

### Cancel

- **ui-next**: Calendar | the month of the first date and the next one, side by side; not a date picker but a preview
- **data**: dates worked out from the pattern; conflicts from the organizer's calendar, hours, sessions and the institution's holidays. Without an organizer the dates aren't shown, as on the live page
- **action**: pressing a session date skips it, pressing it again puts it back. A holiday starts as skipped
- **phone**: the two months stack

### Cancel

- **ui-next**: Text | "10 dates · 6 with conflicts · 2 skipped"; without an organizer "Choose an organizer to see the dates"

### Cancel

- **ui-next**: none | needs a new component: a colour legend for the calendar
- **rule**: only the kinds that are in the calendar now

### Cancel

- **ui-next**: none | needs a new component: a short list of dates with conflicts
- **data**: every date with a conflict and its reasons, also beyond the two months; the live page shows the reason only on hover
- **ui-next**: Button | variant="link", "Skip", accessible name "Skip &lt;date>": the same as pressing the day
- **ui-next**: Button | variant="link", "Show all 6" / "Show fewer", when there are more than three

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"
- **action**: back to the list; if anything was changed, first the ConfirmDialog "Discard this open session?"

### Create open session

- **ui-next**: Button | variant="primary", "Create open session"; while saving disabled, "Creating…"
- **action**: checks the fields; if one is wrong shows the errors and moves to the first. Worked: opens the new session, toast variant="success" "Open session created". Failed: the Alert above
- **rule**: always active; the live page keeps it disabled without saying what is missing. Every date skipped: "Keep at least one date." under the calendar

### All open sessions

- **ui-next**: AnchorButton | variant="link", back arrow, "All open sessions"

### Calculus study hall

- **ui-next**: DetailHeader | the session's name as="h2" with its status Badge, the buttons on the right
- **phone**: the buttons go under the name

### Open in Scheduling

- **ui-next**: AnchorButton | variant="outline", "Open in Scheduling"
- **action**: a link to this session on the staff Scheduling page (/arm/ui/scheduling/staff/open-sessions/&lt;id>)

### Copy display link

- **ui-next**: Button | variant="outline", "Copy display link"
- **action**: copies the link of the screen that shows the QR code (not opened on the live page); toast variant="success" "Display link copied"

### Edit

- **ui-next**: Button | variant="outline", "Edit"
- **action**: opens the Edit open session window

### Department

- **ui-next**: Card
- **ui-next**: DefinitionList | seven facts, label above value, four in a row
- **rule**: no seat limit: "No limit"; no term: "None"; reservations "Allowed" or "Not allowed" (the live page says Pre-booking: Enabled)
- **phone**: two in a row

### Dates

- **ui-next**: Card | title Text as="h3" "Dates"
- **ui-next**: Table | columns Date, Location, Status; two groups with a grey heading row, "Upcoming" (soonest first) and "Past" (latest first); a group without dates isn't shown
- **ui-next**: Button | variant="link", the day and time
- **action**: opens the Sheet of that date
- **ui-next**: EmptyState | "No dates yet"
- **phone**: below 1024px the rows are cards under the group headings: date with the status on the right, location below

### See all dates on a calendar

- **ui-next**: CollapsiblePanel | "See all dates on a calendar", next to it "6 past · 8 upcoming"; closed at first

### Roster

- **ui-next**: Calendar | one month, Monday first, previous and next month buttons; every date with its start time; cancelled ones struck through, past ones grey
- **rule**: times as in the table (3:00 PM); the live calendar uses 15:00
- **phone**: only the times in the days

### Roster

- **ui-next**: Card | title Text as="h3" "Roster" with the number of students, buttons on the right

### Upload roster

- **ui-next**: Button | variant="outline", size="sm", "Upload roster"
- **action**: opens the Upload roster window

### Show

- **ui-next**: Button | variant="ghost", size="sm", "Show" / "Hide"
- **rule**: not shown while the roster is empty

### It moves to the inactive sessions. You can reactivate it later.

- **ui-next**: Table | columns Student ID, Name, Registered
- **state**: after Show
- **ui-next**: EmptyState | "No students on the roster"
- **phone**: cards below 1024px

### It moves to the inactive sessions. You can reactivate it later.

- **ui-next**: ConfirmDialog | title "Deactivate &lt;name>?", text below, buttons "Keep active" (variant="outline") and "Deactivate" (variant="danger")
- **action**: Deactivate makes the session inactive: it leaves the list unless inactive ones are shown; toast variant="success" "&lt;name> is inactive". Failed: the window stays open with InlineAlert tone="error" "Couldn't deactivate it. Try again."

### Discard this open session?

- **ui-next**: ConfirmDialog | title "Discard this open session?", text "What you entered will be lost.", buttons "Keep editing" and "Discard" (variant="danger")
- **rule**: asked once, for Cancel, the back link and any other way off the page (the live page asks twice in a row)

### This session is cancelled. Attendance and summary are closed.

- **ui-next**: Sheet | one date: day and time as="h2", location and "Run by &lt;name>" under it, status Badge
- **state**: after pressing a date
- **rule**: closing with an unsaved summary asks first: "Discard your summary?"
- **phone**: full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### This session is cancelled. Attendance and summary are closed.

- **rule**: a cancelled date says "This session is cancelled. Attendance and summary are closed." and has no Cancel session button

### Cancel session

- **ui-next**: Alert | tone="info", title "This session hasn't started yet"
- **state**: upcoming date: only this and "Reserved, not checked in" with Release; no attendance, check-in or summary (OPEN QUESTIONS 4)
- **ui-next**: List | "Attendance": a row per visit with name, Badge, time and Buttons size="sm": "Check out" (variant="outline", only while the student is here) and "Remove" (danger text)
- **state**: nobody yet: Text "No one has checked in yet."
- **action**: Check out ends the visit at once, toast "&lt;name> checked out". Remove asks first (ConfirmDialog below)
- **ui-next**: List | "Reserved, not checked in": name, Badge, "Has not checked in", Buttons "Check in" (variant="outline") and "Release" (danger text)
- **rule**: hidden when everyone came. Offered for past dates too, as on the live page
- **action**: Check in moves the row to Attendance, toast "Student checked in". Release asks first
- **ui-next**: none | needs a new component: searchable select, as in sched-appointment.html
- **data**: found on the server by name or ID; people already on this date are left out. No match: "No students found"
- **action**: "Check in student" adds the chosen one to Attendance, toast "Student checked in". Nobody chosen: "Choose a student." under the field
- **ui-next**: none | needs a new component: rich text editor: undo, redo, text style, bold, italic, underline, strikethrough, code, alignment, link, email link
- **state**: view only (no right to edit): the text, or "No summary was written."
- **ui-next**: Button | variant="primary", "Save summary"
- **action**: saves; toast variant="success" "Summary saved". Empty: "Write a summary first." Failed: Alert tone="danger" "Couldn't save the summary", "Your text is still here. Try again."
- **state**: loading: SkeletonLine rows under the title. Couldn't load: ErrorState title "Couldn't load this session", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again. Any button above failed: toast.error "Couldn't save the change. Try again.", the row stays
- **phone**: the two buttons of a row go under the name and share the width

### Cancel session

- **ui-next**: Button | variant="outline", "Cancel session"
- **action**: asks first (ConfirmDialog below)

### Registered students are notified. This can't be undone. The other dates stay.

- **ui-next**: ConfirmDialog | title "Cancel &lt;day>, &lt;time>?", text "Registered students are notified. This can't be undone. The other dates stay.", buttons "Keep session" and "Cancel session" (variant="danger")
- **action**: the date becomes Cancelled; toast variant="success" "Session cancelled". Failed: InlineAlert tone="error" "Couldn't cancel the session. Try again."

### Edit open session

- **ui-next**: ConfirmDialog | one at a time over the date panel
- **state**: Release: "Release &lt;name>'s seat?", "The seat opens for other students. &lt;name> won't be notified.", "Keep seat" / "Release seat" (variant="danger"); toast "Seat released"
- **state**: Remove: "Remove &lt;name> from attendance?", "This visit won't count as attended.", "Keep" / "Remove" (variant="danger"); toast "&lt;name> removed" (proposed, OPEN QUESTIONS 4)
- **state**: closing with an unsaved summary: "Discard your summary?", "What you wrote won't be saved.", "Keep editing" / "Discard" (variant="danger")

### Edit open session

- **ui-next**: DialogWindow | title as="h2" "Edit open session", under it "Changes apply to every date that hasn't started."
- **rule**: service, department and schedule can't be changed here, as on the live page
- **phone**: 16px from the screen edges, scrolls inside

### Name

- **ui-next**: Field + TextInput, TextArea, NumberField ×2, CheckboxRow | the same fields, rules and messages as in the form

### Seats per date

- **rule**: hint "Leave empty for no limit. If you lower it, a full date takes no more check-ins or reservations."

### Cancel

- **ui-next**: Button | "Cancel" variant="outline" and "Save" variant="primary"
- **action**: Save checks the fields, saves and closes; toast variant="success" "Open session saved". Failed: Alert tone="danger" "Couldn't save the open session" at the top, entries kept

### Upload roster

- **ui-next**: DialogWindow | title as="h2" "Upload roster" and the session's name under it
- **state**: after "Upload roster"

### This list replaces the roster.

- **ui-next**: Alert | tone="warning", title "This list replaces the roster", detail "Anyone you leave out is removed."

### Student IDs

- **ui-next**: Field + TextArea | "Student IDs", required, hint "One ID per line."
- **rule**: starts empty, as on the live page. Empty: "Enter at least one student ID."

### Review changes

- **state**: after "Review changes"; goes away when the list is edited
- **data**: the list compared with the roster now; OPEN QUESTIONS 6
- **ui-next**: DefinitionList | "Added", "Removed", "Stay on the roster": the number, and the names for the first two

### Review changes

- **ui-next**: Button | variant="outline", "Review changes"
- **action**: shows who would be added and removed; saves nothing

### Save roster

- **ui-next**: Button | variant="primary", "Save roster"
- **action**: replaces the roster and closes; toast variant="success" "Roster saved". Failed: Alert tone="danger" "Couldn't save the roster", the IDs stay
