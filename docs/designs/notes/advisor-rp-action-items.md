# Action items report · Reports

Prototype: https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Action items report | Reports › Action Items |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=default)
- [Choosing dates](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=dates)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=filters)
- [Filters, a list open](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=filter-list)
- [Filtered](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=filtered)
- [Filters kept open](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=pinned)
- [Details, closed](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=details)
- [Details, open](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=details-open)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=error-loading)
- [Download failed](https://hp-design-brown.vercel.app/designs/advisor-rp-action-items.html#state=error-download)

## Page

Reports, Action items

## For

advisors, managers and administrators who need to see or export what was asked of whom

## Purpose

Lists every action item created in a period, open and closed, with who has it, how it ended and how long it took, and downloads it as a file.

## Looks like

rebuilt from the live page. The live table has 24 columns in one row and scrolls sideways; here the row has the six things people compare, and View opens a Sheet with the rest. No field is dropped: ITEMS says where each one went. The file still has every column.

## URL

/arm/ui/reports/action-items?filters={"startDate","endDate","types":[],"departments":[],"members","outcomes":[],"locked"}&pagination={"pageSize":25,"pageIndex":0}. Dates, filters, page and rows per page are kept, as on the live page. The open Sheet and the kept-open filters are not.

## Known before load

the signed-in user and the institution chosen in Preferences; today's date, for the default range.

## Data

/arm/api/graphql (the only data call seen on the live page; which query fills what: OPEN QUESTIONS 6).
- Action items for the dates and filters, one page at a time, with the total.
- Choices for the filters: types, departments, outcomes; people for "Assigned to".

## Actions

change the dates; filter; keep the filters open above the list; change page and rows per page; open an item to read it; open the student's record; download the report. The page only reads, it changes nothing.

## Items

- Row: student (Avatar, name, Student ID); type with "ID &lt;id>" under it; who it is assigned to; created date with "by &lt;name>"; status; time to close; View.
- Assigned to: the person with their department under the name; nobody in particular = the group icon and the department.
- Status: "Open" Badge tone="primary", "Closed" Badge tone="success" with the outcome under it.
- Time to close: whole days ("3 days"); less than one day in hours ("5 hours"); less than one hour "Under 1 hour"; open items "–". The live page has two columns, hours and days, both rounded down.
- Sheet: Assigned to, Department, Created (date, time, by), Last updated (date, time, by), Outcome, Time to close (days and hours), Institution; "Class" with Course, Section, Class number, Session, Term; "Initial comment" and "Closing comment", each with its date and time. A field without a value is left out; "Class" is left out when the item came from no class.

## Open questions

1. Dates are marked required in the live filters, yet each has a "Clear" in its chip. May the report run without dates? Here they always have a value.
2. "Assigned to" is a plain text box on the live page. It is drawn as a list of people with search, like "Created by" on the Notes report. Can the server give that list, and can several people be chosen?
3. The live page offers no sorting and shows the oldest first. Should this list be sortable (for example by time to close)? Not drawn.
4. Times show the time zone of the institution on the live page. Is it the same in the file?
5. Does the file hold all 24 columns, and is there a limit on rows? The download was not pressed.
6. Which query fills the list, the total and each filter's choices.
7. No live item had a class, so the texts of the class fields are assumed from the column names.
8. The student's name in the Sheet is a link to their record; the live report has no links. Show it only when the user may open the record.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Reports

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Action Items

- **ui-next**: Tabs | the pages of Reports; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Created

- **ui-next**: Toolbar | the dates on the left, Filters and Download CSV on the right
- **rule**: one layout per width, nothing wraps in between
- **phone**: from 768 to 1023px Download is an icon. Below 768px: the dates, each full width, then Filters and the download icon on one row

### Created

- **ui-next**: none | needs a new component: DateRangePicker, drawn in hp-design and already used on Action Items. One field: earlier, "Created Sep 29 – Dec 28, 2026", later; the middle opens a Popover with two Calendars
- **data**: starts as the last 90 days, ending today, by the date the item was created
- **action**: earlier and later move the whole range by its own length and reload the list. In the Popover the first click sets the start, the second the end; nothing changes until Apply. Reset goes back to the last 90 days
- **rule**: later is disabled when the range ends today. These dates replace the live page's Start Date and End Date filters
- **phone**: one month at a time

### Filters

- **ui-next**: Button | variant="outline", size="base", filter icon, "Filters", with a CountBadge of the filters in use (hidden at 0; the dates are not counted, they show in their own field)
- **action**: opens the Filters Sheet
- **rule**: while the filters are kept open above the list the button moves to them

### Download CSV

- **ui-next**: Button | variant="outline", size="base", download icon, "Download CSV"; while the file is prepared disabled, "Preparing…"
- **action**: downloads every row that matches the dates and filters, not only this page. Worked: toast variant="success" "The file is downloading". Failed: toast variant="destructive" "Couldn't download the report. Try again." (State "Download failed")
- **rule**: disabled while the list is loading or empty
- **phone**: icon only, aria-label "Download CSV"

### Filters

- **ui-next**: FilterChip | one per filter in use, "Type: Advising Referral +1", with a remove X (aria-label "Remove filter Type"); Button variant="link" "Clear filters" after them
- **state**: only while a filter is in use. The dates get no chip
- **action**: X removes that filter, Clear filters removes all of them; the list reloads from page 1. The dates stay

### Filters

- **ui-next**: Card | the same filter form as in the Sheet, three fields in a row, with the pin, Clear and Apply filters
- **state**: "Filters kept open", after the pin in the Sheet. The live panel can be pinned, or laid out above the list; here that is one choice
- **phone**: two fields in a row on a tablet. Below 768px it is never kept open, it would push the list off the screen: the pin is hidden and the filters open in the Sheet

### Loading the report

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows, no spinner

### Couldn't load the report

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the report", message "Check your connection and try again.", onRetry: loads the list again with the same dates and filters

### Action items report

- **ui-next**: Card
- **ui-next**: Table | columns Student, Action item, Assigned to, Created, Status, Time to close, and a last one with only a screen-reader heading "Actions"; not sortable, oldest first (OPEN QUESTIONS 3)
- **ui-next**: Avatar | initials on a colour picked from the name; decorative
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View &lt;type>, &lt;student>"
- **action**: opens the item's Sheet
- **ui-next**: EmptyState | nothing in these dates: "No action items created Sep 29 – Dec 28, 2026"; with filters: "No action items match your filters"
- **phone**: below 1024px every row is a card. Tablet: student on top with the status and outcome on the right, then the rest side by side, label above value. Phone: the same top line, then label and value on one line each; View full width at the bottom

### Filters

- **ui-next**: TablePaginationControl | "Rows per page" 25 (default), 50 or 100 on the left, "1–17 of 17" and page buttons on the right; this is also the live page's "17 results"
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, on two lines

### Filters

- **ui-next**: Sheet | title Text as="h2" "Filters", IconButton "Keep filters open above the list", IconButton "Close"
- **action**: X, Esc or a click outside closes it without applying
- **phone**: full screen width

### Keep filters open above the list

- **ui-next**: IconButton | variant="ghost", size="sm", pin icon, pressed when on
- **action**: on: the Sheet closes and the form stays above the list, with what is chosen. Off: the form goes away and the Filters button is back; choices that were not applied are dropped

### Clear

- **ui-next**: Field + MultiSelectCombobox | "Type", "Department" (the one it is assigned to), "Assigned to" (OPEN QUESTIONS 2), "Outcome"; each with search, "Select all" / "Clear" and the number selected; the field shows the first choice and "+2"
- **ui-next**: Field + SelectField | "Status": Any status (default), Open, Closed
- **rule**: several choices in one filter mean any of them; different filters must all match. Outcome finds only closed items. "Select all" selects what the search inside the list shows
- **state**: a search inside a list finds nothing: "No matches"

### Clear

- **ui-next**: Button | "Clear" variant="ghost": empties the form; "Apply filters" variant="primary"
- **rule**: the live panel also has "Default", which puts back the last 90 days. The dates are not in this form, so "Reset" in the date Popover does it
- **action**: Apply filters closes the Sheet, loads the list from page 1 and keeps the filters in the address. Clear changes only the form

### Close

- **ui-next**: Sheet | one action item, 560px wide, read only. Closes on X, Esc or a click outside
- **ui-next**: Text | as="h2" the type; under it Badges: the status, and "ID 2107" tone="neutral"
- **ui-next**: Avatar + Text | the student: name (a link to their record, OPEN QUESTIONS 8) and Student ID
- **ui-next**: DefinitionList | the facts, then "Class" (ITEMS)
- **ui-next**: Text | "Comments" as="h3"; "Initial comment" and "Closing comment", each with its date and time, line breaks kept
- **phone**: full screen width
