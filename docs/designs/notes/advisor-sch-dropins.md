# Drop-in console · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Drop-in console | Scheduling › Drop-Ins | Advisor > Scheduling |

## States to look at

- [On duty](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=default)
- [Not on duty](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=off)
- [Start hours](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=start)
- [Start hours, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=start-errors)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=error-saving)
- [Extend](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=extend)
- [End hours](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=end)
- [End for today](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=end-today)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=filters)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=empty)
- [No department](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=no-department)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-dropins.html#state=error-loading)

## Page

Scheduling (staff) — Drop-ins

## For

advisors, tutors and front desk staff who see students without an appointment

## Purpose

Shows every drop-in queue with who is on duty and how many are waiting, and opens or ends your own drop-in hours.

## Looks like

the current live page (same queues, filters and actions) in our hierarchy: your own hours first, then the queues, open ones on top. Sample people are invented.

## URL

/arm/ui/scheduling/staff/dropins. The live page does not keep the filters in the address; keep them there (search, department, campus, open now, waiting, page, rows per page, sorting).

## Known before load

the signed-in user, the institution chosen in Preferences, whether the user may open the admin tools.

## Data 

(seen on the live page)
- Queues with department, today's hours, who is on duty and how many are waiting: /scheduling/dropins/api/queues.
- Your own hours: /scheduling/dropins/api/duty/me.
- Campuses for the filter: /scheduling/lookups/location-campuses and /scheduling/lookups/locations.
- Live updates: the list refreshes by itself when a student joins or leaves; if live updates fail, every 10 seconds.

## Actions

start hours; extend or end your hours; open a queue; start the check-in kiosk; search and filter; sort; change page and rows per page.

## Items

- Queue row: name, department under it; status Badge; who is on duty; how many wait; Start hours and View queue.
    Status: open = tone="success" "Open until &lt;time>"; opens later = tone="primary" "Opens &lt;time>"; ended = tone="neutral" "Closed for today"; none = tone="neutral" "No hours today". Full = tone="warning" "Full for today".
    On duty: the names, or "Department pool" when the hours belong to the department and not to a person; "–" when closed.
    Waiting: the number, or "–" for none. A closed queue with people left says "&lt;n> still waiting".
- Your hours: one row per queue you are on duty for.

## Seen

only closed queues without hours exist on the live system. The open queue, your hours, Start hours, Extend and End are drawn from the app's own texts, not from the screen.

## Open questions

1. How long started hours last. The app's texts have no "how long" question, only a maximum length and Extend. If there is a question, it goes first in the Start hours dialog.
2. Can a person be on duty for several queues at once? The mockup allows it (one row per queue).
3. Does Start hours always open the dialog, or start at once when there is nothing to choose? It was not pressed.
4. The Campus filter is disabled on the live page. Assumed: no campus is set up for the queues. Hide it then instead?
5. The longest time allowed in Extend.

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

### Your drop-in hours

- **state**: whenever you are on duty for at least one queue; otherwise not on the page
- **ui-next**: Card | first on the page because it is the person's own work right now; one row per queue
- **data**: queue name, "You're on duty until &lt;time>" ("On duty until &lt;time>, scheduled" when the hours come from the weekly schedule), where you meet students, how many are waiting
- **ui-next**: Badge | tone="success", "On duty"
- **ui-next**: Stat | the number waiting
- **ui-next**: DropdownMenu | trigger Button variant="outline" "Extend": 15 min, 30 min, 60 min, Choose a different duration
- **action**: a length extends at once: toast variant="success" "Hours extended to &lt;time>"; failed: toast variant="destructive" with the reason ("That's past the maximum drop-in session length.") and nothing changes
- **ui-next**: Button | variant="outline", "End hours"
- **action**: opens the confirmation
- **ui-next**: AnchorButton | variant="primary", "Open queue"
- **action**: a link to the queue
- **phone**: name on top, the number waiting at its right, Open queue full width, Extend and End hours side by side under it

### Search queues

- **ui-next**: Toolbar | search, department and Filters on the left, the kiosk link on the right; always one row from 768px, the search field takes the free width
- **phone**: one row: the search, a Button "Filters" and the kiosk link as an icon. Department and the other filters go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Search queues

- **ui-next**: SearchField | placeholder "Search queues"
- **rule**: no visible label on purpose; keep one for screen readers. Filters by queue name while typing

### All departments

- **ui-next**: SelectField | "All departments" and the departments you can see
- **rule**: no visible label; the first choice names the filter. Accessible label "Department"

### Filters

- **ui-next**: Popover | trigger Button variant="outline", filter icon, "Filters", with a CountBadge of the filters in use (hidden at 0)
- **action**: every choice works at once and goes back to page 1; the popover stays open; a click outside or Esc closes it
- **phone**: the popover keeps 16px from the screen edges

### Open now

- **ui-next**: CheckboxRow | two of them: "Open now", "Someone waiting"

### Campus

- **ui-next**: Field + SelectField | label "Campus", "All campuses"
- **rule**: disabled while no campuses are set up, with the hint "No campuses are set up for these queues." (OPEN QUESTIONS 4)

### Check-in kiosk

