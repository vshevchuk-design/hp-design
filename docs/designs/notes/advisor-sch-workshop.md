# Workshop details · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Workshop detail | Scheduling › Workshops › the workshop | Advisor > Scheduling |

## States to look at

- [One series](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=default)
- [Not open yet](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=upcoming)
- [All past](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=past)
- [Calendar](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=calendar)
- [Several series](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=several)
- [Past series shown](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=past-shown)
- [Calendar, all series](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=all-calendar)
- [One of several](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=series)
- [View only](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=view-only)
- [No series](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=no-series)
- [Session, past](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session)
- [Session, saved](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-taken)
- [Session, nobody registered](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-empty)
- [Session, upcoming](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-next)
- [Session, cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-cancelled)
- [Session, view only](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-view)
- [Session loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-loading)
- [Session error](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=session-error)
- [Remove makeup](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=makeup)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=unsaved)
- [Cancel session](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=cancel)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=delete)
- [Many](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=error-loading)
- [Not found](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=not-found)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop.html#state=error-saving)

## Page

Scheduling (staff), Workshop details

## For

advisors and department staff who run the workshop; people with view-only access see it without the actions

## Purpose

Shows one workshop's series and sessions, and is where attendance is taken and a session's summary is written.

## Looks like

the live page regrouped. A workshop with one series opens it at once; several series are listed in groups first. What the live page puts under a "View full schedule on a calendar" line is a Calendar tab here, and a session opens in a side panel instead of above the list. The people are invented.

## URL

/arm/ui/scheduling/staff/workshops/&lt;id>. Manage series adds ?manageSeries=&lt;series id> (sch-series). Keep the opened series, the tab (upcoming, past, calendar) and the opened session in the address too; the live page keeps none of them.

## Known before load

the workshop's id, from the address.

## Seen live

a past workshop with one series, and a view-only workshop with three; both menus, the calendar, a past session without registrations and an upcoming one in view only. Not seen: a session with registered students, a cancelled session, an upcoming session for people who may change it. Those are drawn from the app's own texts. Nothing that saves was pressed.

## Data

- The workshop, its series and sessions: /scheduling/workshops/api/workshops/&lt;id> (seen on the live page)
- What you may do here: /scheduling/workshops/api/whoami (seen)
- Names of careers, terms and organizers: /scheduling/lookups/career, /term, /organizers (seen)
- An opened session (all seen on the live page): registered students /scheduling/series/api/&lt;series id>/roster; marks /scheduling/sessions/api/&lt;session id>/attendance; makeup visits /scheduling/sessions/api/&lt;session id>/visits; rules for files /scheduling/attachments/api/config
- The summary's text and its files: OPEN QUESTIONS 1

## Actions

open a series; switch between upcoming, past and the calendar; open a session; take attendance; add a makeup student or remove one; write the summary and attach files; cancel a session; lock or reopen registration; go to the roster, Manage series, Reschedule, Add session, New series, Edit; delete the workshop.

## Items

- Series group: "Registering now", "In progress", "Upcoming", "Past", in this order; an empty group is left out. Past is closed at first.
- Series row: name (opens the series); term; who can register: the career, or "Open to all students"; seats as in the list of workshops: "6 of 15 open", "No limit", "Over by 2"; a past series: "12 registered, 15 seats"; "Registration until Fri, Dec 18" when it is open, "Registration opens Mon, Jan 4" before that; "Next: Thu, Dec 10, 6:00 PM" when something is still to come; Roster.
- Series status Badge: Registering now tone="success"; In progress tone="primary"; Upcoming violet; Past tone="neutral". "Registration locked" tone="warning" beside it when it was locked by hand. "Inactive" tone="neutral" for a series that is switched off.
- Session row: day and date, start and end time; location, "No location" when there is none; status Badge; View. Sessions of another year show the year.
    Status: Scheduled tone="primary"; Past tone="neutral"; Cancelled tone="danger". "Needs summary" tone="warning" beside Past when nobody has written one.
- Registered student: name, ID, Present or Absent, nothing chosen at first. Makeup students have the Badge "Makeup" and a Remove button.

## Open questions

1. Where a session's summary and files come from. The live panel puts makeup students under "Session visits"; do visits also hold check-in times of registered students that should be shown here?
2. Which sessions does the live list show? For 45 sessions it showed the next five, the rest only in the calendar. Here the list has them all, page by page.
3. The workshop has a description (its form has the field), but the live page doesn't show it. It is drawn under the title; is that wanted?
4. Do people who may change the workshop see registered students and the summary before a session starts? Here attendance and summary open at the start time.
5. Does Lock registration now act at once, and who is told? The live menu offers Lock and Reopen together; here only the one that applies.
6. What do students see of a session's summary and files, and when?
7. Can a cancelled session be brought back? No such text was found, so nothing is drawn.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Choosing a major

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Choosing a major

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Workshops"
- **action**: a link to Workshops

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Button | variant="outline", size="base", "Alerts"
- **action**: the same Alerts as on every staff Scheduling page; what it opens is described on the Today page and was not opened from here
- **phone**: icon only

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", "Add appointment"
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Workshop details

