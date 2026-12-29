# Drop-in queue · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Drop-in queue (staff) | Scheduling › Drop-Ins › the queue | Advisor > Scheduling |

## States to look at

- [Waiting](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=default)
- [With a student](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=serving)
- [Move a student](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=move)
- [Didn't come](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=no-show)
- [Add student](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=add)
- [Add student, chosen](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=add-filled)
- [Add student, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=add-errors)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=error-saving)
- [Many waiting](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=many)
- [Open, no one waiting](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=empty)
- [Closed, people left](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=closed-waiting)
- [Closed](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=closed)
- [Live updates off](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=updates-off)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-queue.html#state=error-loading)

## Page

Scheduling (staff) — One drop-in queue

## For

advisors, tutors and front desk staff serving a queue

## Purpose

Shows who is waiting and lets staff take the next student, add one who is standing at the desk, and put right a student who missed a turn.

## Looks like

the current live page (back link, kiosk QR link, queue name, department, status, live-update sign, Add student, Serve next, Waiting) in our hierarchy: the student with you, then the line, then who already left it. Sample people are invented.

## URL

/arm/ui/scheduling/staff/dropins/queue/&lt;id>. Open windows are not kept.

## Known before load

the queue's id from the address; its name when you come from the list; the signed-in user.

## Data

- Queue name, department, open or closed, people waiting: /scheduling/dropins/api/queues (seen on the list) and /scheduling/dropins/api/queues/&lt;id> (seen on the kiosk). That this page uses the same one is an assumption.
- Live updates: the page refreshes by itself when the line changes and checks the connection every minute (/scheduling/api/realtime/liveness); if a check fails, it refreshes every 10 seconds.

## Actions

go back to all queues; open the kiosk QR; add a student; serve the next student or a chosen one; finish; mark that a student didn't come; move a student to another queue; put a student back in line.

## Items

- Person in line: place in line, Avatar, name, then "ID · Checked in &lt;time> · Added by &lt;name>" (the last part only when staff added them), and the topic.
    Badges, only when true: "Matches you" tone="success" (the topic is one you cover); "On hold until &lt;time>" tone="neutral" (the student stepped away and keeps the place); "Intake not finished" tone="warning"; "Moved here · &lt;reason>" tone="neutral", with the mover's note under it.
    A person without a known name shows the ID in place of the name.
- Person who left the line: name, "ID · &lt;what happened> · &lt;time>": Served by &lt;name>, Didn't come when called, Didn't answer in time, Left the line. Put back in line only where the server allows it.

## Seen

only an empty, closed queue exists on the live system. The header, the empty line and the first step of Add student were seen. The rows, their badges, "Put back in line", "And n more earlier in this opening" and "Matches you" come from the app's own texts. The "With you now" card, Serve in a row, Move, Didn't come and Finish visit are assumed from the words students see ("you weren't there when you were called", "you were moved to", "you're in a meeting at").

## Open questions

1. What happens after Serve next: does the student stay on this page (as drawn) or does the appointment page open? Where is the visit's summary written?
2. Can you serve the next student while one is still with you? The mockup says no.
3. The reasons for moving a student, and whether the note is required.
4. What Add student asks after the student is chosen. The live form shows only the student field until then; the mockup adds the topic, which students are asked when they join.
5. Students can see "updates from the advisor team" in the line. Where staff write them was not found; if it is on this page it needs a place next to Add student.
6. Can staff take a student out of the line without moving them or marking a no-show?
7. Can staff call a student who is not first in line? "Serve" in the rows is assumed.
8. Can someone who isn't on duty for this queue serve from here, or only look? The mockup shows the same page to both.
9. Can a student be added while the queue is closed? The live page keeps Add student active then; so does the mockup.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Quick Question

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Quick Question

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to all queues"
- **action**: a link to all queues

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

### About this queue

- **ui-next**: DetailHeader | the queue's facts on the left, actions on the right. The queue's name is the page title in the TopBar
- **phone**: the Admin link in the TopBar is hidden here so the queue's name has room; facts first, then Serve next full width, Add student and Kiosk QR side by side under it

### Kiosk QR

- **ui-next**: Badge | open = tone="success" "Open until &lt;time>"; closed = tone="neutral" "Closed"
- **ui-next**: Text | as="p": department · people waiting

### Kiosk QR

- **ui-next**: InlineAlert | tone="status", small check icon: "Live updates on · last checked 10:40 AM"
- **state**: updates off: warning icon, "Live updates are off. Refreshing every 10 seconds."
- **data**: the last successful check, updated every minute

### Kiosk QR

- **ui-next**: AnchorButton | variant="ghost", "Kiosk QR", accessible name "Kiosk QR (opens in a new tab)"
- **action**: opens this queue's kiosk page in a new tab

### Add student

- **ui-next**: Button | variant="outline", plus icon
- **action**: opens the Add student Sheet

### Serve next

