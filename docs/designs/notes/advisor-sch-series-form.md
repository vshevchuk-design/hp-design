# New and reschedule series · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New series | Scheduling › Workshops › New series | Advisor > Scheduling |
| Reschedule series | Scheduling › Workshops › Reschedule series | Advisor > Scheduling |

## States to look at

- [New](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=default)
- [New, one session](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=filled)
- [One session, conflict](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=conflict)
- [New, recurring](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=recurring)
- [Recurring, conflicts](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=conflicts)
- [All students, no limit](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=all-students)
- [New, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=errors)
- [Reschedule](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=reschedule)
- [Reschedule, changed](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=changed)
- [Reschedule, nothing changed](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=nothing-changed)
- [Checking dates](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=checking)
- [Error, checking dates](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=check-failed)
- [Leaving](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=leave)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=error-loading)
- [Series not found](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=not-found)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-series-form.html#state=error-saving)

## Page

Scheduling (staff) — New series, and Reschedule series

## For

advisors and department staff who manage workshops

## Purpose

Plans a new series of a workshop, or moves an existing series to a new day, time, organizer or location.

## Looks like

the current live forms (same fields, choices and meaning), drawn like Add appointment. One page with two uses, because the schedule part is the same. People, places and dates are invented.

## URL

new: /arm/ui/scheduling/staff/workshops/&lt;id>/series/create. Reschedule: /arm/ui/scheduling/staff/workshops/&lt;id>/series/&lt;series id>/reschedule. Entries are not kept in the address.

## Known before load

the workshop's id (and the series' id), the signed-in user, the institution.

## Data 

(paths seen on the live page)
- The workshop and its series: /scheduling/workshops/api/workshops/&lt;id>.
- Choices: careers /scheduling/lookups/career; terms of the chosen career /scheduling/lookups/term; organizers /scheduling/lookups/organizers; locations /scheduling/lookups/locations.
- Conflicts of the dates with the organizer's calendar: /scheduling/calendar-conflicts-check, asked again after every change of organizer, dates, time or length.

## Actions

fill in the form; leave single dates out; create the series, or reschedule it; go back.

## Items

- Titles: new: "New series". Reschedule: "Reschedule &lt;series>".
- Location choice: the name and the way to meet: "SSC 215 (in person)", "Advising meeting room (online)", "555-010-0142 (phone)". "No location" is the first and the default.
- Kinds of date in the preview, colour and words: Session (blue); On the organizer's calendar or teaching (amber); Holiday or exam (red); Another appointment or session (violet); Skipped (grey, crossed out).
- The pattern in words: "Every Monday, 8 times"; "Every 2 weeks on Monday and Wednesday until Fri, Apr 2, 2027"; "Every day, 5 times"; "Every 3 days, 5 times".
- Changes listed when rescheduling: Schedule type, Organizer, Location, First session, Length, Repeats, Skipped dates. Only those that differ from how the series runs now.

## Open questions

1. The live Reschedule form opens empty (no organizer, a made-up pattern: Mondays at 9:00, 8 times). Here it opens with how the series runs now, so people change only what is different. Can the server give the current pattern?
2. Are students and the organizer told about the new times? If so, the page should say it next to the button.
3. If the new pattern has fewer dates than there are upcoming sessions, what happens to the ones left over? And if it has more, are new sessions added?
4. Career, term, organizer and first session have no required mark on the live page. Here the organizer and the first session are required, because without an organizer the live page finds no dates. Are career and term needed when only students of that career and term may register?
5. Do the registration dates have to be in order and before the first session? Assumed only: closing after opening.
6. Is there a longest series? The preview here stops at 100 dates.
7. The live date preview also colours dates that clash but creates them anyway. Is that meant?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### New series

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New series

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

### Loading the form

- **state**: "Loading", while the workshop and the choices are being fetched
- **ui-next**: SkeletonLine | the shape of the form and the summary; no spinner

### Couldn't load the form

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the form", message "Nothing has been saved. Check your connection and try again.", onRetry: fetches the workshop and the choices again

### This series no longer exists

- **state**: "Series not found": the workshop or the series was removed, or you may not see it
- **ui-next**: EmptyState | "This series no longer exists"

### &lt;!-- ui-next: RadioGroupField | "Stop registration",

- **phone**: below 1024px the summary goes under the form; on a phone both cards run edge to edge and fields that stood side by side stack

### Series

- **ui-next**: Card | parts with a Separator between them, each with a Text as="h2": "Series", "Registration", "Schedule"

### &lt;!-- ui-next: RadioGroup

