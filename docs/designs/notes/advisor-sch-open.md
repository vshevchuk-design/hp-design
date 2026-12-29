# Open sessions · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-open.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Open sessions |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=default)
- [Mine](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=mine)
- [Mine, none](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=mine-empty)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=error-loading)
- [Session](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=detail)
- [Dates on a calendar](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=calendar)
- [Inactive session](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=inactive)
- [Session without dates](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=no-dates)
- [Session loading](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=detail-loading)
- [Session, error](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=detail-error)
- [Dates, error](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=dates-error)
- [A date, in progress](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-live)
- [A date, scheduled](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-scheduled)
- [A date, needs summary](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-past)
- [A date, past](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-done)
- [A date, nobody came](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-empty)
- [A date, cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-cancelled)
- [A date, view only](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=view-only)
- [Check in, error](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=check-error)
- [Release a seat](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=release)
- [Remove a visit](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=remove)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=error-saving)
- [Discard summary](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=discard)
- [A date, loading](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-loading)
- [A date, error](https://hp-design-brown.vercel.app/designs/advisor-sch-open.html#state=date-error)

## Page

Scheduling (staff) — Open Sessions

## For

advisors, tutors and front desk staff who run study halls and other sessions students can walk into

## Purpose

Finds the open session that is on now or next, puts its QR code on a screen, and records who came and what happened.

## Looks like

the current live page (same columns, groups, sections and actions) in our hierarchy: what is on now first, then what still needs work. Two addresses in one mockup: the list and one session; a date opens in a side panel. People and sessions are invented.

## URL

/arm/ui/scheduling/staff/open-sessions (list), /open-sessions/&lt;id> (one session). The live address keeps nothing else. Keep in it: All or Mine, sorting, page and rows per page on the list; the open date on a session, so a link leads straight to a date.

## Known before load

the signed-in user, the institution chosen in Preferences, whether the user may open the admin tools.

## Seen live

the empty list; three inactive sessions, their dates, calendar, and past dates with an empty attendance, a student who reserved, and a summary. Every live session is inactive, so the filled list, a date in progress, a scheduled date, attendance rows and "Needs summary" are drawn from the app's own texts and from the admin mockup of the same thing.

## Data 

(seen on the live page)
- List: /scheduling/open-sessions/api. One session with its dates: /scheduling/open-sessions/api/&lt;id>.
- People on a date, the student search and the summary: OPEN QUESTIONS 1.

## Actions

switch between all sessions and your own; sort; change page and rows per page; open a session; display its QR code; copy the display link; look at its dates in the table or on a calendar; open a date; check a student in or out, release a seat, remove a visit, write a summary.
NOT HERE, as live: creating, editing, deactivating, the roster and cancelling a date belong to ARM Admin (sched-open-sessions).

## Items

- Session row: name (a link), department and service under it; next date with its location; who runs that date ("You" for the signed-in user); Display QR, View and a menu.
    A date that is on now: Badge tone="success" "In progress" after the name, and the next date is that one. No date to come: "No upcoming dates", and "–" for who runs it.
    Dates: "Today" or "Tomorrow" instead of the day, else "Wed, Dec 16"; another year adds the year.
- Date row: day and time (opens the date), location or "No location", status Badge: Scheduled tone="primary", In progress tone="success", Needs summary tone="warning" (over, and nobody wrote a summary), Past and Cancelled tone="neutral".
- Person on a date: name; how they came (Badge "On roster", "Reserved" or "Kiosk"; none for a person staff checked in, because the app has no word for it); and for a visit "Here for 25 min", "1 h 5 min, left" or "No check-out, closed when the session ended". Buttons: Check out and Remove for a visit; Check in and Release for a person who hasn't come.

## Open questions

1. Which calls fill the people on a date and the student search, and which save. Nothing that saves was pressed.
2. Does the list open on All or on Mine? The live page couldn't show it. Drawn: All, the first choice in the app.
3. Can a person who doesn't run a date check students in and write its summary, or only look? The app has a text for looking only ("No summary was written."). The mockup has both; who gets which is not known.
4. A scheduled date: may staff check in before the start, and how early? Drawn: not before the start.
5. All seats taken: is a check-in by staff refused, or allowed over the limit? If refused, the reason needs its own text.
6. The live table has groups for dates that need a summary, the next session and past ones (five at most). Later dates are then only on the calendar, so here a date on the calendar can be pressed. Is that so on the live page too?
7. Does Remove ask first? Drawn: yes, because it deletes the visit.
8. The live list has no search. Is All / Mine enough for 50 and more sessions?
9. The app has a "makeup" action for sessions. It was not on any open session and is not drawn; does it belong only to workshops?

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

### All

- **ui-next**: SegmentedTabs | "All" and "Mine", accessible name "Which sessions"
- **action**: Mine leaves only the sessions with a date you run; works at once, goes back to page 1
- **rule**: not on the page when there are no sessions at all. The only control above the table: the live page has no search or filters either
- **phone**: full width, both halves equal

### Loading open sessions

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load open sessions

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load open sessions", message "Check your connection and try again.", onRetry: fetches the list again

### Open sessions

- **ui-next**: Card
- **ui-next**: Table | columns Open session, Next date, Run by, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Open session, Next date (default: soonest first, sessions without a date last) and Run by
- **ui-next**: AnchorButton | variant="outline", size="sm", "Display QR", accessible name "Display QR for &lt;name> (opens in a new tab)"
- **action**: opens the QR display (/open-sessions/&lt;id>/display) in a new tab, for the screen in the room
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;name>"
- **action**: a link to the session, like its name
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon, aria-label "More actions for &lt;name>": "Copy display link"
- **action**: copies the address of the QR display; toast variant="success" "Display link copied". Failed: toast variant="destructive" "Couldn't copy the link. Open Display QR and copy its address."
- **ui-next**: EmptyState | nothing at all: "No active open sessions in your departments"; under Mine: "You aren't running a date of any open session"
- **phone**: below 1024px each session is a card: name with its Badge, Next date and Run by (side by side on a tablet, label and value lines on a phone), the buttons at the bottom

### All open sessions

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–7 of 7" and page buttons on the right
- **rule**: hidden when nothing is listed
- **phone**: centred, on two lines

### All open sessions

- **ui-next**: AnchorButton | variant="link", back arrow, "All open sessions"
- **action**: a link to the list, as it was left

### Loading the session

- **state**: "Session loading"
- **ui-next**: SkeletonLine | the name, two lines, and four rows in the card

### Couldn't load this session

- **state**: "Session, error"
- **ui-next**: ErrorState | title "Couldn't load this session", message "Check your connection and try again.", onRetry: fetches it again

### Inactive

- **ui-next**: DetailHeader | the name as="h2"; under it "&lt;department> · &lt;service>", then the seats and reservations; buttons on the right
- **data**: seats: "24 seats a date" or "No seat limit"; then "Students can reserve a seat" or "Walk-in only"
- **ui-next**: Badge | tone="neutral", "Inactive"
- **rule**: only for an inactive session, which can still be opened from a link; an active one has no Badge
- **phone**: the buttons go under the text and share the width

### Copy display link

- **ui-next**: Button | variant="outline", copy icon, "Copy display link"
- **action**: as in the list's menu

### Display QR

- **ui-next**: AnchorButton | variant="primary", "Display QR", accessible name "Display QR (opens in a new tab)"
- **action**: opens the QR display in a new tab
- **rule**: variant="outline" when no date is on or to come: the display then only says there are no upcoming dates

### Dates

- **ui-next**: Card | title Text as="h3" "Dates", next to it Badge tone="warning" "2 need a summary" (one: "1 needs a summary"; none: no Badge)
- **ui-next**: Table | columns Date, Location, Status; no sorting. Groups with a grey heading row: "On now" or "Next session" (one date), "Need a summary" (all, latest first), "Past sessions" (the five latest others). A group without dates isn't shown
- **ui-next**: Button | variant="link", the day and time
- **action**: opens the Sheet of that date
- **ui-next**: EmptyState | "No dates yet"
- **state**: "Dates, error"
- **ui-next**: ErrorState | title "Couldn't load the dates", message "Check your connection and try again.", onRetry: fetches the dates again; the header stays
- **phone**: below 1024px the rows are cards under the group headings: date with the status on the right, the location under it without a label

### See all dates on a calendar

- **ui-next**: CollapsiblePanel | "See all dates on a calendar", next to it "8 past · 7 upcoming"; closed at first
- **rule**: not shown without dates; cancelled dates are counted, as live

### &lt;!-- action: adds the ch

- **ui-next**: Calendar | one month, Monday first, previous and next month buttons; opens on the month of the date that is on or next, else of the last one
- **data**: every date with its start time (3:00 PM as in the table; the live calendar says 15:00): scheduled and on now blue, past grey, cancelled grey and struck through
- **action**: a date opens its Sheet, accessible name "&lt;day>, &lt;time>, &lt;status>"
- **phone**: days are narrow: only the hour, such as "10 AM"

### &lt;!-- rule: hidden when everyone c

- **ui-next**: Sheet | one date: day and time as="h2", "&lt;location> · Run by &lt;name>" under it, status Badge
- **state**: after pressing a date
- **rule**: closing with an unsaved summary asks first (ConfirmDialog below). A checked-in student or a released seat is saved at once
- **phone**: full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Part of the page

- **ui-next**: none | needs a new component: searchable select (type a name or ID, pick one), as in sched-appointment.html
- **data**: students found on the server; people already on this date are left out. No match: "No students found"
- **ui-next**: Button | variant="primary" while the session is on, else variant="outline", "Check in"
- **action**: adds the chosen student to Attendance, empties the field and puts the focus back in it for the next person; toast variant="success" "Student checked in". Nobody chosen: "Choose a student." under the field
- **ui-next**: Card | rows inside: "Reserved, not checked in" with the number: name, Badge, "Has not checked in", Buttons size="sm" "Check in" (variant="outline") and "Release" (danger text)
- **rule**: hidden when everyone came. Offered for past dates too, as live
- **action**: Check in moves the person to Attendance, same toast. Release asks first
- **ui-next**: Card | rows inside: "Attendance" with the number: a row per visit with name, Badge, time and Buttons size="sm" "Check out" (variant="outline", only while the student is here) and "Remove" (danger text)
- **state**: nobody: EmptyState "No one has checked in yet", when over "No one checked in"
- **action**: Check out ends the visit at once, toast variant="success" "&lt;name> checked out". Remove asks first
- **ui-next**: none | needs a new component: rich text editor "Summary", placeholder "What happened in this session?": undo, redo, text style, bold, italic, underline, strikethrough, code, alignment, link, email link
- **ui-next**: Button | variant="primary" when the session is over, else variant="outline", "Save summary"
- **action**: saves; toast variant="success" "Summary saved"; "Needs summary" goes away. Empty: "Write a summary first." under the editor. While saving disabled, "Saving…"
- **ui-next**: Alert | tone="danger", title "Couldn't save the summary", detail "Your text is still here. Try again."
- **state**: "Error saving"
- **rule**: any other button that failed: toast variant="destructive" "Couldn't save the change. Try again."; the row stays as it was
- **ui-next**: Alert | tone="info", title "This session hasn't started yet", detail "Check-in, attendance and the summary open when it starts."
- **state**: "A date, scheduled": this, and the reserved seats with Release
- **ui-next**: Alert | tone="info", title "This session is cancelled", detail "Attendance and summary are closed."
- **state**: "A date, cancelled": only this
- **state**: "A date, view only": names without buttons, no check-in; the summary as text, or "No summary was written." (OPEN QUESTIONS 3)
- **state**: "A date, loading": SkeletonLine rows. "A date, error": ErrorState title "Couldn't load this date", message "Check your connection and try again.", onRetry: fetches it again
- **phone**: the two buttons of a row go under the name and share the width, a single one stays on the right; Check in goes under the field

### Part of the page

- **ui-next**: ConfirmDialog | one at a time over the date panel
- **state**: Release: "Release &lt;name>'s seat?", "The seat opens for other students. &lt;name> won't be notified.", "Keep seat" / "Release seat" (variant="danger"); toast variant="success" "Seat released"
- **state**: Remove: "Remove &lt;name> from attendance?", "This visit won't count as attended.", "Keep" / "Remove" (variant="danger"); toast variant="success" "&lt;name> removed"
- **state**: closing with an unsaved summary: "Discard your summary?", "What you wrote won't be saved.", "Keep editing" / "Discard" (variant="danger")
- **phone**: 16px from the screen edges