- **phone**: the TopBar cuts a long name, so the full name stands here as Text as="h2"; from 768px it is for screen readers only and says "Workshop details"

### Loading workshop

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the head and the sessions. The title in the TopBar is "Workshop" until the name is known

### Couldn't load this workshop

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this workshop", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the workshop again

### This workshop isn't available

- **state**: "Not found", when the id does not exist, the workshop was deleted or you may not see it
- **ui-next**: EmptyState | "This workshop isn't available"
- **ui-next**: AnchorButton | variant="outline", "Back to Workshops"

### New series

- **ui-next**: DetailHeader | the workshop's name is the TopBar title; here its department, and for Supplemental Instruction Badge tone="primary" "Supplemental Instruction" and the course; the description under them; actions on the right
- **rule**: no description: the line is left out. View only: Badge tone="neutral" "View only" and no actions
- **phone**: the facts wrap; New series takes the free width, the menu stays beside it

### New series

- **ui-next**: AnchorButton | variant="primary", plus icon, "New series"
- **action**: a link to /workshops/&lt;id>/series/create

### Edit workshop

- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "More workshop actions"
- **action**: Edit is a link to /workshops/&lt;id>/edit; Delete (red) opens the Delete window

### &lt;!-- action: switc

- **state**: "Several series", "Past series shown", "View only": the workshop has more than one series and none is opened
- **ui-next**: SegmentedTabs | Series, Calendar
- **action**: Calendar shows the sessions of all series in one month
- **ui-next**: Card | one per group, Text as="h3" with the group's name and CountBadge; its series are rows divided by hairlines
- **ui-next**: Button | variant="link", the series' name
- **action**: shows that series in place of the list; Back in the browser returns
- **ui-next**: Progress | the seats taken, next to the text; hidden from screen readers
- **ui-next**: AnchorButton | variant="outline", size="sm", "Roster", accessible name "Roster of &lt;series>"
- **action**: a link to /workshops/&lt;id>/series/&lt;series id>/roster
- **rule**: without the right to see rosters in this department the button is disabled and a Tooltip says "You don't have permission to view the roster in this department."
- **ui-next**: CollapsiblePanel | the Past group; "Show" and "Hide" at the right of its heading, accessible name "Show past series"
- **ui-next**: EmptyState | "No series yet"
- **state**: "No series"
- **phone**: a series is stacked: name, facts one under another, Roster full width

### &lt;!-- action: sets every student, not only th

- **state**: opened by itself when the workshop has one series; from the list when it has several, then with Button variant="ghost" "All series" and a back arrow above
- **ui-next**: Card | Text as="h3" the series' name, its status Badge; on the right AnchorButton variant="outline" "Roster" and a DropdownMenu, IconButton aria-label "More actions for &lt;series>"
- **action**: the menu. Manage series: opens the panel at ?manageSeries=&lt;id>. Reschedule and Add session: links to their pages. Lock registration now: closes registration at once, toast variant="success" "Registration locked". Reopen registration: toast "Registration reopened". Failed: toast variant="destructive" "Couldn't change registration. Try again."
- **rule**: Lock is offered while registration is open or still to open, Reopen after it was locked or has closed. After reopening, Registration says "Open, no closing date" and "Reopened today". View only: no menu
- **ui-next**: DefinitionList | Seats, Registration ("Until", "Opens" or "Closed" with the date, the other date small under it), Who can register, Term, Organizer; label above value, side by side
- **phone**: label and value on one line each; Roster takes the free width
- **ui-next**: Alert | tone="warning", title "&lt;n> past sessions need a summary" ("1 past session needs a summary"), with Button variant="outline" size="sm" "Show"
- **action**: switches to Past
- **rule**: only for people who may write summaries, and not while Past is open
- **ui-next**: SegmentedTabs | "Upcoming" and "Past", each with a CountBadge, and "Calendar"
- **rule**: opens on Upcoming, or on Past when nothing is still to come
- **ui-next**: Table | columns Session, Location, Status, and a last one with only a screen-reader heading "Actions". Upcoming: soonest first; Past: latest first
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View session &lt;date, time>"
- **action**: opens the session's Sheet
- **ui-next**: EmptyState | "No upcoming sessions", "No past sessions", or "No sessions are scheduled" when there are none at all
- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–12 of 12" and page buttons on the right
- **phone**: below 1024px each session is a card: date and time, status top right, the location, View full width
- **ui-next**: Calendar | one month, Monday first: a session shows its start time and, for all series together, the series' name. Scheduled blue, needs a summary amber, other past grey, cancelled grey and struck through. IconButton variant="outline" "Previous month" / "Next month", with the month, on the same row as the tabs
- **action**: a session opens its Sheet. Opens on the month of the next session, or of the last one
- **phone**: small days with dots, and this month's sessions as a list under them

