# Progress Reports — prototype

Prototype: https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Progress report campaigns | Progress Reports | Advisor > Progress Reports |
| New progress report campaign | Progress Reports › New campaign | Advisor > Progress Reports |
| Progress report results | Progress Reports › the campaign | Advisor > Progress Reports |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-loading)
- [No campaigns](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-empty)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-nores)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-error)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-many)
- [Not an admin](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-noadmin)
- [Turned off](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-off)
- [No access](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-noaccess)
- [Just sent](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=list-sent)
- [1 Basics](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new1)
- [1 Send on a date](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new1later)
- [1 No scheduling](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new1nosched)
- [1 No department](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new1nodept)
- [1 Errors](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new1err)
- [2 Audience, empty](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new2empty)
- [2 Audience](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new2)
- [2 Courses didn't load](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new2err)
- [3 Review](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new3)
- [3 Section dropped out](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new3drop)
- [3 Students already covered](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new3cover)
- [3 Couldn't check students](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new3check)
- [3 Sending failed](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=new3fail)
- [Open campaign](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=res)
- [At risk](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=resrisk)
- [Instructors](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=resinstr)
- [Student panel](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=ressheet)
- [Closed, nobody answered](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=resclosed)
- [Default](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=set)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=setdirty)
- [Reminder error](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=seterr)
- [Turned off](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=setoff)
- [Bounced addresses](https://hp-design-brown.vercel.app/designs/advisor-progress-reports-app.html#state=setbounce)

## Page

Progress Reports — Campaigns

## For

advisor (staff); the Admin link only for Progress Reports admins

## Purpose

Lets an advisor see every progress report campaign of their departments, how far each one has got, and open one to read the reports and follow up with flagged students.

## Looks like

the current live Progress Reports page (same features), drawn like the HighPoint design pages: SegmentedTabs and search on the page, the table in a Card, pagination under it.

## Scope of this file

only the Campaigns page has developer notes. New campaign (3 steps), Results and Settings are in the same file as a clickable prototype without notes yet — don't build them from this file.

## URL

?status=all|open|scheduled|closed|cancelled|failed (selected tab; default all), ?q=&lt;text> (search). Page and rows per page are not kept.

## Known before load

the signed-in advisor (which departments they work in, whether they are a Progress Reports admin) — never from the address.

## Data

- Campaigns: every campaign in the departments the signed-in advisor works in — fields in the Table note. Source: not known yet (OPEN QUESTIONS 1).
- Per campaign, for this advisor: how many reports were submitted, or changed after submitting, since this advisor last opened it ("new or updated reports"). Kept per advisor, the same on every device (user decision 2026-12-16: not per browser as on the live page).
- Counts per status for the tabs (Open and Send failed show theirs) and the total for the pagination.
- Admin permission: decides the Admin link.

## Actions

- Filter by status (SegmentedTabs; a SelectField below 768px) and search by campaign name or department.
- Open a campaign: View (1024px and wider) or tap its card (below 1024px). Open, Closed and Cancelled open its Results page; Scheduled opens it for editing and Send failed opens it so it can be cancelled and created again (both pages not designed here — OPEN QUESTIONS 4). Opening clears its "new or updated reports" count.
- New campaign (link to the 3-step New campaign page). After sending, the advisor comes back here with the "Campaign sent" toast (see State "Just sent").
- Admin (link to Progress report settings; admins only).
- What the statuses mean (opens a Popover).
- Change rows per page and page through the list.
- Settings button: the app's global Preferences menu, the same on every page.
- Nothing on this page saves or sends anything.

## Items

- Campaign row — Table row (1024px+) or card (below): campaign name (bold; long names wrap, never cut) over "department · N students"; if this advisor has new or updated reports, a line with a bell icon and "N new or updated reports" (primary blue, 12px, bold; "1 new or updated report" for one). Status Badge: Open = primary (blue), Scheduled = violet, Closed and Cancelled = neutral (grey), Send failed = danger (red). Instructor responses: "R of N" with a small Progress bar (R/N) — Scheduled shows "Sends &lt;date> to N instructors" (grey), Send failed shows "Not sent · N instructors" (red). Flagged students: "N students" in red bold over "of &lt;all students>" — "None" when 0; "—" for Scheduled and Send failed. Response window: "&lt;send date> – &lt;deadline>" (when it doesn't fit, it wraps after the dash — never cut with …) with "N days left" under it while Open ("1 day left" for one). Last column: View Button variant="tint", size="sm".
    Card summary line (below 1024px, 14px; breaks only between the parts): Open, Closed, Cancelled: "R of N instructors responded · N students flagged (red; "no students flagged" when 0) · N days left" — Closed/Cancelled end with "closed &lt;deadline>" instead. Scheduled: "Sends &lt;date> to N instructors". Send failed: "Not sent" in red.
    Dates: "Mon D" in the current year, "Mon D, YYYY" otherwise.
- Status meaning — DefinitionList item in the Popover, one per status, texts fixed (the status list ST in the mockup script: label, Badge tone, meaning).

## Open questions

1. Data source: where do the campaigns and their counts come from (PeopleSoft or a HighPoint service)? Same as the live page.
2. Opening a Scheduled campaign (edit) and a Send failed one (cancel and create again): which page and what it shows is not designed in this file.
3. New campaign, step 3: the live app checks whether another open campaign already covers some of the students. Which students are then left out, and whether their names are shown, was not seen; here one line gives the number.
4. New campaign, step 2: are the sections already added kept when the term changes? Here they are kept.

## Checked in the ui-next gallery

no — component names are from the guide's list only.

## States not shown

"Error saving" — nothing on this page saves. Other users: advisors who aren't admins (State "Not an admin") are the only other view.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Back to Progress Reports

- **ui-next**: TopBar | title on the left; on the Campaigns page "Admin" and "New campaign" on the right, then the global Settings button
- **phone**: below 768px the bar's side padding is 16px; "New campaign" shows only its + icon (a 40×40 square, aria-label "New campaign"); "Admin" stays as text

### Progress Reports

- **ui-next**: Text | as="h1" — "Progress Reports"

### Preferences

- **ui-next**: AnchorButton | "Admin": variant="ghost", size="base" — a link to the Progress report settings page
- **rule**: shown only to users with the Progress Reports admin permission (State "Not an admin" hides it)
- **ui-next**: AnchorButton | "New campaign": variant="primary", size="base", icon plus before the label — a link to the New campaign page (3 steps)
- **rule**: shown to every advisor who can see this page; while an admin has turned progress reports off (Progress report settings → "Let advisors run progress reports" off) it is hidden for advisors who aren't admins; admins still see it and can create campaigns. The list stays as it is (user decision 2026-12-16; State "Turned off")

### Preferences

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings" — the app's global header button, the same on every page; DropdownMenu "Preferences": Institutions, About (each opens that app page)
