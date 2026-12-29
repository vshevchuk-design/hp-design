# Notes dashboard · Analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-notes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Notes dashboard | Analytics › Notes | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=date)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=expanded)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=long)
- [One advisor](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=one)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-notes.html#state=error-chart)

## Page

Analytics, Notes

## For

advising directors, department leads and administrators

## Purpose

Shows how many advising notes are written, what they are about, who writes them and about which students, and lists the notes behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Notes" page, in a new order: how much and for whom first, then what the notes are about, who writes them, which students. The live page shows six rings; here each question has the chart that answers it. All data is invented; numbers, charts and records are counted from one set of sample notes, so they always agree.

## Merged from the live page 

(nothing dropped)
- "Total Notes", "Unique Students", "Advisors" and "Weekly Trend": one box beside the weekly line ("New Notes by Week").
- "Count by Topic" is drawn inside its categories, beside "Count by Category", with the same colours. The total of a topic that several categories share is in the larger view.

## URL

/arm/ui/analytics/notes. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/notes/dashboard. Filter choices: /armx/analytics/api/notes/filter-options. Records: /armx/analytics/api/notes/table. All three seen on the live page.
- The date range works on the day a note was created.
- A category belongs to a department, so two departments can have one with the same name: the department always stands beside it, as in the live filter.

## Actions

switch between Charts and Records; change the date range and filters; open a chart larger with its numbers; choose columns, sort and page the records; open a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles. Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series 1 to 8). A category keeps its colour in both charts about categories; the other charts are blue.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit. On the line chart it also follows the arrow keys.
- A note without a topic counts as "No topic" (the live page says "(empty)").

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. Topic inside its category needs the count for each pair; the live page only shows topics alone. If the pair is not available, the chart becomes a ranked list of topics.
3. The Status filter offers Open and Closed, but no chart or column shows a note's status. What does a closed note mean, and should the records say it?
4. The live page does not compare with the period before, the Scheduling dashboards do. Should this one, too? Not drawn here.
5. The "Note" column shows the text of the note to everyone who can open this page. Is that intended, also for notes hidden from other staff, and is the text part of the CSV?
6. There is no way from a row to the note itself on the live page, only to the student. Should there be one, as Action items has?
7. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).
8. Career, Program and Plan filter only the Table view on the live page. The mockup keeps one set of filters for both views, so Charts and Records always show the same notes. Can the dashboard take these three, too? If not, they are hidden in Charts and cleared when the view changes.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Notes

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Notes

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Analytics"
- **action**: a link to Analytics

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Charts

- **ui-next**: Toolbar | the view switch on the left, the exports on the right

### Charts

- **ui-next**: SegmentedTabs | "Charts", "Records"; the live tabs are called Chart and Table
- **action**: switches the view below; the filters stay as they are and count for both

### Export PDF

- **state**: Records view
- **ui-next**: Button | variant="outline", columns icon, "Columns"; opens a Popover with a CheckboxRow per column
- **action**: shows or hides the column at once; Student is always shown
- **phone**: icon only, aria-label "Columns"

### Export PDF

- **ui-next**: Button | variant="outline", download icon; "Export PDF" in Charts, "Export CSV" in Records
- **action**: downloads the view with the current range and filters. While it is prepared the button is disabled and says "Preparing…". Worked: toast variant="success" "Exported". Failed: toast variant="destructive" "Couldn't export. Try again."
- **phone**: icon only, with the same words as aria-label

### Filters

- **ui-next**: Toolbar | the filters; one row that stays under the TopBar while the page scrolls
- **ui-next**: none | needs a new component: DateRangePicker, as on the Scheduling appointments dashboard (docs/date-range-picker.html)
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Department ("All departments") and Category ("All categories", each with its department in brackets), a search field on top when there are more than 7 choices
- **ui-next**: SelectField | Status: All statuses, Open, Closed; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Topic, Career, Program and Plan (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Advisor (TextInput, a name). On the live page Career, Program and Plan are only in the Table view (OPEN QUESTIONS 8)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the notes

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the notes", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- state: while loading a SkeletonLine shape in every chart card; if one chart

- **state**: "Empty", no notes in the range: "No notes in this period"; with filters set: "No notes match these filters"
- **ui-next**: EmptyState

### How many notes each week?

- **ui-next**: Card + Stat | the number of notes in the largest size, under it the students they are about and the advisors who wrote them, and the last week under a line
- **data**: "Total Notes", "Unique Students", "Advisors", "Weekly Trend"
- **rule**: a student or advisor with several notes counts once. The week says "so far" while it is not over; it is hidden when the range is shorter than two weeks
- **phone**: above the chart, full width

### How many notes each week?

- **ui-next**: Card
- **data**: "New Notes by Week"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."

### Which categories?

- **data**: "Count by Category"; the 8 largest, then "Other (n)"; a single ninth is shown by name

### Which topics inside them?

- **data**: "Count by Topic", inside its category (OPEN QUESTIONS 2)
- **rule**: the line under the title says how many notes have no topic; hidden when there are none
- **phone**: below 768px ranked bars instead of the map: the topic, its category in small grey text and the category's colour; the 8 largest, then "Other (n)"
- **rule**: with fewer than 10 topics the map is lower, with fewer than 5 lower still

### Who writes the most?

- **data**: "Count by Advisor"

### From which departments?

- **data**: "Count by Department"

### Undergraduate or graduate?

- **data**: "Count by Career"

### Which programs?

- **data**: "Count by Program"

### Which plans?

- **data**: "Count by Plan"

### Note records

- **state**: Records view

### Note records

- **ui-next**: Card + Table | all 14 columns of the live page (Student and Student ID share one); seven are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Career, Program, Plan, Advisor, Department, Category, Created (default, latest first), Updated; the others can't be sorted, as on the live page
- **action**: the student's name is a link to the student's notes. Rows have no other action, as on the live page (OPEN QUESTIONS 6)
- **rule**: the note's text is cut after two lines. Updated and Updated by stay "–" until someone changes the note
- **phone**: below 1024px every row is a card: the student, then the chosen columns; the note's text takes the full width

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
