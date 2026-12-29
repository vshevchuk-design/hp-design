# Scheduling appointments dashboard · Scheduling analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-appointments.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling appointments dashboard | Analytics › Scheduling appointments | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=date)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=expanded)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=long)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-appointments.html#state=error-chart)

## Page

Analytics, Scheduling appointments

## For

advising directors, department leads and administrators

## Purpose

Shows how many appointments there were, how they ended, when students come and who carries the work, and lists the records behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Scheduling – Appointments" page, in a new order: the total and its weekly line first, then results, timing, workload. The live page answers most questions with a ring chart; here comparisons are ranked bars. All data is invented; the numbers, charts and records of this mockup are counted from one set of sample appointments, so they always agree.

## Merged from the live page 

(nothing dropped)
- "Total" and "Weekly Trend": one box beside the weekly line ("Count by Week").
- "Completed" and "Completed - Trend", "No Shows" and "No Shows - Trend": one box each, the week in its last line.
- "Documentation Gap", "Completed, No Engagement", "Cancelled After Complete": the list "Do any records need checking?".
- "Count by Advisor" and "Appointments in &lt;month>": one chart with a switch.

## URL

/arm/ui/analytics/scheduling-appointments. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/scheduling-appointments/dashboard (seen on the live page). Filter choices: /armx/analytics/api/scheduling-appointments/filter-options (seen). Rows of the Records view: not checked (OPEN QUESTIONS 2).
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts and Records; change the date range and filters; open a chart larger with its numbers; switch the advisor chart to one month; choose columns, sort and page the records; open an appointment or a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles (the live charts here are drawn by hand). Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series 1 to 8); completed, no-show, cancelled use the state colours; the heatmap uses one blue from light to dark.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit. It follows the pointer and, on line and column charts, the arrow keys.
- Change pill: the difference from the prior period with an up or down arrow. Green or red only where more is clearly better or worse (Completed, Attended: more is better; No-shows and the three checks: more is worse); grey for the total.
- Status words: Completed, Upcoming, Past, Cancelled, No-show. Badge tones in the Records view: success, primary, neutral, warning, danger.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. Which call fills the Records view, and does it sort and page on the server.
3. "Weekly Trend": the live help text says "the most recent full week", but the live page shows the current week "so far" and compares it with a whole week. Which one is right? The mockup names the week it counts and draws an unfinished week with a dashed line.
4. Back: the live page goes back to the Activity overview, also when you came from the catalog. The mockup goes to the catalog.
5. "Completed, no engagement" and "Cancelled after complete": the live help text says the system now prevents both, so they can only be old records. Keep them for everyone, or only while they are not 0?
6. "Reason" in the records is always empty on the live page: reason for the visit or for the cancellation?
7. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).
8. A future idea, not on the live page: clicking a bar could open the Records view already filtered to it.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling appointments

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling appointments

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
- **ui-next**: none | needs a new component: DateRangePicker, a field-like button that opens a Popover with presets (Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, This quarter, Last quarter), two months to click a first and last day in, Reset and Apply. It exists in hp-design (docs/date-range-picker.html) and on the live page
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Department ("All departments") and Meeting type ("All meeting types"), a search field on top when there are more than 7 choices
- **ui-next**: SelectField | Status: All statuses, Cancelled, Completed, No-show, Past, Upcoming; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Meeting mode and Campus (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Advisor (TextInput, a name)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the appointments

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the appointments", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- state: while loading a SkeletonLine shape in every chart card; if one chart

- **state**: "Empty", no appointments in the range: "No appointments in this period"; with filters set: "No appointments match these filters"
- **ui-next**: EmptyState

### How many appointments each week?

- **ui-next**: Card + Stat | the total in the largest size, the change against the prior period, both periods as two thin bars (Progress; this one blue, the one before grey), and the last week under a line
- **ui-next**: InfoButton | what the number means, one per number; texts from the live page
- **data**: dashboard numbers "Total" and "Weekly Trend"
- **rule**: the week line is hidden when the range is too short to hold two weeks
- **phone**: above the chart, full width

### How many appointments each week?

- **ui-next**: Card
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing

### Results

- **ui-next**: Card + Stat | three numbers with their change, their share of all appointments, and the last week
- **data**: "Completed" and "Completed - Trend"; "Attended"; "No Shows" and "No Shows - Trend"
- **phone**: one under the other, joined into one block

### How did the appointments end?

- **data**: "Count by Status". Order never changes: Completed, Upcoming, Past, Cancelled, No-show
- **phone**: the legend stands two or three in a row

### Do any records need checking?

- **ui-next**: Card + DefinitionList | the three checks: number, name, what it means (the live help text, shorter), change against the prior period
- **rule**: the number is amber when it is not 0, grey when it is 0

### What came out of the visits?

- **data**: "Count by Outcome Code"; only appointments with an outcome are counted

### When did students miss their appointments?

- **data**: "No Shows by Week"

### When do students come?

- **data**: "Appointments by Day & Hour", by start time, in the institution's time zone
- **phone**: the squares get narrow and lose their numbers; every third hour is named; touching a square shows its number

### In person or online?

- **data**: "Count by Meeting Mode"

### Who takes the appointments?

- **data**: "Count by Advisor", and "Appointments in &lt;month>": the same count for the last month of the range only
- **ui-next**: SegmentedTabs | "Whole period" and the last month of the range
- **phone**: the switch moves under the title

### What do students come for?

- **data**: "Count by Meeting Type"; two departments may have a type with the same name, so the department is always shown

### Which departments do they come to?

- **data**: "Count by Department"

### Appointment records

- **state**: Records view

### Appointment records

- **ui-next**: Card + Table | all 21 columns of the live page; eight are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Career, Program, Plan, Advisor, Department, Meeting type, Starts (default, latest first), Ends, Status, Registered, Location; the others can't be sorted, as on the live page
- **ui-next**: Badge | the status, appearance="tint", size="sm"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View appointment &lt;ID>": the appointment's page. The student's name is a link to the student
- **phone**: below 1024px every row is a card: student with the status top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
