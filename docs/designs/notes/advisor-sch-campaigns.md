# Campaigns · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Campaigns | Scheduling › Campaigns | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=no-results)
- [Just archived](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=archived)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaigns.html#state=error-loading)

## Page

Scheduling (staff) — Campaigns

## For

advisors and department staff who invite groups of students to book an appointment

## Purpose

Lists every invitation campaign you can see and starts a new one.

## Looks like

the current live page (same columns and search), drawn like the HighPoint design pages. Names are invented samples.

## URL

/arm/ui/scheduling/staff/campaigns. The live address keeps nothing; keep the search text, page and rows per page, so Back from a campaign returns to the same place.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

- Campaigns (name, message subject, status, first and last day): /scheduling/campaigns (seen on the live page). It returned the whole list at once.

## Actions

search by name or subject; open a campaign; start a new campaign; change page and rows per page.

## Items

- Campaign row: name; the message subject under it, left out when it is the same as the name; status Badge; the days it runs; View.
    Status: Active tone="success"; Ended tone="neutral"; Cancelled tone="danger". These three were seen live.
    Dates: "Oct 2 – Dec 31, 2026"; the year is repeated only when the two differ. The live page prints 2026-10-02.
- Order: newest start date first, as live. Two campaigns may have the same name.

## Open questions

1. Is there another status, for example for a campaign that starts later? None was in the live list.
2. Where do archived campaigns go, and can they be seen or brought back? The live page has no filter for them.
3. Whose campaigns are listed: yours, your department's or everyone's? The row does not say who made it.
4. Most live rows are ended or cancelled. Should the page filter by status? The live page can't, so no filter is drawn.
5. Does the server search and page the list, or does the page do it? The live page shows all rows without pages.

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

### Search campaigns by name or subject

- **ui-next**: Toolbar | search on the left, New campaign on the right
- **phone**: search full width, then New campaign full width under it

### Search campaigns by name or subject

- **ui-next**: SearchField | placeholder "Search by name or subject"
- **rule**: no visible label on purpose; keep one for screen readers. Filters while typing, upper and lower case are the same, goes back to page 1. Hidden while there are no campaigns at all

### New campaign

- **ui-next**: AnchorButton | variant="primary", size="base", plus icon, "New campaign"
- **action**: a link to the New campaign page (/campaigns/create)

### Loading campaigns

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load campaigns

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load campaigns", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Campaigns

- **ui-next**: Card
- **ui-next**: Table | columns Campaign, Status, Runs, and a last column with only a screen-reader heading "Actions"
- **data**: one row per campaign, as in ITEMS
- **ui-next**: Badge | the status, appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;name>, &lt;dates>" (names repeat)
- **action**: a link to the campaign (/campaigns/&lt;id>)
- **rule**: a long name or subject ends with "…" in the table and wraps in a card
- **ui-next**: EmptyState | no campaigns at all: "No campaigns yet"; nothing found: "No campaigns match your search"
- **state**: "Empty" and "No results"
- **phone**: below 1024px each campaign is a card: name and subject, status top right, the dates under them, View at the bottom (full width below 560px)

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–12 of 12" and page buttons on the right
- **rule**: hidden when nothing is listed. The live page has no pages; ours always has them
- **phone**: centred, on two lines