- **ui-next**: Button | variant="primary", "Serve next"
- **action**: takes the first student in line (first one on your topics when you chose topics) and tells them where to go. They move to "With you now"; toast variant="success" "&lt;name> was called". Failed: toast variant="destructive" "Couldn't call the next student. Try again."; if a colleague was faster: "The line changed. Refreshing."
- **rule**: disabled when no one is waiting (the line below says so); not shown while a student is with you

### Loading the queue

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the line

### Couldn't load this queue

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this queue", message "Check your connection and try again.", onRetry: fetches it again

### Waiting

- **state**: "With a student"
- **ui-next**: Card | heading Text as="h2" "With you now"
- **ui-next**: none | needs a new component: Avatar, a circle with initials
- **data**: the student you called: name, ID, check-in time, topic, intake answers as DefinitionList
- **phone**: Finish visit full width, the other two under it

### Waiting

- **ui-next**: Card | heading Text as="h2" "Waiting" with a CountBadge
- **ui-next**: Table | columns Student (with the place in line), Topic, Checked in, and a last column with only a screen-reader heading "Actions". In the order of the line; no sorting, no pages: the whole line is always shown
- **ui-next**: Button | variant="outline", size="sm", "Serve", accessible name "Serve &lt;name>"
- **action**: the same as Serve next, for this student
- **rule**: hidden while a student is with you
- **ui-next**: Button | variant="ghost" (variant="outline" while Serve is hidden), size="sm", "Move", accessible name "Move &lt;name> to another queue"
- **action**: opens the Move dialog
- **ui-next**: EmptyState | "No one is in the queue"
- **phone**: below 1024px each person is a card: place, avatar and name, the badges under the name, Topic and Checked in as label and value, Serve and Move at the bottom

### Earlier in this opening

- **state**: when someone already left the line since the queue opened
- **ui-next**: Card | heading Text as="h2" "Earlier in this opening"
- **data**: the latest five, newest first; under them "And &lt;n> more earlier in this opening." when there are more
- **ui-next**: Button | variant="outline", size="sm", "Put back in line", accessible name "Put back in line: &lt;name>"
- **action**: the student returns to the line (their old place or the end is decided by the server) and is told; toast variant="success" "&lt;name> is back in line". Failed: toast variant="destructive" "Couldn't put &lt;name> back in line. Try again."
- **phone**: the button moves under the name, full width

### For a student who is here in person. They join the end of the line.

- **ui-next**: Sheet | title Text as="h2" "Add student to &lt;queue>", one line "For a student who is here in person. They join the end of the line.", Cancel and Add to line at the bottom
- **state**: after Add student
- **action**: X, Cancel, Esc or a click outside closes it; nothing is added
- **phone**: full screen width

### Couldn't add the student.

- **ui-next**: Alert | tone="danger", title "Couldn't add the student.", detail: the reason: "They're already in this line.", "They're waiting in another line. A student can only be in one line at a time." or "Your entries are still here. Try again."
- **state**: "Error saving"

### Student

- **ui-next**: Field + SelectField with search | label "Student", required, placeholder "Search by name or ID"
- **data**: students found on the server while typing; name and ID in each choice; "No students match" when none
- **rule**: empty: "Choose a student."

### What do they need help with?

- **ui-next**: Field + SelectField | label "What do they need help with?", required, placeholder "Choose a topic"
- **rule**: appears after the student is chosen, only for a queue with topics. Empty: "Choose a topic."

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Add to line", "Adding…" while it saves
- **action**: checks the fields, adds the student to the end of the line; the Sheet closes; toast variant="success" "&lt;name> is in line". Failed: the Sheet stays with the Alert

### They are told about the new line.

- **ui-next**: DialogWindow | title "Move &lt;name> to another queue"
- **state**: after "Move to another queue"
- **phone**: 16px from the edges

### Queue

- **ui-next**: Field + SelectField | "Queue", required; the other open queues
- **rule**: empty: "Choose a queue."

### Reason

- **ui-next**: Field + SelectField | "Reason", optional

### Note for the next advisor

- **ui-next**: Field + TextArea | "Note for the next advisor", optional
- **data**: shown under the student's name in the new line

### Cancel

- **ui-next**: Button | variant="outline"; variant="primary" "Move student"
- **action**: the student leaves this line and joins the other one; toast variant="success" "&lt;name> was moved to &lt;queue>". Failed: toast variant="destructive" "Couldn't move &lt;name>. Try again." and the window stays

### They lose their place and are told they missed their turn. You can put them back

- **ui-next**: ConfirmDialog | title "&lt;name> didn't come?", text "They lose their place and are told they missed their turn. You can put them back in line."
- **state**: only for a student who was called and is in "With you now"
- **ui-next**: Button | variant="outline" "Cancel"; variant="danger" "Mark as no-show"
- **action**: the student moves to "Earlier in this opening"; toast variant="success" "&lt;name> was marked as a no-show"
