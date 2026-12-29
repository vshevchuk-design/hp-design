# Recurring series · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Recurring series | Scheduling › Appointments › the recurring series | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=default)
- [Group](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=group)
- [Finished](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=finished)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=many)
- [No appointments](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-recurring.html#state=error-loading)

## Page

Scheduling (staff) — Recurring series

## For

advisors who repeat an appointment with the same student or group

## Purpose

Shows every appointment of one repeating series in one place: which are done, which are still to come.

## Looks like

the Appointments page and the appointment's details, in the same words and colours. People are invented.

## URL

/arm/ui/scheduling/staff/series/&lt;series id>.

## Known before load

the series' id, the signed-in advisor, the institution.

## Seen live

only the empty page: the title "Recurring series", "Back to appointments", and "This series has no occurrences. It may have been fully canceled or removed." No repeating appointment existed on the live system.
ASSUMED, everything else: the head comes from what Add appointment asks for a series (name, student, service, pattern, length, location); the list has the columns of Appointments. The page only shows; nothing is changed here. Check the page against the real one before building.

## Data

- The advisor's appointments: /scheduling/appointments/api/as-organizer (seen on the live page; the series seems to be picked out of this list).

## Actions

open one appointment; open the student's record; change page and rows per page.

## Items

- Title: the series' name; without one, "Recurring series".
- Head: Avatar, student and ID (a group: "Group of 4" and the names); service and length; the pattern in words, "Every Monday at 11:00 AM"; location.
- Progress line: "3 of 8 done · 3 to come · 1 no-show · 1 cancelled"; only the parts that are not 0. "Done" counts the completed ones.
- Row: day, start and end time; location, "No location" when there is none; status Badge; View.
    Status Badge: Upcoming violet; Checked in and In progress blue; Past amber (its time is over and nobody closed it); Completed tone="success"; No-show tone="danger"; Cancelled tone="neutral".

## Open questions

1. What does the live page show when the series has appointments? See ASSUMED.
2. Which link opens this page? None was found on the pages seen. Suggested: "Part of a series" in the appointment's details.
3. Can the whole series be changed from here (moved, or the rest cancelled)? Not drawn, because it was not seen. Today the rest can be cancelled from one appointment: Cancel, "This and all remaining meetings".
4. Can the page be opened for another advisor's series?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Weekly check-ins

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Weekly check-ins

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Appointments"
- **action**: a link to Appointments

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

### Loading the series

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the head and the list. The title in the TopBar is "Recurring series" until the name is known

### Couldn't load this series

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this series", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### No appointments in this series. It may have been cancelled or removed.

- **state**: "No appointments": the series was cancelled or removed
- **ui-next**: EmptyState | "No appointments in this series. It may have been cancelled or removed."

### Series

- **ui-next**: Card + DetailHeader | Avatar, the student's name as Text as="h2" and a link to the student's record, the ID under it. A group has no link
- **ui-next**: DefinitionList | three facts: Service, Repeats, Location
- **phone**: the facts stack

### Appointments

- **ui-next**: Text | as="h2" "Appointments" and the progress line, see ITEMS

### Appointments

- **ui-next**: Card
- **ui-next**: Table | columns When, Location, Status, and a last one with only a screen-reader heading "Actions"; the earliest first
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;day, time>": a link to the appointment's details
- **phone**: below 1024px each appointment is a card. Tablet: one line, day and time, location, status, View. Phone: day and time, status top right, location, View full width

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–8 of 8" and page buttons on the right
- **phone**: centred, on two lines