- **rule**: "Series" and "Registration" are only for a new series. Rescheduling never changes them
- **ui-next**: Field + TextInput | "Name", required. Empty: "Enter a name."
- **ui-next**: RadioGroupField | "Who can register": "Students in the career and term below", "All students" with the hint "The career and term are then only used for holidays and term dates."
- **ui-next**: Field + SelectField | "Career" and "Term". Term is disabled until a career is chosen and says "Choose a career first"; changing the career empties it

### &lt;as

- **ui-next**: Field + NumberField | "Seats", required, starts at 20, with a SwitchRow "No limit (drop-in)" beside it
- **action**: with the switch on, the number is disabled and is not used
- **rule**: "Enter a whole number, 1 or more."
- **ui-next**: Field + DateTimeField | "Registration opens" and "Registration closes", both optional. Closing before opening: "Choose a time after registration opens." A date without a time, or the other way round: "Choose both a date and a time, or neither." "Clear" under the month empties it
- **ui-next**: RadioGroupField | "Stop registration", three choices, each with a line of explanation

### Summary

- **ui-next**: Text | when rescheduling: how the series runs now, and what stays: sessions before the first new date, and all registrations
- **ui-next**: RadioGroupField | "One session" or "Recurring series"
- **action**: "Recurring series" shows the repeat fields and the date preview
- **ui-next**: Field + SelectField | "Organizer", required: "Choose an organizer."; "Location"
- **ui-next**: Field + DateTimeField | "First session", required: "Choose a date and time." When rescheduling it is called "First session at the new time"
- **ui-next**: Field + NumberField | "Length" in minutes, starts at 60, steps of 5; "Every" with "week(s)" or "day(s)"
- **ui-next**: RadioGroupField | "Repeats": Weekly, Daily; "Ends": "After" + NumberField + "sessions", or "On date" + DateField; the field of the other choice is disabled
- **ui-next**: ChipSelect | several choices, "On", the seven days; only for Weekly. None: "Choose at least one day."
- **phone**: the seven days share one row

### Summary

- **ui-next**: Card | Text as="h2" "Summary", DefinitionList, the primary Button
- **data**: only what is chosen in the form; "Not chosen yet" for what is missing. When rescheduling: the changes as small Badge tone="neutral", or "No changes yet"
- **rule**: stays in view while the form scrolls, from 1024px

### Nothing was saved and your entries are still here. Try again.

- **ui-next**: Alert | tone="danger", title "Couldn't create the series" / "Couldn't reschedule the series", detail "Nothing was saved and your entries are still here. Try again."
- **state**: "Error saving"

### Cancel

- **ui-next**: InlineAlert | tone="error", "Change something first." after pressing the button with nothing changed

### Cancel

- **ui-next**: Button | variant="primary", "Create series" or "Reschedule series"; while saving disabled, "Creating…" / "Rescheduling…"
- **action**: checks the form; if something is wrong, shows the errors and moves to the first one. Worked: opens the workshop, toast variant="success" "Series created" / "Series rescheduled". Failed: the Alert above
- **rule**: always active

### Cancel

- **ui-next**: AnchorButton | variant="outline", "Cancel"
- **action**: a link to the workshop; asks first when something was entered or changed

### Leave without saving?

- **ui-next**: Calendar | two months side by side, colours as in ITEMS, arrows for later months. A click on a date of the series leaves it out ("Skipped"); a second click puts it back. Other days can't be picked. Accessible name of a day: "Monday, January 25, session"
- **ui-next**: Text | the list of conflicts: date, what it clashes with, and Button variant="outline", size="sm" "Skip" / "Keep" (accessible name with the date). At most 5, then Button variant="link" "Show all &lt;n>"
- **rule**: shown once there is an organizer, a first session and a complete pattern; before that EmptyState "Choose an organizer to see the dates"
- **state**: "Checking dates": the dates are shown at once, with "Checking for conflicts…" under the pattern. "Error, checking dates": InlineAlert tone="error" "Couldn't check for conflicts." with Button variant="link" "Try again"; the series can still be saved
- **state**: "One session, conflict": instead of the calendar an Alert tone="warning": title "&lt;organizer> isn't free then", detail: what the date clashes with and "You can still create the series."
- **phone**: one month at a time, with the same arrows
- **ui-next**: ConfirmDialog | title "Leave without saving?", text "What you entered here will be lost.", buttons "Keep editing" and "Leave"
- **state**: "Leaving": a link, a tab or Back was pressed after something was changed. Closing the browser tab shows the browser's own question, as live
- **phone**: the two buttons share the width
