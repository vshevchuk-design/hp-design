# Action Items · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Action item settings (types & outcomes) | Settings › Action Items | ARM Admin > Institution Settings |
| New action item type | Settings › Action Items › Add type | ARM Admin > Institution Settings |
| Edit action item type | Settings › Action Items › Edit type | ARM Admin > Institution Settings |
| Edit action item outcome | Settings › Action Items › Rename outcome | ARM Admin > Institution Settings |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=default)
- [Row menu](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=menu)
- [Inactive](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=inactive)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=many)
- [Add type](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=add-type)
- [Add type, errors](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=add-type-errors)
- [Edit type](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=edit-type)
- [Edit type, students see it](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=edit-type-student)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=deactivate)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=delete)
- [Add outcome](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=add-outcome)
- [Rename outcome](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=rename-outcome)
- [Discard changes](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=discard)
- [Routing unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=unsaved)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=error-saving)
- [Changed by someone else](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=conflict)
- [Can't edit](https://hp-design-brown.vercel.app/designs/advisor-settings-action-items.html#state=read-only)

## Page

Settings — Action Items

## For

administrators who set up action items for the institution

## Purpose

Sets up the types of action items staff can give students, the outcomes staff choose when they close one, and whether staff may choose who gets it.

## Looks like

the current live page (same three cards, fields and order), drawn like the HighPoint design pages. The advisor's own Action Items page (advising-action-items.html) uses the types and outcomes set up here.

## URL

/arm/ui/settings/action-items. The live page keeps no search, status or open form in the address. Settings search can open the page at a card or button: #add-action-item-type, #action-item-types-show-inactive, #add-action-item-outcome, #action-item-outcomes-show-inactive, #action-item-advisor-picker.

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data

- Types, outcomes, the departments and advisor roles offered in the form, whether student outreach is available, and what this user may do: one call, GET /arm/api/settings/action-items (seen on the live page).
- Members offered as Assignee: GET /arm/api/settings/action-items/departments/{id}/members, when a department is chosen (from the live page's code; not seen running).
- Booking services: GET /arm/api/settings/action-items/departments/{id}/booking-services, when a department is chosen and students can see the type (from the live page's code).
- Whether staff may choose the advisor: the institution's general settings (OPEN QUESTIONS 1); saved with PUT /arm/api/settings/general/action-item-routing.

## Actions 

(paths from the live page's code; none was called while studying it)
- Types: search; show active, inactive or all; add (POST …/types); edit (PUT …/types/{id}); deactivate or reactivate (POST …/types/{id}/deactivate, /activate); delete (DELETE …/types/{id}).
- Outcomes: the same, under …/outcomes; an outcome has only a name, so its edit is "Rename".
- Routing: turn the advisor picker on or off, then save or cancel the card.
- Nothing saves by itself.

## Items

- Type row: name (Badge "Inactive" when off); who items go to — a department, with the assignee under it if there is one, or "The student's advisor" with the advisor role under it, or "Every advisor the student has" when no role is set; its outcomes in the order saved, each one a Chip that only shows the name (no remove button, not clickable); a menu.
- Outcome row: name (Badge "Inactive" when off); a menu.
- Outreach step: its channel (Email or Text), when it is sent, the message; a subject for an email only. Rules and messages in the step's note.

## Open questions

1. Which call loads the routing switch: the general settings are on another path and no separate call was seen.
2. What happens to action items already created when their type or outcome is deactivated or deleted, and whether one in use can be deleted at all. The confirm windows here say only what is certain.
3. The live page confirms Deactivate, Delete with a second click in the menu ("Confirm: Delete?"). The mockup uses a ConfirmDialog that names the item. Confirm the change.
4. The live page closes a form with changes without asking. The design asks first (ConfirmDialog "Discard your changes?"), as on the other settings pages. Decided, nothing to answer.
5. The variables offered in outreach messages, the default messages and the opt-out line come from the server; only "Booking link" is certain. The names and texts in the sample are invented.
6. What the envelope button in the message toolbar does (it wasn't tried).
7. More than 25 rows: the live lists here have no pages. The mockup adds the same pagination as Members.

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

### Action Items

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **phone**: hidden

### Loading settings

- **state**: "Loading", while the lists are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load action item settings

- **state**: "Error loading", when the lists couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load action item settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again

### Types

- **ui-next**: Card

### Add type

- **ui-next**: Button | variant="outline", size="sm", add icon
- **action**: opens the empty "Add type" Sheet
- **rule**: only for users who may create types (State "Can't edit" is without it)

### Active

- **ui-next**: Toolbar | status and search on one row
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Active

- **ui-next**: SegmentedTabs | "Active" (default), "Inactive", "All"; accessible label "Status"
- **action**: changes which rows are listed, at once. Not kept in the address

### Filter types

- **ui-next**: SearchField | placeholder "Filter types"
- **action**: filters the rows as you type, by type name and by who items go to; the X clears it
- **rule**: no visible label on purpose (agreed exception for search); accessible label "Filter types"

### Outcomes

- **ui-next**: Table | columns Name, Goes to, Outcomes, and a last column with only a screen-reader heading "Actions". A type row is described in ITEMS. Not sortable; in the server's order (A to Z)
- **ui-next**: Badge | tone="danger", appearance="tint", "Inactive", after the name of a type that is off; that row's text is grey
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for &lt;type name>", with a DropdownMenu: "Edit"; "Deactivate" (red), or "Reactivate" for a type that is off; "Delete" (red)
- **rule**: each menu item shows only if this user may do it; a row with none has no menu button
- **action**: Edit opens the Sheet with this type. Deactivate and Delete ask first (ConfirmDialog note). Reactivate works at once: toast variant="success" "&lt;Type name> reactivated"; failed: toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **ui-next**: EmptyState | no types at all: "There are no types yet. Add the kinds of action items staff create." (without the second sentence for a user who can't add). Search or status finds nothing: "No types match these filters"
- **ui-next**: TablePaginationControl | only when there are more than 25 rows: "Rows per page" 25, 50 or 100 on the left, "1–25 of 63" and the page buttons on the right
- **phone**: below 1024px every row is a card, the same on tablet and phone: the name; under it who items go to on one line, without the "Goes to" label ("Academic Advising · Dana Whitfield"; it wraps when long); then the label "Outcomes" with the chips under it, full width. The menu button stays top right; screen readers still hear "Goes to"

### Outcomes

- **ui-next**: Card
- **data**: the ways an action item can close; types choose from this list

### Add outcome

- **ui-next**: Button | variant="outline", size="sm", add icon
- **action**: opens the empty "Add outcome" Sheet
- **rule**: only for users who may create outcomes

### Active

- **ui-next**: Toolbar | SegmentedTabs Active, Inactive, All, then SearchField "Filter outcomes" (by name); they work as in Types
- **rule**: the search field has no visible label on purpose
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Action item routing

- **ui-next**: Table | columns Name and the actions column. Badge, menu, rules, pagination and messages as in Types, except: the first menu item is "Rename"; no outcomes at all: "There are no outcomes yet. Add the ways an action item can close."; nothing found: "No outcomes match these filters"
- **action**: Rename opens the Sheet with this outcome's name
- **phone**: a card per row: the name, the menu button top right

### Action item routing

- **ui-next**: Card
- **data**: whether staff may choose who gets a new action item

### You can see these settings but not change them.

- **ui-next**: Alert | tone="info"
- **state**: State "Can't edit": the user may see this setting but not change it; the switch is disabled

### Let staff choose the advisor

- **ui-next**: SwitchRow | name with an InfoButton, one line of help, the switch on the right
- **action**: marks the card as changed; saved with "Save action item routing". The InfoButton opens a Popover

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only after the switch changes (State "Routing unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts the switch back as last saved

### Save routing

- **ui-next**: Button | variant="primary"
- **action**: saves only this card. Worked: toast variant="success" "Action item routing saved". Failed: the change stays, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." If someone else changed it meanwhile, an InlineAlert tone="error" above the row says "Someone else changed these settings while you were editing. Review them and save again."

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Add type

- **ui-next**: Sheet | side panel from the right; title Text as="h2": "Add type" or "Edit &lt;type name>"; Cancel and Save at the bottom
- **state**: after "Add type" (empty) or Edit in a row's menu (filled)
- **action**: X, Cancel, Esc or a click outside closes it. If something in it was changed, it asks first (ConfirmDialog "Discard your changes?")
- **phone**: the panel covers the whole width; the two buttons share the row

### The direction staff follow, where items go and how they can close.

- **phone**: this line stands at the top of the form and scrolls with it, so the bar holds only the title

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Name

- **ui-next**: Alert | tone="danger"
- **state**: after a failed save. State "Error saving": "These settings couldn't be saved. Please try again." State "Changed by someone else": "Someone else changed this type while you were editing. Close it and open it again." No permission: "You don't have permission to change these settings." If the server names a field, its message goes under that field instead

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name." Over 100 characters: "Use 100 characters or fewer." Errors show after Save is pressed, then change as the user types

### Direction

- **ui-next**: Field + TextArea | label "Direction", required, hint "What staff do to complete an item of this type."
- **rule**: empty: "Enter the direction staff follow."
- **data**: staff see this text as the type's instructions when they create an item on the Action Items page

### Items go to

- **ui-next**: RadioGroupField | label "Items go to"; "The student's advisor" (default for a new type) and "A department"
- **action**: switches between the advisor role field and the two department fields below

### Advisor role

- **ui-next**: Field + SelectField | label "Advisor role"; hint "Items go to the student's assigned advisor in this role, or to every advisor the student has."; with search inside the list
- **data**: "Any of the student's advisors" (default), then the institution's advisor roles. A saved role that no longer exists stays in the list as "&lt;role> (no longer an advisor role)"
- **state**: only when "The student's advisor" is chosen

### Department

- **ui-next**: Field + SelectField | label "Department", required, placeholder "Select a department", with search inside the list
- **rule**: nothing chosen: "Select a department." Choosing another department clears Assignee and Booking service
- **state**: only when "A department" is chosen

### Assignee

- **ui-next**: Field + SelectField | label "Assignee", optional, with search inside the list; hint "One member who gets every item. Otherwise anyone in the department can take it."
- **data**: "Anyone in the department" (default), then the chosen department's members. A saved person who left stays as "&lt;name> (no longer a member)"
- **rule**: disabled until a department is chosen and while its members are loading. Members can't be loaded: the server's message shows under the field
- **state**: only when "A department" is chosen

### Outcomes

- **ui-next**: Field + MultiSelectCombobox | label "Outcomes", required, placeholder "Select outcomes"; the closed field shows the first chosen outcome and a CountBadge "+&lt;n>" for the rest; search inside the list from 8 outcomes up
- **data**: active outcomes from the Outcomes card. A deactivated outcome the type already uses stays as "&lt;name> (inactive)"
- **rule**: nothing chosen: "Select at least one outcome."

### Students can see items of this type

- **ui-next**: CheckboxRow | "Students can see items of this type"
- **action**: when ticked, the Student outreach section appears at the end of the form
- **state**: unticked on a type with outreach steps, a line under it says "Student outreach stops while students can't see this type. Its saved steps are kept, and changes to them aren't saved." Steps added but never saved: "Student outreach is sent only on types students can see, so these steps won't be saved."
- **ui-next**: CheckboxRow | "For faculty", help "Left out of the types staff choose from when they create an action item."

### Due date and reminders

- **ui-next**: Text | as="h3" "Due date and reminders", a line above it

### Due within

- **ui-next**: Field + TextInput | label "Due within", optional, placeholder "None", number keypad; next to it Field + SelectField | label "Unit": Hours (default), Days
- **rule**: empty means no due date. Otherwise a whole number, 1 hour to 90 days: "Enter a time from 1 hour to 90 days."
- **phone**: both stay on one row, half each

### Choose a time staff can realistically meet, for example 48 hours for a referral.

- **ui-next**: Alert | tone="info"

### Send reminders and escalate

- **ui-next**: SwitchRow | "Send reminders and escalate", help "Reminds assignees before the due date and sends overdue items to the department's admins."
- **rule**: disabled while Due within is empty, with the help "Set a Due within time to turn on reminders and escalation." On, with a time under 2 hours: "No reminder is sent for a Due within time under 2 hours. Overdue items are still escalated."

### Reminder

- **ui-next**: Field + TextInput | label "Reminder", required; with Field + SelectField | label "Unit"; hint "The reminder goes out this long before the due date."
- **state**: only when reminders are on and Due within is 2 hours or more. Starts at 24 hours, or half of Due within if that is under 24 hours
- **rule**: under 1 hour or not a number: "Enter a reminder of at least 1 hour." As long as Due within or longer: "The reminder must be shorter than Due within."

### Student outreach

- **ui-next**: Text | as="h3" "Student outreach", a line above it
- **state**: only when "Students can see items of this type" is ticked and the institution has outreach (State "Edit type, students see it")
- **ui-next**: Alert | tone="info" "Drop-ins at this institution still use the original screens, so a drop-in visit won't stop outreach." — under the text, only for such an institution; not shown in the sample

### Booking service

- **ui-next**: Field + SelectField | label "Booking service", optional
- **data**: "No booking service" (default), then the chosen department's services students can book
- **rule**: disabled while the services load. None chosen and a message uses the booking link: hint "Lines with the booking link are left out until a booking service is picked."

### Add email step

- **ui-next**: none | needs a new component: outreach step — a light grey box with Text as="h4" "Step &lt;n>", an IconButton aria-label "Remove step &lt;n>", and the fields below
- **ui-next**: Field + SelectField | "Channel": Email, Text. Changing it replaces the subject and message with that channel's default
- **ui-next**: Field + TextInput | "Time", number keypad; Field + SelectField | "Unit": Hours, Days; under them "after creation", or "after creation (right away, outside quiet hours)" for 0
- **rule**: Time is 0 hours to 90 days: "Enter a time from 0 hours to 90 days." Not later than the step before: "Each step must come later than the one before it."
- **ui-next**: Field + TextInput | "Subject", required, email only, up to 500 characters: "Enter a subject."
- **ui-next**: Button | variant="outline", size="sm", "Insert a variable", opens a Popover listing the variables; choosing one puts it at the cursor in the message
- **ui-next**: none | needs a new component: rich text editor for an email message — toolbar: undo, redo, paragraph style, bold, italic, underline, strikethrough, code, align, link, envelope (OPEN QUESTIONS 6)
- **ui-next**: Field + TextArea | "Message", required, for a text; hint "Plain text. &lt;n> / 1,600 characters, counting the opt-out line, before variables are filled in."
- **rule**: empty message: "Enter a message." Text too long: "A text can be up to 1,600 characters, counting the opt-out line."
- **ui-next**: Alert | tone="warning" under a text message: long enough to be split: "This text is billed as &lt;n> messages. Links and names make it longer once variables are filled in."; texting off for the institution: "This text won't send: texting is turned off for this institution."
- **phone**: Channel takes a full row, Time and Unit share the next one

### Add email step

- **ui-next**: Button | two, variant="outline", size="sm": "Add email step", "Add text step"
- **action**: adds a step at the end with the default message, a day after the step before it. Saved with the type
- **rule**: both disabled at 5 steps

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel without saving

### Save

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Then saves the type. Worked: the panel closes, the row appears or changes, toast variant="success" "&lt;Type name> added" or "&lt;Type name> saved". Failed: the panel stays open with the entries and shows the Alert at its top

### Add outcome

- **ui-next**: Sheet | title "Add outcome" or "Rename &lt;outcome name>"; Close, Cancel and Save work as in the type Sheet
- **phone**: as the type Sheet

### A way an action item can close.

- **phone**: this line stands at the top of the form and scrolls with it, so the bar holds only the title

### Name

- **ui-next**: Alert | tone="danger"; the type Sheet's messages, with "this outcome" instead of "this type"

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name." Over 50 characters: "Use 50 characters or fewer."

### Cancel

- **action**: Save: worked: the panel closes, the list and the types that use the outcome show the new name, toast variant="success" "&lt;Outcome name> added" or "&lt;Outcome name> saved"

### Cancel

- **ui-next**: ConfirmDialog | "Cancel" (variant="outline") and the action (variant="danger")
- **state**: after Deactivate or Delete in a row's menu
- **data**: texts. Deactivate a type: title "Deactivate &lt;name>?", text "Staff can no longer choose it for new action items. You can reactivate it later.", button "Deactivate". Delete a type: "Delete &lt;name>?", "Staff can no longer choose it. This can't be undone; to be able to bring it back, deactivate it instead.", "Delete". Outcomes: the same, with "Types can no longer use it when an item closes." as the first sentence
- **action**: Cancel changes nothing. The red button does it: the row leaves the list (a deactivated one is under Inactive), toast variant="success" "&lt;Name> deactivated" or "&lt;Name> deleted". Failed: the window closes, nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", buttons "Keep editing" (variant="outline") and "Discard changes" (variant="danger")
- **state**: Cancel, the X, Escape or a click outside the type or outcome Sheet after something in it was changed. With no changes the Sheet just closes
- **action**: "Discard changes" closes the Sheet, nothing is saved; "Keep editing" goes back to it as it was
- **phone**: the two buttons share the full width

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
