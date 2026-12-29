# Scheduling activity overview · Scheduling analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-overview.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling activity overview | Analytics › Scheduling activity | Analytics (top level of the menu) |

## States to look at

- [Charts](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=default)
- [Records](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=records)
- [Filters set](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=filtered)
- [Date range open](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=date)
- [Chart enlarged](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=expanded)
- [Unfinished week](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=partial)
- [Long names](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=long)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=error-loading)
- [One chart failed](https://hp-design-brown.vercel.app/designs/analytics-overview.html#state=error-chart)

## Page

Analytics, Scheduling activity (overview)

## For

advising directors, department leads and administrators

## Purpose

Shows in one look how much is going on in all of scheduling, which feature it comes from and whether it works, and opens the dashboard of each feature.

## Looks like

every number, chart, filter, column and export of the live "Scheduling – Activity" page. The total and its weeks come first, then the features as doors to their own dashboards, then results, then departments and advisors. All data is invented; numbers, charts and records are counted from one set of sample activities. Appointments, drop-ins, workshops and campaigns are the same samples as on their own dashboards, so every number matches there too.

## Merged from the live page 

(nothing dropped)
- "Activity by Week" and "Activity by Feature": the weekly columns are split by feature.
- "Activity by Feature" and "Drill into a feature": one card, a door per feature with its number, share and weeks.
- "Total Interactions", "Weekly Trend" and "Students Reached": the opening card.

## URL

/arm/ui/analytics/scheduling-overview. The live address does not change with filters or tabs (OPEN QUESTIONS 1).

## Known before load

the signed-in user, the institution chosen in Preferences, today's date (the range starts as the last 90 days).

## Data

- Numbers and charts: /armx/analytics/api/scheduling-overview/dashboard (seen on the live page). Filter choices: /armx/analytics/api/scheduling-overview/filter-options (seen). Rows of the Records view: OPEN QUESTIONS 2.
- "Prior period" = the same number of days just before the chosen range.

## Actions

switch between Charts and Records; change the date range and filters; open the dashboard of a feature; open a chart larger with its numbers; choose columns, sort and page the records; open an appointment, a campaign or a student; export a PDF (Charts) or a CSV (Records).

## Chart library

Recharts, which the live app already bundles (the live charts here are drawn by hand). Each chart's note names the Recharts chart and the props that matter. Colours: the DS chart palette; a feature keeps its colour in the weekly chart, in its door and in the records: appointments blue, drop-ins teal, workshops violet, campaigns magenta, open sessions amber. Departments use steps of one blue, so they are never mistaken for features.

## Items

- Activity: one thing one student did or got: an appointment, a drop-in, a workshop registration, an open session visit, or a campaign invitation. The live page says "interaction".
- Feature door: colour key and name, the number, its share of all activities, the change from the prior period, a small line of its weeks. The whole door is one link to that dashboard; its accessible name is "Open the &lt;feature> dashboard". A feature without activity shows 0 and stays a link. Open sessions have no dashboard of their own: no link, no arrow.
- Chart card: a question as the title, one line with the unit, the chart, and a button that opens it larger with every number in a table. The table is the accessible alternative of the chart.
- Chart tooltip: DS Tooltip surface; the week on top, a line per feature with its value in bold, then the total.
- Change pill: the difference from the prior period with an up or down arrow. Green or red only where more is clearly better or worse (Completed and Conversion rate: more is better; No-shows: more is worse); grey for the rest.
- Status words, by feature: appointments Completed, Upcoming, Past, Cancelled, No-show; drop-ins Completed (= Served on their dashboard), Waiting, Paused, In progress, Abandoned, Organizer no-show, Redirected, Removed; workshops Registered, Attended, No-show, Cancelled (dropped or moved); open sessions Completed; campaigns Sent, Pending, Not sent, Skipped. Tones, the same as on those dashboards: success for Completed, Attended and Sent; primary for Upcoming, Registered and Redirected; neutral for Past, Pending, Waiting, Paused, In progress; warning for Cancelled, Removed and Skipped; danger for No-show, Not sent and Abandoned; violet for Organizer no-show.
- Advisor row: name, number, share. The last row "No advisor" counts drop-in visits nobody took yet or ever; it has no bar.

## Open questions

1. Should the date range, filters and the open view be kept in the address, so a view can be shared? And do the chosen range and filters travel along when a feature's dashboard is opened? Here they don't.
2. Which call fills the Records view, and does it sort and page on the server.
3. The live weekly chart shows only the total. Can the call give the weeks per feature? If not, the chart is one blue AreaChart of the total and the doors have no small line.
4. "Weekly Trend": the live help text says "the most recent full week", but the live page shows the current week "so far" and compares it with a whole week. Which one is right? The mockup names the week it counts.
5. Status filter "Open" and "Closed": which statuses belong to which? Assumed: Open = Upcoming, Registered, Pending, Waiting, Paused, In progress; everything else is Closed.
6. Completed: its share here is of all visits, without campaign invitations, because an invitation is never "completed". Is that the right whole?
7. Workshop and drop-in rows have no link on the live page. Should they open the workshop and the drop-in?
8. The full list of statuses in the records: seen live were Upcoming, Completed, Past, Cancelled, Registered, Removed, Sent and Error; the others are taken from the pages of each feature.
9. Back: the mockup goes to the catalog.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling activity

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling activity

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
- **ui-next**: MultiSelectCombobox | Department ("All departments", with a search field when there are more than 7) and Feature ("All features": Appointments, Drop-ins, Workshops, Open sessions, Campaigns)
- **ui-next**: SelectField | Status: All statuses, Open, Closed; one at a time, as on the live page
- **ui-next**: Button | variant="outline", filter icon, "More filters": a Popover with Campus (MultiSelectCombobox), Student (TextInput, a name or one or more IDs) and Advisor (TextInput, a name)
- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label. A filter that is set turns blue and shows its value, or its name and how many are chosen
- **action**: every choice applies at once: the page keeps its numbers, dimmed, until the new ones arrive
- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set; keeps the date range
- **phone**: not fixed while scrolling. One row: the date range and a Button "Filters". Everything else, also what is behind More filters, goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The calendar shows one month and the presets become a row that scrolls sideways

### Couldn't load the scheduling activity

- **state**: "Error loading", when the whole dashboard could not be loaded
- **ui-next**: ErrorState | title "Couldn't load the scheduling activity", message "Your filters are still set. Check your connection and try again.", onRetry: loads the same range and filters again

### &lt;!-- state: while loading a SkeletonLine sha

- **state**: "Empty", nothing in the range: "No activity in this period"; with filters set: "No activity matches these filters"
- **ui-next**: EmptyState

### How busy was each week, and with what?

- **ui-next**: Card + Stat | all activities in the largest size with the change, both periods as two thin bars (Progress; this one blue, the one before grey); under a line the last week against the week before ("so far" when it isn't over), then the students reached with their change
- **rule**: the week line is hidden when the range is shorter than two weeks
- **ui-next**: InfoButton | what the number means, one per number; texts from the live page
- **data**: "Total Interactions", "Weekly Trend" and "Students Reached"
- **phone**: above the chart, full width

### How busy was each week, and with what?

- **ui-next**: Card
- **data**: "Activity by Week" and "Activity by Feature"
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Open larger with the numbers: &lt;title>"; on every chart card
- **action**: opens a DialogWindow with the chart and a Table of all its numbers
- **state**: while loading a SkeletonLine shape in every chart card; if one chart fails, only its card shows ErrorState "Couldn't load this chart", "The other charts are up to date. Try this one again."; with nothing to show an EmptyState names what is missing

### Where does the activity happen?

- **ui-next**: Card | one card: a bar with the share of every feature, and a door per feature under it
- **data**: "Activity by Feature"; the links are the live row "Drill into a feature"
- **action**: a door opens the dashboard of its feature
- **rule**: the order never changes: Appointments, Drop-ins, Workshops, Campaigns, Open sessions
- **phone**: the doors are rows under each other with hairlines: name and share on the left, number and arrow on the right, no small line. Tablet: two doors in a row, Open sessions takes the last row

### Departments and advisors

- **ui-next**: Card + Stat | three numbers with their change and their share as a thin bar
- **data**: "Completed", "No Shows", "Conversion Rate"
- **rule**: Conversion rate is "–" with "No campaign invitations in this selection" when there were none; without invitations in the prior period there is no change pill
- **phone**: one under the other, joined into one block

### Which departments are the busiest?

- **data**: "Count by Department"

### Who carries the work?

- **data**: "Count by Advisor"

### Activity records

- **state**: Records view

### Activity records

- **ui-next**: Card + Table | all columns of the live page; Student holds the live columns Student Name and Student ID
- **ui-next**: SortHeader | Student, Feature, Status, Date (default, latest first); the others can't be sorted, as on the live page
- **ui-next**: Badge | the status, appearance="tint", size="sm"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View the appointment of &lt;student>" or "View the campaign &lt;name>"
- **rule**: only appointments and campaign invitations have View, as on the live page. The student's name is a link to the student
- **phone**: below 1024px every row is a card: student with the status top right, then the chosen columns. Tablet: side by side, label above value. Phone: label and value on one line each

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, "1–25 of n", page buttons
