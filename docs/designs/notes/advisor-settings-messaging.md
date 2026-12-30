# Messaging · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department: message settings | Settings › Messaging | ARM Admin > Department Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=default)
- [Messaging off](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=dept-off)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=unsaved)
- [Switching with changes](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=switch-dept)
- [Loading department](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=dept-loading)
- [Department failed](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=dept-error)
- [Many departments](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=many)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-messaging.html#state=error-saving)

## Page

Settings — Messaging

## For

staff who set up student messaging for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Sets which departments students can message and who in them they can reach, and whether staff must confirm a bulk message.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/messaging; #bulk-messages and #by-department open the page at that card. The chosen department is not in the address on the live page, so a reload goes back to the first one.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(seen on the live page)
- The bulk message switch and the two lists (departments, Message Center departments): GET /arm/api/settings/messaging. That this one call fills all three follows from the page making no other call for them.
- The chosen department's settings: GET /arm/api/settings/messaging/departments/{department id}, called for the first department when the page opens and again each time another one is chosen.
- Whether this user may open the page: GET /arm/api/settings/access.

## Actions

turn the bulk message confirmation on or off; choose a department; choose its Message Center department; turn student messaging and "Assigned members only" on or off; save or cancel each card on its own; open the Page guide.

## Items

- Department (in the Department list): its name; a department that was deactivated has "(deactivated)" after the name. In name order. Long names are cut with "…" in the closed field and wrap in the open list.
- Message Center department: its name, with "None" first.
- Switch: SwitchRow with a name and one line saying what it does.

## Open questions

1. Which roles can change these settings, and does anyone see them read-only? Can a department's own staff change only their department?
2. Can student messaging be on while the Message Center department is "None"? If not, which message should be shown? No rule is drawn.
3. Should deactivated departments be in the list at all? The live page lists them.
4. What the live page does when another department is chosen while there are unsaved changes (not tried). The question in State "Switching with changes" is this design's proposal.
5. How many recipients count as "many students" for the bulk message confirmation.
6. What the live API answers when a save fails, and whether a second admin's change in the meantime is detected.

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

### Messaging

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

### Couldn't load messaging settings

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load messaging settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Bulk messages

- **ui-next**: Card
- **data**: whether staff must confirm a bulk message

### Bulk message confirmation

- **ui-next**: SwitchRow | name, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save bulk messages"

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only while the card has changes that aren't saved. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value in this card back as last saved

### Save bulk messages

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: the row goes away, toast variant="success" "Bulk messages saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Messaging by department

- **ui-next**: Card
- **data**: one department at a time: which Message Center department gets its messages, whether students can message it, and whom they can reach

### Department

- **ui-next**: Field + SelectField | label "Department"; the row has a light grey fill, to set it apart from the settings below, which belong to the chosen department
- **action**: fetches and shows that department's settings. It is not a setting: choosing one saves nothing and doesn't mark the card as changed. With unsaved changes it opens the ConfirmDialog below first
- **rule**: starts on the first department in the list
- **phone**: full width

### No departments

- **state**: "Empty", when the institution has no departments
- **ui-next**: EmptyState | "No departments"

### Loading department settings

- **state**: "Loading department", after another department is chosen; the Department field stays usable
- **ui-next**: SkeletonLine | in place of the three settings

### Couldn't load this department's settings

- **state**: "Department failed", when that department's settings couldn't be fetched; another department can still be chosen
- **ui-next**: ErrorState | title "Couldn't load this department's settings", message "Try again, or pick another department.", onRetry: fetches this department again

### Message Center department

- **ui-next**: SelectField | label "Message Center department", help line under the label, the field on the right
- **action**: marks the card as changed; saved with "Save department"
- **rule**: "None" is the first choice and is shown when nothing is set (the live field is blank then)
- **phone**: the field goes under its label, full width

### Student messaging

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save department"

### Assigned members only

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save department"
- **rule**: disabled and greyed out while "Student messaging" is off, as on the live page; it keeps its own value (State "Messaging off")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Keep editing

- **ui-next**: ConfirmDialog | title "Leave {department} without saving?", confirm "Leave", "Keep editing"
- **state**: State "Switching with changes", when another department is chosen while this one has unsaved changes. Proposed: OPEN QUESTIONS 4
- **action**: "Leave" drops the changes and shows the newly chosen department. "Keep editing", Escape or a click outside closes the dialog; the department and the changes stay
- **phone**: 16px from the screen edges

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
