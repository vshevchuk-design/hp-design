# Troubleshooting · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Troubleshooting |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=default)
- [Unsaved (turning off)](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=unsaved)
- [Encryption off](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=off)
- [Unsaved (turning on)](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=unsaved-on)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-troubleshooting.html#state=error-saving)

## Page

Settings — Troubleshooting

## For

technical staff investigating a problem, usually with HighPoint support (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Holds protections that can be turned off for a short troubleshooting session. Today there is one: advisor ID encryption.

## Looks like

the current live page (one card, one switch), with a clear warning before and while the protection is off.

## URL

/arm/ui/settings/troubleshooting; nothing else is kept in the address

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

whether advisor ID encryption is on: GET /arm/api/settings/troubleshooting (seen on the live page).

## Actions

turn advisor ID encryption on or off; save or cancel; open the Page guide.

## Items

- Protection switch: SwitchRow with the protection's name and what it does. On is the safe value. Turning it off shows a warning under the row before saving, and a Banner on every settings page after saving.

## Open questions

1. Which roles can change this setting?
2. The live page says "Settings shows a banner until you do", but encryption was on, so the banner's real text, look and place weren't visible. The one here is proposed.
3. Should saving with encryption off ask first (ConfirmDialog)? The live page's behavior wasn't tried; the mockup only warns under the switch.
4. Is the change recorded (who turned it off and when), and should the banner show that?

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

### Advisor ID encryption is off.

- **ui-next**: Banner | amber, light fill, warning icon
- **state**: State "Encryption off": whenever advisor ID encryption is saved as off. Shown at the top of every settings page, not only this one
- **rule**: can't be dismissed; it goes away when encryption is saved as on. On other settings pages it ends with a link "Open Troubleshooting"

### Troubleshooting

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading settings

- **state**: "Loading", while the setting is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the card; no spinner

### Couldn't load troubleshooting settings

- **state**: "Error loading", when the setting couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load troubleshooting settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the data again

### Advisor IDs

- **ui-next**: Card
- **data**: whether advisor ID encryption is on

### Advisor ID encryption

- **ui-next**: SwitchRow | name, help under it, the switch on the right
- **action**: marks the card as changed; saved with "Save advisor IDs", never on its own

### Students will see advisors' real ID numbers once you save.

- **ui-next**: Alert | tone="warning"
- **state**: State "Unsaved (turning off)": the switch was on when last saved and is now off, before saving

### Booking links that students opened while encryption was off will stop working on

- **ui-next**: Alert | tone="info"
- **state**: State "Unsaved (turning on)": the switch was off when last saved and is now on, before saving

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only after the switch changes. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts the switch back as last saved

### Save advisor IDs

- **ui-next**: Button | variant="primary"
- **action**: saves this card. Worked: toast variant="success" "Advisor IDs saved", and the Banner appears or goes away. Failed: the change stays on screen, unsaved, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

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
