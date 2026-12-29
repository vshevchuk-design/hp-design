# Workshop series · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-series.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Workshop series | Scheduling › Workshops › the series | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=unsaved)
- [Errors](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=errors)
- [No limit](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=unlimited)
- [Linked to a class section](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=linked)
- [Registration not open yet](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=early)
- [Registration closed](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=closed)
- [Registration locked](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=locked)
- [Lock time set](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=pinned)
- [Set a lock time](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=lock-at)
- [Set a lock time, error](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=lock-at-error)
- [Past](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=past)
- [Cancelled](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=cancelled)
- [Copy to a term](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=copy)
- [Copy, error](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=copy-error)
- [Cancel series](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=cancel)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=error-loading)
- [Not found](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=not-found)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-series.html#state=error-saving)

## Page

Scheduling (staff) — Workshop series

## For

advisors and department staff who manage workshops

## Purpose

Shows how full one series is and whether students can still register, and holds its settings.

## Looks like

the live "Manage series" side panel, given its own page: the state of registration first, settings next to it, rare actions in the menu. Same fields, choices and meaning. People and numbers are invented.

## URL

/arm/ui/scheduling/staff/workshops/&lt;id>/series/&lt;series id>. Today this address opens the workshop with a side panel (?manageSeries=&lt;series id>). See OPEN QUESTIONS 1.

## Known before load

the workshop's id, the series' id, the signed-in user, the institution.

## Seen live

