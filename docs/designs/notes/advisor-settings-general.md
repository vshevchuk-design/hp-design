# General Advising · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-general.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Institution list | Settings › General Advising › Institutions | ARM Admin > Institution Settings |
| General settings | Settings › General Advising | ARM Admin > Institution Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=default)
- [Editing](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=editing)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=unsaved)
- [Message on](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=message-on)
- [File types open](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=file-types)
- [Field errors](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=errors)
- [Switch off ARM](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=switch-off)
- [Filter finds nothing](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=none-off)
- [Many institutions](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=many)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=error-loading)
- [One card failed](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=error-part)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-general.html#state=error-saving)

## Page

Settings — General Advising

## For

staff who set up ARM for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Sets the words used for advisors and advisees, what students see when they look for an advisor, what files can be attached, how long Student Lookup may run, and which institutions use ARM.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/general; #names, #students-and-advisors, #attachments, #time-limits and #institutions open the page at that card

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(all three seen on the live page; they load separately, so one can fail while the others work)
- Names, students and advisors, attachments: GET /arm/api/settings/general. That this one call fills all three cards follows from the page making no other call for them.
- Student Lookup time limits: GET /arm/api/settings/student-lookup-limits.
- Institutions, whether ARM is on for each, and whether each is in the user's institution security: GET /arm/api/settings/institutions.
- Whether this user may open the page: GET /arm/api/settings/access.

## Scope

the allowed file types and the time limits are one set for every institution; the live page says so. The institution list covers every institution. Names and the student settings belong to the institution chosen in Preferences ("for this institution" on the live page). The scope of the largest attachment size: OPEN QUESTIONS 5.

## Actions

jump to a card; edit names; edit what students see; change the attachment size, its unit and the file types; change the three time limits; save or cancel each card on its own; filter the institutions; switch ARM on or off for one institution; open the Page guide.

## Items

- Summary line (Names, Students and advisors when not being edited): the setting's name and its value. A name left blank shows the standard word followed by "(standard)". A switch shows "On" or "Off".
- File type: a short extension without the dot, shown as a removable chip in the field and as a checkbox row in its list.
- Time limit: NumberField with its unit after the number and its own lowest, highest and standard value in the help line. The error names that field's own range.
- Institution row: name and one Switch, on when ARM is on there. An institution outside the user's institution security has the Switch disabled, still showing on or off; a second line under the name says why.

## Open questions

1. Which roles can change these settings, and does anyone see them read-only?
2. The message for students with no assigned advisor: the live page shows only the switch while it is off. The text box drawn under it (state "Message on") is assumed from the live help text. Is it plain or formatted text, how long may it be, and can it be left empty while the switch is on?
3. Switching ARM on or off: does the live page ask first, and what exactly do staff and students of that institution lose? The dialog text here needs checking. Can a user switch off the institution they are working in?
4. File types: the live help says "Type each without the dot", so adding one that isn't listed is drawn as an "Add" row. Which types are offered in the list, and are any refused for safety? May the list be empty?
5. Largest attachment: is there a highest value the server allows, and is the size one value for every institution, as the file types are?
6. The longest advisor and advisee word allowed, and how ARM makes the plural of a custom word.
7. What the live API answers when a save fails, and whether a second admin's change in the meantime is detected.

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

### General Advising

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | needs a new component: "On this page" links — a small grey label and one text link per card
- **action**: scrolls to that card and puts it in the address; nothing is saved
- **rule**: lists every card on the page, in order. Not shown while loading or when the page couldn't load
- **phone**: hidden below 768px; the cards follow each other

### Loading settings

- **state**: "Loading", while the settings are being fetched. Each card can also show its own skeleton if its call is slower
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load general advising settings

- **state**: "Error loading", when none of the page's settings could be fetched
- **ui-next**: ErrorState | title "Couldn't load general advising settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches everything again

### Names

- **ui-next**: Card
- **data**: the institution's own words for "advisor" and "advisee", if it set any

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place. Nothing is saved until "Save names"

### Advisor label

- **ui-next**: DefinitionList
- **phone**: name on the left, value on the right

### Advisor label

- **state**: while the card is being edited (State "Editing")

### Advisor label

- **rule**: fields go one under another, as in every Settings card. Side by side only for one answer in two parts: a number and its unit, from and to

### Advisor label

- **ui-next**: Field + TextInput | label, optional, hint under the input, placeholder with the standard word
- **action**: marks the card as changed; saved with "Save names"
- **rule**: can be left blank, which brings back the standard word. Longest word allowed: OPEN QUESTIONS 6

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: Cancel and Save while the card is being edited or has changes that aren't saved; the Badge only once something has changed. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value back as last saved and closes editing

### Save names

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: editing closes, the summary shows the new words, toast variant="success" "Names saved". Failed: the card stays open with the changes, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Students and advisors

- **ui-next**: Card
- **data**: whether students can search all advisors, and whether students with no advisor see a message

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the switches, in place

### Advisor search

- **ui-next**: DefinitionList

### Advisor search

- **ui-next**: SwitchRow | name, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save students and advisors"

### No assigned advisor message

