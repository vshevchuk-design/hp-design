# Scheduling campaigns dashboard · Scheduling analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-campaigns.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling campaigns dashboard | Analytics › Scheduling campaigns | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=date)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=expanded)
- [Nobody booked](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=nobody)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=long)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-campaigns.html#state=error-chart)

## Page

Analytics, Scheduling campaigns

## For

advising directors, department leads and advisors who send campaigns

## Purpose

Shows whether campaign invitations turn into booked appointments, where students are lost on the way, and which campaigns and advisors work best.

## Looks like

every number, chart, filter, column and export of the live "Scheduling – Campaigns" page. The conversion rate and the way from invited to booked come first, then sending, then campaigns, advisors, departments and meeting types. All data is invented; numbers, charts and records are counted from one set of sample invitations, the same as on the Activity overview.

## Words

"Booked" = Converted on the live page, "Not sent" = Error / Errored, as on the campaign's own page.

## Merged from the live page 

(nothing dropped)
- "Invited", "Sent", "Read", "Converted": the four steps of the funnel, each with its change.
- "Conversion Rate": the opening number.
- "Outreach Funnel" (a ring of statuses) and "Skipped": the card "Did every invitation go out?".
- "Outreach by Week" and "Outreach Trend": the weekly chart and the line under it.

## URL

/arm/ui/analytics/scheduling-campaigns. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/scheduling-campaigns/dashboard. Filter choices: /armx/analytics/api/scheduling-campaigns/filter-options. Rows of the Records view: /armx/analytics/api/scheduling-campaigns/table. All seen on the live page.
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts and Records; change the date range and filters; open a chart larger with its numbers; choose columns, sort and page the records; open a campaign or a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles (the live charts here are drawn by hand). Each chart's note names the Recharts chart and the props that matter. Colours: one blue from light to dark for the funnel, light blue for invited and blue for booked; statuses use the state colours (Sent green, Pending grey, Not sent red, Skipped amber), the same as their Badges.

## Items

- Funnel step: name with an InfoButton, the number, the change from the prior period, and how many of the step before it stayed ("89% of invited"). Invited says "students chosen by campaigns".
- Campaign or advisor row: name, "&lt;booked> of &lt;invited>", the share booked; under it a light bar for everyone invited with the booked part in blue. Sorted by invited. The 7 largest, then "Other (n)" with its numbers and no bar; the larger view lists everyone.
- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the name on top, then the value in bold with its unit.
- Change pill: the difference from the prior period with an up or down arrow. Green or red only where more is clearly better or worse (Conversion rate and Booked: more is better; Skipped: more is worse); grey for the rest.
- Status words and Badge tones in the records: Sent success, Pending neutral, Not sent danger, Skipped warning, as on the campaign's own page.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared?
2. Sent: the live number said 30 while the live ring showed 44% of 928 as Sent. They count different things. The mockup counts both the same way: the message went out. Which count is right?
3. Can a student book without the message being recorded as read? Then "% of read" can be misleading and the step should say "of sent". On the live page Read (33) was also higher than Sent (30).
4. The live charts count only invitations by campaign and by advisor. The booked part comes from the Converted column of the records. Can the dashboard call give it? If not, the rows are plain bars.
5. A student in two campaigns is counted twice in Invited. Is that meant? The live help text says "students".
6. Which date puts an invitation into a week: the day it was sent or the day the campaign chose the student? "Sent at" was empty on the live rows that were checked, also for sent ones.
7. "Outreach Trend": the live help text says "the most recent full week", but the live page shows the current week "so far". The mockup names the week it counts.
8. Status filter "Converted" is not a status in the records but the Converted column. Here it is called Booked and picks the booked invitations.
9. Detail texts: seen live were an advisor without open times, without an active schedule, no advisor assigned, and a missing permission. The list of all texts, also for Skipped, is not known.
10. Back: the live page goes back to the Activity overview, also from the catalog. The mockup goes to the catalog.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling campaigns

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling campaigns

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
- **ui-next**: none | needs a new component: DateRangePicker, as on Scheduling appointments (hp-design docs/date-range-picker.html)
- **action**: Apply loads the range; Reset puts back the last 90 days; closing without Apply changes nothing
- **ui-next**: MultiSelectCombobox | Department ("All departments") and Campaign ("All campaigns"), a search field on top when there are more than 7 choices
- **ui-next**: SelectField | Status: All statuses, Booked, Sent, Pending, Not sent, Skipped; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Meeting type and Campus (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Advisor (TextInput, a name)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the campaigns

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the campaigns", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;section class="card ch s8" i

- **state**: "Empty", nobody was invited in the range: "No campaign invitations in this period"; with filters set: "No invitations match these filters"
- **ui-next**: EmptyState

### Where do students drop off?

- **ui-next**: Card + Stat | the conversion rate in the largest size, its change in points, both periods as two thin bars out of 100% (Progress; this one blue, the one before grey), and the booked students under a line
- **ui-next**: InfoButton | what the number means; texts from the live page
- **rule**: when nobody was invited in the prior period, its bar says "No invitations" and there is no change pill
- **data**: "Conversion Rate"
- **phone**: above the funnel, full width

### Where do students drop off?

- **ui-next**: Card + Stat | four steps side by side with hairlines between them, the funnel running through all four
- **data**: "Invited", "Sent", "Read", "Converted"
- **state**: "Nobody booked": the funnel ends in a point, the last step is 0 and the rate is 0%
- **phone**: no funnel shape; the steps stand under each other, each with its number, change and a thin bar

### When were students invited?

- **data**: "Outreach by Week"; under the chart "Outreach Trend" with its InfoButton. An unfinished week says "so far"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing
- **rule**: the week line is hidden when the range is too short to hold two weeks

### Did every invitation go out?

- **data**: "Outreach Funnel" of the live page, by status
- **ui-next**: Stat | "Skipped" with its InfoButton and change, under a line

### Which campaigns get students to book?

- **data**: "Count by Campaign"
- **phone**: the same; a long name is cut with "…"

### Whose invitations get booked?

- **data**: "Count by Advisor"

### Which meetings do campaigns offer?

- **data**: "Count by Meeting Type"

### Which departments reach out?

- **data**: "Count by Department"

### &lt;div class="toast" id="toast" role="status" aria-liv

- **state**: Records view

### Invitation records

- **ui-next**: Card + Table | all columns of the live page; Student holds the live columns Student Name and Student ID. Seven are shown first (Student, Campaign, Advisor, Status, Read, Booked, Sent at), the others are in "Columns". With more columns than fit, the table scrolls sideways
- **ui-next**: SortHeader | Student, Campaign, Career, Program, Plan, Department, Meeting type, Advisor, Status, Sent at (default, latest first); Campus, Booked, Read and Detail can't be sorted, as on the live page
- **ui-next**: Badge | the status, appearance="tint", size="sm"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View campaign &lt;name>": the campaign's page. The student's name is a link to the student
- **rule**: "Sent at" is "–" until the message went out; these rows come last. Detail says why an invitation is pending, was not sent or was skipped
- **phone**: below 1024px every row is a card: student with the status top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
