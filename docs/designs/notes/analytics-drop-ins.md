# Scheduling drop-ins dashboard · Scheduling analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling drop-ins dashboard | Analytics › Scheduling drop-ins | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=date)
- [More filters open](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=more)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=expanded)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=long)
- [Very few visits](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=few)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-drop-ins.html#state=error-chart)

## Page

Analytics, Scheduling drop-ins

## For

advising directors, department leads and front desk managers

## Purpose

Shows how many students walked in, how long they waited, what became of each visit and who took them, and lists the records behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Scheduling – Drop-Ins" page, in a new order: the number of visits and its weeks first, then the wait, what became of the visits, demand, staff. The live page answers most questions with a ring chart; here each question has the chart that fits it. All data is invented; the numbers, charts and records are counted from one set of sample visits, so they always agree.

## Merged from the live page 

(nothing dropped)
- "Total" and "Weekly Trend": one box beside the weekly lines ("Count by Week").
- "Served", "Served Rate" and "Served - Trend": one box; the rate is the bar under the number. "Abandoned" and "Abandoned - Trend": one box.
- "Avg Wait" and "P95 Wait": one card beside the two wait charts. "Sessions Closed": the gauge "Do staff close the visits they start?".
- "Count by Lifecycle State" and "Removals by Reason": one flow chart, because the reasons are parts of "Removed".
- "Count by Department" and "Count by Service": one map, services grouped by department, with the department totals in its legend.

## URL

