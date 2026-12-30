# Drop-Ins · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling settings: drop-in policy | Settings › Drop-Ins | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=unsaved)
- [Invalid value](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=invalid)
- [Some services differ](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=differ)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-drop-ins.html#state=error-saving)

## Page

Settings — Drop-Ins

## For

staff who manage scheduling settings for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Sets the default rules for drop-in queues: when students can join, and when waiting students are taken out.

## Looks like

the current live page (same cards, fields, order and limits), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/drop-ins

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page; which field fills what is read from the names, not from the responses)
- The five times and the switch: the institution's scheduling settings, GET /scheduling/institution-settings.
- How many services use these defaults: most likely GET /scheduling/lookups/service-defaults (OPEN QUESTIONS 2).
- Which services or departments use their own value: most likely GET /scheduling/services/setting-differences (OPEN QUESTIONS 2).
- Whether this user may open the page: GET /arm/api/settings/access.

## Actions

change a time; turn a rule on or off; save or cancel each card on its own; read more about a setting; see which services use their own value; open the Page guide.

## Items

- Time setting: NumberField with the setting's name, one line of help and "minutes" after the number. Required, a whole number from 0 to 1440 (24 hours). Message for any of them: "Enter a whole number from 0 to 1440." An InfoButton only where there is more to say.
- Rule: SwitchRow with its name, one line of help and an InfoButton. No validation.
- Difference line (any setting): how many services or departments use their own value, with "See which".

## Open questions

1. Which roles can change these settings, and does anyone see them read-only?
2. Which call gives the number of services, and which one the differences?
3. No service used its own value when the live page was studied, so the difference line and its list are proposed. How does the live page show them, and do they link to the service?
4. What 0 means for "Longest pause" and "Ask students to confirm every" (turned off, or straight away?). The live page explains 0 only for the first two times.
5. The live page repeats "These defaults apply to all 18 services" in both cards. Here it is said once, above them. Can the two numbers ever differ?
6. What should the page say when Drop-ins is off in Scheduling Features?
7. What the live API answers when a save fails, and whether another admin's change in the meantime is detected.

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

### Drop-Ins

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the two cards; no spinner

### Couldn't load drop-in settings

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load drop-in settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### These defaults apply to all 18 services, unless a service or department sets its

- **ui-next**: Text | as="p", grey
- **data**: the number of services these defaults cover
- **rule**: with one service, "This default applies to 1 service, unless it sets its own."

### Joining hours

- **ui-next**: Card
- **data**: two times and one rule about joining
- **rule**: the fields are always open, as on the live page; there is no Edit button

### Join before opening

- **ui-next**: NumberField | label "Join before opening", hint under the label, "minutes" after the number, InfoButton after the label
- **action**: marks the card as changed; saved with "Save joining hours". The InfoButton opens a Popover with one or two more sentences
- **rule**: required, a whole number from 0 to 1440. Anything else: InlineAlert tone="error" under the field, "Enter a whole number from 0 to 1440." (State "Invalid value"), shown on leaving the field and on Save; Save doesn't send anything until it is fixed. The same for every time on this page
- **phone**: the field goes under its label, full width

### 2 services set their own.

- **ui-next**: Text | small, followed by a Button variant="link" "See which"
- **data**: how many services or departments use their own value for this setting
- **state**: only while at least one of them does (State "Some services differ")
- **action**: "See which" opens a Popover listing each service or department and its value. Read only

### Stop joins when the wait outlasts the day

- **ui-next**: SwitchRow | name with an InfoButton after it, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save joining hours"

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save; the same row on every settings card
- **state**: only once something in the card has changed (State "Unsaved")
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value back as last saved

### Save joining hours

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: toast variant="success" "Joining hours saved" and the row disappears. Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Clearing the queue

- **ui-next**: Card
- **data**: three times about taking students out of the queue

### Keep the queue after closing

- **ui-next**: NumberField | as in Joining hours: label, hint, "minutes", and an InfoButton where there is more to say
- **action**: marks the card as changed; saved with "Save clearing the queue"
- **rule**: as in Joining hours
- **phone**: the field goes under its label, full width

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
