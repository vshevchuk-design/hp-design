# Original Appointment Screens · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Department: appointment settings | Settings › Original Appointment Screens | ARM Admin > Department Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=unsaved)
- [Deactivated shown](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=show-deactivated)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=many)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=error-loading)
- [Department loading](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=dept-loading)
- [Department error](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=dept-error)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=error-saving)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=form-errors)
- [Edit Google credentials](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=edit-credentials)
- [Add Google](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=add-google)
- [Add Microsoft](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=add-microsoft)
- [Credentials, errors](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=cred-errors)
- [Delete credentials](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=delete-credentials)
- [Old credentials](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=old-mode)
- [Verify passed](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=verified)
- [Verify failed](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=verify-failed)
- [Add reason](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=reason-form)
- [Add restriction](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=restriction-form)
- [Restriction: limit](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=restriction-limit)
- [Restriction: no show](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=restriction-no-show)
- [Restriction: blocklist](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=restriction-list)
- [Restriction details](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=restriction-view)
- [Meeting type](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=type-view)
- [Edit meeting type](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=type-form)
- [Template](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=template-view)
- [Add template](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=template-form)
- [Edit location](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=location-form)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=confirm)
- [Delete template](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=confirm-delete)
- [Switch department](https://hp-design-brown.vercel.app/designs/advisor-settings-original-appointment-screens.html#state=leave-dept)

## Page

Settings — Original Appointment Screens

## For

staff who still run ARM's original appointment screens (which permission exactly: OPEN QUESTIONS 1). New institutions schedule with Scheduling and leave this page alone.

## Purpose

Sets up the original appointment screens: which are on, the calendar connection, cancellation reasons, and each department's meeting types, limits, templates and locations.

## Looks like

the current live page (same parts, fields and order), drawn like the HighPoint design pages. The redirect address sits inside Calendar credentials, because it is only used to set those up. On the live page the department parts are nested boxes inside one card; here each is its own card under one heading. The live meeting type form has three tabs with Next; here it is one form with three headings, so an error is never hidden on another tab.

## URL

/arm/ui/settings/original-appointment-screens; a part's id (#original-appointments, #calendar-credentials, #cancellation-reasons, #departments, #text-window) scrolls to it. The live address doesn't keep the chosen department.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page while it loaded; which call fills which part is a reading of the names, not confirmed: OPEN QUESTIONS 2)
- Switches and calendar credentials: /institution-settings/api/graphql. The service key itself must never be sent to the page.
- Everything under "Meeting types, restrictions and request templates": /department-settings/api/graphql, fetched again for each department.
- Appointment text window: GET /arm/api/settings/email-and-texting.
- Cancellation reasons: one of the two graphql calls above or /arm/api/graphql.

## Actions

turn the original screens on or off; copy the redirect address; add, edit, verify and delete calendar credentials; require a connected calendar; add, edit, deactivate and reactivate cancellation reasons, meeting types and default locations; add, look at, edit and delete restrictions; add, edit and delete campaign templates; choose a department; change its appointment settings; set the text window. Each card saves on its own.

## Items

- Cancellation reason row: name, and a menu (Edit, Deactivate). With deactivated rows shown: also a Badge "Active" / "Inactive"; an inactive row has grey text and "Reactivate" in place of "Deactivate".
- Restriction row: type, limit, message, how far back and ahead it counts, last update, View, menu (Edit, Delete). "—" where a type doesn't use a value.
- Meeting type row: name, duration and buffer, number of topics, what it is available for (appointments, drop-ins or both), last update, View, menu.
- Campaign template row: name, meeting type, request type and who it goes to, subject, whether a message is written, last update, View, menu (Edit, Delete).
- Default location row: the address, phone number or room, meeting mode, last update, View, menu.
- "Last update" shows the date, or "—" when the row was never changed.

## Open questions

