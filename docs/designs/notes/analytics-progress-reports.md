# Progress reports dashboard · Analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Progress reports dashboard | Analytics › Progress reports | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=filtered)
- [Nothing delivered](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=undelivered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=date)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=expanded)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=long)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-progress-reports.html#state=error-chart)

## Page

Analytics, Progress reports

## For

advising directors, department leads and administrators

## Purpose

Shows whether instructors answer progress report requests and how many students advisors heard about, and lists the requests behind the numbers.

## Looks like

every number, chart, filter, column and export of the live "Progress Reports" analytics page, in a new order: the response rate and the way to it first, then what came back, then who asks and when. The live page answers most questions with a ring chart. All data is invented; the numbers, charts and records of this mockup are counted from one set of sample requests, so they always agree.

## Merged from the live page 

(nothing dropped)
- "Instructor Response Funnel": a ring on the live page, here a real funnel. Its five states stay readable: each step names those who stopped before it, and the larger view lists all five.
- "Instructors Asked by Campaign" and "Responses by Campaign": one chart, the answers inside the requests.
- "Response Rate", "Instructors Asked", "Instructors Responded", "Awaiting Response": one card, because the last three are what the rate is made of.
- "Students Asked About", "Students Covered", "Student Coverage Rate": one card with a ring.

## URL

/arm/ui/analytics/progress-reports. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/progress-reports/dashboard (seen on the live page). Filter choices: /armx/analytics/api/progress-reports/filter-options (seen). Rows of the Records view: not checked (OPEN QUESTIONS 2).
- A request = one instructor in one campaign and term, with all the sections and students asked about.
- Delivered = the request reached the instructor (Responded, Opened only, Not opened). Undeliverable and Not yet sent are left out of every number and chart except the funnel's first step.
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts and Records; change the date range and filters; open a chart larger with its numbers; choose columns, sort and page the records; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles (the live charts here are drawn by hand). Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette (chart-series); responded and covered are blue, what is still open is the light blue of the same scale.

## Items

- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit. It follows the pointer and, on column charts, the arrow keys.
- Change pill: the difference from the prior period with an up or down arrow; rates change in points ("pts"). Green or red only where more is clearly better or worse (Responded, Covered and both rates: more is better; Awaiting: more is worse); grey for how many were asked.
- Response words and Badge tones: Responded success, Opened only primary, Not opened warning, Not yet sent neutral, Undeliverable danger.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. Which call fills the Records view, and does it sort and page on the server.
3. The live page shows terms as codes (such as 0970). The mockup shows term names: are they available here?
4. A request can be undeliverable for several reasons (no instructor found, address failed, do-not-email list). The live page doesn't say which. Should the records name the reason?
5. What the exported PDF looks like, and whether a long CSV is prepared in the background (not tried on the live page).
6. Future ideas, not on the live page: a campaign's bar or name could open that campaign's results, and "Awaiting response" could open the Records view already filtered to it.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Progress reports

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Progress reports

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
- **action**: shows or hides the column at once; Instructor is always shown
- **phone**: icon only, aria-label "Columns"

### Export PDF

- **ui-next**: Button | variant="outline", download icon; "Export PDF" in Charts, "Export CSV" in Records
- **action**: downloads the view with the current range and filters. While it is prepared the button is disabled and says "Preparing…". Worked: toast variant="success" "Exported". Failed: toast variant="destructive" "Couldn't export. Try again."
- **phone**: icon only, with the same words as aria-label

### Filters

- **ui-next**: Toolbar | the filters; one row that stays under the TopBar while the page scrolls
- **ui-next**: none | needs a new component: DateRangePicker, a field-like button that opens a Popover with presets (Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, This quarter, Last quarter), two months to click a first and last day in, Reset and Apply. It exists in hp-design (docs/date-range-picker.html) and on the live page
- **data**: the range is about the day the request was made
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Campaign ("All campaigns"), Term ("All terms") and Response ("All responses": Responded, Opened only, Not opened, Not yet sent, Undeliverable), a search field on top when there are more than 7 choices
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Department (MultiSelectCombobox), Instructor (TextInput, a name or ID) and Requested by (TextInput, a name)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the progress reports

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the progress reports", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- chart: Recharts BarChart | layout="vertical", four steps in order (Requests

- **state**: "Empty", no requests in the range: "No progress report requests in this period"; with filters set: "No requests match these filters"
- **ui-next**: EmptyState

### Where do requests get stuck?

- **ui-next**: Card + Stat | the response rate in the largest size with its change in points, then both periods as two thin bars (Progress; this one blue, the one before grey)
- **ui-next**: InfoButton | what the number means, one per number; texts from the live page, shorter
- **data**: "Response Rate" = responded of delivered, a rounded whole percent
- **rule**: with nothing delivered in the range the rate is "–" and the bar says "None delivered"; with nothing delivered in the prior period the change is hidden
- **phone**: above the chart, full width
- **ui-next**: DefinitionList | under a line in the same card: "Instructors asked", "Responded", "Awaiting", each with an InfoButton, its number and its change from the same prior period as the rate
- **data**: "Instructors Asked", "Instructors Responded", "Awaiting Response"
- **phone**: three side by side, the change under the number

### Where do requests get stuck?

- **ui-next**: Card
- **data**: "Instructor Response Funnel". Requests = all five states; Delivered = without Undeliverable and Not yet sent; Opened = Responded and Opened only
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **phone**: the dialog fills the screen; the campaigns table, with five columns, scrolls sideways
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing

### Which campaigns get answers?

- **data**: "Instructors Asked by Campaign" and "Responses by Campaign"
- **phone**: the same; a long campaign name is cut with "…", whole in the tooltip and the table

### How many students did advisors hear about?

- **data**: "Student Coverage Rate", "Students Covered"; a student counts once per campaign and is covered when at least one report came back

### Who asks, and when

- **ui-next**: DefinitionList | "Asked about", "Covered", "Coverage rate", each with an InfoButton, its number and its change
- **phone**: three side by side, the change under the number

### When were instructors asked?

- **data**: "Requests Sent by Week", delivered requests by the week they were made, starting Monday

### For which terms?

- **data**: "Instructors Asked by Term", latest term first; from the 6th term on they join into "Earlier terms"

### Which departments ask the most?

- **data**: "Instructors Asked by Department"; the department of the campaign

### Which advisors send the requests?

- **data**: "Instructors Asked by Requesting Advisor"; the live page also prints the advisor's ID before the name

### Progress report requests

- **state**: Records view

### Progress report requests

- **ui-next**: Card + Table | all 13 columns of the live page, one row per request; seven are shown first, the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Instructor, Instructor ID, Campaign, Term, Department, Requested by, Response, Requested (default, latest first), Completed; the four counts can't be sorted, as on the live page
- **ui-next**: Badge | the response, appearance="tint", size="sm"; tones in ITEMS
- **rule**: Completed is "–" until every report is in. Times are in the institution's time zone
- **phone**: below 1024px every row is a card: instructor with the response top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
