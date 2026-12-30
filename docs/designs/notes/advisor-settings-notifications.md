# Notifications · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling settings: notifications | Settings › Notifications | ARM Admin > Scheduling |
| Notification templates | Settings › Notifications › Message wording | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=unsaved)
- [Reminder not valid](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=invalid)
- [Advisors choose](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=advisors-choose)
- [Customized wording](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=customized)
- [Edit email](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=edit-email)
- [Preview](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=preview)
- [Edit text](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=edit-text)
- [Text too long](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=text-too-long)
- [Edit calendar invite](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=edit-calendar)
- [Close without saving](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=close-unsaved)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-notifications.html#state=error-saving)

## Page

Settings — Notifications

## For

staff who manage what the institution sends to students and advisors (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Sets when appointment reminders go out, which emails advisors get, whether waiting drop-in students are told their turn is near, and the wording of every message.

## Looks like

the current live page (same four cards, fields and order), drawn like the HighPoint design pages. The wording form is a side panel here; on the live page it is a dialog.

## URL

/arm/ui/settings/notifications

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page)
- Reminders, advisor appointment emails, drop-in updates: GET /scheduling/institution-settings
- How many services follow the default reminders, and which don't: GET /scheduling/services/setting-differences
- The list of messages, their audience, channels and variables: GET /scheduling/notification-templates/catalog
- The institution's own wording: GET /scheduling/notification-templates/
- Also called, purpose not confirmed: GET /scheduling/lookups/service-defaults, POST /arm/api/graphql

## Actions

add, change or remove a default reminder; see which services set their own; let advisors choose their emails or set them for everyone; turn drop-in updates on or off; read about a message; change a message's wording, insert variables, preview it; save or cancel each card or form on its own. Nothing on this page sends a message.

## Items

- Reminder: NumberField + SelectField (minutes / hours / days) + "before" + remove IconButton. The amount is a whole number, 1 or more. The amount and the unit each need an accessible name with the channel and position ("Email reminder 2, amount").
- Message row: name with an InfoButton, one line saying when it goes out, then one cell per channel. A channel cell shows "Built-in" or a "Customized" Badge, and a Button that opens the wording form; a channel the message doesn't have says "Not sent".
- Message groups, by who gets it: Advisor (email), Student (email, text), Attendee (email, text), System (calendar). A group's columns are the channels its messages can use.
- Wording form by channel: Email = subject + formatted message; Text = plain message with a character count; Calendar = subject (may be blank) + formatted message. The variables offered differ per message.

## Open questions

1. Which roles can change this page, and does anyone see it read-only?
2. A message that already has the institution's own wording: how does it look, and how does someone go back to the built-in text? No message was customized on the live page, so "Customized" and "Edit" are proposals and there is no "Use built-in text" button yet.
3. While advisors choose their own emails, does the institution's list disappear, or does it stay as the starting point for new advisors? Here it is replaced by one line.
4. How many reminders can one channel have, what is the longest time allowed, and are two identical reminders refused?
5. Is "Sent at" hidden when the daily summary is off (as here)? In which time zone is it?
6. What the live API answers when a save fails, and the real message when a wording has a broken variable.
7. Which variables each message offers (only "New appointment booked" was opened; its list is used for every form here).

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

### Notifications

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | needs a new component: "On this page" links — plain links to the cards below
- **action**: scrolls to the card
- **phone**: hidden

### Loading notifications

- **state**: "Loading", while the settings and the message list are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load notifications

- **state**: "Error loading", when the settings or the message list couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load notifications", message "Nothing has changed. Check your connection and try again.", onRetry: fetches everything on the page again

### Reminders

- **ui-next**: Card
- **data**: the institution's default reminders for each channel, and how many services set their own

### Email

- **rule**: Text goes under Email, with a line between them

### Email

- **ui-next**: Text | as="h3", with an InfoButton after it that opens a Popover

### Add email reminder

- **ui-next**: NumberField and SelectField | side by side, then the word "before" and an IconButton variant="ghost", size="sm", close icon, aria-label "Remove the 1 day reminder"
- **action**: changing or removing one marks the card as changed; saved with "Save reminders"
- **rule**: the amount is required, a whole number, 1 or more. Error under the row: "Enter a whole number, 1 or more." (State "Reminder not valid")

### Add email reminder

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: adds a "1 day before" row at the end and moves the focus to its amount. Saved with "Save reminders"

### 49 services follow this. 1 sets its own.

- **ui-next**: Text | as="p" with a Button variant="link" that opens a Popover
- **data**: services counted by whether they follow this default
- **rule**: "See which" is there only when at least one service sets its own. When all follow it: "All 50 services follow this."
- **action**: the Popover lists those services grouped by their own timing; each name is a link to that service's settings

### Add text reminder

- **state**: no reminder in this channel: Text "No text reminders by default." (for email: "No email reminders by default.")

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts every value in this card back as last saved

