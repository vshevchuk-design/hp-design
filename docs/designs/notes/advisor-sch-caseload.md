# Caseload · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Caseload | Scheduling › Caseload | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=default)
- [Contact requirements](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=rules)
- [No requirements](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=rules-none)
- [Requirements, error](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=rules-error)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=no-results)
- [Choose a date](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=date)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-caseload.html#state=error-loading)

## Page

Scheduling (staff) — Caseload

## For

advisors who look after assigned students and student groups

## Purpose

Shows which of your students still need contact this term, so you can schedule them.

## Looks like

the current live page (same filters, columns and row actions), drawn like the HighPoint design pages. Students are invented.

## URL

/arm/ui/scheduling/staff/caseload. Keep career, term, compliance, group, "not contacted since", sorting, page and rows per page in the address; the live page keeps none of them.

## Known before load

the signed-in user, the institution, and the career and term to start with (live: Undergraduate, 2026 Fall).

## Data

- Students, one page at a time, already filtered and sorted: /scheduling/appointments/api/caseload. It includes your advisees and the student groups you may view.
- Careers: /scheduling/lookups/career. Terms: /scheduling/lookups/term. All seen on the live page.

## Actions

choose career and term; filter by compliance, group and last contact; sort; schedule an appointment for a student; read a student's contact requirements; change page and rows per page.

## Items

- Student row: name and ID; student groups as Pills with the group's name, the first two and then "+&lt;n>" (all names in its tooltip); last contact date or "Never"; compliance Badge; two actions.
    Compliance: Not met tone="danger"; At risk tone="warning"; Met tone="success"; no requirement applies: plain grey text "No rules", no Badge. If several requirements apply, the worst one is shown (to be confirmed, OPEN QUESTIONS 2).
- Requirement in the panel: student group; compliance Badge; how many contacts are done out of how many needed, with a bar; what counts; what period it is measured over. The fields come from the Contact requirements card in Settings, Compliance.

## Open questions

1. No live student had a contact requirement, so the panel with requirements is assumed from the Settings page. What does it hold, and does it list the contacts that counted?
2. How is a student's compliance decided when several requirements apply?
3. What makes a requirement "At risk"?
4. "Not contacted since": does it include students who were never contacted?
5. Should there be a search by name or ID? The live page has none, with 173 students in the list, so none is drawn.
6. Should a name open the student's record? It is plain text on the live page.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Button | variant="outline", size="base", "Alerts"
- **action**: the same Alerts as on every staff Scheduling page; what it opens is described on the Today page and was not opened from here
- **phone**: icon only

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", "Add appointment"
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Your advisees and the student groups you can view, with their contact requiremen

- **ui-next**: Text | as="p", one line above the filters

### &lt;!-- rule: no visible label; the first choice names the f

- **ui-next**: Toolbar | the compliance tabs on the left, the filters on the right
- **phone**: two rows at most, 768px and up unchanged: the tabs, then Term with a Button "Filters" beside it. Career, Student group and "Not contacted since" go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. From 768 to 1023px: the tabs, with the four filters in one row under them

### Compliance

- **ui-next**: SegmentedTabs | All, Not met, At risk, Met; accessible name "Compliance"
- **action**: filters the list; back to page 1. This is the live page's Compliance filter ("Any status")

### Career

- **ui-next**: SelectField | the careers you can see
- **rule**: always has a value. No visible label; accessible label "Career". Changing it loads that career's terms and picks the current one

### Term

- **ui-next**: SelectField | the terms of the career, newest first
- **rule**: always has a value. No visible label; accessible label "Term"

### Student group

- **ui-next**: SelectField | with a search inside the list; "All groups" first, then the groups you may view
- **rule**: no visible label; the first choice names the filter. Accessible label "Student group". Nothing found inside the list: "No groups match"

### Not contacted since

- **ui-next**: DateField | placeholder "Not contacted since"
- **rule**: no visible label; the placeholder names the filter. With a date it reads "Not since Nov 1, 2026" and the calendar has "Clear date". Days after today can't be chosen
- **action**: keeps students whose last contact is before the date
- **state**: "Choose a date"

### Loading students

- **state**: "Loading"; also while a filter loads, with the toolbar still usable
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load your caseload

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load your caseload", message "Check your connection and try again.", onRetry: fetches the students again with the same filters

### Clear filters

- **ui-next**: Card
- **ui-next**: Table | columns Student, Groups, Last contact, Compliance, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | Student, Last contact ("Never" first), Compliance (default: Not met, At risk, Met, No rules); grey text, only the arrow gets darker
- **ui-next**: Pill | a student group's name, neutral
- **ui-next**: Badge | the compliance, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: Button | variant="outline", size="sm", "Requirements", accessible name "Contact requirements for &lt;student>"
- **action**: opens the Contact requirements panel
- **ui-next**: AnchorButton | variant="tint", size="sm", "Schedule", accessible name "Schedule an appointment for &lt;student>"
- **action**: a link to Add appointment with the student chosen
- **ui-next**: EmptyState | nobody in this career and term: "No students in your caseload for this term"; filters find nothing: "No students match these filters", with a Button variant="outline" "Clear filters" under it that keeps career and term
- **phone**: below 1024px each student is a card: name and ID, compliance top right, groups and last contact under them, the two buttons at the bottom (half the width each below 560px)

### Contact requirements

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–16 of 16" and page buttons on the right
- **rule**: hidden when nothing is listed
- **phone**: centred, on two lines

### Contact requirements

- **ui-next**: Sheet | title "Contact requirements", under it "&lt;student> · &lt;ID> · &lt;term>"
- **state**: after "Requirements"
- **phone**: full screen width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Schedule appointment

- **data**: the student's requirements for the term, fetched when the panel opens (LoadingState "Loading requirements" until then). One block per requirement, see ITEMS
- **ui-next**: Progress | contacts done out of the minimum; red, amber or green like the Badge
- **ui-next**: DefinitionList | Last contact, Counts, Measured over
- **ui-next**: EmptyState | "No contact requirements this term" and one small line under it: "A primary-term requirement doesn't apply during a summer session."
- **state**: "No requirements"
- **ui-next**: ErrorState | title "Couldn't load the requirements", message "Check your connection and try again.", onRetry: fetches them again
- **state**: "Requirements, error"

### Schedule appointment

- **ui-next**: AnchorButton | variant="primary", "Schedule appointment"
- **action**: a link to Add appointment with the student chosen