- **ui-next**: AnchorButton | variant="outline", "Check-in kiosk", accessible name "Check-in kiosk (opens in a new tab)"
- **action**: opens the kiosk set-up in a new tab (/arm/ui/scheduling/staff/check-in-kiosk)

### Couldn't load the drop-in queues

- **ui-next**: Text | as="p", small and grey, announced politely when it changes
- **data**: queues that match the filters, how many of them are open, people waiting in them
- **ui-next**: FilterChip | next to the text, one per filter chosen in Filters, with a remove button "Remove filter: &lt;name>"
- **action**: turns that filter off
- **rule**: the line keeps its height with and without chips, so the table never moves

### Loading queues

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load the drop-in queues

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the drop-in queues", message "Check your connection and try again.", onRetry: fetches queues and your hours again

### No drop-in services are offered yet

- **state**: "Empty" and "No department"
- **ui-next**: EmptyState | "No drop-in services are offered yet", or, for a user without a drop-in department, "You aren't set up for any drop-in department"

### Clear filters

- **ui-next**: Card
- **ui-next**: Table | columns Queue, Status, On duty, Waiting, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Queue, Status (default: open, opens later, closed, no hours; A to Z inside each) and Waiting; grey text, only the arrow gets darker
- **ui-next**: Badge | the status, appearance="tint", size="sm"; words and tones in ITEMS
- **ui-next**: Button | variant="outline", size="sm", clock icon, "Start hours", accessible name "Start hours for &lt;queue>"
- **action**: opens the Start hours dialog. Nothing opens for students yet
- **rule**: hidden for a queue you are already on duty for
- **ui-next**: AnchorButton | variant="tint", size="sm", "View queue", accessible name "View queue &lt;name>"
- **action**: a link to the queue
- **ui-next**: EmptyState | "No queues match your filters" with a Button variant="outline" "Clear filters" under it, which empties search and filters
- **phone**: below 1024px each queue is a card: name and department with the status top right, On duty and Waiting under it (side by side on a tablet, label and value lines on a phone), the buttons at the bottom

### Students can join this queue as soon as you start.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–14 of 14" and page buttons on the right
- **rule**: hidden when nothing is listed. The live page has no pages; ours always has them
- **phone**: centred, on two lines

### Students can join this queue as soon as you start.

- **ui-next**: DialogWindow | title Text as="h2" "Start hours for &lt;queue>", one line under it, Cancel and Start hours at the bottom
- **state**: after Start hours on a row
- **action**: X, Cancel, Esc or a click outside closes it; nothing starts
- **phone**: 16px from the screen edges, scrolls inside

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't start your drop-in hours.

- **ui-next**: Alert | tone="danger", title "Couldn't start your drop-in hours.", detail: the reason. Known reasons: "You're already on duty for this queue.", "This queue doesn't accept drop-ins."; anything else: "Your choices are still here. Try again."
- **state**: "Error saving"

### Topics you'll cover

- **ui-next**: CheckboxGroup | label "How and where", hint "Students are told where to go, so pick the room, number or link for each way you meet." Choices: In person, Phone, Virtual
- **data**: the ways to meet this queue allows and the department's places for each
- **rule**: at least one is needed: "Pick at least one way to meet." CheckboxGroup has no required mark, so the group can't show the red * (put in words in the error only)
- **ui-next**: SelectField | under each ticked way: "Where", starting at "&lt;place> (department default)"
- **rule**: without a default, in person needs a place: "Choose where students should go." A way with no places set up says "No &lt;way> locations are set up for this department yet."

### Topics you'll cover

- **ui-next**: MultiSelectCombobox | label "Topics you'll cover", optional, placeholder "Any topic", hint "Serve next offers matching students to you first. Leave empty to take any topic."
- **rule**: only for a queue with topics

### Cancel

- **ui-next**: Button | variant="outline"

### Start hours

- **ui-next**: Button | variant="primary"; "Starting…" and disabled while it saves
- **action**: checks the choices, opens the queue for students and puts you on duty. The window closes, your hours appear at the top, toast variant="success" "Drop-in hours started". Failed: the window stays with the Alert

### Extend your hours

- **ui-next**: DialogWindow | title "Extend your hours"
- **state**: after "Choose a different duration"

### Extend by

- **ui-next**: Field + NumberField | label "Extend by", unit "minutes", required
- **rule**: a whole number from 1: "Enter how many minutes." Past the limit, from the server: "That's past the maximum drop-in session length."

### Cancel

- **ui-next**: Button | variant="outline" and variant="primary"
- **action**: Extend saves, closes and shows the same toast as the menu

### Keep open

- **ui-next**: ConfirmDialog | title "End drop-in hours for &lt;queue>?" (started by hand) or "End &lt;queue> for today?" (from the weekly schedule)
- **data**: the text: "Students can't join after this, but you can still accept anyone already waiting." For scheduled hours it starts with "This closes your scheduled hours for the rest of today. Your weekly schedule doesn't change."
- **ui-next**: Button | variant="outline" "Keep open"; variant="danger" "End hours" or "End for today"
- **action**: ends your hours; your row leaves the top card; toast variant="success" "Drop-in hours ended". Failed: toast variant="destructive" "Couldn't end your drop-in hours. Try again." and the queue stays open
