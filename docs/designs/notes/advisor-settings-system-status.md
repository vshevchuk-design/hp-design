# System Status · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling settings: system status | Settings › System Status | ARM Admin > Scheduling |

## States to look at

- [Jobs stopped](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=default)
- [All running](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=all-running)
- [One job stopped](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=some-stopped)
- [Job open](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=open)
- [Run in progress](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=running)
- [Run failed](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=run-failed)
- [One check failed](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=partial)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-system-status.html#state=error-loading)

## Page

Settings — System Status

## For

staff who look after scheduling and work with the PeopleSoft administrator (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Shows whether the background jobs that send reminders, campaigns and surveys are running, and lets staff run one by hand when it has stopped.

## Looks like

the current live page (same jobs, order, facts and Run now), with one status word per job and the last run written out.

## URL

/arm/ui/settings/system-status; #background-jobs opens the page at the Background jobs card (the Setup Checklist links there)

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(all seen on the live page; which field fills what is read from the names, not from the responses)
- Reminder dispatch: GET /scheduling/reminders/heartbeat
- Outbox: GET /scheduling/outbox
- Drop-in queue maintenance: GET /scheduling/dropin-sweep/heartbeat
- Post-session survey: GET /scheduling/surveys/heartbeat
- Campaign send: GET /scheduling/campaign-send/heartbeat
- "Not scheduled in PeopleSoft": most likely GET /scheduling/ae-status, which only this page calls (OPEN QUESTIONS 2)

## Actions

open or close a job; run a job now; open the Page guide. There is nothing to save.

## Items

- Job: Accordion item. Closed: name, "Last ran …" and its Badges. Open: what it does, its totals, Run now, App Engine name, suggested recurrence, and a note if it has one.
- Last run: "Last ran" then a relative time ("4 minutes ago", "6 days ago"); "Never run" if it has not run yet; "Last run unknown" if its check failed.
- Outbox: its totals line shows messages pending, failed and succeeded instead of messages sent. It is not one of the "scheduled jobs" that the summary counts, as on the live page.

## Open questions

1. Which roles can open this page, and who may use Run now?
2. Which call says a job isn't scheduled in PeopleSoft?
3. Run now was not pressed on the live system. Does it ask first? It can send real messages to students, so a ConfirmDialog may be wanted. Its messages here are proposed wording.
4. The live page lists 5 jobs but counts "4 of 4 scheduled jobs": the outbox is left out, though it also shows as not scheduled and late. Should it be counted?
5. How late a job must be to count as stopped, for each job. The live wording for a job that is on time wasn't visible; "On schedule" is proposed.
6. Does the status refresh by itself while the page is open, or only on reload?
7. The one-line descriptions of Reminder dispatch and Outbox are proposed; the live page has none for those two.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Settings

- **ui-next**: TopBar | title "Settings" with the institution name under it; search and the global Settings button on the right
- **data**: the institution chosen in Preferences
- **rule**: the menu button of the app's general navigation will stand at the left end of this bar; it is not part of this page and is not drawn here. The settings sections open from the page title, never from that button
- **phone**: side padding 16px; the line under "Settings" is cut with "…"; a tap on it shows all of it. Phone and tablet: search shows only its icon (40×40, with an aria-label), white like the button beside it

### PeopleSoft University · switch institutions in Preferences

- **ui-next**: Popover | the institution line, one line, cut with "…" when it doesn't fit; a tap or click on a cut line opens the whole text under it. When it fits, it is plain text and not a button

### Search settings, lists and guides

- **ui-next**: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K
- **action**: opens the settings search window (Command, at the end of this file)

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Setup Checklist

- **ui-next**: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text)
- **data**: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule
- **rule**: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge
- **action**: a group title closes or opens its group; a closed group shows how many pages it holds. Closed groups stay closed on the next page; the group of the open page starts open
- **phone**: below 1024px the same menu drops down from the page title, 8px under it. Phone: as wide as the screen less 16px on each side. Tablet: 320px. It scrolls inside when long and opens at the current page. A tap outside or Escape closes it, choosing a page opens that page

### System Status

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading job status

- **state**: "Loading", while the job statuses are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the card and its five jobs; no spinner

### Couldn't load system status

- **state**: "Error loading", when none of the job statuses could be fetched. If only some fail, the page loads and those jobs show "Couldn't check" (State "One check failed")
- **ui-next**: ErrorState | title "Couldn't load system status", message "This doesn't mean the jobs have stopped. Check your connection and try again.", onRetry: fetches the data again

### Background jobs

- **ui-next**: Card

### 0 of 4 scheduled jobs on schedule · Outbox: 0 pending, 0 failed

- **ui-next**: Text | as="p", small, grey
- **data**: jobs on schedule out of the scheduled jobs; messages pending and failed in the outbox

### 4 of 4 scheduled jobs have stopped.

- **ui-next**: Alert | tone="warning"
- **state**: while at least one scheduled job has stopped. Counts jobs, for example "1 of 4 scheduled jobs has stopped." or "4 of 4 scheduled jobs have stopped."
- **rule**: the second sentence is the same whichever job stopped

### All scheduled jobs are running on schedule.

- **ui-next**: Alert | tone="success"
- **state**: State "All running", when every scheduled job is on schedule

### Couldn't check every job. Reload the page to try again.

- **ui-next**: Alert | tone="info"
- **state**: State "One check failed", when some job statuses couldn't be fetched. Reload fetches them again

### Reminder dispatch

- **ui-next**: Accordion | one item per job, all closed at first, several can be open; the header is one button holding the name, "Last ran …" and the Badges
- **phone**: the Badges go under the name

### Not scheduled in PeopleSoft

- **ui-next**: Badge | tone="warning", "Not scheduled in PeopleSoft"
- **state**: only while PeopleSoft has no schedule for this job

### Stopped

- **ui-next**: Badge | tone="danger" "Stopped", tone="success" "On schedule", tone="neutral" "Couldn't check"
- **rule**: "Stopped" when the last run is older than the server allows for this job (the live page says "stale"); "Couldn't check" when this job's own call failed

### Run now

- **ui-next**: Button | variant="outline", size="sm"
- **action**: runs this job once, straight away, which can send real emails and texts to students. While it runs the Button is disabled and says "Running…". Worked: toast variant="success", the job's name then "ran", and the row's last run and totals are fetched again. Failed: toast variant="destructive" "Couldn't run", the job's name, then "Try again, or check the job in PeopleSoft."
- **rule**: only one run of a job at a time; other jobs can still be run
- **phone**: goes under the text, full width

### App Engine

- **ui-next**: DefinitionList | "App Engine", "Suggested recurrence" and, only when there is one, "Note"; fixed text for each job
- **phone**: each label goes above its value

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### How to

- **ui-next**: Accordion | one guide open at a time, the first one open; steps are a numbered list
- **action**: "Show" scrolls to that setting and outlines it for 2.4 seconds; the panel closes first. A step about another page opens that page at the setting

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
