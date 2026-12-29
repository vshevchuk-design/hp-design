# Open session QR display · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Open session QR display | Open session QR code (full screen, no menu) | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=default)
- [Getting a new code](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=renewing)
- [Long name](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=long)
- [Not started](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=not-started)
- [No connection](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=offline)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=cancelled)
- [Ended](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=ended)
- [No upcoming dates](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=no-dates)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=error-loading)
- [Unknown session](https://hp-design-brown.vercel.app/designs/advisor-sch-qr.html#state=not-found)

## Page

Scheduling (staff) — Open session QR display

## For

students arriving at a study hall or another open session; staff only put it on a screen in the room

## Purpose

Shows, large enough for the back of the room, the code students scan to check in, and changes it regularly so it can't be shared.

## Looks like

not seen. The live system has no open session date, so the page is drawn from its settings, the neighbour kiosk page and the app's own texts.

## URL

/arm/ui/scheduling/staff/open-sessions/&lt;session id>/display. Reached with "Copy display link" on the open session in ARM Admin; opened on the screen in the room.

## Known before load

the session's id; the staff account the screen is signed in with.

## Data

which calls fill the page is not known (OPEN QUESTIONS 1).
- Session: name, date and time, location.
- The current code and the moment it runs out. The time between codes is the session's own "QR code changes every" setting, 15 to 600 seconds.

## Actions

none. The page is only read and scanned. Staff close the tab.

## Shell

hides the staff header, tabs and side menu, like the kiosk.

## Assumed

everything on the screen. Known for sure, from the settings and the student's texts: the code changes after a set number of seconds; an old code answers "QR code expired. Please scan the current QR code shown on the room display."; the display is a separate link; sessions can be cancelled.

## Open questions

1. Which calls give the session and the next code, and whether a new code comes by live update or is fetched just before the old one runs out.
2. Does the display work before the start and after the end of the session? The mockup shows no code then. How early may students check in?
3. Do students scan the same code to check out? If so, the text must say "check in or out".
4. Should it show how many are checked in or how many seats are left?
5. Does an old code still work for a few seconds after the change, for a student who is scanning at that moment?
6. The screen must not go to sleep; can the page ask the browser for that?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Open session QR display

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the code…

- **state**: "Loading"
- **ui-next**: LoadingState | label "Loading the code…"

### We couldn't load this session

- **state**: "Error loading"
- **ui-next**: ErrorState | title "We couldn't load this session", message "Trying again every 10 seconds. If this stays, ask a staff member to check you in.", onRetry: tries at once
- **rule**: it also tries by itself, because nobody watches the screen

### This session doesn't exist

- **state**: "Unknown session"
- **ui-next**: ErrorState | title "This session doesn't exist", message "Copy the display link again from the open session.", no button

### Monday, December 14

- **ui-next**: none | needs a new component: full-screen display with a QR code, the same as on the drop-in kiosk. Words on the left, code on the right, everything sized from the screen so it fills a wall screen without scrolling
- **phone**: one column: name, time and place, code, countdown

### Monday, December 14

- **ui-next**: Text | as="h1"; wraps, never cut
- **data**: the session's name

### Monday, December 14

- **ui-next**: Text | as="p", with calendar, clock and location icons
- **data**: date, start and end, then the location; no location: the line is left out

### Part of the page

- **ui-next**: Text | as="p", large
- **data**: "Scan with your phone to check in", or the state's own words

### Part of the page

- **ui-next**: Text | as="p"

### Part of the page

- **ui-next**: none | needs a new component: QR code. Black on white, a quiet zone of 4 modules, error level M, text alternative "Check-in QR code for &lt;session>"
- **data**: the address of the check-in page with the current code
- **state**: "Getting a new code": the old code is dimmed under a LoadingState until the new one is there. "No connection": the old code is taken away, since it no longer works. "Not started", "Ended", "Cancelled": no code, an icon in its place

### Part of the page

- **ui-next**: Progress | how much of the code's time is left, with the words "New code in &lt;n> seconds"
- **rule**: the words are not read out by screen readers every second; with reduced motion the bar moves once a second without sliding