1. Which roles can open this page, and does a department admin see only their own departments?
2. Which call fills and saves each part, and what each answers when a save fails.
3. "Require advisor calendar integration" saves by itself on the live page, at once. Here it saves with a Save button like everything else. Confirm the change.
4. Appointment text window: the live field shows only a number. What is its unit, and what exactly does it control? The mockup doesn't guess.
5. Meeting type with both Appointments and Drop-ins off: the help text says it becomes inactive. Is that the same as Deactivate?
6. Campaign template: choosing "Advisor role" asks for the role. What does "Department member" ask for?
7. What do students already booked see when a reason, meeting type or location is deactivated? The confirmation texts are suggestions.
8. Is there a limit on the number of rows per department? Paging above 10 rows is a suggestion; the live lists have none.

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

### Original Appointment Screens

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | a line of plain text links, "On this page" in front
- **action**: scrolls to the part
- **rule**: hidden while loading and when loading failed
- **phone**: hidden below 768px

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load the original appointment settings

- **state**: "Error loading", when the settings couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load the original appointment settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Original appointments

- **ui-next**: Card
- **data**: the two switches of the original screens

### General appointments

- **ui-next**: SwitchRow | name, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save original appointments"

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width
- **action**: Cancel puts every value back as last saved. Save saves only this card. Worked: toast variant="success" "Original appointments saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Calendar credentials

- **ui-next**: Card
- **data**: the redirect address, whether advisors must connect a calendar, and one block per saved provider

### Add credentials

- **ui-next**: DropdownMenu | trigger Button variant="outline", size="sm", "Add credentials" with a chevron; one item per provider
- **rule**: lists only providers without saved credentials (Google, Microsoft). Hidden when both are saved
- **action**: choosing a provider opens the "Add credentials" side panel

### OAuth redirect URL

- **ui-next**: Field | label "OAuth redirect URL", hint under it; a read-only TextInput with an IconButton (copy icon, variant="outline", aria-label "Copy OAuth redirect URL")
- **data**: the institution's own callback address; the sample host is invented
- **rule**: can't be edited; the text can be selected
- **action**: copies the address. Worked: toast "Redirect URL copied". Failed: toast variant="destructive" "Couldn't copy. Select the address and copy it yourself."
- **phone**: full width, the copy button stays on the same row

### Require advisor calendar integration

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save calendar settings" (OPEN QUESTIONS 3)
- **rule**: disabled, with the reason under it, while no credentials are saved (State "Empty")

### Google Calendar

- **ui-next**: none | one block per provider: Text as="h3", DefinitionList, then Buttons "Verify" and "Edit" (variant="outline", size="sm") on the right
- **rule**: the service key shows only dots, always the same number, never the key or its length. It can't be copied
- **phone**: the buttons move under the heading

### Verify

- **action**: checks that the service account can reach Google Calendar; nothing is saved. While checking the label is "Verifying…" and the button is disabled. The answer shows in the InlineAlert below

### Edit

- **action**: opens the "Edit Google Calendar credentials" side panel

### Delete

- **ui-next**: Button | variant="outline", size="sm", red text
- **action**: opens the ConfirmDialog "Delete Google Calendar credentials?"

### These credentials use an old connection method based on a client ID. Delete them

- **ui-next**: Alert | tone="warning"
- **state**: State "Old credentials": saved in a way ARM no longer supports. Microsoft: "These credentials use an old connection method. Delete them and add new ones that use application permission and sync by email address."

### Email type

- **data**: Microsoft shows Email type, Client ID, Tenant ID and Client secret (dots) instead, and its heading is "Microsoft Outlook Calendar"

### The service account can reach Google Calendar.

- **ui-next**: InlineAlert | tone="status" when it worked, tone="error" when it failed
- **state**: after Verify, States "Verify passed" and "Verify failed"
- **rule**: the failed text names the reason when it is known: the sender mailbox wasn't found; the provider's quota is used up; email sending is turned off. Pressed again within 10 seconds: "Wait at least 10 seconds before you verify again."

