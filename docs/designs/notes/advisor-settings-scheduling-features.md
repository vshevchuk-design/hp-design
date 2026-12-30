# Scheduling Features · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling settings (features) | Settings › Scheduling Features | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=default)
- [Editing](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=editing)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=unsaved)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=error-saving)
- [Live updates off](https://hp-design-brown.vercel.app/designs/advisor-settings-scheduling-features.html#state=push-off)

## Page

Settings — Scheduling Features

## For

staff who manage scheduling settings for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Turns whole scheduling tools on or off for the institution, and sets how scheduling screens stay up to date.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/scheduling-features; #live-updates-enabled opens the page at the Live updates card (the Setup Checklist links there)

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Tools, live updates and optional tools: the institution's scheduling settings, GET /scheduling/institution-settings (seen on the live page).
- Whether this user may open the page: GET /arm/api/settings/access.

## Actions

open a card for editing; turn a tool on or off; set the refresh time; save or cancel each card on its own; read more about a tool; open the Page guide.

## Items

- Tool switch (Tools, Optional tools): SwitchRow with the tool's name and one line saying what it shows or does; an InfoButton only where there is more to say. No validation.
- Summary line (a card that isn't being edited): the setting's name and its value, "On" / "Off" or the number with its unit.

## Open questions

1. Which roles can change these settings, and does anyone see them read-only?
2. The allowed range of "Refresh every" (the live page shows 10 seconds; its limits weren't visible).
3. What the live API answers when a save fails, and whether a second admin's change in the meantime is detected.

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

### Scheduling Features

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the three cards; no spinner

### Couldn't load scheduling features

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load scheduling features", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Tools

- **ui-next**: Card
- **data**: the four main scheduling tools and whether each is on

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the switches, in place. Nothing is saved until "Save tools"

### Appointments

- **ui-next**: DefinitionList | tool name and "On" / "Off"
- **phone**: name on the left, value on the right

### Appointments

- **state**: while the card is being edited (State "Editing")

### Appointments

- **ui-next**: SwitchRow | name, one line of help, the switch on the right; one row per tool
- **action**: marks the card as changed; saved with "Save tools"

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: Cancel and Save while the card is being edited or has changes that aren't saved; the "Unsaved changes" Badge only once something has changed. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value back as last saved and closes editing

### Save tools

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: editing closes, toast variant="success" "Tools saved". Failed: the card stays open with the changes, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Live updates (PeopleSoft push)

- **ui-next**: Card
- **data**: whether live updates are on, and how often screens refresh

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place

### Live updates

- **ui-next**: DefinitionList

### Live updates

- **ui-next**: SwitchRow
- **action**: marks the card as changed

### Refresh every

- **ui-next**: NumberField | label "Refresh every", unit "seconds" after the number
- **rule**: required, a whole number above 0; error under the field: "Enter a whole number of seconds." The upper limit is OPEN QUESTIONS 2
- **phone**: the field goes under its label, full width

### Live updates are off.

- **ui-next**: Alert | tone="warning"
- **state**: State "Live updates off", whenever live updates are saved as off

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Optional tools

- **ui-next**: Card
- **data**: three extra tools and whether each is on

### Advisor contracts

- **ui-next**: SwitchRow | name with an InfoButton after it, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save optional tools". The InfoButton opens a Popover with a longer explanation

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### How to

- **ui-next**: Accordion | one guide open at a time, the first one open; steps are a numbered list
- **action**: "Show" scrolls to that setting and outlines it for 2.4 seconds; the panel closes first. A step about another page opens that page at the setting

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
