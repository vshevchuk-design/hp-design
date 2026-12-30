# Appointment Emails · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Appointment Emails |  |

## States to look at

- [Set by institution](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=default)
- [You choose](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=choose)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=unsaved)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-appointment-emails.html#state=error-saving)

## Page

Settings — Appointment Emails

## For

the signed-in advisor, for themself. This is a personal page: nothing here changes other advisors or the institution

## Purpose

Shows which appointment emails the advisor gets, and lets them choose when their institution allows it.

## Looks like

the current live page (same two cards, emails and order), drawn like the HighPoint design pages. Where the live page shows disabled switches, this shows plain "On" / "Off".

## URL

/arm/ui/settings/appointment-emails

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page)
- The advisor's emails and whether they may change them: GET /scheduling/api/me/email-preferences
- Also called, purpose not confirmed: GET /scheduling/api/me/calendar-sync, GET /scheduling/institution-settings

## Actions

while the institution lets advisors choose: turn each email on or off, set the daily summary's time, save or cancel. Always: read about the page, open My Availability.

## Items

- Email: its name and one line saying when it is sent, then its value. Read-only: "On" or "Off" as text. Can be changed: SwitchRow. No validation.

## Open questions

1. The version an advisor can change was not visible on the live page (the institution sets these emails for everyone). Does it save with a Save button, as here, or on each change?
2. Is "Sent at" hidden when the daily summary is off (as here)? Which hours can be chosen, and in which time zone?
3. What do an advisor's own choices become when the institution starts, then stops, setting them for everyone?
4. What the live API answers when a save fails.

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

### Appointment Emails

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading your appointment emails

- **state**: "Loading", while the advisor's emails are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the two cards; no spinner

### Couldn't load your appointment emails

- **state**: "Error loading", when the emails couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load your appointment emails", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again

### Emails you get

- **state**: State "Set by institution": on the Notifications page, "Advisors choose their own appointment emails" is off
- **ui-next**: Card
- **data**: the emails the institution set for every advisor

### Your institution sets these emails for all advisors, so you can't change them he

- **ui-next**: Alert | tone="info"

### Appointment scheduled

- **ui-next**: LabelValue | the email's name with its line under it, "On" or "Off" on the right; the daily summary's time is part of its value: "On, at 9 AM"
- **phone**: the value stays on the right

### Emails you get

- **state**: State "You choose": the institution lets advisors choose their own emails
- **ui-next**: Card
- **data**: the advisor's own choices

### Appointment scheduled

- **ui-next**: SwitchRow | one per email
- **action**: marks the card as changed; saved with "Save emails"

### Sent at

- **ui-next**: SelectField | label "Sent at"; every full hour, 12 AM to 11 PM
- **action**: marks the card as changed
- **rule**: shown only while "Daily summary" is on
- **phone**: the field goes under its label, full width

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value back as last saved

### Save emails

- **ui-next**: Button | variant="primary"
- **action**: saves the advisor's choices. Worked: the row goes away, toast variant="success" "Appointment emails saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving"). Failed because the institution has just started setting them for everyone: the page reloads as the read-only version

### My Availability

- **ui-next**: Card

### My Availability

- **phone**: the button goes under the text, full width

### Open My Availability

- **ui-next**: AnchorButton | variant="outline", size="sm"
- **action**: opens My Availability in Scheduling. With unsaved changes above, asks first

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