### No calendar credentials yet

- **ui-next**: EmptyState | "No calendar credentials yet"
- **state**: State "Empty", when no provider is saved

### Cancellation reasons

- **ui-next**: Card
- **data**: the institution's student and staff cancellation reasons, A to Z, with whether each is active

### Student cancellation reasons

- **phone**: below 1024px the two lists go under each other

### Student cancellation reasons

- **ui-next**: Text as="h3" with "5 of 7 active" under it; CheckboxRow "Show deactivated"; Button variant="outline", size="sm", plus icon, "Add reason"; Table. The same for students and for staff
- **rule**: "Show deactivated" is off when the page opens and isn't saved. On: inactive reasons join the list, each with a red Badge "Inactive" right after its name (State "Deactivated shown")
- **action**: "Add reason" opens the reason window. A row's IconButton (more icon, aria-label "Actions for &lt;reason>") opens a DropdownMenu: Edit opens the same window filled in; Deactivate asks first (ConfirmDialog below); Reactivate works at once, toast "&lt;reason> reactivated"
- **ui-next**: EmptyState | "No cancellation reasons yet"; when all are inactive and hidden: "No active reasons"
- **phone**: each row stays one line: the reason, its Badge and the menu

### Meeting types, restrictions and request templates

- **ui-next**: Text | as="h2", larger than the card titles, with one line under it; SelectField on the right
- **phone**: the department list goes under the heading, full width

### Department

- **ui-next**: SelectField | label "Department"
- **data**: the departments this user can set up; opens on the first one
- **action**: loads the chosen department into the five cards below (State "Department loading")
- **rule**: with unsaved changes in Appointment settings it asks first (ConfirmDialog, State "Switch department")

### Loading department

- **state**: "Department loading"; only this part is replaced, the cards above stay usable
- **ui-next**: SkeletonLine | in the shape of the cards

### Couldn't load Academic Advising

- **state**: "Department error"
- **ui-next**: ErrorState | title "Couldn't load &lt;department>", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the department again

### Appointment settings

- **ui-next**: Card
- **data**: the chosen department's appointment settings, and who last changed them

### Appointment scheduling

- **ui-next**: SwitchRow
- **action**: marks the card as changed; saved with "Save appointment settings"

### Allowed meeting modes

- **rule**: fields go one under another, as in every Settings card. Side by side only for one answer in two parts: a number and its unit, from and to

### Allowed meeting modes

- **ui-next**: CheckboxGroup | label "Allowed meeting modes"
- **action**: marks the card as changed

### Appointment start times

- **ui-next**: RadioGroupField | label "Appointment start times", hint under it
- **data**: "Automatic" lists the spacing it gives each meeting type that students can book (duration plus buffer)
- **action**: marks the card as changed

### Students must schedule at least

- **ui-next**: Field | label, then a NumberField and a SelectField (Minutes, Hours, Days, Weeks, Months) and closing words on one row
- **rule**: each number is required, a whole number, 0 or more. Error under the field: "Enter a whole number, 0 or more."
- **action**: marks the card as changed
- **phone**: the closing words drop to the next line

### Message when no appointments are available

- **ui-next**: none | needs a new component: rich text editor, the one from Message Center: Undo, Redo, text style, Bold, Italic, Underline, Strikethrough, Code, Align, Insert link, Insert email; a "used/500" counter under it
- **rule**: up to 500 characters. Over the limit the counter turns red and saving shows "Shorten the message to 500 characters." The live field has no label; this one is taken from its text
- **action**: marks the card as changed
- **phone**: the toolbar wraps to two lines

### Appointment restrictions