### Cancel session

- **ui-next**: Sheet | 640px, title Text as="h2" "Fri, Dec 4, 3:00 PM – 4:00 PM", under it the location or "No location", and the series' name when there are several
- **state**: a session is open
- **action**: X, Close, Esc or a click outside closes it. With attendance or a summary not saved yet it asks first ("Unsaved")
- **phone**: covers the whole screen
- **state**: "Session loading": SkeletonLine. "Session error": ErrorState title "Couldn't load this session", message "Nothing has changed. Try again.", onRetry
- **state**: "Session, upcoming": Alert tone="info" "This session hasn't started yet", detail "You can take attendance and write the summary from &lt;time, date>."
- **state**: "Session, cancelled": Badge tone="danger" "Cancelled" and Alert tone="warning" "This session is cancelled", detail "Attendance and summary are closed."
- **state**: "Session, view only": attendance and summary are text only; without a summary: "No summary was written."
- **ui-next**: Text | as="h3" "Attendance", Badge tone="warning" "Not taken" until it has been saved once, then "11 of 14 present"
- **ui-next**: SearchField | placeholder "Search by name or ID", only from 10 students up
- **rule**: no visible label on purpose. Nothing found: "No students match your search"
- **ui-next**: Button | variant="outline", size="sm", "Mark all present", "Mark all absent"
- **action**: sets every student, not only the ones found; nothing is saved yet
- **ui-next**: RadioGroupField | per student, label "Attendance of &lt;name>" (screen readers only), "Present" and "Absent", drawn as SegmentedTabs
- **ui-next**: Button | variant="outline", "Save attendance"; "Saving…" and disabled while it saves
- **action**: saves everybody marked. Worked: toast variant="success" "Attendance saved". Failed: Alert tone="danger" "Couldn't save attendance", detail "Your marks are still here. Try again."
- **rule**: always active. Nobody marked: InlineAlert tone="error" "Mark at least one student." Students left without a mark stay without one
- **ui-next**: EmptyState | "No registrations to mark", without the buttons
- **ui-next**: Field + SelectField | "Add a student (makeup)", with search by name or ID inside; hint "For someone who wasn't registered but came." Button variant="outline" "Add"
- **action**: Add records the visit at once: the student appears in the list above as Present with the Badge "Makeup"; toast variant="success" "Makeup recorded". Failed: InlineAlert tone="error" "Couldn't add the student. Try again."
- **rule**: nobody chosen: "Choose a student." Remove asks first: ConfirmDialog "Remove &lt;name>'s makeup?"
- **ui-next**: none | needs a new component: rich text editor, drawn as the design system's Composer toolbar: undo, redo, text style, bold, italic, underline, strikethrough, code, align, link and email, as on the live page; label "Summary", placeholder "What happened in this session?"
- **phone**: strikethrough, code, align, link and email are behind a "More formatting" button that opens a second row
- **ui-next**: none | needs a new component: file picker, the same one as in Appointment details; label "Attachments", Button variant="outline" size="sm" "Add files", then each file with an x "Remove &lt;file>"
- **ui-next**: Button | variant="primary", "Save summary"
- **action**: saves the text and the files. Worked: toast variant="success" "Summary saved", "Needs summary" disappears. Failed: Alert tone="danger" "Couldn't save the summary", detail "Your text is still here. Try again."
- **rule**: always active; empty: InlineAlert tone="error" "Write a summary first."
- **ui-next**: Button | variant="outline", red text, "Cancel session", on the left
- **action**: opens the Cancel window
- **rule**: not for view only or for a cancelled session

### Cancel this session?

- **ui-next**: ConfirmDialog | title "Cancel this session?", text "&lt;date, time>. Registered students are notified. This can't be undone.", buttons "Keep session" and, red, "Cancel session"
- **action**: Worked: the window and the panel close, the session's status becomes Cancelled, toast variant="success" "Session cancelled". Failed: the window stays with Alert tone="danger" "Couldn't cancel the session", detail "Nothing has changed. Try again."

### The visit is taken off this session.

- **ui-next**: ConfirmDialog | title "Remove &lt;name>'s makeup?", text "The visit is taken off this session.", buttons "Keep" and, red, "Remove"
- **action**: removes the visit at once

### Close without saving?

- **ui-next**: ConfirmDialog | title "Close without saving?", text "What you changed in this session will be lost.", buttons "Keep editing" and "Close without saving"

### Its active series are cancelled. Registrations that already exist are kept for h

- **ui-next**: ConfirmDialog | title "Delete &lt;workshop>?", text "Its active series are cancelled. Registrations that already exist are kept for history.", buttons "Keep workshop" and, red, "Delete workshop"
- **action**: Worked: opens the list of workshops, toast variant="success" "Workshop deleted". Failed: toast variant="destructive" "Couldn't delete the workshop. Try again."
- **phone**: all windows: 16px from the screen edges; the buttons share the row