- **ui-next**: SwitchRow
- **action**: marks the card as changed; turning it on shows the "Message" box under it, turning it off hides the box and keeps its text until the card is saved or cancelled

### Message

- **ui-next**: Field + TextArea | label "Message"
- **state**: State "Message on", only while the switch above is on. Assumed, not seen on the live page: OPEN QUESTIONS 2

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Attachments

- **ui-next**: Card
- **data**: the largest attachment and its unit, and the list of allowed file types
- **rule**: used wherever staff or students attach a file: a larger file is refused with a message saying so, and other file types are refused too

### Largest attachment

- **phone**: number and unit stay side by side, across the full width

### Largest attachment

- **ui-next**: Field + NumberField | label "Largest attachment"
- **action**: marks the card as changed; saved with "Save attachments"
- **rule**: required, a whole number above 0; error under the pair: "Enter a whole number above 0." Highest value: OPEN QUESTIONS 5

### Unit

- **ui-next**: SelectField | label "Unit"; options "KB" and "MB"
- **action**: marks the card as changed. The number is not converted

### Allowed file types

- **ui-next**: MultiSelectCombobox | label "Allowed file types" with an InfoButton after it; the chosen types are removable chips; the list has a search box, "11 selected", "Clear all" and one checkbox row per type
- **action**: choosing, removing or clearing types marks the card as changed; saved with "Save attachments". The InfoButton opens a Popover
- **state**: State "File types open"; nothing found in the list: an "Add" row for the typed extension
- **rule**: extensions are stored without the dot, in lower case; a typed dot is dropped; a type already in the list is not added twice. Which types are offered: OPEN QUESTIONS 4
- **phone**: the list is as wide as the field; chips wrap

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Student Lookup time limits

- **ui-next**: Card
- **data**: the three time limits. One set for every institution

### Search

- **ui-next**: NumberField | label, help line with the range and the standard value, unit after the number
- **action**: marks the card as changed; saved with "Save time limits"
- **rule**: required, a whole number inside the field's own range. Errors: search and count "Enter a whole number from 5 to 120."; export "Enter a whole number from 1 to 30." Shown under the help line when Save is pressed; cleared when the field changes
- **phone**: the field goes under its label, full width

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Student Lookup time limits

- **state**: "One card failed", when one of the page's calls fails and the others work; drawn here for the time limits. The card keeps its heading and shows the error in place of its fields; the other cards work as usual
- **ui-next**: ErrorState | inside the Card. Title: time limits "Couldn't load the time limits", institutions "Couldn't load the institutions"; message "The other settings on this page still work."; onRetry: fetches only this card again

### Institutions

- **ui-next**: Card
- **data**: every institution, whether ARM is on for it, and whether it is in the user's institution security

### Active

- **ui-next**: SegmentedTabs | "Active" (ARM is on), "Inactive" (ARM is off), "All"; starts on "All", the same words and order as every other Settings list
- **action**: shows only those institutions, at once and from page 1. Nothing is saved. An institution just switched leaves the list if it no longer fits the filter
- **rule**: hidden when there are no institutions at all
- **phone**: the three tabs share the full width
- **rule**: switching a tab keeps the scroll position. A shorter list leaves the page as tall as it was, so the tabs stay where they were pressed

### &lt;div class="s

- **ui-next**: Table | columns Institution and ARM (the Switch, on the right); in name order, no sorting
- **ui-next**: Switch | checked when ARM is on; aria-label "ARM for {institution}"
- **action**: turning it on saves at once: toast variant="success" "ARM is on for {institution}". Turning it off opens the ConfirmDialog below first; the Switch stays on until "Switch off" is pressed there. Failed: the Switch stays as it was, toast variant="destructive" "Couldn't switch ARM on for {institution}. Try again."
- **rule**: the Switch is disabled for an institution outside the user's institution security; the line under its name says "Not in your institution security, so you can't switch it."
- **phone**: below 1024px (tablet and phone) each row becomes a card: name on the left, the Switch on the right

### Staff and students there won't be able to use ARM until it is switched on again.

- **ui-next**: EmptyState | "No institutions" when there are none (State "Empty"); "No active institutions" or "No inactive institutions" when the filter finds nothing (State "Filter finds nothing")

### Staff and students there won't be able to use ARM until it is switched on again.

- **ui-next**: TablePaginationControl | "Rows per page" on the left (20, 50, 100), range and page buttons on the right
- **rule**: shown only with more than 20 institutions (State "Many institutions"); the live page has no paging
- **phone**: centred, on two lines

### Staff and students there won't be able to use ARM until it is switched on again.

- **ui-next**: ConfirmDialog | title "Switch off ARM for {institution}?", danger confirm "Switch off", "Keep it on"
- **state**: State "Switch off ARM", after turning a row's Switch off
- **action**: "Switch off" saves at once and closes: the Switch turns off, toast variant="success" "ARM is off for {institution}". Failed: the dialog closes, nothing changes, toast variant="destructive" "Couldn't switch ARM off for {institution}. Try again." "Keep it on", Escape or a click outside closes it and changes nothing
- **rule**: the text needs checking against what really happens: OPEN QUESTIONS 3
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