- **ui-next**: CollapsiblePanel | open when the page opens; title Text as="h3" with an InfoButton; on the right "Show deactivated" (where there is one), an Add Button (variant="outline", size="sm", plus icon) and the open/close arrow
- **ui-next**: Table | from 1024px. Last cell: Button "View" (variant="tint") and an IconButton (more icon, aria-label "Actions for &lt;name>") with a DropdownMenu
- **phone**: below 1024px every row becomes a card: the name with the menu button top right, the facts under it (tablet: label above value in columns; phone: label left, value right), "View" at the bottom. View stays a button because the card has a menu as well. Below 768px the card's buttons go under its title
- **ui-next**: TablePaginationControl | only with more than 10 rows (State "Many rows"): "Rows per page" 10, 25 or 50, then "1–10 of 56" and page buttons
- **ui-next**: EmptyState | the text is given at each list
- **data**: the department's appointment restrictions
- **action**: "Add restriction" opens the side panel. View opens the details (State "Restriction details"): every value above, when it was created and last updated, and by whom. Row menu: Edit opens it filled in; Delete asks first (ConfirmDialog)
- **ui-next**: EmptyState | "No restrictions are set"

### Meeting types

- **data**: the department's meeting types, A to Z. Topics: how many, with their names in the InfoButton's Popover; "—" for none
- **rule**: "Available for" replaces the live columns "Enabled for appointments" and "Enabled for drop-ins": it names what is on, one per line, or "—" for neither. Changed in the form
- **action**: "Add meeting type" opens the side panel. View opens the details panel. Row menu: Edit, Deactivate (asks first) or Reactivate
- **ui-next**: EmptyState | "No meeting types yet"; when all are inactive and hidden: "No active meeting types"

### Appointment campaign templates

- **data**: the department's appointment campaign templates
- **rule**: Message shows a check icon ("Yes" for screen readers) when a message is written, otherwise "—" ("No")
- **action**: "Add template" opens the side panel. View opens the details panel. Row menu: Edit, Delete (asks first)
- **ui-next**: EmptyState | "No campaign templates yet"

### Default locations

- **data**: the department's default locations
- **action**: "Add location" opens the side panel. View opens the details panel. Row menu: Edit, Deactivate (asks first) or Reactivate
- **ui-next**: EmptyState | "No default locations yet"; when all are inactive and hidden: "No active default locations"

### Appointment text window

- **ui-next**: Card
- **data**: one number, kept for the whole institution

### Appointment text window

- **ui-next**: NumberField | label "Appointment text window"
- **rule**: a whole number, 0 or more; error "Enter a whole number, 0 or more." The unit must be shown after the number once it is known (OPEN QUESTIONS 4)
- **action**: marks the card as changed
- **phone**: full width

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Edit Google Calendar credentials

- **ui-next**: Sheet | title "Edit Google Calendar credentials" or "Add &lt;provider> credentials"; footer Cancel (variant="outline"), "Save credentials" (variant="primary")
- **state**: States "Edit Google credentials", "Add Google", "Add Microsoft" and "Credentials, errors"
- **rule**: Google asks for the service key and the email type; Microsoft for client ID, client secret, tenant ID and email type. All are required
- **action**: saves the credentials. Worked: the panel closes, toast variant="success" "Credentials saved. Restart the application server to use them."
- **phone**: the panel covers the whole screen; the buttons share the row

### Service key

- **state**: Google only
- **ui-next**: none | needs a new component: file field — label "Service key", a Button variant="outline", size="sm" "Upload service key file"; once a file is chosen its name and a "Clear" Button. Editing: "A key is saved" with a "Change service key" Button first
- **rule**: one JSON key file. The saved key is never shown. A new provider needs a file: error "Upload the service key file." When editing, no new file keeps the saved key

### An Azure administrator must first create application permissions for calendar ac

- **state**: Microsoft only
- **ui-next**: Alert | tone="info"

### Client ID

- **ui-next**: Field + TextInput | "Client ID", "Client secret" (password type), "Tenant ID", all required
- **rule**: errors "Enter the client ID.", "Enter the client secret.", "Enter the tenant ID." A saved secret is never shown; when editing, an empty field keeps it. If a saved client ID is changed, an Alert tone="warning" shows under it: "Changing the client ID removes all existing sync calendars. People will need to sign in again to sync their calendars."