a past, unlinked series with nobody registered, every block of its panel. Not seen: a linked class section with its restriction (its three choices are the app's own texts), a locked series, a set lock time, a cancelled series. Nothing that saves was pressed.

## Data

- The workshop with its series, sessions and seats: /scheduling/workshops/api/workshops/&lt;id> (seen on the live page).
- Terms to copy to: /scheduling/lookups/term.

## Actions

change the details, who can register and the section restriction, each with its own Save; lock registration now, at a set time, or reopen it; open the roster; reschedule; add a session; copy to another term; cancel the series.

## Items

- Registration status, one Badge: "Open" tone="success"; "Not open yet" violet; "Closed" tone="neutral" (its closing date is over); "Locked" tone="warning"; "Past" tone="neutral" (all sessions are over); "Cancelled" tone="danger".
- Line under the status: Open: "Until &lt;date, time>", or "No closing date", and with a lock time set "Locks on &lt;date, time>". Not open yet: "Opens &lt;date, time>". Closed: "Closed &lt;date, time>. To open it again, change the closing date in Details." Locked: "Students can't register until you reopen it." Past: "All sessions are over." Cancelled: "Registrations are kept for the record."
- Seats: "14 of 20 seats open", as on the workshop, with a bar that shows how many are taken; none left: "0 of 20 seats open"; no limit: "6 registered, no limit", no bar. Past or cancelled: "11 of 20 seats were taken", no bar.
- Class section: "MATH 101, section 02", or "Not linked to a class section".

## Open questions

1. Page or side panel? Live opens a side panel over the workshop, with five separate blocks in it. Drawn as a page, because it is long and its address already exists.
2. The live panel always shows "Lock now" and "Reopen". Here "Reopen registration" shows when locked, and "Remove lock time" when a time is set. Assumed that both are the live "Reopen". Does it also open a series whose closing date is over? Assumed: no.
3. Is "Lock now" immediate on the live page? Assumed: yes, with no question, because Reopen undoes it.
4. Where do people land after Copy to a term: on the new series (assumed) or here?
5. Cancel series: are registered students told, and is there a question first? The window here is assumed. What can still be changed in a cancelled series? Assumed: nothing.
6. May seats be fewer than the students already registered? Assumed: no.
7. Where is a class section linked? The live panel only shows it.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Series 1

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Series 1

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Choosing a major"
- **action**: a link to Choosing a major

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

### Loading series

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the settings and the registration card. The title in the TopBar is "Series" until the name is known

### Couldn't load this series

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this series", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### This series no longer exists

- **state**: "Not found": removed, or you may not manage it
- **ui-next**: EmptyState | "This series no longer exists"

### Choosing a major

- **ui-next**: Toolbar | on the left where the series belongs, on the right its actions
- **action**: the workshop's name is a link to the workshop, where the sessions are
- **phone**: the actions go under the text; Roster takes the width, the menu stays beside it

### Roster

- **ui-next**: AnchorButton | variant="outline", "Roster"
- **action**: a link to the roster of this series

### Reschedule

- **ui-next**: DropdownMenu | trigger IconButton variant="outline", more icon, aria-label "Series actions": Reschedule, Add session, Copy to a term, a line, Cancel series (red)
- **action**: Reschedule and Add session are links to their forms; Copy and Cancel open their windows
- **rule**: a cancelled series only has Copy to a term

### &lt;!-- action: Save checks the fields, shows the errors and moves to the first one

- **phone**: below 1024px the Registration card comes first, above the settings; on a phone all cards run edge to edge

### Part of the page

- **ui-next**: Card | Text as="h2" "Details"
- **ui-next**: Field + TextInput | "Name", required: "Enter a name."
- **ui-next**: Field + NumberField | "Seats", required, with SwitchRow "No limit (drop-in)" beside it; hint "6 students are registered." / "Nobody is registered yet."
- **rule**: "Enter a whole number, 1 or more."; fewer than registered: "6 students are already registered. Enter 6 or more." With the switch on the number is disabled
- **ui-next**: Field + TextInput | "Term", always disabled, hint "A series stays in its term. To run it in another one, use Copy to a term."
- **ui-next**: Field + DateTimeField | "Registration opens", "Registration closes", both optional, with "Clear" under the month; "Choose a time after registration opens."; a date without a time, or the other way round: "Choose both a date and a time, or neither."
- **ui-next**: RadioGroupField | "Stop registration", three choices with explanations
- **ui-next**: Button | variant="primary" "Save details" and variant="outline" "Cancel", in the card's footer with Badge tone="neutral" "Unsaved"
- **rule**: the footer appears with the first change; every card saves only itself. All fields are disabled in a cancelled series
- **action**: Save checks the fields, shows the errors and moves to the first one. Worked: the footer goes away, toast variant="success" "Details saved". Failed: toast variant="destructive" "Couldn't save the details. Your changes are still here. Try again." Cancel puts back what was saved
- **phone**: fields stack; the footer's two buttons share the width

### &lt;!-- ui-next: AnchorButton | variant="link", "View sessi

- **ui-next**: Card | Text as="h2" "Who can register", one line under it
- **ui-next**: RadioGroupField | label for screen readers "Who can register": two choices with explanations
- **action**: Save audience: the same footer and rules; toasts "Audience saved" / "Couldn't save the audience. Your changes are still here. Try again."

### &lt;!-- action: Worked: the window closes, the card shows "Locks on …", toast varia

- **ui-next**: Card | Text as="h2" "Class section", the linked section under it
- **state**: only when the series is linked to a class section
- **ui-next**: RadioGroupField | "Must students be enrolled in it?": Off, Required, Overridable, each with its explanation
- **action**: Save restriction: the same footer and rules; toasts "Section restriction saved" / "Couldn't save the restriction. Your changes are still here. Try again."

### Set a lock time

- **ui-next**: Card | Text as="h2" "Registration" with the status Badge; Stat with Progress for the seats; the lock buttons; DefinitionList
- **rule**: stays in view while the settings scroll, from 1024px
- **ui-next**: Button | variant="outline": "Lock now" and "Set a lock time"; when locked only "Reopen registration"; with a lock time set "Lock now", "Change lock time" and, variant="ghost", "Remove lock time"
- **action**: Lock now and Reopen work at once: the status changes, toast variant="success" "Registration locked" / "Registration reopened" / "Lock time removed". Failed: toast variant="destructive" "Couldn't change registration. Try again." Set a lock time opens its window
- **rule**: no lock buttons once registration is closed or the series is past or cancelled
- **ui-next**: AnchorButton | variant="link", "View sessions": a link to the workshop, where the sessions are

### Set a lock time

- **ui-next**: DialogWindow | title "Set a lock time", one line under it, Cancel and Set lock time
- **state**: "Set a lock time"
- **ui-next**: Field + DateTimeField | "Lock registration at", required: "Choose a date and time." In the past: "Choose a time in the future."
- **action**: Worked: the window closes, the card shows "Locks on …", toast variant="success" "Lock time set". Failed: the window stays, toast variant="destructive" "Couldn't set the lock time. Try again."
- **phone**: 16px from the screen edges

### Copy to a term

- **ui-next**: DialogWindow | title "Copy to a term", explanation, Cancel and Copy series
- **state**: "Copy to a term"
- **ui-next**: Field + SelectField | "Term", required: "Choose a term."
- **action**: Worked: opens the new series, toast variant="success" "Series copied to &lt;term>". Failed: the window stays, toast variant="destructive" "Couldn't copy the series. Try again."

### Keep series

- **ui-next**: ConfirmDialog | title "Cancel “&lt;series>”?", red confirm button
- **state**: "Cancel series"
- **rule**: the text names what is lost: "This cancels the series and its &lt;n> upcoming sessions." or, when none is left, "This cancels the series. All its sessions are over."; then "The &lt;n> registrations are kept for the record." or "Nobody is registered."
- **action**: Worked: status becomes Cancelled, toast variant="success" "Series cancelled". Failed: toast variant="destructive" "Couldn't cancel the series. Try again."
- **phone**: the two buttons share the width

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "What you entered here will be lost.", buttons "Keep editing" and "Leave"
- **state**: "Leaving": a link, a tab or Back was pressed after something was changed. Closing the browser tab shows the browser's own question, as live
- **phone**: the two buttons share the width
