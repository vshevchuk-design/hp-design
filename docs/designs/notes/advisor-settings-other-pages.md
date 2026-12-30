# Other Settings Pages · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-other-pages.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Other Settings Pages |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-other-pages.html#state=default)
- [Page guide open](https://hp-design-brown.vercel.app/designs/advisor-settings-other-pages.html#state=guide)

## Page

Settings — Other Settings Pages

## For

staff looking for a setting that isn't in the settings menu (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Links to the settings that live on their own pages, next to the tools they control.

## Looks like

the current live page (same five links, text and order), as a list instead of tiles.

## URL

/arm/ui/settings/other-pages; nothing else is kept in the address

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

the names, descriptions and links are fixed text. No call of this page's own was seen on the live page, so it has no Loading, Empty or Error state.

## Actions

open one of the pages; open the Page guide. Nothing is saved.

## Items

- Page link: link row with the page's name, one line saying what it holds, where it opens, and "Open". Links, all under /arm/ui: Analytics Settings /analytics/settings; Student Signals Model /risk-scoring/admin/model; Progress Report Settings /progress-reports/admin/settings; Action Item Automation /action-item-automation; Scheduling Migration /scheduling/migration.

## Open questions

1. Which roles can open this page, and is a link hidden when the user can't open the page behind it? If all of them can be hidden, the page needs an empty state or should leave the menu.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Settings

- **ui-next**: TopBar | title "Settings" with the institution name under it; search and the global Settings button on the right
- **data**: the institution chosen in Preferences
- **rule**: the menu button of the app's general navigation will stand at the left end of this bar; it is not part of this page and is not drawn here. The settings sections open from the page title, never from that button
- **phone**: side padding 16px; the line under "Settings" is cut with "…"; a tap on it shows all of it. Phone and tablet: search shows only its icon (40×40, with an aria-label), white like the button beside it

### PeopleSoft University · switch institutions in Preferences

- **ui-next**: Popover | the institution line, one line, cut with "…" when it doesn't fit; a tap or click on a cut line opens the whole text under it. When it fits, it is plain text and not a button

### Search settings, lists and guides

- **ui-next**: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K
- **action**: opens the settings search window (Command, at the end of this file)

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Setup Checklist

- **ui-next**: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text)
- **data**: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule
- **rule**: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge
- **action**: a group title closes or opens its group; a closed group shows how many pages it holds. Closed groups stay closed on the next page; the group of the open page starts open
- **phone**: below 1024px the same menu drops down from the page title, 8px under it. Phone: as wide as the screen less 16px on each side. Tablet: 320px. It scrolls inside when long and opens at the current page. A tap outside or Escape closes it, choosing a page opens that page

### Other Settings Pages

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Other pages

- **ui-next**: Card
- **data**: five fixed links (ITEMS in the page note)

### Analytics Settings

- **ui-next**: none | needs a new component: link row — name, one line of help, where it opens, and a link on the right
- **phone**: where it opens goes under the help line; the link stays on the right

### Open

- **ui-next**: AnchorButton | variant="outline", size="sm", "Open"; read out as "Open " and the page's name
- **action**: opens the page in the same tab. Nothing is saved

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
