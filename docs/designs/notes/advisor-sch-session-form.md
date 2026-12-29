# New session · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New session | Scheduling › Workshops › Add session | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=default)
- [Filled in](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=filled)
- [Errors](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=errors)
- [Ends before it starts](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=end-before)
- [Leaving](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=leave)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=error-loading)
- [Series not found](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=not-found)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-session-form.html#state=error-saving)

## Page

Scheduling (staff) — Add session

## For

advisors and department staff who manage workshops

## Purpose

Adds one more session to an existing series, outside its usual pattern.

## Looks like

the current live form "New Session" (same five fields), with the series it belongs to named at the top. People, places and dates are invented.

## URL

/arm/ui/scheduling/staff/workshops/&lt;id>/series/&lt;series id>/sessions/create. Entries are not kept in the address.

## Known before load

the workshop's id, the series' id, the signed-in user, the institution.

## Data 

(paths seen on the live forms of the same workshop)
- The workshop and its series: /scheduling/workshops/api/workshops/&lt;id>.
- Organizers /scheduling/lookups/organizers and locations /scheduling/lookups/locations.

## Actions

fill in the form; add the session; cancel.

## Items

- Location choice: the name and the way to meet: "SSC 215 (in person)", "Advising meeting room (online)", "555-010-0142 (phone)". "No location" is the first and the default.

## Open questions

1. The seats start at 20 on the live form, whatever the series has. Should they start with the series' own number? And can one session have more or fewer seats than the series?
2. Are registered students told about the added session, and are they registered for it at once?
3. The live form does not check the organizer's calendar, though New series does. Should it?
4. May the session be in the past, or last longer than a day? Assumed: both are allowed, only the end must be after the start.
5. "No limit" exists for a series but not here. Is that meant for a drop-in series?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Add session

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Add session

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

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the form; no spinner

### Couldn't load the form

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the form", message "Nothing has been added. Check your connection and try again.", onRetry: fetches the series and the choices again

### This series no longer exists

- **state**: "Series not found": it was removed, or you may not see it
- **ui-next**: EmptyState | "This series no longer exists"

### Session details

- **ui-next**: Card | Text as="h2" "Session details", under it one line with the series: "For &lt;series>, &lt;workshop>. It meets &lt;pattern>."
- **phone**: the fields stack; the card runs edge to edge

### Couldn't add the session

- **ui-next**: Alert | tone="danger", title "Couldn't add the session", detail "Nothing was added and your entries are still here. Try again."
- **state**: "Error saving"

### Cancel

- **ui-next**: Field + DateTimeField | "Starts" and "Ends", both required: "Choose a date and time." End not after the start: "Choose a time after the session starts."
- **action**: choosing the start sets the end one hour later, as long as the end was not chosen by hand
- **ui-next**: Field + SelectField | "Organizer", required, starts with the signed-in user; "Location", starts with "No location"
- **ui-next**: Field + NumberField | "Seats", required, starts at 20: "Enter a whole number, 1 or more."

### Cancel

- **ui-next**: AnchorButton | variant="outline", "Cancel"
- **action**: a link to the workshop; asks first when something was entered

### Add session

- **ui-next**: Button | variant="primary", "Add session"; while saving disabled, "Adding…"
- **action**: checks the form; if something is wrong, shows the errors and moves to the first one. Worked: opens the workshop, toast variant="success" "Session added". Failed: the Alert above
- **rule**: always active
- **phone**: the two buttons share the width

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "What you entered here will be lost.", buttons "Keep editing" and "Leave"
- **state**: "Leaving": a link, a tab or Back was pressed after something was changed. Closing the browser tab shows the browser's own question, as live
- **phone**: the two buttons share the width
