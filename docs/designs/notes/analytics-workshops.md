# Scheduling workshops dashboard · Scheduling analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-workshops.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling workshops dashboard | Analytics › Scheduling workshops | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=default)
- [Registrations](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=registrations)
- [Workshops](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=workshops)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=date)
- [More filters open](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=more)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=expanded)
- [Attendance as a list](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=list)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=long)
- [Nothing has met yet](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=few)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-workshops.html#state=error-chart)

## Page

Analytics, Scheduling workshops

## For

advising directors, department leads and workshop organizers

## Purpose

Shows how many students sign up for workshops, how many of them come, and which workshops fill up, and lists the registrations and the workshops behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Scheduling – Workshops" page, in a new order: registrations and their weeks first, then attendance, then the workshops, then who and where. All data is invented; the numbers, charts and lists are counted from one set of sample registrations, so they always agree.

## Merged from the live page 

(nothing dropped)
- The tabs "Workshop Overview" and "Registrations" show the same five numbers above different charts: here they are one view, "Charts". "Table" is called "Registrations", "Summary" is called "Workshops".
- "Total Registrations" and "Registrations - Trend": one box beside the weekly columns ("Registrations Over Time").
- "Attendance Rate by Workshop": the map "Which workshops fill up, and do people come?", which also shows how full each one is; its List view is the live chart.
- "Workshops by Department" and "Registrations by Department": one chart, the number of workshops stands beside the department's name.

## URL

/arm/ui/analytics/scheduling-workshops. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/scheduling-workshops/dashboard. Filter choices: /armx/analytics/api/scheduling-workshops/filter-options. Registrations: /armx/analytics/api/scheduling-workshops/table. Workshops: /armx/analytics/api/scheduling-workshops/summary. All four seen on the live page.
- The range is about the day a student registered, not the day of the workshop.
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts, Registrations and Workshops; change the date range and filters; open a chart larger with its numbers; switch the workshop map to a list; choose columns, sort and page both lists; open a student or a workshop; export a PDF (Charts) or a CSV (the lists).

## Chart library

Recharts, which the live app already bundles. Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series 1 to 8); Attended green, Not attended red, Dropped amber, Moved grey; a department keeps its colour everywhere.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit.
- Change pill: the difference from the prior period with an up or down arrow. Green or red only where more is clearly better or worse (Attendance rate: more is better; No-shows: more is worse); grey for the others.
- Attendance words: Attended, Not attended, Dropped, Moved. Badge tones: success, danger, warning, neutral. A student whose workshop has not met yet: "Not met yet", primary (OPEN QUESTIONS 2).
- Attendance rate = attended, out of everyone who kept their place in a workshop that has already met. The funnel shows exactly this sum.
- Term: its name; the live page shows the code (0980).

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. The live page calls a student "Not attended" also when the workshop hasn't met yet, although "No-shows" counts only workshops that have met. The mockup says "Not met yet" for them and leaves them out of "Not attended". Can the call tell them apart?
3. The live help text leaves out only students who dropped. Are students who were moved to another workshop also left out of the attendance rate and the no-shows? The mockup leaves them out. In the live "Summary" the rate of one workshop seems to be attended out of all its registrations, dropped ones too (1 of 6 shows 16%), so it does not match the rate above; the mockup uses one rule everywhere.
4. The live "Summary" lists every workshop, also those without registrations in the range, so it doesn't add up with "Workshops by Department". The mockup lists only workshops with registrations in the range. Which one is right?
5. Percentages: the live help text says they are cut, not rounded. The mockup rounds everywhere, so the same share never shows two values. Is that all right?
6. In the live table only a few rows start with a small "Open details" icon, a link to the workshop (/arm/ui/scheduling/staff/workshops/&lt;id>). The mockup makes every workshop's name that link. Why do most rows have none, and should the name be plain text there?
7. "Status" (Open, Closed) has no column in either list, and the live page does not say what it means; the mockup counts a workshop as open until it has met. Is that right, and should the Workshops list show it?
8. "Registrations - Trend": the live help text says "the most recent full week", but the live page shows the current week "so far". Which one is right? The mockup names the week it counts.
9. Back: the live page goes back to the Activity overview, also when you came from the catalog. The mockup goes to the catalog.
10. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling workshops

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling workshops

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Analytics"
- **action**: a link to Analytics

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Charts

- **ui-next**: Toolbar | the view switch on the left, the exports on the right

### Charts

- **ui-next**: SegmentedTabs | "Charts", "Registrations", "Workshops"
- **action**: switches the view below; the filters stay as they are and count for all three
- **phone**: below 390px the Columns and Export buttons go under the switch

### Export PDF

- **state**: Registrations and Workshops views; each view remembers its own columns
- **ui-next**: Button | variant="outline", columns icon, "Columns"; opens a Popover with a CheckboxRow per column
- **action**: shows or hides the column at once; Student and Workshop, the first columns, are always shown
- **phone**: icon only, aria-label "Columns"

