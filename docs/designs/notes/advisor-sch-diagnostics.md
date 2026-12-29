# Realtime diagnostics · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Realtime diagnostics | Scheduling › Drop-Ins › Realtime diagnostics | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=default)
- [Counters loaded](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=counters)
- [Counters loading](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=counters-loading)
- [Counters failed](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=counters-error)
- [Checking](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=checking)
- [No reply](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=late)
- [Reconnecting](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=reconnecting)
- [Nothing received yet](https://hp-design-brown.vercel.app/designs/advisor-sch-diagnostics.html#state=never)

## Page

Scheduling (staff) — Realtime diagnostics

## For

support staff and administrators, when a queue or a kiosk doesn't update by itself

## Purpose

Shows whether live updates reach this browser and where they stop.

## Looks like

the current live page (three parts: browser connection, live delivery, server counters), in the same order, which is the order to read them in.

## URL

/arm/ui/scheduling/staff/dropins/realtime. No menu leads to it; support opens it by its address. Nothing is kept in it.

## Known before load

the signed-in user. The page draws at once; the connection's state follows within seconds.

## Data

- Browser connection: the browser's own socket: its state and the last ping.
- Live delivery: the answer to a small check that goes through the whole chain; the page's own check calls /scheduling/api/realtime/liveness (seen).
- Server counters: fetched only after Load counters; which call was not checked, as the button was not pressed (OPEN QUESTIONS 1).

## Actions

check delivery now; load or refresh the counters. Both only read.

## Items

- Connection state Badge: open = "Connected" tone="success"; connecting = "Connecting" tone="warning"; closed = "Disconnected" tone="danger". Only "open" was seen.
- Delivery Badge: verified = "Working" tone="success"; checking = "Checking" tone="primary"; no reply = "Not working" tone="danger". Only "verified" was seen.
- Counter: a name and a value; "–" when the server has none.

## Seen

the page with a working connection, counters not loaded. The counters' names come from the app's texts; the other states are assumed.

## Open questions

1. Which call returns the counters, and since when they count (since the server started, or today).
2. The live list has at least one more counter after "Last action"; its name couldn't be read. Add it as one more row.
3. The live page names a file, SETUP.md, for what to do when delivery fails. Staff can't open it from here. Link to it, or put its steps on this page?
4. Who may open this page. It has no link in the menus.
5. The full list of states of the connection and of the check.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Realtime diagnostics

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Realtime diagnostics

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to drop-ins"
- **action**: a link to drop-ins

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

### Live updates travel from PeopleSoft through a PeopleTools push notification and 

- **phone**: the Admin link in the TopBar is hidden here so the title has room
- **ui-next**: Text | as="p"

### Browser connection

- **ui-next**: Card | heading Text as="h2" "Browser connection" with its Badge next to it
- **ui-next**: DefinitionList | "Last ping received": date and time, or "Never"
- **state**: "Reconnecting": the line "Trying to reconnect. Screens refresh every 10 seconds until then."
- **phone**: full width, no side borders

### Live delivery

- **ui-next**: Card | heading Text as="h2" "Live delivery" with its Badge, "Check now" on the right
- **ui-next**: Button | variant="outline", "Check now"; "Checking…" and disabled while it waits for the answer
- **action**: sends one check through the whole chain and waits for it. The Badge and "Last verified" change; no toast
- **ui-next**: DefinitionList | "Last verified": date and time, or "Never"
- **ui-next**: Alert | tone="danger", title "The check got no answer", detail "This screen now refreshes every 10 seconds and is reconnecting."
- **state**: "No reply"
- **phone**: Check now moves under the heading, full width

### Server counters

- **ui-next**: Card | heading Text as="h2" "Server counters", one button on the right
- **ui-next**: Button | variant="outline", "Load counters" at first, "Refresh" after that; "Loading…" and disabled while it fetches
- **action**: fetches the counters and shows them; they don't refresh by themselves
- **ui-next**: EmptyState | "Counters aren't loaded yet"
- **state**: before the first load
- **ui-next**: SkeletonLine | while loading
- **ui-next**: ErrorState | title "Couldn't load the counters", message "The server didn't answer.", onRetry: fetches them again
- **ui-next**: DefinitionList | Successful pushes, Failed pushes, Last push, Last action
- **phone**: the button moves under the heading, full width; name on the left, value on the right