### Email type

- **ui-next**: SelectField | label "Email type", required, placeholder "Choose an email type". Error: "Choose an email type."
- **data**: PeopleSoft email types

### Add student cancellation reason

- **ui-next**: DialogWindow | title "Add student cancellation reason", "Add staff cancellation reason" or "Edit cancellation reason"; footer Cancel, "Save reason"
- **ui-next**: TextInput | label "Cancellation reason", required. Error: "Enter a cancellation reason."
- **state**: State "Add reason"
- **action**: Worked: the window closes, the reason joins its list, toast "Reason saved"

### Add appointment restriction

- **ui-next**: Sheet | title "Add appointment restriction" or "Edit appointment restriction"; footer Cancel, "Save restriction"
- **state**: States "Add restriction", "Restriction: limit", "Restriction: no show" and "Restriction: blocklist"
- **action**: Worked: the panel closes, toast "Restriction saved"
- **rule**: the type decides the fields. Academic attribute: four lists. Limit: a number, how far back and ahead, and what else to count. Cancellation: a number, how far back and ahead. No show: a number, how far back. Service indicator and Student group: allowlist or blocklist, then a list. Every type starts with its explanation (Alert tone="info") and ends with the message

### Restriction type

- **ui-next**: SelectField | label "Restriction type", required; opens on Academic attribute
- **action**: swaps the fields under it

### Only students who match at least one of these can see this department when they 

- **ui-next**: Alert | tone="info"

### Careers

- **ui-next**: MultiSelectCombobox | one each for careers, programs, plans and subplans; the chosen names show in the field
- **data**: PeopleSoft academic careers, programs, plans and subplans
- **rule**: at least one across the four lists. Error under the last list: "Choose at least one career, program, plan or subplan."

### A student can have only this many appointments with this department in the time 

- **ui-next**: Alert | tone="info", one per type

### Limit

- **ui-next**: NumberField | label by type: "Limit", "Cancellations" or "Missed appointments"; required; 1 at first. Error: "Enter a whole number from 1 to 99."

### Count back

- **ui-next**: NumberField with a SelectField beside it, one pair each for "Count back" and "Count ahead"; units Days, Weeks, Months; 0 days at first
- **rule**: each from 0 days to 1 year. Error: "Choose up to 1 year." No show has only "Count back", because nobody has missed a future appointment

### Also count

- **ui-next**: CheckboxGroup | label "Also count"; Limit only; all off at first

### List type

- **ui-next**: RadioGroup | label "List type"; "Allowlist", "Blocklist" (chosen at first)

### Service indicators

- **ui-next**: MultiSelectCombobox | required, with search, up to 999; data: PeopleSoft service indicators. Error: "Choose at least one service indicator."

### Student groups

- **ui-next**: MultiSelectCombobox | required, with search, up to 999; data: PeopleSoft student groups. Error: "Choose at least one student group."

### Message

- **ui-next**: none | the same rich text editor; label "Message", what a restricted student reads

### Details

- **ui-next**: Sheet | title: the row's name; body: DefinitionList, then "Created …" and "Updated …" lines; footer Close (variant="outline"), Edit (variant="primary"). One for meeting types, campaign templates and default locations
- **state**: States "Meeting type" and "Template"
- **data**: Meeting type: duration, buffer, available for, description, topics (PillList), summary template, summary required. Template: meeting type, request type, advisor role (only for that request type), regarding, subject, message. Location: meeting mode. Empty values read "—"
- **action**: Edit swaps this panel for the form

### Edit meeting type

- **ui-next**: Sheet | title "Add meeting type" or "Edit meeting type"; footer Cancel, "Save meeting type"; three groups, each with Text as="h3"
- **state**: States "Edit meeting type" and "Form errors"
- **action**: Worked: the panel closes, toast "Meeting type saved"

