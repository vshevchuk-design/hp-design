# Action items dashboard · Analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-action-items.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Action items dashboard | Analytics › Action items | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=date)
- [Speed by person](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=people)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=expanded)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=long)
- [Nothing closed yet](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=open-only)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-action-items.html#state=error-chart)

## Page

Analytics, Action items

## For

advising directors, department leads and administrators

## Purpose

Shows whether the work on action items is done on time, how much is still waiting, and where it goes fast or slowly, and lists the items behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Action Items" page, in a new order: on time or not first, then what is still open, then what the work is and who does it, then speed. All data is invented; numbers, charts and records are counted from one set of sample items, so they always agree.

## Merged from the live page 

(nothing dropped)
- "On-Time Rate": the opening number, drawn as a gauge with the items behind it.
- "New Items by Week" and "Items Closed by Week": one chart with two lines, so it shows whether the work keeps up. "New Items - Trend" and "Closed Items - Trend": the two numbers above it.
- "Total", "Open", "Closed", "Open Overdue" and "Count by Status": one card, "Where do the items stand now?".
- "Count by Assigned To" and "Count by Created By": one chart with a switch.
- "On-Time Rate by" and "Median Time to Close by" type, department, assigned to and outcome (8 charts), and "Median Time to Close": one card with a switch, "Where is work fast and on time?".

## URL

/arm/ui/analytics/action-items. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/action-items/dashboard. Filter choices: /armx/analytics/api/action-items/filter-options. Records: /armx/analytics/api/action-items/table. All three seen on the live page.
- The date range works on the day an item was created. Every number, also the closed ones, is about those items.
- On time = closed at or before its due time. The rate counts only closed items that had a due date.
- Time to close = from created to closed; the median is the middle one. Under 48 hours it is shown in hours, from there in days with one decimal.

## Actions

switch between Charts and Records; change the date range and filters; switch the people chart and the speed card; open a chart larger with its numbers; choose columns, sort and page the records; open an item or a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles. Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series 1 to 8); on time, late and overdue use the state colours, always with their names beside them.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit. On the line chart it also follows the arrow keys.
- Status words: Open, Closed. In Records the Badge is primary for Open and success for Closed.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. "Items Closed by Week": does the live chart count only items created in the range, or everything closed in those weeks? The mockup counts the created ones, so the weeks add up to "Closed"; when some were closed after the range, the line under the title says how many.
3. The live page does not compare with the period before, the Scheduling dashboards do. Should this one, too? Not drawn here.
4. An item given to a whole department has no person: it is missing from "Assigned To" on the live page. The mockup says how many there are under the title.
5. "Course section" was empty in the live rows we saw: which items have one?
6. "Days open" of a closed item: assumed to be the days from created to closed; of an open item, until today.
7. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).
8. Career, Program and Plan filter only the Table view on the live page. The mockup keeps one set of filters for both views, so Charts and Records always show the same items. Can the dashboard take these three, too? If not, they are hidden in Charts and cleared when the view changes.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Action items

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Action items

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
- **ui-next**: MultiSelectCombobox | Department ("All departments") and Type ("All types"), a search field on top when there are more than 7 choices
- **ui-next**: SelectField | Status: All statuses, Open, Closed; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Outcome, Career, Program and Plan (MultiSelectCombobox), Student (TextInput, a name or one or more IDs), Assigned to and Created by (TextInput, a name). On the live page Outcome stands in the row; it moved so the row never breaks in two. Career, Program and Plan are offered only in the Table view there (OPEN QUESTIONS 8)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the action items

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the action items", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### Is the work done on time?

- **state**: "Empty", no items created in the range: "No action items in this period"; with filters set: "No action items match these filters"
- **ui-next**: EmptyState

### Is the work done on time?

- **ui-next**: Card
- **data**: "On-Time Rate" and the counts behind it
- **rule**: with no closed items that had a due date there is no rate: EmptyState "No closed items with a due date"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."
- **phone**: first on the page, full width

### Does the work keep up?

- **ui-next**: Card + Stat | two numbers for the last week of the range, each with its line's colour key and the difference from the week before; they are also the legend
- **data**: "New Items - Trend" and "Closed Items - Trend"
- **rule**: says "so far" while the week is not over; hidden when the range is shorter than two weeks, then the usual legend shows
- **data**: "New Items by Week" (by the day created) and "Items Closed by Week" (by the day closed)
- **phone**: the two numbers stay side by side

### Where do the items stand now?

- **ui-next**: Card + Stat | three numbers in one line: created in the period, closed, still open
- **data**: "Total", "Closed", "Open"; under Open the "Open Overdue" number in red ("n past due"), grey "none past due" at 0
- **rule**: the parts add up to the total; the three closed parts to Closed, the two open ones to Open
- **phone**: the three numbers stand side by side in a smaller size, the legend two in a row

### What kind of work comes in?

- **data**: "Count by Type"

### How does it end?

- **data**: "Count by Outcome"; only closed items have one
- **state**: nothing closed: EmptyState "No outcomes yet"

### Who has the work?

- **data**: "Count by Assigned To" and "Count by Created By"
- **ui-next**: SegmentedTabs | "Assigned to" (first) and "Created by"
- **action**: changes this chart only
- **phone**: the switch moves under the title

### Which departments get it?

- **data**: "Count by Department"

### Where is work fast and on time?

- **ui-next**: Card
- **data**: "Median Time to Close" as the large number; "On-Time Rate by" and "Median Time to Close by" type, department, assigned to, outcome
- **ui-next**: SegmentedTabs | "Type", "Department", "Assigned to", "Outcome"
- **action**: changes this card only
- **rule**: a group without an on-time rate (none of its closed items had a due date) is in the list with "–", not in the chart
- **ui-next**: none | needs a new component: ranked list, a row per group with its name, the rate as a Progress bar with its number, and the median time. The 8 with the most closed items; the larger view has all of them in a Table
- **action**: pointing at a row marks its bubble and names it, and the other way round
- **state**: nothing closed: EmptyState "Nothing closed yet"
- **phone**: the switch moves under the title; the chart first, the list under it

### Action item records

- **state**: Records view

### Action item records

- **ui-next**: Card + Table | all 18 columns of the live page (Student and Student ID share one); eight are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Career, Program, Plan, Status, Type, Outcome, Department, Assigned to, Created by, Created (default, latest first), Closed; the others can't be sorted, as on the live page
- **ui-next**: Badge | the status, appearance="tint", size="sm"
- **rule**: Due has "Past due" in red under the date while an open item is late; "On time" is Yes or No for closed items with a due date, else "–"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View action item &lt;ID>": opens the item's own page in a new tab, as on the live page, so the filters here stay. The student's name is a link to the student
- **phone**: below 1024px every row is a card: student with the status top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