/arm/ui/analytics/scheduling-drop-ins. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/scheduling-drop-ins/dashboard. Filter choices: /armx/analytics/api/scheduling-drop-ins/filter-options. Records: /armx/analytics/api/scheduling-drop-ins/table. All three seen on the live page.
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts and Records; change the date range and filters; open a chart larger with its numbers; choose columns, sort and page the records; open a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles. Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series 1 to 8). Served green, Abandoned red, Removed amber, Redirected blue, still open grey, Organizer no-show magenta; everything about waiting is violet; the heatmap uses one blue from light to dark.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit.
- Change pill: the difference from the prior period with an up or down arrow. Green or red only where more is clearly better or worse (Served, Closed: more is better; Abandoned and both waits: more is worse); grey for the total and Removed.
- Status words: Waiting, Paused, In progress, Served, Abandoned, Organizer no-show, Redirected, Removed. Badge tones in the Records view: neutral for the first three, success, danger, violet, primary, warning.
- Service: always with its department, because two departments may use the same name.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. The weekly chart also draws served visits. The live page counts them by week only for the last two weeks ("Served - Trend"). If the call can't give them for every week, draw the first line alone.
3. "Weekly Trend": the live help text says "the most recent full week", but the live page shows the current week "so far". Which one is right? The mockup names the week it counts.
4. Percentages: the live help text says they are cut, not rounded (11.8% becomes 11%), while its charts show 11.76%. The mockup rounds everywhere, so the same share never shows two values. Is that all right?
5. "Served by Advisor" adds up to more than "Served" on the live page, so it seems to count every visit an advisor started. The mockup counts and says that. Correct?
6. A visit that nobody ended keeps running: on the live page one prior period had a 95% wait of 1,471 minutes. Should waits over one day be left out?
7. Source comes as a code: MOBILE and STAFF_MANUAL were seen, shown here as "Mobile" and "Added by staff". Which other sources exist ("Kiosk" is assumed)? The words for Reason, Transfer reason and most removal reasons are assumed too; the live records hold almost none.
8. Back: the live page goes back to the Activity overview, also when you came from the catalog. The mockup goes to the catalog.
9. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling drop-ins

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling drop-ins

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
- **ui-next**: none | needs a new component: DateRangePicker, a field-like button that opens a Popover with presets, two months to click a first and last day in, Reset and Apply. It exists in hp-design (docs/date-range-picker.html) and on the live page; the same as on the Appointments dashboard
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Department ("All departments") and Service ("All services", called Meeting Type on the live page, although its own column and chart say Service), a search field on top when there are more than 7 choices
- **ui-next**: SelectField | Status: All statuses, Waiting, Paused, In progress, Served, Abandoned, Organizer no-show, Redirected, Removed; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Campus (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Served by (TextInput, a name)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the drop-in visits

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the drop-in visits", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- state: while loading a SkeletonLine shape in

- **state**: "Empty", no visits in the range: "No drop-in visits in this period"; with filters set: "No drop-in visits match these filters"
- **ui-next**: EmptyState

### How many students drop in each week?

- **ui-next**: Card + Stat | the total in the largest size, the change against the prior period, both periods as two thin bars (Progress; this one blue, the one before grey), and the last week under a line
- **ui-next**: InfoButton | what the number means, one per number; texts from the live page, shorter
- **data**: dashboard numbers "Total" and "Weekly Trend"
- **rule**: the week line is hidden when the range is too short to hold two weeks
- **phone**: above the chart, full width

### How many students drop in each week?

- **ui-next**: Card
- **data**: "Count by Week"; served by week: OPEN QUESTIONS 2
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing
- **rule**: when the last week isn't over, its tooltip says "So far, this week isn't over"

### The wait

- **ui-next**: Card + Stat | three numbers with their change, their share of all visits, and the last week. In Served the share is the served rate and says how it changed
- **data**: "Served", "Served Rate", "Served - Trend"; "Abandoned", "Abandoned - Trend"; "Removed"
- **phone**: one under the other, joined into one block

### Waiting time

- **ui-next**: Card + Stat | two numbers, one above the other, each with its change in minutes
- **data**: "Avg Wait" and "P95 Wait"
- **rule**: "–" and no change pill when nobody was seen; the pill is hidden when the prior period has no waits
- **phone**: the two numbers stand side by side, also on a tablet

### How long do students wait?

- **data**: "Wait Time Distribution": 0–5, 5–10, 10–15, 15–30, 30–60, 60+ minutes; the steps get wider, so the unit stands under the title. In a card narrower than 340px the names under the columns are only the first minute of each step: 0, 5, 10, 15, 30, 60+

### When was the wait longest?

- **data**: "Avg Wait (min) by Week"; if nobody was seen in some week, the chart is a BarChart instead (a line would break into dots)

### What became of the students who came?

- **data**: "Count by Lifecycle State" and "Removals by Reason". Order never changes: Served, Removed (second, so its reasons have free space on the right), Abandoned, Redirected, Organizer no-show, In progress, Paused, Waiting; the reasons go from the largest down. A state with no visits is left out of the drawing but stands in the table of the larger view
- **phone**: below 560px of card width the flow becomes two lists of ranked bars: the states, then "Why were they removed?"

### Do staff close the visits they start?

- **data**: "Sessions Closed": of the visits an advisor started, how many were also ended

### When do students come?

- **data**: "Check-ins by Day & Hour", in the institution's time zone
- **phone**: the squares get narrow and lose their numbers; every third hour is named; touching a square shows its number

### What do they need?

- **data**: "Count by Service" and "Count by Department". One department keeps one colour
- **rule**: from 1024 to 1279px this card and the one before it take the full width, one under the other
- **phone**: ranked bars with the department beside the service, and the department legend above; the same in any card narrower than 420px

### Who takes the visits?

- **data**: "Served by Advisor": visits an advisor started, finished or not (OPEN QUESTIONS 5)

### What came out of them?

- **data**: "Count by Outcome Code"; only visits with an outcome are counted. With none: EmptyState "No outcomes recorded in this period"

### Drop-in records

- **state**: Records view

### Drop-in records

- **ui-next**: Card + Table | all 21 columns of the live page (Student holds the name and the ID); eight are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Career, Program, Plan, Served by, Department, Service, Checked in (default, latest first), Engaged, Ended, Status; the others can't be sorted, as on the live page
- **ui-next**: Badge | the status, appearance="tint", size="sm"
- **action**: the student's name is a link to the student, as on the live page. A visit has no page of its own, so there is no View button
- **phone**: below 1024px every row is a card: student with the status top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