### Name

- **ui-next**: TextInput | required. Error: "Enter a name."

### Description (optional)

- **ui-next**: TextArea | optional, up to 250 characters, counter under it; typing stops at the limit

### Topics

- **ui-next**: MultiSelectCombobox | label "Topics" with an InfoButton
- **data**: the institution's topics

### Duration

- **ui-next**: SelectField | Duration required: 15 to 120 min. Error: "Choose a duration." Buffer: No buffer, 5, 10 or 15 min
- **phone**: under each other

### Students see the meeting duration only.

- **ui-next**: Text | as="p", small; updates as the two lists change

### Available for

- **ui-next**: CheckboxGroup | label "Available for", hint
- **rule**: neither checked is allowed: the type becomes inactive (OPEN QUESTIONS 5)

### Require a summary to complete

- **ui-next**: SwitchRow

### Summary template

- **ui-next**: none | the same rich text editor

### Add campaign template

- **ui-next**: Sheet | title "Add campaign template" or "Edit campaign template"; footer Cancel, "Save template"
- **state**: State "Add template"
- **action**: Worked: the panel closes, toast "Template saved"

### Name

- **ui-next**: TextInput | required, up to 50 characters, counter under it. Error: "Enter a name."

### Meeting type

- **ui-next**: SelectField | required. Error: "Choose a meeting type."
- **data**: the department's active meeting types; a duration is added where two share a name

### Request type

- **ui-next**: RadioGroupField | required. Error: "Choose who the student meets with."
- **action**: "Advisor role" shows the role list under it

### Advisor role

- **ui-next**: SelectField | shown only for "Advisor role"; required. Error: "Choose an advisor role."

### Regarding

- **ui-next**: SelectField | not required
- **data**: the institution's message topics

### Subject

- **ui-next**: TextInput | required, up to 50 characters. Error: "Enter a subject."

### Merge tags

- **ui-next**: DropdownMenu | Button variant="outline", size="sm", copy icon, "Copy a merge tag"; hint beside the message
- **action**: copies the chosen tag; toast "Copied. Paste it into the subject or message."

### Message

- **ui-next**: none | the same rich text editor

### Edit default location

- **ui-next**: Sheet | title "Add default location" or "Edit default location"; footer Cancel, "Save location"
- **state**: State "Edit location"
- **rule**: Location's hint follows the mode: In person "A building and room, such as Old Main 210.", Phone "A phone number.", Virtual "A meeting link." Errors: "Choose a meeting mode." and "Enter a location."
- **action**: Worked: the panel closes, toast "Location saved"

### Meeting mode

- **ui-next**: SelectField, then TextInput

### Deactivate?

- **ui-next**: ConfirmDialog | title "Deactivate &lt;name>?" or "Delete &lt;name>?"; the consequence; Cancel (variant="outline") and Deactivate / Delete (variant="danger")
- **state**: States "Deactivate", "Delete template" and "Delete credentials"
- **rule**: the text depends on the item. Cancellation reason: "People can no longer pick it when they cancel. You can reactivate it later." Meeting type: "Students can no longer book it. You can reactivate it later." Default location: "Members can no longer pick it for new schedules. You can reactivate it later." Campaign template and restriction: "This can't be undone." Calendar credentials: "Advisors' Google calendars stop syncing with the original appointment screens. To connect again, add the credentials again."
- **action**: Worked: the row leaves the list, or stays as Inactive when deactivated rows are shown; toast "&lt;name> deactivated" / "&lt;name> deleted". Failed: the window stays open, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."

### Switch department without saving?

- **ui-next**: ConfirmDialog | title "Switch department without saving?"
- **state**: State "Switch department", when Appointment settings has unsaved changes
- **action**: "Keep editing" stays on the department; "Switch" drops the changes and loads the chosen one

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
