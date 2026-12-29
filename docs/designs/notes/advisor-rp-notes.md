# Notes report · Reports

Prototype: https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Notes report | Reports › Notes |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=default)
- [Choosing dates](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=dates)
- [Any date](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=any-date)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=filters)
- [Filters, department chosen](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=filters-chosen)
- [Filtered](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=filtered)
- [Filters kept open](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=pinned)
- [Note](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=details)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=error-loading)
- [Download failed](https://hp-design-brown.vercel.app/designs/advisor-rp-notes.html#state=error-download)

## Page

Reports, Notes

## For

advisors, managers and administrators who need to find or export advising notes

## Purpose

Lists the advising notes written in a period, lets the user read one, and downloads the list as a file.

## Looks like

rebuilt from the live page, the same layout as the Action items report next to it. Seven columns became five: Department sits under the advisor, Topic under the category. Reading a note opens a Sheet that also says whose note it is; the live window shows only the text.

## URL

/arm/ui/reports/notes?filters={...}&pagination={"pageSize":25,"pageIndex":0}. Dates, search, filters, page and rows per page are kept, as on the live page. Student IDs should not be in the address (OPEN QUESTIONS 2).

## Known before load

the signed-in user and the institution chosen in Preferences; today's date, for the default range.

## Data

/arm/api/graphql (the only data call seen on the live reports; which query fills what: OPEN QUESTIONS 5).
- Notes for the dates, search and filters, one page at a time, newest first, with the total: student, advisor, department, category, topic, created, updated, text.
- Choices for the filters: people, departments, the categories of the chosen department, the topics of the chosen category.

## Actions

change the dates; search the text of the notes; filter; keep the filters open above the list; change page and rows per page; open a note to read it; download the report. The page only reads, it changes nothing.

## Items

- Row: student (Avatar, name); advisor with the department under the name; category with the topic under it (left out when there is none); created date with the time under it; updated the same way, "–" when the note was never changed; View.

## Open questions

1. The live page shows the student's name only, though the filter works by Student ID. Two students can share a name: can the list give the ID too?
2. The live address holds every filter, Student IDs included. Can those stay out of it?
3. Which notes may a user see here: all of the institution, their departments', or only their own? Is a note that is hidden from others left out of the file as well?
4. Does the file hold the text of the notes? The download was not pressed.
5. Which query fills the list, the total and each filter's choices.
6. May only one of the two dates be set, as the live filters allow? Here it is both or none.
7. Is "Search in notes" the exact phrase or any of the words?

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

- **ui-next**: Toolbar | the dates on the left, then the search, Filters and Download CSV on the right
- **rule**: one layout per width, nothing wraps in between
- **phone**: two rows: the dates with Download as an icon, then the search with Filters. From 768 to 1023px Download is an icon and the search has its own row

### Created

- **ui-next**: none | needs a new component: DateRangePicker, drawn in hp-design and already used on Action Items. One field: earlier, "Created Sep 29 – Dec 28, 2026", later; the middle opens a Popover with two Calendars
- **data**: starts as the last 90 days, ending today, by the date the note was created
- **action**: earlier and later move the whole range by its own length and reload the list. In the Popover the first click sets the start, the second the end; nothing changes until Apply. Reset goes back to the last 90 days. "Any date" removes the dates; the field then says "Created any date" and the two arrows are disabled
- **rule**: later is disabled when the range ends today. These dates replace the live page's Start Date and End Date filters
- **phone**: one month at a time

### Search in notes

- **ui-next**: SearchField | placeholder "Search in notes"
- **rule**: no visible label on purpose; a screen-reader label "Search in notes". Looks in the text of the notes, not in names (the live filter "Search Description")
- **action**: filters 300 ms after typing stops and goes back to page 1; X clears

### Filters

- **ui-next**: Button | variant="outline", size="base", filter icon, "Filters", with a CountBadge of the filters in use (hidden at 0; the dates and the search are not counted, they show in their own fields)
- **action**: opens the Filters Sheet
- **rule**: while the filters are kept open above the list the button moves to them

### Download CSV

- **ui-next**: Button | variant="outline", size="base", download icon, "Download CSV"; while the file is prepared disabled, "Preparing…"
- **action**: downloads every row that matches the dates and filters, not only this page. Worked: toast variant="success" "The file is downloading". Failed: toast variant="destructive" "Couldn't download the report. Try again." (State "Download failed")
- **rule**: disabled while the list is loading or empty
- **phone**: icon only, aria-label "Download CSV"

### Filters

- **ui-next**: FilterChip | one per filter in use, "Created by: Dana Whitfield +1", with a remove X (aria-label "Remove filter Created by"); Button variant="link" "Clear filters" after them
- **state**: only while a filter is in use. The dates and the search get no chip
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

### Notes report

- **ui-next**: Card
- **ui-next**: Table | columns Student, Advisor, Category, Created, Updated, and a last one with only a screen-reader heading "Actions"; not sortable, newest first, as on the live page
- **ui-next**: Avatar | initials on a colour picked from the name; decorative
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View note about &lt;student>, &lt;date>"
- **action**: opens the note's Sheet
- **ui-next**: EmptyState | nothing in these dates: "No notes created Sep 29 – Dec 28, 2026"; with a search or filters: "No notes match your search and filters"
- **phone**: below 1024px every row is a card. Tablet: student on top, then the rest side by side, label above value. Phone: label and value on one line each; View full width at the bottom

### Filters

- **ui-next**: TablePaginationControl | "Rows per page" 25 (default), 50 or 100 on the left, "1–12 of 12" and page buttons on the right; this is also the live page's "12 results"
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

- **ui-next**: Field + TextArea | "Student IDs", hint "One or more, separated by commas, spaces or new lines." The live field is one line with a button that turns it into several
- **ui-next**: Field + MultiSelectCombobox | "Created by", with search, "Select all" / "Clear" and the number selected; the field shows the first choice and "+2"
- **ui-next**: Field + SelectField | "Department", "Category" and "Topic"; one choice each, with search inside the list, as on the live page. The first option ("Any department", "Any category", "Any topic") removes the choice
- **state**: a search inside a list finds nothing: "No matches"
- **rule**: Category is disabled until a department is chosen ("Choose a department first"), Topic until a category is ("Choose a category first"); a category without topics: disabled, "This category has no topics". Changing the earlier one empties the later ones
- **state**: a search inside a list finds nothing: "No matches"

### Clear

- **ui-next**: Button | "Clear" variant="ghost": empties the form; "Apply filters" variant="primary"
- **rule**: the live panel also has "Default", which puts back the last 90 days. The dates are not in this form, so "Reset" in the date Popover does it
- **action**: Apply filters closes the Sheet, loads the list from page 1 and keeps the filters in the address. Clear changes only the form

### Close

- **ui-next**: Sheet | one note, 560px wide, read only. Title Text as="h2" "Note". Closes on X, Esc or a click outside
- **ui-next**: Avatar + Text | the student's name, a link to their record, only when the user may open it
- **ui-next**: DefinitionList | Advisor, Department, Category, Topic (only when there is one), Created, Last updated (only when it was changed)
- **ui-next**: HtmlContent | under Text as="h3" "Description": the note as it was written, formatting kept
- **phone**: full screen width
