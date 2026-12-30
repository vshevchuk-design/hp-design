# Setup Checklist · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Setup overview | Settings › Setup Checklist | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html#state=default)
- [Many to do](https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html#state=starting)
- [All done](https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html#state=all-done)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-checklist.html#state=error-loading)

## Page

Settings — Setup Checklist

## For

staff who set up advising and scheduling for the institution, at go-live and after it (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Shows what is set up and what is left, and takes the user straight to the setting that finishes each item.

## Looks like

the current live page (same items, links and progress), with the items split into "To do" and "Done".

## URL

/arm/ui/settings/checklist; nothing else is kept in the address

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Items, whether each is done, and whether it is optional: GET /arm/api/settings/checklist (seen on the live page; every settings page calls it for the menu badge too).
- The live detail under "Schedule the background jobs": the same background job status as System Status (GET /scheduling/reminders/heartbeat, /scheduling/dropin-sweep/heartbeat, /scheduling/surveys/heartbeat, /scheduling/campaign-send/heartbeat). Which call produces the sentence itself: OPEN QUESTIONS 2.

## Actions

open the setting behind an item ("Set up" or "Review"); open the Page guide. Nothing on this page is saved, so there is no Save, Unsaved or Error saving state.

## Items

- Item to do: checklist row with an empty circle, title, one line saying why it matters, an optional live detail, and "Set up".
- Item done: checklist row with a green check, title and "Review". No help line.
- Optional item: either of the two with an "Optional" Badge. Never counted in the progress.
- Order: "To do" lists required items first, then optional ones; within each group, the order the server sends.

## Open questions

1. Which roles can open this page, and does the list leave out items whose setting the user can't open?
2. Does the background job sentence come from the checklist call or from the job calls?
3. The help lines: only the one for "Schedule the background jobs" could be read on the live page, because every other item was done. The rest are proposed wording and need checking.
4. The menu badge when everything is done: the mockup shows a green "9/9"; the live page's behavior wasn't visible.
5. What an item shows when its own check fails (for example, the job status can't be read). Not designed here.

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

### Setup Checklist

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading the checklist

- **state**: "Loading", while the checklist is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the progress card and the list; no spinner

### Couldn't load the setup checklist

- **state**: "Error loading", when the checklist couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load the setup checklist", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the data again

### 8 of 9 required steps done

- **ui-next**: Card
- **data**: how many required items are done, out of how many; how many items are optional

### Setup progress

- **ui-next**: Progress | label "Setup progress", value = required items done out of all required items; optional items don't move it

### Everything is set up.

- **ui-next**: Alert | tone="success"
- **state**: State "All done", when no item is left, required or optional; it takes the place of the "To do" card. If only optional items are left, "To do" stays and lists them

### To do

- **ui-next**: Card | title Text as="h2" with a CountBadge after it
- **state**: hidden when nothing is left to do

### To do:

- **ui-next**: none | needs a new component: checklist row — state icon, title, optional Badge, one line of help, a live detail, and a link on the right
- **rule**: the icon is an empty grey circle while to do and a green check when done; screen readers hear "To do:" or "Done:" before the title. There is nothing to tick by hand: the item turns done when its setting is in place
- **phone**: "Set up" goes under the text, full width; "Review" stays on the right

### 4 of 4 scheduled jobs haven't run on schedule lately.

- **ui-next**: Text | as="p", small, bold
- **data**: the same background job status that System Status shows; other items have no live detail on the live page today

### Set up

- **ui-next**: AnchorButton | variant="primary", size="sm", "Set up"; read out as "Set up: " and the item's title
- **action**: opens the setting that finishes this item, scrolled to its card. Nothing is saved here

### Done

- **ui-next**: Card | title Text as="h2" with a CountBadge after it
- **state**: hidden while no item is done yet

### Done:

- **ui-next**: Badge | tone="neutral", size="sm", "Optional"; only on items not counted in the progress

### Review

- **ui-next**: AnchorButton | variant="outline", size="sm", "Review"; read out as "Review: " and the item's title
- **action**: opens the same setting, to check or change it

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
