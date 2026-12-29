# Workshops · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Workshops | Scheduling › Workshops | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=default)
- [Series shown](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=expanded)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=filters)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=no-results)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=delete)
- [Just deleted](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=deleted)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=loading)
- [Series loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=loading-series)
- [Series error](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=error-series)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=error-loading)
- [Error deleting](https://hp-design-brown.vercel.app/designs/advisor-sch-workshops.html#state=error-saving)

## Page

Scheduling (staff), Workshops

## For

advisors and department staff who run group sessions

## Purpose

Finds a workshop, shows how full it is, and leads to its series and rosters.

## Looks like

the current live page (same filters, columns, row actions and expandable rows), drawn like the HighPoint design pages. Names are invented samples.

## URL

/arm/ui/scheduling/staff/workshops. The live address keeps nothing; keep the search text, filters, sorting, page and rows per page, so Back from a workshop returns to the same place.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Seen live

the list, the filter lists, a row's menu, and rows opened to show their series. Delete was not pressed; its window and the statuses Full, Upcoming, Closed and No series come from the app's own texts.

## Data

- Workshops, and the series of an opened row: /scheduling/workshops/api/workshops (seen on the live page; opening a row made no other call that could be told apart)
- Careers for the filter: /scheduling/lookups/career (seen)
- Campuses for the filter: /scheduling/lookups/location-campuses (seen on the live page)

## Actions

search by name; filter by department, career and campus; sort; open a row to see its series; open a workshop; open a series' roster; edit; delete; start a new workshop; change page and rows per page.

## Items

- Workshop row: name (a link); under it, only for Supplemental Instruction, the course as "MATH 101 · College Algebra"; department; status Badge; seats; one Button; a menu.
    "View only" Badge: you can see the workshop but not change it. Its Button says "View" instead of "Manage" and it has no menu. "Inactive" Badge: the workshop is switched off.
    Status: Open tone="success"; Full tone="warning"; Upcoming violet; Closed, Past and No series tone="neutral".
    Seats: "14 of 20 open" with a bar of the seats taken. No capacity: "No limit". More students than seats: "Over by 2" in red. Past or no series: "–". The number is for the series that are open now.
- Series line: name; term and career, or "Open to all students"; "6 of 20 registered"; "Next: Fri, Dec 11, 3:00 PM" when something is still to come; Roster.

## Open questions

1. Does the server or the page filter, sort and page the list?
2. The live series lines have no name, so two series of the same term look the same. Can the list also send the name, as drawn here?
3. What does Campus filter by, the location of the sessions or the workshop? On the live page it is always disabled.
4. When several series are open, are the seats added up, or is it the number of the next one? The app also has a text "&lt;n> cohorts open".
5. On the details page people with "View only" can't open the roster, but in this list the link works for them. Which one is right? Drawn as in the list.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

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

### Search workshops by name

- **ui-next**: Toolbar | search, department and Filters on the left, New workshop on the right; always one row from 768px
- **phone**: one row: the search, a Button "Filters" and New workshop as a plus icon. Department, Career, Campus and Sort by go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Search workshops by name

- **ui-next**: SearchField | placeholder "Search by name"
- **rule**: no visible label on purpose; keep one for screen readers. Filters while typing, upper and lower case are the same, goes back to page 1

### All departments

- **ui-next**: SelectField | "All departments", then every department that has workshops
- **rule**: no visible label: the first choice names the filter; keep an accessible label "Department"

### Filters

- **ui-next**: Popover | trigger Button variant="outline", tune icon, "Filters", with a CountBadge when career or campus is set. Holds SelectField "Career", "Campus" and "Sort by", and Button variant="ghost" "Clear"
- **action**: every choice works at once and goes back to page 1. Clear puts all three back
- **rule**: Sort by: Name (A–Z) at first, Name (Z–A), Newest, Oldest, Department. Sorting doesn't count in the badge. Campus is disabled when the institution has no campuses, as on the live page
- **phone**: icon and the word "Filters"; opens the Sheet described above instead of this Popover

### New workshop

- **ui-next**: AnchorButton | variant="primary", size="base", plus icon, "New workshop"
- **action**: a link to the New workshop page (/workshops/create)
- **rule**: only for people who may create workshops

### Loading workshops

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load workshops

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load workshops", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Workshops

- **ui-next**: Card
- **ui-next**: Table | columns Workshop, Department, Status, Seats, and a last column with only a screen-reader heading "Actions"
- **data**: one row per workshop, as in ITEMS
- **ui-next**: IconButton | variant="ghost", size="sm", chevron before the name, aria-label "Show series of &lt;name>" / "Hide series of &lt;name>", aria-expanded
- **action**: opens a row under the workshop with one line per series; several can be open. While it loads: SkeletonLine. No series: "No series yet". Failed: InlineAlert tone="error" "Couldn't load the series." with Button variant="link" "Try again"
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS. "View only" and "Inactive" stand after the name, tone="neutral"
- **ui-next**: Progress | the seats taken, 4px high, next to the text; hidden from screen readers
- **ui-next**: AnchorButton | variant="tint", size="sm", "Manage" or "View", accessible name "Manage &lt;name>"
- **action**: the name and this button are links to the workshop (/workshops/&lt;id>)
- **ui-next**: DropdownMenu | trigger IconButton variant="ghost", more icon, aria-label "More actions for &lt;name>": Edit (a link to /workshops/&lt;id>/edit) and, red, Delete, which opens the Delete window
- **ui-next**: AnchorButton | variant="outline", size="sm", "Roster" in a series line, accessible name "Roster of &lt;series>, &lt;workshop>": a link to /workshops/&lt;id>/series/&lt;series id>/roster
- **ui-next**: EmptyState | none at all: "No workshops yet"; nothing found: "No workshops match your filters"
- **state**: "Empty", "No results", "Series shown", "Series loading", "Series error"
- **phone**: below 1024px each workshop is a card: name with its chevron, status top right, then Department and Seats; the series open inside the card, each with its facts under the name; Manage and the menu at the bottom

### Its active series are cancelled. Registrations that already exist are kept for h

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–7 of 7" and page buttons on the right
- **rule**: hidden when nothing is listed. The live page starts at 20 rows per page
- **phone**: centred, on two lines

### Its active series are cancelled. Registrations that already exist are kept for h

- **ui-next**: ConfirmDialog | title "Delete &lt;name>?", text "Its active series are cancelled. Registrations that already exist are kept for history.", buttons "Keep workshop" and, red, "Delete workshop"
- **state**: "Delete", after Delete in a row's menu
- **action**: deletes the workshop; while it works the button is disabled and says "Deleting…". Worked: the window closes, the row disappears, toast variant="success" "Workshop deleted". Failed: the window stays and shows Alert tone="danger", title "Couldn't delete the workshop", detail "Nothing has changed. Try again."
- **phone**: 16px from the screen edges; the buttons share the row
