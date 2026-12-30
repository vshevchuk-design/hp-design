# Email and Texting · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Email and Texting |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=default)
- [Editing](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=editing)
- [Editing texting](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=editing-texting)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=unsaved)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=form-errors)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=error-saving)
- [Email off](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=email-off)
- [Texting off](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=texting-off)
- [Not set up](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=not-set-up)
- [Server check passed](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=verified)
- [Server check failed](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=verify-failed)
- [Send test email](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=test-email)
- [Send test text](https://hp-design-brown.vercel.app/designs/advisor-settings-email-and-texting.html#state=test-text)

## Page

Settings — Email and Texting

## For

staff who set up how ARM sends email and texts (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Connects ARM to email and Twilio, sets when appointment emails and texts may go out, and chooses which contact details appear on screen.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/email-and-texting; a card's id (#email, #email-replies, #phone-numbers, #texting, #appointment-texts, #contact-details) scrolls to that card.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(seen on the live page while it loaded; which call fills which part is a reading of the names, not confirmed: OPEN QUESTIONS 2)
- Email, Phone numbers, Texting: GET /arm/api/settings/email-and-texting. These are shared by every institution.
- Email replies and quiet hours, Appointment texts: GET /scheduling/institution-settings. These belong to the chosen institution.
- Email server and Twilio status: GET /scheduling/email-config/status and GET /scheduling/sms-config/status.
- Contact details shown: /arm/api/graphql is the only other call that could fill it.

## Actions

open a card for editing; change and save or cancel each card on its own; send a test email or a test text; check the email server; read more about a field; jump to a card; open the Page guide.

## Items

- Type list (staff / student email type, staff / student phone type, the four contact types): SelectField. Its options are the address and phone types set up in PeopleSoft, so they differ between institutions. The contact lists start with "Don't display" and "Preferred".
- Quiet hours (email, texts): two SelectFields with whole hours, 12 AM to 11 PM. "From" also has "No quiet hours"; "to" shows only when From has an hour.
- Connection line (email server, Twilio): the name, then a Badge: "Configured" (tone="success") or "Not set up" (tone="warning").

## Open questions

1. Which roles can change these settings? Email and Texting affect every institution, so may an admin of one institution change them, and does anyone see them read-only?
2. Which call fills each card, and which endpoints save them.
3. The Texting edit form was not opened on the live page because it holds Twilio credentials. It is drawn from the closed card and the earlier Global Settings design: confirm its fields, which are required, and how a saved token is replaced.
4. The two test windows and the server check were not opened or run. Their fields come from the earlier Global Settings design and their messages are suggestions. Is "Send through Integration Broker" still offered?
5. The Twilio account SID and Messaging service SID are shown in full on the live card. Should they be shortened to the last 4 characters?
6. Should turning Email or Texting off ask for confirmation, since it stops messages at every institution? Live, it is an ordinary switch.
7. May From and to be the same hour, and what happens to an appointment email that falls in quiet hours: sent later or skipped? Only text reminders are described as skipped.
8. "Last changed" is shown for email and texting together. Should each card have its own?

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

### Email and Texting

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | a line of plain text links, "On this page" in front
- **action**: scrolls to the card
- **rule**: hidden while loading and when loading failed
- **phone**: hidden below 768px

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load email and texting settings

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load email and texting settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Email

- **ui-next**: Card
- **data**: whether email is on, the address types, and who last changed email and texting

### Send test email

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Send a test email" window

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place. Nothing is saved until "Save email"

### Shared by every institution and every part of ARM. A change here affects all of 

- **ui-next**: Alert | tone="info"
- **rule**: always shown on Email and on Texting

### Email

- **ui-next**: DefinitionList
- **phone**: name on the left, value on the right

### Email

- **state**: while the card is being edited (State "Editing")

### Email

- **ui-next**: SwitchRow | name with an InfoButton after it, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save email". The InfoButton opens a Popover

### Staff email type

- **ui-next**: SelectField | label with an InfoButton after it, hint under it; one per type
- **data**: the email address types set up in PeopleSoft
- **rule**: required while the Email switch is on; the * goes away when it is off. Error under the field: "Choose a staff email type." / "Choose a student email type."
- **action**: marks the card as changed
- **phone**: full width

### Email is off at every institution.

- **ui-next**: Alert | tone="warning"
- **state**: State "Email off", whenever email is saved as off

### Unsaved changes

- **ui-next**: Text | as="p", small, secondary
- **data**: the person and the time of the last change to email or texting, in the user's own time zone
- **rule**: hidden when nothing has been changed yet
- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: Cancel and Save while the card is being edited or has changes that aren't saved; the Badge only once something has changed. The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width
- **action**: Cancel puts every value back as last saved and closes editing. Save saves only this card. Worked: editing closes, toast variant="success" "Email saved". Failed: the card stays open with the changes, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Email replies and quiet hours

- **ui-next**: Card
- **data**: the email server and its status; whether student replies go to the advisor; the email quiet hours of this institution

### Email sending

- **ui-next**: DefinitionList | read-only; the server name is followed by a Badge and the "Verify" Button
- **rule**: Badge "Configured" tone="success"; "Not set up" tone="warning" when PeopleSoft has no email server. Without a server the name reads "None" and Verify is hidden
- **phone**: names above values

### Verify

- **ui-next**: Button | variant="outline", size="sm"
- **action**: checks that ARM can reach the email server; nothing is saved and no email is sent. While checking the label is "Verifying…" and the button is disabled. The answer shows in the InlineAlert below and is read out by screen readers

### ARM can reach the email server.

- **ui-next**: InlineAlert | tone="status" when it worked, tone="error" when it failed
- **state**: after Verify, States "Server check passed" and "Server check failed"; it stays until the next check or until the page is left

### Student replies go to the advisor

- **ui-next**: SwitchRow | name with an InfoButton after it, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save replies and quiet hours"

### Email quiet hours

- **ui-next**: Field | label "Email quiet hours" with an InfoButton, hint; two SelectFields side by side, labelled "From" and "to"
- **rule**: with "No quiet hours" in From, "to" is hidden. Choosing an hour shows "to" with 8 AM
- **action**: marks the card as changed
- **phone**: the two lists share the row; "to" drops to a new line when there is no room

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Phone numbers

- **ui-next**: Card
- **data**: the phone types used for staff and students

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place

### Staff phone type

- **ui-next**: DefinitionList

### Staff phone type

- **ui-next**: SelectField | label, hint under it; one per type
- **data**: the phone types set up in PeopleSoft
- **rule**: not marked as required on the live page
- **phone**: full width

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Texting

- **ui-next**: Card
- **data**: whether texting is on and the Twilio connection. The auth token itself is never sent to the page: only whether one is saved

### Send test text

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Send a test text" window

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place. Nothing is saved until "Save texting"

### Texting

- **ui-next**: DefinitionList | empty values read "Not set"
- **rule**: the auth token shows only "Saved" or "Not set", never its value. The sample writes x where a real SID has letters and digits

### Texting

- **state**: State "Editing texting"

### Texting

- **ui-next**: SwitchRow
- **action**: marks the card as changed

### Twilio account SID

- **ui-next**: TextInput | one Field each
- **rule**: required while Texting is on. Errors: "Enter the Twilio account SID." / "Enter the messaging service SID." (which fields are really required: OPEN QUESTIONS 3)

### Twilio auth token

- **ui-next**: Field | label "Twilio auth token": the word "Saved" with a "Replace" Button (variant="outline", size="sm"); after Replace, an empty TextInput whose characters are hidden
- **rule**: the saved token can't be shown or copied. Left empty after Replace, the saved token stays
- **action**: Replace shows the empty field and moves focus into it; the token is saved with "Save texting"

### Message ending

- **ui-next**: TextInput | label "Message ending"

### Texting is off at every institution.

- **ui-next**: Alert | tone="warning"
- **state**: State "Texting off", whenever texting is saved as off

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Appointment texts

- **ui-next**: Card
- **data**: the Twilio status; whether this institution sends appointment texts; its text quiet hours

### Text sending

- **ui-next**: DefinitionList | read-only: "Twilio" with the last 4 characters of the account SID, then a Badge
- **rule**: Badge "Configured" tone="success" when the account, token and messaging service are saved; otherwise the value is "None" with the Badge "Not set up" tone="warning"

### Send appointment texts

- **ui-next**: SwitchRow | name with an InfoButton after it, one line of help
- **action**: marks the card as changed; saved with "Save appointment texts"

### Text quiet hours

- **ui-next**: Field | as Email quiet hours, label "Text quiet hours"

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Contact details shown

- **ui-next**: Card
- **data**: which PeopleSoft phone and email types are shown for advisors and for students

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place

### Advisor phone

- **ui-next**: DefinitionList

### Advisor contact

- **ui-next**: Text | as="h3", a small secondary explanation under it, then two SelectFields one under the other; one group for advisors, one for students
- **rule**: "Don't display" shows nothing on screen. "Preferred" shows whatever the person marked as preferred in PeopleSoft
- **rule**: fields go one under another, as in every Settings card. Side by side only for one answer in two parts: a number and its unit, from and to
- **phone**: the two lists are full width

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Send a test email

- **ui-next**: DialogWindow | title "Send a test email"; footer: Cancel (variant="outline"), Send (variant="primary")
- **state**: State "Send test email"
- **action**: Send sends one test email with the saved settings and saves nothing. While sending both buttons are disabled and Send reads "Sending…". Worked: the window closes, toast variant="success" "Test email sent to &lt;address>". Failed: the window stays open, toast variant="destructive" "Couldn't send the test email. Check the email server, then try again."
- **rule**: To is required. Errors: "Enter an email address." when empty, "Enter an email address like name@school.edu." when it isn't one
- **ui-next**: TextInput (To), SwitchRow (Integration Broker)
- **phone**: full width with 16px around it; the buttons share the row

### Send a test text

- **ui-next**: DialogWindow | title "Send a test text"; the same footer
- **state**: State "Send test text"
- **action**: Send sends one text through Twilio and saves nothing. Worked: the window closes, toast variant="success" "Test text sent to &lt;number>". Failed: the window stays open, toast variant="destructive" "Couldn't send the test text. Check the Twilio details, then try again."
- **rule**: both required. Errors: "Enter a phone number." when empty, "Enter the number with its country code, such as +15551234567." when it isn't one; "Enter a message."
- **ui-next**: TextInput (Phone number), TextArea (Message)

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
