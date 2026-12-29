# Campaign details · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Campaign detail | Scheduling › Campaigns › the campaign | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=default)
- [Some not sent](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=errored)
- [Reminders on](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=reminders)
- [Ended](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=ended)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=cancelled)
- [From the old system](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=legacy)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=no-results)
- [No students yet](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=nobody)
- [Message](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=message)
- [Add students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=add)
- [Add, error](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=add-errors)
- [Exclude students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=exclude)
- [Link appointments](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=link)
- [Cancel campaign](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=cancel)
- [Archive](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=archive)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=error-saving)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=error-loading)
- [Not found](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign.html#state=not-found)

## Page

Scheduling (staff) — Campaign details

## For

advisors and department staff who run an invitation campaign

## Purpose

Shows how far one campaign got (invited, sent, read, scheduled), what was sent, and each student's result.

## Looks like

the current live page (same figures, details, list and actions), drawn like the HighPoint design pages. People and numbers are invented.

## URL

/arm/ui/scheduling/staff/campaigns/&lt;id>. The live address does not keep the student search, status or page; keep them.

## Known before load

the campaign's id, the signed-in user and the institution.

## Data

- Campaign (name, status, figures, details, message, last send): /scheduling/campaigns/&lt;id>.
- Students, one page at a time with the search and status: /scheduling/campaigns/&lt;id>/students. Both seen on the live page.

## Actions

edit; cancel; archive; read the message; search students by ID; filter by status, also from the figures; add students; exclude students; link appointments; change page and rows per page.

## Items

- Figures, always the same four in this order: Invited, Sent, Read, Scheduled. Each has its number, its share of Invited and a bar. Share: whole percent; "–" when nobody is invited.
- Student row: name and ID; advisor ("–" when none); status Badge; reason (only when there is one); date read; reminders sent.
    Status: Pending tone="neutral"; Sent tone="success"; Errored tone="danger", worded "Not sent"; Skipped tone="warning"; Excluded tone="neutral", appearance="outline". The live words are Pending, Sent, Errored, Skipped, Excluded.
    Reason: one plain sentence from the server, for example "No advisor assigned in Academic Advising".
- Who students meet with: "Their assigned advisor", "Their &lt;role>", "Any member of &lt;department>", or the advisor's name.
- Actions by status of the campaign, as seen live: Active: all. Ended (also one from the old system): Edit, Cancel, Archive, Add, Exclude; no Link appointments. Cancelled: Edit and Archive only.

## Open questions

1. What starts a send? The live page says "No recurring send is scheduled, so this campaign only moves when someone starts it", but has no button to start one.
2. "Link appointments" was not pressed on the live system. The window here is assumed: does it work at once, ask for a choice, or show matches first?
3. "Cancel campaign" and "Archive" were not pressed either. Both confirmations and their texts are assumed. Can an archived campaign be brought back?
4. The live list has an empty Actions column. Which actions can a student row have, and when (for example, remove a pending student or send again)?
5. Read and Reminders were empty for every live student. Here: the date it was read, and how many reminders were sent. Is that what they hold?
6. Can the list show who scheduled? The live status filter has no such choice, so "Scheduled" has no Show button.
7. An ended campaign from the old system still offers Edit, Cancel, Add and Exclude on the live page, though nothing in it can be sent. They are drawn as live. Should they be hidden?
8. Search is by ID only on the live page. Can it also find names?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Spring 2027 registration check-in

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Spring 2027 registration check-in

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Campaigns"
- **action**: a link to Campaigns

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

### Loading campaign

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the two cards and the list. The title in the TopBar is "Campaign" until the name is known

### Couldn't load this campaign

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this campaign", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the campaign and its students again
- **rule**: if only the students fail, the cards stay and the ErrorState "Couldn't load the students" takes the place of the list

### This campaign isn't available

- **state**: "Not found", when the id does not exist or you may not see it
- **ui-next**: EmptyState | "This campaign isn't available"
- **ui-next**: AnchorButton | variant="outline", "Back to Campaigns"

### Edit

- **ui-next**: DetailHeader | the campaign's name is the TopBar title; here its status and the days invitations run on the left, actions on the right
- **phone**: status and days on one line; Edit takes the free width under them, the menu stays beside it

### Edit

- **ui-next**: AnchorButton | variant="outline", edit icon, "Edit"
- **action**: a link to the edit page (/campaigns/&lt;id>/edit)

### Archive

- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "More campaign actions"
- **action**: Archive opens the Archive window; Cancel campaign (red) opens the Cancel window
- **rule**: Cancel campaign is not offered once the campaign is cancelled

### The reason is next to each student.

- **ui-next**: Alert | tone="danger", title "&lt;n> invitations weren't sent", detail "The reason is next to each student.", with a Button variant="outline" size="sm" "Show them"
- **state**: "Some not sent": at least one student has the status Not sent
- **action**: sets the list's status filter to "Not sent" and moves to the list

### This campaign ran in the old system

- **ui-next**: Alert | tone="info", title "This campaign ran in the old system", detail "It is kept as a record. Nothing here can be sent or sent again."
- **state**: "From the old system"

### Progress

- **ui-next**: Card | "Progress"

### Progress

- **data**: one sentence. Active: "&lt;n> of &lt;invited> invited students have scheduled an appointment." Ended or cancelled: "Finished: &lt;sent> sent, &lt;n> scheduled an appointment." Nobody invited: "No students invited yet."

### Details

- **ui-next**: Stat + Progress | four rows, see ITEMS: label, bar, number, share. The Scheduled bar is green, the others blue
- **ui-next**: Button | variant="ghost", size="sm", "Show", accessible name "Show invited students" / "Show students the invitation was sent to"
- **action**: Invited clears the list's filter, Sent sets it to "Sent"; both move to the list
- **rule**: only on Invited and Sent, and only when the number isn't 0
- **phone**: label and number on one line, the bar under them across the card

### Details

- **data**: when invitations last went out ("Never" if not yet) and what happens next, from the server

### Details

- **ui-next**: Card | "Details"
- **ui-next**: DefinitionList | label left, value right
- **phone**: same, labels in a narrower column

### View message

- **ui-next**: Button | variant="outline", size="sm", mail icon, "View message"
- **action**: opens the Message panel

### Students

- **ui-next**: Toolbar | heading Text as="h3" "Students", search and filter on the left, actions on the right
- **phone**: heading, search, filter, then the actions, each full width; the menu button stays beside "Add students"

### Search students by ID

- **ui-next**: SearchField | placeholder "Search by ID"
- **rule**: no visible label on purpose; keep one for screen readers. Searches after typing stops; back to page 1

### All statuses

- **ui-next**: SelectField | "All statuses", Pending, Sent, Not sent, Skipped, Excluded
- **rule**: no visible label; the first choice names the filter. Accessible label "Status"

### Add students

- **ui-next**: Button | variant="outline", plus icon, "Add students"
- **action**: opens the Add students panel
- **rule**: Add, Exclude and Link are not offered for a cancelled campaign; Link only while it is active

### Exclude students

- **ui-next**: DropdownMenu | trigger IconButton variant="outline", aria-label "More student actions": Exclude students, Link appointments

### Students

- **ui-next**: Card
- **ui-next**: Table | columns Student, Advisor, Status, Reason, Read, Reminders
- **ui-next**: Badge | the status, appearance="tint", size="sm"; words and tones in ITEMS
- **rule**: order A to Z by first name, as live; no sorting. "–" where there is nothing
- **ui-next**: EmptyState | "No students in this campaign yet", or, with a search or filter, "No students match"
- **phone**: below 1024px each student is a card: name and ID, status top right, then only the facts that have a value

### Message

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–12 of 48" and page buttons on the right
- **rule**: hidden when nothing is listed. The live page starts at 50 rows
- **phone**: centred, on two lines

### Message

- **ui-next**: Sheet | title "Message", the subject under it
- **state**: after "View message"
- **phone**: full screen width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"; the same in every panel

### Reminder

- **ui-next**: HtmlContent | the message as written, each variable as a small Badge tone="primary" with its name ("Student first name"), the schedule link as a link that doesn't open
- **ui-next**: Text | small: "Names and dates in blue are filled in for each student when the invitation is sent."
- **rule**: with reminders on, a second block "Reminder" follows with the reminder's subject and message

### Add students

- **ui-next**: Sheet | title "Add students", "Invite students by ID" under it, Cancel and Add at the bottom
- **state**: after "Add students"
- **action**: X, Cancel, Esc or a click outside closes it and drops what was typed

### Couldn't add the students.

- **ui-next**: Alert | tone="danger", title "Couldn't add the students", detail "Your list is still here. Try again."
- **state**: "Error saving"

### Student IDs

- **ui-next**: Field + TextArea | label "Student IDs", required, placeholder "STU0001, STU0002", hint "Separate them with spaces, commas or new lines." and the count "&lt;n> students" at the right
- **rule**: the count follows the typing; the same ID twice counts once. Nothing entered: "Enter at least one student ID."

### Add students

- **ui-next**: Button | variant="primary"; "Add &lt;n> students" once there are IDs; while saving disabled, "Adding…"
- **action**: adds them as Pending. Worked: the panel closes, figures and list refresh, toast variant="success" "&lt;n> students added". Failed: the panel stays with the Alert
- **rule**: always active; the live page keeps it disabled. What the server says about unknown IDs still has to be written down

### Exclude students

- **ui-next**: Sheet | title "Exclude students", Cancel and Exclude at the bottom; same field, count, messages and rules as Add students
- **state**: after "Exclude students"

### Couldn't exclude the students.

- **ui-next**: Alert | tone="danger", title "Couldn't exclude the students", detail "Your list is still here. Try again."
- **state**: excluding failed

### Exclude students

- **action**: Worked: the panel closes, figures and list refresh, toast variant="success" "&lt;n> students excluded". Failed: the panel stays with the Alert

### Link appointments to this campaign?

- **ui-next**: ConfirmDialog | title "Link appointments to this campaign?"
- **state**: after "Link appointments". Assumed, OPEN QUESTIONS 2

### Not now

- **action**: Worked: figures refresh, toast variant="success" "Appointments linked". Failed: toast variant="destructive" "Couldn't link the appointments. Try again."

### Cancel “

- **ui-next**: ConfirmDialog | title "Cancel “&lt;campaign>”?", red confirm button
- **state**: "Cancel campaign". Text assumed, OPEN QUESTIONS 3
- **phone**: the two buttons keep their order and share the width

### Keep campaign

- **action**: Worked: status becomes Cancelled, toast variant="success" "Campaign cancelled". Failed: toast variant="destructive" "Couldn't cancel the campaign. Try again."

### Archive “

- **ui-next**: ConfirmDialog | title "Archive “&lt;campaign>”?"
- **state**: "Archive". Text assumed, OPEN QUESTIONS 3

### Keep in the list

- **action**: Worked: back to Campaigns, toast variant="success" "Campaign archived". Failed: toast variant="destructive" "Couldn't archive the campaign. Try again."
