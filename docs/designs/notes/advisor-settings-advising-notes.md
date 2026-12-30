# Advising Notes · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Advising Notes |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=unsaved)
- [Insert tag open](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=tags)
- [Field error](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=errors)
- [Email off](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=email-off)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-advising-notes.html#state=error-saving)

## Page

Settings — Advising Notes

## For

staff who set up advising notes for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Sets whether advisors can share notes with students, and the email a student gets when a note is shared.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/advising-notes; #sharing and #email open the page at that card

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Both cards, and who last changed the email and when: GET /arm/api/settings/advising-notes (seen on the live page; it is the page's only own settings call).
- Whether this user may open the page: GET /arm/api/settings/access.

## Actions

turn sharing, sharing by default and the email on or off; change the sender, subject, link text and message; add a tag to the message; save or cancel each card on its own; open the Page guide.

## Items

- Switch (all three): SwitchRow with a name and one line saying what it does. No validation.
- Tag: a code in double curly brackets, such as {{%noteLink%}}, inserted at the cursor in the message and replaced with the real value when the email is sent. The menu shows its plain name: Link to the note, Note subject, Student first name, Student last name. The codes for the note subject and the last name are guessed here from the other two: OPEN QUESTIONS 3.
- "Last changed by {name} on {date}, {time}.": shown when the system knows who last saved that card; on the live page only the email card has it.

## Open questions

1. Which roles can change these settings, and does anyone see them read-only?
2. How the switches affect each other: with sharing off, should "Share new notes by default" and the email be greyed out? With the email off, should its fields be greyed out or hidden? Nothing changes in this design, because it wasn't seen on the live page.
3. The exact codes for the note subject and the student's last name.
4. May the message be saved empty, or without the link to the note? Should the user be warned?
5. Do tags also work in Subject and Link text? The live help mentions them only for the message.
6. What Align, Insert link and Insert email open (not opened on the live page), and whether Text style has more choices than the seven listed.
7. What happens to notes that are already shared when sharing is turned off: hidden until it is on again, or for good? The live text says only that students see no advising notes.
8. What the live API answers when a save fails, and whether a second admin's change in the meantime is detected.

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

### Advising Notes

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

### Couldn't load advising note settings

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load advising note settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Notes students can see

- **ui-next**: Card
- **data**: whether notes can be shared, and whether new ones start out shared

### Let advisors share notes with students

- **ui-next**: SwitchRow | name, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save sharing"

### Share new notes by default

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save sharing". Changes only how a new note starts, not notes already written

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only while the card has changes that aren't saved. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value in this card back as last saved

### Save sharing

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: the row goes away, toast variant="success" "Sharing saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Email when a note is shared

- **ui-next**: Card
- **data**: whether the email is sent, its sender, subject, link text and message, and who last changed it

### Email students when a note is shared

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save email"
- **state**: State "Email off" shows it off; the fields below stay as they are (OPEN QUESTIONS 2)

### From address

- **ui-next**: Field + TextInput | label, optional, hint; an email field
- **action**: marks the card as changed; saved with "Save email"
- **rule**: can be blank; otherwise one full email address, checked when Save is pressed. Error in place of the hint: "Enter a full email address, such as advising@example.edu." It goes away when the field changes (State "Field error")

### Subject

- **ui-next**: Field + TextInput | label, optional, hint
- **action**: marks the card as changed; saved with "Save email"

### Link text

- **ui-next**: Field + TextInput | label, optional, hint
- **action**: marks the card as changed; saved with "Save email"

### Message

- **ui-next**: none | the app's rich text editor (the one in Message Center's New message): label "Message" with an InfoButton, a toolbar on top (Undo, Redo · Text style · Bold, Italic, Underline, Strikethrough, Code, Align, Insert link, Insert email · "Insert tag"), the text under it, growing to about 300px and then scrolling
- **action**: typing and formatting mark the card as changed. "Text style" is a DropdownMenu: Normal, Large heading, Medium heading, Small heading, Quote, Bulleted list, Numbered list. "Insert tag" is a DropdownMenu of the tags (ITEMS); choosing one puts its code at the cursor (State "Insert tag open"). The InfoButton opens a Popover
- **rule**: the live page has no visible "Message" label; it is added here because every input needs one
- **phone**: the toolbar wraps onto more lines; every button stays

### Last changed by Dana Whitfield on 18 Dec 2026, 21:58.

- **ui-next**: Text | small, grey: "Last changed by {name} on {date}, {time}."
- **state**: always there once somebody has saved this card; right after a save it reads "Last changed by you just now."
- **phone**: the save buttons go under it, full width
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
