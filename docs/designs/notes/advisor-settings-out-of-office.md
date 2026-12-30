# Out of Office · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Out of Office |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=default)
- [Message set](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=away-set)
- [Choosing a date](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=pick-date)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=unsaved)
- [Dates not valid](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=invalid)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-out-of-office.html#state=error-saving)

## Page

Settings — Out of Office

## For

the signed-in advisor, for themself. This is a personal page: nothing here changes other advisors or the institution

## Purpose

Lets an advisor tell students who look them up that they are away, until when, and whom to contact instead.

## Looks like

the current live page (same two cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/out-of-office

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page)
- The advisor's away message, its start and end: GET /arm/api/settings/away-message
- Whether scheduling tools are on: GET /scheduling/institution-settings (likely; not confirmed)

## Actions

set the start and end of the time away; write or format the message; save or cancel; open My Availability.

## Items

none — nothing on this page repeats.

## Open questions

1. How does an advisor remove a message they saved, or end it early? The live page shows no button for it; with both dates required, clearing the fields can't be saved. Not designed here.
2. While the Appointments tool is off, the live help text says away periods are set on this page instead of My Availability. That form could not be seen. Not designed here.
3. Is the message required, and how long may it be? The live page marks only the two dates as required.
4. Can the start be in the past, and must the end be in the future?
5. Whose time zone is used: the advisor's or the institution's? The live page shows its short name.
6. What the live API answers when a save fails.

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

### Out of Office

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading your away message

- **state**: "Loading", while the advisor's message is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the two cards; no spinner

### Couldn't load your away message

- **state**: "Error loading", when the message couldn't be fetched. The second card needs no data but is hidden too
- **ui-next**: ErrorState | title "Couldn't load your away message", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the message again

### Away message for students

- **ui-next**: Card
- **data**: the signed-in advisor's own away message; the fields are empty when there is none (State "Default")

### Away from

- **ui-next**: DateTimeField in Field | label "Away from", required; date with a calendar, then time
- **action**: marks the card as changed; saved with "Save away message"
- **rule**: required. The time list has every half hour. Errors under the field: no date or no time: "Choose a date and time."
- **phone**: "Back on" goes under "Away from"; date and time stay side by side

### Back on

- **ui-next**: DateTimeField in Field | label "Back on", required
- **rule**: required, and later than "Away from". Errors: missing: "Choose a date and time."; not later: "Choose a time after you leave." (State "Dates not valid"). Checked when "Save away message" is pressed

### Message

- **ui-next**: none | needs a new component: rich text editor — label "Message"; toolbar: undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email link; placeholder "I'm away until Monday. For urgent questions, contact the advising office."
- **rule**: undo and redo are disabled until there is something to undo or redo. Whether the message is required is OPEN QUESTIONS 3
- **phone**: the toolbar wraps onto a second line

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts the dates and the message back as last saved

### Save away message

- **ui-next**: Button | variant="primary"
- **action**: checks the fields, then saves this card. Worked: the row goes away, toast variant="success" "Away message saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Away from appointments

- **ui-next**: Card

### Away from appointments

- **phone**: the button goes under the text, full width

### Open My Availability

- **ui-next**: AnchorButton | variant="outline", size="sm"
- **action**: opens My Availability in Scheduling, where away periods are set. With unsaved changes above, asks first
- **rule**: while the Appointments tool is off, away periods are set on this page instead (OPEN QUESTIONS 2)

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
