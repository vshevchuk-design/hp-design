# Analytics catalog · Analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-home.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Analytics catalog | Analytics | Analytics (top level of the menu) |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/analytics-home.html#state=default)
- [Fewer dashboards](https://hp-design-brown.vercel.app/designs/analytics-home.html#state=limited)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-home.html#state=loading)
- [No access](https://hp-design-brown.vercel.app/designs/analytics-home.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-home.html#state=error-loading)

## Page

Analytics, catalog

## For

advising directors, department leads and administrators

## Purpose

The way into every dashboard: says which question each one answers, so people open the right one first.

## Looks like

the cards of the live page with the same dashboards, grouped and worded by question. No numbers on the cards, because the live page has none.

## Left out on purpose

the first row of the live page (Appointments, Appointment Campaigns, Drop-Ins). Those are the old version of scheduling and are being retired; the Scheduling group replaces them.

## URL

/arm/ui/analytics

## Known before load

the signed-in user, the institution chosen in Preferences, which dashboards the user may open.

## Data

- The cards are fixed texts; no call fills them on the live page. Which cards a user sees: OPEN QUESTIONS 1.

## Actions

open a dashboard; open Analytics settings.

## Items

- Dashboard card: an icon, the name (Text as="h3"), the question it answers, and what is inside. The whole card is one link; its accessible name is the dashboard's name and its description the question.
- "Scheduling activity" is the wide card of its group: it combines the other four. The links to each of them ("Drill into a feature") are on that dashboard, as on the live page.

## Open questions

1. Does every user see every dashboard? The live page showed all of them to an administrator. The mockup hides a card the user may not open, and a group without cards.
2. Who sees "Analytics settings"? Shown to everyone here.
3. The order: the live page lists Action items, Notes and Progress reports first and Scheduling second. The mockup starts with Scheduling because it is the larger group with the combined view.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Analytics

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Analytics settings

- **ui-next**: AnchorButton | variant="outline", size="base", "Analytics settings"
- **action**: a link to the Analytics settings page
- **rule**: hidden for people who may not change the settings (OPEN QUESTIONS 2)
- **phone**: a chart settings icon only, aria-label "Analytics settings"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading dashboards

- **state**: "Loading", while the page finds out what the user may open
- **ui-next**: SkeletonLine | in the shape of the cards

### Couldn't load Analytics

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load Analytics", message "Check your connection and try again.", onRetry: loads the page again

### No dashboards available to you

- **state**: "No access", the user may open none of the dashboards
- **ui-next**: EmptyState | "No dashboards available to you"

### Scheduling activity

- **ui-next**: Card | the wide card, light blue; the card itself is a link to the Activity overview
- **action**: the whole card is a link to Scheduling activity
- **phone**: first in the group, edge to edge, icon on the left as on the other cards

### Appointments

- **ui-next**: Card | one per dashboard, the whole card is one link; on hover the border turns blue and the arrow moves
- **phone**: edge to edge with hairlines between; the icon on the left, the arrow on the right