### Export PDF

- **ui-next**: Button | variant="outline", download icon; "Export PDF" in Charts, "Export CSV" in the lists
- **action**: downloads the view with the current range and filters. While it is prepared the button is disabled and says "Preparing…". Worked: toast variant="success" "Exported". Failed: toast variant="destructive" "Couldn't export. Try again."
- **phone**: icon only, with the same words as aria-label

### Filters

- **ui-next**: Toolbar | the filters; one row that stays under the TopBar while the page scrolls
- **ui-next**: none | needs a new component: DateRangePicker, a field-like button that opens a Popover with presets, two months to click a first and last day in, Reset and Apply. It exists in hp-design (docs/date-range-picker.html) and on the live page; the same as on the Appointments dashboard
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Department ("All departments"), Term ("All terms") and Attendance ("All attendance", the live "Attendance Status"): Attended, Not attended, Not met yet, Dropped, Moved
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Workshop status (SelectField: All workshops, Open, Closed; one at a time), Campus (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Organizer (TextInput, a name). On the live page Status stands in the row; here it is inside, so the row fits at every width
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the workshops

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the workshops", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- state: while loading a SkeletonLine shape in every chart car

- **state**: "Empty", no registrations in the range: "No workshop registrations in this period"; with filters set: "No registrations match these filters"
- **ui-next**: EmptyState

### When do students sign up?

- **ui-next**: Card + Stat | the total in the largest size, the change against the prior period, both periods as two thin bars (Progress; this one blue, the one before grey), and the last week under a line
- **ui-next**: InfoButton | what the number means, one per number; texts from the live page, shorter
- **data**: dashboard numbers "Total Registrations" and "Registrations - Trend"
- **rule**: the week line is hidden when the range is too short to hold two weeks
- **phone**: above the chart, full width

### When do students sign up?

- **ui-next**: Card
- **data**: "Registrations Over Time"
- **rule**: when the last week isn't over, its tooltip says "So far, this week isn't over"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing

### From sign-up to seat

- **ui-next**: Card + Stat | three numbers with their change and one line that explains them
- **data**: "Unique Students", "Attendance Rate", "No-shows"
- **rule**: Attendance rate is "–" without a change pill when no workshop has met yet
- **phone**: one under the other, joined into one block

### How many of those who sign up come?

- **data**: counted from the same registrations as "Attendance Rate" and "No-shows": all, minus dropped and moved, minus workshops that haven't met, minus those who didn't come

### Where do the registrations stand?

- **data**: "Attendance Status". Order never changes: Attended, Not attended, Not met yet, Dropped, Moved

### Which workshops fill up, and do people come?

- **ui-next**: SegmentedTabs | "Map" and "List"
- **data**: "Attendance Rate by Workshop", and the capacity and enrolled of each workshop (as in the Workshops list)
- **rule**: only workshops that have already met. In the map a workshop without a capacity has no place across, so the line under the title counts them; they are in the list. With none: EmptyState "No workshop has met yet"
- **phone**: always the list; the switch is hidden; the table in the larger view shows Workshop, Seats taken and Attended

### How full are they?

- **data**: "Fill Rate Distribution": No cap, 0–25%, 25–50%, 50–75%, 75–99%, Full, Over capacity

### Which departments bring students in?

- **data**: "Registrations by Department" and "Workshops by Department"

### Which terms?

- **data**: "Workshops by Term"

### Who signs up?

- **data**: "Registrations by Career"; a student without a career is "Unspecified"

### &lt;!-- ui-next: SortHeader | Workshop, Depa

- **state**: Registrations view, the live "Table" tab

### Registrations

- **ui-next**: Card + Table | all columns of the live page (Student holds the name and the ID); eight are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Workshop, Department, Term, Registered (default, latest first), First meeting, Attendance; the others can't be sorted, as on the live page
- **ui-next**: Badge | the attendance, appearance="tint", size="sm"
- **action**: the student's name is a link to the student, the workshop's name a link to the workshop (OPEN QUESTIONS 6)
- **phone**: below 1024px every row is a card: student with the attendance top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Workshops

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons

### Workshops

- **state**: Workshops view, the live "Summary" tab

### Workshops

- **ui-next**: Card + Table | all 11 columns of the live page; nine are shown first, Career and Meetings are in "Columns"
- **ui-next**: SortHeader | Workshop, Department, Term, Enrolled, Registrations (default, most first), Attended; the others can't be sorted, as on the live page
- **ui-next**: Progress | the fill rate as a thin bar beside its number; amber when over capacity; the bar stops at 100
- **data**: Enrolled = students who hold a place now, whenever they registered; Registrations and Attended = only those made in the range
- **rule**: no capacity: "No cap" and no fill rate. Not met yet: "–" as attendance rate
- **phone**: cards, as in Registrations

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