### Save reminders

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: the row goes away, toast variant="success" "Reminders saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Advisor appointment emails

- **ui-next**: Card
- **data**: whether advisors choose their own emails, and the emails set for everyone

### Advisors choose their own appointment emails

- **ui-next**: SwitchRow
- **action**: marks the card as changed, and shows or replaces the list below right away. Saved with "Save advisor emails"

### Advisors set their own emails, so there is nothing to set here.

- **state**: while "Advisors choose their own" is on (State "Advisors choose")
- **ui-next**: Text | as="p"

### Emails every advisor gets

- **state**: while "Advisors choose their own" is off

### Appointment scheduled

- **ui-next**: SwitchRow | one per email
- **action**: marks the card as changed

### Sent at

- **ui-next**: SelectField | label "Sent at"; every full hour, 12 AM to 11 PM
- **rule**: shown only while "Daily summary" is on
- **phone**: the field goes under its label, full width

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Drop-in updates

- **ui-next**: Card
- **data**: whether drop-in updates are on

### Tell students when their turn is near

- **ui-next**: SwitchRow | name with an InfoButton after it
- **action**: marks the card as changed; the InfoButton opens a Popover

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Message wording

- **ui-next**: Card
- **data**: every message the institution can send, grouped by who gets it, and which ones have the institution's own wording

### Subject

- **ui-next**: Table | columns "Message", then one per channel ("Email", "Text" or "Calendar"); not sortable
- **ui-next**: InfoButton | after the message's name; opens a Popover with who gets it, when, and when it is skipped
- **ui-next**: Button | variant="outline", size="sm", "Customize" (built-in) or "Edit" (customized); accessible name "Customize New appointment booked, email"
- **action**: opens the wording form for that message and channel. Nothing is saved by opening it
- **state**: "Customized" Badge tone="primary" in place of "Built-in" when the institution has its own wording (State "Customized wording")
- **rule**: a channel the message doesn't have shows "Not sent" and no button
- **phone**: below 1024px each message is a card: name and line on top, then one part per channel with its status and button. On a phone the channels are label | value rows. "Not sent" channels are left out

### Subject

- **ui-next**: Sheet | title "New appointment booked · Email": the message's name and channel
- **data**: the wording in use now (the institution's own, or the built-in text) and the variables this message offers
- **state**: States "Edit email", "Edit text", "Edit calendar invite"
- **phone**: the panel is full width; the footer buttons share the row

### Close

- **ui-next**: IconButton | variant="ghost", close icon, aria-label "Close"
- **action**: same as Cancel

### Subject

- **ui-next**: TextInput in Field | label "Subject"
- **rule**: email and calendar only. Calendar: hint "Leave blank to use the session name."

### Insert a variable

- **ui-next**: DropdownMenu | Button variant="outline", size="sm", "Insert a variable"
- **data**: the variables this message offers: a plain name and its code
- **action**: puts the variable where the cursor was last, in the subject or the message. "Insert as a conditional section" puts an opening and a closing mark around it, so that part is left out when there is no value; offered only for values that can be missing

### Message

- **ui-next**: none | needs a new component: rich text editor — label "Message"; toolbar: undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email link
- **rule**: email and calendar. Up to 4,000 bytes of HTML; hint under the field says so. Over the limit: "This message is too long. Shorten it and try again."

### Message

- **ui-next**: TextArea in Field | label "Message"; under it the count "125 / 1,600 characters · 2 segments before variables are filled in" and "Plain text only."
- **rule**: text messages. Over 1,600 characters: error "Shorten the message to 1,600 characters." and "Save wording" does not save (State "Text too long")

### Preview

- **ui-next**: Card | title Text as="h3" "Preview"
- **data**: the wording as typed, with made-up sample values in place of the variables
- **state**: after "Preview" is pressed (State "Preview")

### Preview

- **ui-next**: Button | variant="outline"
- **action**: shows the preview under the form, or refreshes it, and scrolls to it. Nothing is sent or saved. If it can't be made: toast variant="destructive" "Couldn't make the preview. Try again."

### Cancel

- **action**: closes the form. If the wording was changed, asks first with the dialog below

### Save wording

- **ui-next**: Button | variant="primary" (the live page calls it "Customize")
- **action**: saves this message's wording for this channel. Worked: the form closes, the row changes to "Customized", toast variant="success" "Wording saved". Failed: the form stays open with the text, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Save your changes?

- **ui-next**: DialogWindow | title "Save your changes?"; three buttons, so not a ConfirmDialog
- **state**: closing the wording form after changing it (State "Close without saving"). Not shown when nothing was changed
- **phone**: the buttons are stacked, full width

### Keep editing

- **action**: goes back to the form

### Discard changes

- **action**: closes the form; the message keeps the wording it had

### Save wording

- **action**: same as "Save wording"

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
