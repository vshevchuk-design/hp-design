# Series roster · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Series roster | Scheduling › Workshops › Roster | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=default)
- [Full](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=full)
- [Over the limit](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=over)
- [Many rows, no limit](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=many)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=empty)
- [Register students](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=register)
- [Finding a student](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=searching)
- [No student found](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=no-student)
- [Students chosen](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=picked)
- [More than seats left](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=too-many)
- [Register, error](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=register-error)
- [Some not registered](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=partial)
- [Unregister](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=unregister)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=error-loading)
- [Series not found](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=not-found)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-roster.html#state=error-saving)

## Page

Scheduling (staff) — Series roster

## For

advisors and department staff who manage workshops

## Purpose

Shows who is registered for a series of a workshop, and lets staff register or unregister students.

## Looks like

the current live roster (same columns and actions). The form for registering moved from the top of the page into a side panel, so the list comes first. People are invented.

## URL

/arm/ui/scheduling/staff/workshops/&lt;id>/series/&lt;series id>/roster. On the live system the Roster button of a workshop opens the same content in a side panel. The page number and rows per page should be kept in the address.

## Known before load

the workshop's id, the series' id, the signed-in user, the institution.

## Seen live

the empty roster, a roster with one student, and the list of students found while typing. Not seen: results after registering (their texts come from the app), a full series, and what Unregister asks. Nothing that saves was pressed.

## Data

- The workshop, its series and seats: /scheduling/workshops/api/workshops/&lt;id> (seen on the live page).
- Registered students, and the students found while typing: OPEN QUESTIONS 1.

## Actions

register one or more students, also past the limit; unregister a student; change page and rows per page.

## Items

- Row: student's name and ID; when they registered; Unregister.
- Seats line: "14 of 20 seats open · 6 registered"; full "No seats left · 20 registered"; over the limit "2 over the limit · 22 registered for 20 seats"; no limit "134 registered · no limit".
- Student found: name, ID. Someone already on the roster is shown, disabled, with "Registered".

## Open questions

1. Which calls fill the roster and the student search.
2. Does Unregister ask first on the live page? The window here is assumed. Is the student told?
3. The live roster shows only names. The ID is added here because two students can have the same name. Is it in the answer?
4. In what order are students listed? Assumed: the latest first. Is a search wanted for long rosters? The live page has none.
5. Can the server say why a student could not be registered (already registered, not eligible, full)? The live page gives only the number; the reason under each name here needs it.
6. Can staff still register students for a series that is locked, past or cancelled? Not limited on the live page.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Roster

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Roster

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

### Loading the roster

- **state**: "Loading"
- **ui-next**: SkeletonLine | the shape of the rows; no spinner

### Couldn't load the roster

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the roster", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the series and its roster again

### This series no longer exists

- **state**: "Series not found": it was removed, or you may not see it
- **ui-next**: EmptyState | "This series no longer exists"

### Series 1

- **ui-next**: Toolbar | the series and its seats on the left, Register students on the right
- **action**: the series' name is a link to Manage series
- **phone**: the button goes under the text, full width

### Register students

- **data**: seats and the number registered, see ITEMS; refreshed after every change

### Register students

- **ui-next**: Button | variant="primary", plus icon, "Register students"
- **action**: opens the Register students panel, empty

### Registered students

- **ui-next**: Card
- **ui-next**: Table | columns Student, Registered, and a last one with only a screen-reader heading "Actions"
- **ui-next**: Button | variant="outline", size="sm", "Unregister", accessible name "Unregister &lt;student>"
- **action**: opens the question below
- **ui-next**: EmptyState | "No students registered yet"
- **phone**: below 1024px each student is a card. Tablet: one line, name and ID, then "Registered" above the time, Unregister on the right. Phone: name and ID, when they registered, Unregister full width at the bottom

### Register students

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–6 of 6" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, on two lines

### Register students

- **ui-next**: Sheet | title "Register students", one line under it, Register and Cancel at the bottom
- **state**: "Register students"
- **action**: X, Cancel, Esc or a click outside closes it and drops the choice
- **phone**: full screen width

### Students

- **ui-next**: Alert | tone="danger", title "Couldn't register the students", detail "Your choice is still here. Try again."
- **state**: "Error saving"
- **ui-next**: Alert | tone="warning", title "Registered 2 of 3 students", detail "1 could not be registered and is still below."
- **state**: "Some not registered": the registered ones are already on the roster

### Students

- **ui-next**: MultiSelectCombobox | label "Students", required, placeholder "Name or student ID"; the list opens under the field while typing, name and ID in each row
- **data**: students found while typing, after a short pause
- **state**: searching: LoadingState label "Searching"; nothing found: EmptyState "No students found"; failed: InlineAlert tone="error" "Couldn't search. Try again."
- **action**: a click adds the student to the list below, empties the field and keeps it ready for the next one
- **rule**: nobody chosen: "Choose at least one student."

### Register students

- **ui-next**: LabelValue | one row per chosen student with Avatar, name, ID and IconButton variant="ghost", aria-label "Remove &lt;name>"; after a partial result the reason in red under the name

### Register students

- **ui-next**: CheckboxRow | "Register past the limit", hint with the seats left
- **rule**: not shown for a series with no limit. Off every time the panel opens
- **rule**: more students than seats left and this is off: error under it "Only &lt;n> seats are left. Remove some students or register past the limit."

### Register students

- **ui-next**: Button | variant="primary"; "Register" and the number: "Register 3 students"; while saving disabled, "Registering…"
- **action**: Worked: the panel closes, roster and seats refresh, toast variant="success" "Student registered" / "3 students registered". Some failed: the panel stays, see the Alert. All failed: the other Alert
- **rule**: always active

### They lose their place in all upcoming sessions of Series 1, and the seat becomes

- **ui-next**: ConfirmDialog | title "Unregister &lt;student>?", red confirm button
- **state**: "Unregister". Text assumed, OPEN QUESTIONS 2
- **action**: Worked: the row goes away, the seat is free, toast variant="success" "&lt;student> unregistered". Failed: the window stays, toast variant="destructive" "Couldn't unregister the student. Try again."
- **phone**: the two buttons share the width
