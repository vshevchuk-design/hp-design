# Services · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-services.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Services | Settings › Services | ARM Admin > Scheduling |
| Service: meeting types | Settings › Services › the service › Settings | ARM Admin > Scheduling |
| Service: topics | Settings › Services › the service › Topics | ARM Admin > Scheduling |
| Scheduling settings: service defaults | Settings › Services › Service rules | ARM Admin > Scheduling |
| Institutional topics | Settings › Services › Appointment topics | ARM Admin > Scheduling |
| Intake forms | Settings › Services › Intake forms | ARM Admin > Scheduling |
| Intake form editor | Settings › Services › Intake forms › Edit questions | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=empty)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=error-loading)
- [Unsaved rules](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=unsaved)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=error-saving)
- [See which](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=see-which)
- [Edit campaigns](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=campaigns)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=deactivate)
- [Add service](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-add)
- [Edit service](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service)
- [Service: unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-unsaved)
- [Service: not valid](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-invalid)
- [Service: error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-error-saving)
- [Service: drop-in](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-dropin)
- [Service: workshop](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-workshop)
- [Service: view only](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-readonly)
- [Service: loading](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-loading)
- [Service: error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-error-loading)
- [Service: leave?](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=service-leave)
- [Departments tab](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=departments)
- [Edit department](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=department-edit)
- [Add department](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=department-add)
- [Remove department](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=department-remove)
- [Departments: workshop only](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=departments-workshop)
- [Rules tab](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=rules)
- [Rules: none](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=rules-empty)
- [Add limit](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=rule-add)
- [Check a student](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=check-student)
- [Topics tab](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=topics)
- [Attach topics](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=topics-add)
- [Survey responses](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=survey)
- [Survey summary](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=survey-summary)
- [Responses: none](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=responses-empty)
- [Outcome responses](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=outcomes)
- [Add topic](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=topic-new)
- [Add form](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=form-new)
- [Rename form](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=form-rename)
- [Edit questions](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions)
- [Questions: outcome form](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-outcome)
- [Questions: student intake](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-intake)
- [Questions: repeatable group](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-group)
- [Questions: unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-unsaved)
- [Questions: not valid](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-invalid)
- [Questions: none yet](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-empty)
- [Questions: error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-services.html#state=questions-error-saving)

## Page

Settings — Services

## For

staff who manage scheduling settings; someone with view-only access sees a service's settings but can't change them. Which permission gives which: OPEN QUESTIONS 1

## Purpose

Everything students can schedule: the services and the departments that offer them, the topics and forms attached to them, and the rules and campaign wording they start from.

## Looks like

the current live page (same five parts, forms, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/services; #topics, #intake-forms, #service-rules and #campaigns open the page at that card. ?id=&lt;service> opens that service's side panel, &tab=departments | rules | topics | survey-responses | outcome-responses opens it on that tab. /arm/ui/settings/services/intake-forms/&lt;form> is the question editor, a page of its own.

## Known before load

the signed-in user, the departments they may see and the institution chosen in Preferences — never from the address.

## Data 

(paths seen on the live page)
- Services list: /scheduling/services/search; the departments in its filter: /scheduling/services/scopes.
- One service: /scheduling/services/{id} and /scheduling/services/{id}/settings (values with where each one comes from); choices for its form fields: /scheduling/lookups/intake-forms, /scheduling/lookups/service-purposes, /scheduling/meeting-types.
- Rules tab: /scheduling/eligibility-rules, its /scopes and /strategy-schemas (the fields of each kind of rule).
- Topics tab: /scheduling/services/{id}/topics and /scheduling/lookups/topics. Appointment topics card: /scheduling/topics/search.
- Survey and outcome responses: /scheduling/services/{id}/form-responses and its /summary.
- Intake forms card: /scheduling/intake-forms. Question editor: /scheduling/intake-forms/{id}/versions/latest.
- Service rules and Campaigns: /scheduling/institution-settings; how many services follow each default: /scheduling/services/setting-differences and /scheduling/lookups/service-defaults; whether the sender can send: /scheduling/institution-settings/campaign-sender/check.

## Actions

search, filter, sort and page through the lists; add, edit, activate or deactivate a service; add, edit or remove a department's offering; add a rule or a limit, check one student against the rules, count the students who qualify; attach or remove topics; read, filter and download survey and outcome answers; add, activate or deactivate a topic; add, rename, duplicate, activate or deactivate a form and edit its questions; change the institution's service rules and campaign defaults.

## Items

- Service row: name (a link-style button that opens the service), departments as Pills — the first two, then "+N more" that opens a Popover with the rest, "None" when no department offers it — when it was updated, and a DropdownMenu: Edit, then Deactivate or Activate.
- Topic row: name, category (Text, Course, Class section or Subject), "N services" or "Not in use", updated, DropdownMenu with Deactivate or Activate. A topic can't be renamed on the live page.
- Form row: name, purpose Badge (Student intake, Outcome form, Student survey), the services that use it or "Not in use", version and the date it was published, status, "Edit questions", DropdownMenu: Rename, Duplicate, Deactivate or Activate.
- Inherited setting (service form, department form): label, value, where the value comes from, "Change". See the note at the first one.
- Department offering: name, only the settings it set itself ("Uses the service's settings" when none), "Show all settings".
- Question in the editor: number, label, kind, red * when required, "Conditional" Badge when it is shown only for some answers, "Needs attention" Badge when it isn't valid, move up, move down, duplicate, delete.
- Kinds of question depend on the form's purpose. A student survey: Rating, Single choice, Checkboxes, Text, Long answer, Section. A student intake and an outcome form: Text, Long answer, Number, Date, Dropdown, Multi-select, Single choice, Checkboxes, Rating, File upload, Section, Heading, Paragraph, Repeatable group.
- Settings of each kind, on top of label and help text: Text (placeholder, required, fewest and most characters, format); Long answer (placeholder, required, fewest and most characters); Number (placeholder, required, smallest, largest, whole numbers only); Date (placeholder, required, earliest, latest); Dropdown and Single choice (required, options, "Other"); Multi-select and Checkboxes (the same, plus fewest and most choices); Rating (required, points, words for both ends); File upload (required); Section (title and description); Heading and Paragraph (nothing more); Repeatable group (required, and its own list of questions). Every kind can be shown only for some answers, except File upload and Repeatable group.
- Question inside a repeatable group: label, key, type (Text, Long answer, Number, Date, Dropdown, Multi-select, Single choice or Checkboxes), "Required in each entry" and that type's answer rules or options; move up, move down, delete.
- Answer column in the response tables: one per question of the form, in the form's order; a blank answer is an em dash.

## Open questions

1. Which roles can change this page, which see it read-only, and whether the five cards also have a view-only version. Only the service panel's view-only message is known.
2. Rows per page starts at 10 here so the five cards are close together; the live page starts at 25. Is 10 all right?
3. Deactivating a service, a topic or a form: the wording of the confirmation, and what happens to appointments already booked and to new use of a topic or a form. The live menu item was not pressed.
4. A default changed here: does it apply to appointments already booked?
5. "0 services follow this default. 39 set their own." out of 50 services: the 11 left over are not explained on the live page. Which services does each default leave out?
6. Rules tab: the live offerings had no rules, so the filled rows, their row menu and their status words are assumed. The fields of the 13 other kinds of rule, the result of "Check a student" and the result of "Count students" are not designed here (the rule form is the one on the Eligibility page).
7. "Require a reason" and "Require an outcome" say the list is set per service, but the live form shows no place to set it ("configure under Reasons", "configure under Curated Outcomes" is all it says). Ticking the box in the open form showed no list either; perhaps it appears after saving. Not designed here.
8. Question editor for an intake or an outcome form: how do the preview and the finished form draw a file upload, a repeatable group, a heading and a paragraph (the preview here is a proposal)? Which file types and sizes are allowed? How many entries can a group have? When a condition depends on a question that has no options (text, number, date), which comparisons are offered (only "is answered" here)?
9. Meeting dates filter: the live date picker didn't open while it was studied; from and to dates are assumed.
10. Upper limits of the number fields, and whether "For how long" and "Students emailed per opening" go away while the switch above them is off (assumed here).
11. What the live API answers when a save fails, and whether a second person's change in the meantime is detected.
12. "Offer times that free up" is listed among a department's settings but can't be changed in the department form. On purpose?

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

### Services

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

### Loading services

- **state**: "Loading"; each card shows its own grey lines until its own data is there
- **ui-next**: SkeletonLine | in the shape of the cards; no spinner

### Couldn't load services

- **state**: "Error loading"; a card whose data couldn't be fetched shows this in its place, the other cards still work
- **ui-next**: ErrorState | title "Couldn't load services", message "Nothing has changed. Check your connection and try again.", onRetry: fetches that card again. Other cards: "Couldn't load topics", "Couldn't load forms", "Couldn't load service rules", "Couldn't load campaign defaults"

### Services

- **ui-next**: Card

### Add service

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add service" Sheet (State "Add service")

### Active

- **ui-next**: Toolbar | SegmentedTabs Active / Inactive / All, SearchField, SelectField filters
- **action**: each one filters the list right away (search: after typing stops) and goes back to page 1. Nothing is saved
- **rule**: no visible labels on the search field and the filters, on purpose; they keep accessible labels
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged
- **phone**: right of the search button, an IconButton "Filters" (variant="outline", filter icon). Department and Type go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Name

- **ui-next**: Table, SortHeader | Name and Updated are SortHeaders; the arrow shows the order, the header text stays grey; PillList for the departments; IconButton variant="ghost" "Actions for (name)" with a DropdownMenu
- **data**: the services of the chosen department (all of the user's departments at first), A to Z
- **action**: the name or "Edit" opens the service in a Sheet. "Deactivate" asks first (State "Deactivate"). "Activate" works at once: toast variant="success" "(Name) is active". Failed: toast variant="destructive" "Couldn't activate (name). Try again."
- **rule**: "Type" is a MultiSelectCombobox with "All types" when nothing is chosen. Rows of inactive services are grey, with a red "Inactive" Badge (tone="danger") after the name; topics and forms the same
- **phone**: below 1024px each row is a card. Tablet: the facts in columns under the name. Phone: label | value rows

### Appointment topics

- **ui-next**: EmptyState | no services at all: "No services yet". Nothing found: "No services match these filters"

### Appointment topics

- **ui-next**: TablePaginationControl | "Rows per page" (10, 25, 50) on the left, "1–10 of 50" and page buttons on the right; "9 inactive" is a Button variant="link" that switches to Inactive
- **phone**: centred, in two rows

### Appointment topics

- **ui-next**: Card

### Add topic

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add topic" Sheet (State "Add topic")

### Active

- **ui-next**: Toolbar | SegmentedTabs Active / Inactive / All, SearchField, SelectField filters
- **action**: each one filters the list right away (search: after typing stops) and goes back to page 1. Nothing is saved
- **rule**: no visible labels on the search field and the filters, on purpose; they keep accessible labels
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: a select, if there is one, takes the first row; the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Name

- **ui-next**: Table, SortHeader | Name and Updated are SortHeaders; the arrow shows the order, the header text stays grey
- **action**: the row's DropdownMenu has only Deactivate (asks first, as for a service) or Activate
- **phone**: below 1024px each row is a card. Tablet: the facts in columns under the name. Phone: label | value rows

### Intake forms

- **ui-next**: EmptyState | no topics at all: "No topics yet". Nothing found: "No topics match these filters"

### Intake forms

- **ui-next**: TablePaginationControl | "Rows per page" (10, 25, 50) on the left, "1–10 of 50" and page buttons on the right
- **phone**: centred, in two rows

### Intake forms

- **ui-next**: Card

### Add form

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add form" Sheet (State "Add form")

### Active

- **ui-next**: Toolbar | SegmentedTabs Active / Inactive / All, SearchField, SelectField filters
- **action**: each one filters the list right away (search: after typing stops) and goes back to page 1. Nothing is saved
- **rule**: no visible labels on the search field and the filters, on purpose; they keep accessible labels
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: a select, if there is one, takes the first row; the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Name

- **ui-next**: Table | Badge tone="neutral" for the purpose; "Inactive" Badge tone="danger" next to the name of an inactive form; an AnchorButton variant="tint", size="sm" "Edit questions"; IconButton "Actions for (name)" with a DropdownMenu
- **action**: "Edit questions" goes to the question editor, a page of its own. Rename opens a Sheet (State "Rename form"). Duplicate adds "(Name) copy" with the same questions: toast variant="success" "(Name) copy added"; whether it starts active is to be confirmed. Deactivate asks first
- **phone**: below 1024px each row is a card. Tablet: the facts in columns under the name. Phone: label | value rows

### Service rules

- **ui-next**: EmptyState | no forms at all: "No forms yet". Nothing found: "No forms match these filters"

### Service rules

- **ui-next**: TablePaginationControl | "Rows per page" (10, 25, 50) on the left, "1–10 of 50" and page buttons on the right; hidden while all forms fit on one page
- **phone**: centred, in two rows

### Service rules

- **ui-next**: Card
- **data**: the institution's defaults, and for some of them how many services follow or set their own

### Cancellation cutoff

- **ui-next**: SwitchRow with a NumberField and a SelectField | the switch turns the limit on; on: number, minutes / hours / days and "before the start"; off: "No cutoff, any time before the start"
- **action**: marks the card as changed; saved with "Save service rules"
- **rule**: while on, a whole number, 1 or more. Error under it: "Enter a whole number, 1 or more."
- **phone**: the control goes under the text

### 0 services follow this. 39 set their own. 1 department sets its own.

- **ui-next**: Text with a Button variant="link" "See which" that opens a Popover
- **data**: services counted by whether they follow this default
- **action**: the Popover lists the services that set their own, grouped by value (first "Same value, set separately", for those equal to the default), then the departments with their own. A name opens that service here
- **rule**: when no service sets its own: "All N services follow this default." and no "See which"

### Let advisors edit a summary after saving

- **ui-next**: SwitchRow | name, one line of help, the switch on the right

### For how long

- **rule**: "For how long" is there only while the switch above is on

### Students emailed per opening

- **ui-next**: NumberField | label "Students emailed per opening", unit "students"
- **rule**: a whole number, 1 or more; blank uses 10, shown as the placeholder. There only while Availability alerts is on

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved rules"). The same row is used by every settings card and by the forms in the service panel
- **rule**: leaving the page with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width
- **ui-next**: Button | "Cancel" variant="outline", puts every value back as last saved; "Save service rules" variant="primary"
- **action**: Save saves only this card. Worked: the row goes away, toast variant="success" "Service rules saved", the counts under each default are fetched again. Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Campaigns

- **ui-next**: Card
- **data**: the campaign defaults, and the last check of the sender

### Edit

- **ui-next**: Button | variant="outline", size="sm", edit icon
- **action**: swaps the summary for the fields, in place

### Subject

- **ui-next**: DefinitionList | with a Badge tone="success" "Ready" after the sender
- **rule**: nothing set: subject "Not set", message "Built-in starter", sender "Not set". A sender that can't send shows Badge tone="danger" "Can't send"

### Subject

- **state**: while the card is being edited (State "Edit campaigns")

### Subject

- **ui-next**: TextInput in Field | label "Subject"

### Message

- **ui-next**: TextArea in Field | label "Message"
- **rule**: blank uses the built-in starter. Otherwise it must include the schedule link. Error: "Add the schedule link {{campaign.scheduleLink}}."

### Sender

- **ui-next**: SelectField | label "Sender", searchable by name or ID; then Button variant="outline" "Verify" and Button variant="ghost" "Clear"
- **action**: "Verify" checks whether this person can send for each department and shows the result below; nothing is saved. "Clear" empties the field. Choosing someone else hides the last result until it is verified again
- **phone**: the buttons go under the field

### Ready.

- **ui-next**: Alert | tone="success"; tone="danger" "Dana Whitfield can't send campaign messages." when a check fails
- **action**: "Show details" lists each check: a StatusBadge "OK" or "Not linked", what was checked, and the result in words

### Usually set once at go-live.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border

### Back to intake forms

- **ui-next**: DetailHeader | a link "Back to intake forms" above the title; the form's name as="h1"; who fills it in and what saving does under it
- **data**: the latest version of the form
- **rule**: the line under the title depends on the purpose. Student intake: "The student fills it in when scheduling an appointment or joining a drop-in line. Appointments already booked keep the questions they were booked with." Outcome form: "The counselor fills it in after the meeting, to complete it. Saving publishes a new version; outcome forms already started keep the questions they were answered with." Student survey: as below
- **action**: the link goes back to the Intake forms card; with unsaved changes it asks first

### Form description

- **ui-next**: TextArea in Field | label "Form description", optional, a counter "0/2000" on the right under it
- **rule**: at most 2000 characters; the field stops there

### No questions yet

- **ui-next**: none | needs a new component: question list — an ordered list of selectable rows; the chosen one has a blue border
- **action**: choosing a row shows its settings on the right. Moving, duplicating (the copy goes right after) and deleting change the draft only; saved with "Save form". Deleting has no confirmation: Cancel brings it back
- **rule**: Move up is disabled on the first row, Move down on the last. A question can't be moved above one its condition depends on: it then "Needs attention"
- **state**: no questions: EmptyState "No questions yet"
- **phone**: the settings go under the list; choosing a question scrolls to them. Drag handles are hidden, the arrows stay

### Add a question

- **ui-next**: Button | variant="outline", size="sm", one per kind of question, plus icon
- **action**: adds a question of that kind after the chosen one, chooses it and moves the focus to its label
- **rule**: which kinds are offered depends on the form's purpose: the first row of buttons for a student survey, the second for a student intake and an outcome form

### Question settings

- **state**: nothing chosen: "Choose a question to edit it."
- **rule**: every change shows in the list and in the preview right away, and is saved with "Save form"

### Label

- **ui-next**: TextInput in Field | label "Label" ("Title" for a section), required: "Enter a label." / "Enter a title."

### Help text

- **ui-next**: TextArea in Field | label "Help text" ("Description" for a section), optional

### Placeholder

- **rule**: Placeholder only for Text, Long answer, Number and Date

### Required

- **ui-next**: CheckboxRow | not for a section, a heading or a paragraph

### Scale

- **rule**: Rating only. Points: 2 or more; the student sees 1 to that number

### Options

- **ui-next**: none | needs a new component: option list — one TextInput per option ("Option 1", "Option 2"… as accessible labels) with an IconButton "Remove option (name)"; Button variant="outline", size="sm" "Add option"; CheckboxRow for "Other"
- **rule**: Single choice, Checkboxes, Dropdown and Multi-select only. An empty option: "Enter an option."

### Answer rules

- **ui-next**: NumberField and SelectField | "Fewest" and "Most" characters (Text, Long answer) or choices (Checkboxes, Multi-select); "Format" (Text only): Any text, Email address, Phone number. Number: NumberField "Smallest" and "Largest", CheckboxRow "Whole numbers only". Date: DateField "Earliest" and "Latest"
- **rule**: both optional. Most smaller than fewest: "Must not be less than the fewest."; largest smaller than smallest: "Must not be less than the smallest."; latest before earliest: "Must not be before the earliest date." An answer outside the limits is flagged to the person answering and the form stays incomplete until it is fixed

### Questions in each entry

- **ui-next**: SelectField, MultiSelectCombobox | per condition: Question (the questions above this one that take one answer or a choice), Condition (choices: is any of, includes, does not include, is answered), Answers
- **rule**: not for File upload and Repeatable group. No such question above it: "Always shown. To show it only for some answers, add a question above it." and no button. A question without options offers only "is answered", with no Answers field. Two or more conditions: RadioGroupField "Show this question when": "All of these conditions hold" / "Any one of these conditions holds". Errors: "Choose the question this depends on.", "Choose a question above this one.", "Choose one of its answers."
- **ui-next**: none | needs a new component: questions of a repeatable group — one block per question with its number, IconButtons Move up, Move down, Delete, a TextInput "Label" (required), a SelectField "Type", CheckboxRow "Required in each entry" and that type's answer rules or options; Button variant="outline", size="sm" "Add question"
- **rule**: Repeatable group only. The person can add the group as many times as needed and answers these questions in each entry. A new group starts with one text question; the last one can't be deleted. No label: "Enter a label."

### Preview

- **ui-next**: CollapsiblePanel | title "Preview" as="h2", open at first ("Hide preview" / "Show preview")
- **data**: the draft as the person filling it in will see it: RadioGroupField, CheckboxGroup, TextInput, TextArea, NumberField, DateField, SelectField, MultiSelectCombobox; File upload is a Button "Choose a file"; Heading is a Text as="h4", Paragraph a Text; a Repeatable group is a box with its questions and "Add another"; a Rating is a row of numbers; each Section starts a new page for a student and is a heading for a counselor
- **rule**: it can't be answered here. A conditional question has a line saying when it is shown
- **state**: no questions: EmptyState "Nothing to preview yet"

### This form can't be saved yet. 1 question needs attention.

- **action**: "Save form" publishes a new version. Worked: toast variant="success" "Form saved. Version 3 is published.", the badge shows the new version. Not valid: InlineAlert tone="error" "This form can't be saved yet. N questions need attention." above the row, the first of them is chosen (State "Questions: not valid"). Failed: toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Career Counseling

- **ui-next**: Sheet | wide (about 800px); the service's name as="h2", IconButton close; SegmentedTabs under it
- **data**: one service; opened from its row, from "See which" and by the address (?id=, &tab=)
- **rule**: closing, switching tabs or choosing another page with unsaved changes asks first (State "Service: leave?")
- **phone**: full screen; the tabs scroll sideways

### Settings

- **action**: each tab fetches its own data the first time it is opened

### Loading service

- **state**: "Service: loading"
- **ui-next**: SkeletonLine

### Couldn't load this service

- **state**: "Service: error loading"
- **ui-next**: ErrorState | title "Couldn't load this service", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the service again

### You can see this service's settings but not change them.

- **state**: the user may look but not change (State "Service: view only"): every field is disabled, no "Change" buttons, no save row
- **ui-next**: Alert | tone="info"

### Find a field

- **ui-next**: SearchField | placeholder "Find a field"
- **action**: shows only the fields whose name or help text has these words, under their section titles. Nothing found: EmptyState "No fields match"
- **rule**: no visible label, on purpose; stays at the top while the form scrolls

### Identity

- **ui-next**: CollapsiblePanel | one per section of the form; open at first, the title is a Text as="h3"
- **ui-next**: TextInput in Field | "Name" (required), "Description"
- **rule**: Name is required. Error under it: "Enter a name." (State "Service: not valid")

### This is a workshop or open-session service. Its groups, capacity, schedule and s

- **state**: only for a workshop or open-session service (State "Service: workshop"), instead of How it works and Scheduling defaults
- **ui-next**: Alert | tone="info"
- **action**: "Workshops" is a link to the Workshops admin page

### How it works

- **ui-next**: SelectField | label "How students sign up": By appointment only, Drop-in only, By appointment or drop-in. Then CheckboxRow
- **rule**: choosing one with drop-in shows "Drop-in queue size" below and the Drop-in queue section

### Scheduling defaults

- **ui-next**: NumberField in Field | with its unit after the number: Length, Capacity, Buffer before, Buffer after, Slot interval, Drop-in queue size
- **ui-next**: Switch, NumberField and SelectField | "Minimum notice" and "How far ahead": the switch turns the limit on; when off, the number and unit are replaced by "No minimum" / "No limit"
- **rule**: whole numbers. Length and Capacity 1 or more, the rest 0 or more. Error for each: "Enter a whole number of minutes, 1 or more." with its own unit and lowest number. Slot interval may be blank (placeholder "Same as length")
- **ui-next**: none | needs a new component: inherited setting — label, value, a grey Badge saying where the value comes from ("Institution default", "Built in", "From the service"), and a Button variant="outline", size="sm" "Change"
- **action**: "Change" swaps the value for the field itself, filled with that value, and shows the blue Badge "Set for this service". The link "Use the institution default (value)" puts the inherited value back. Both are saved with the form's Save
- **phone**: fields go one under another; the number, unit and words after them wrap

### Policy

- **ui-next**: Alert | tone="info", with a Button variant="link" "Got it"
- **action**: "Got it" hides the box for this user from then on; an InfoButton next to the section's title shows it again
- **ui-next**: CheckboxRow | name and one line of help, then the inherited settings
- **rule**: a workshop service has only "Require a summary", "Students can schedule themselves" and the two summary settings. "Offer times that free up" and "schedule during their classes" are not there for a drop-in only service

### Campaign message

- **state**: only when students can sign up by drop-in (State "Service: drop-in")
- **rule**: a message must include the schedule link {{campaign.scheduleLink}}. Error: "Add the schedule link {{campaign.scheduleLink}}."

### Intake forms

- **ui-next**: SelectField | one per moment; lists "None" and the active forms with that purpose (Intake forms card)
- **rule**: the survey is emailed only when both a survey and a delay are set. A workshop service has no form after the meeting

### Unsaved changes

- **action**: worked: toast variant="success" "Service saved", the list behind is updated. Not valid: the panel scrolls to the first field with an error and nothing is saved. Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Add department

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the empty department form at the top of the list

### Cancel

- **state**: State "Edit department" and State "Add department"; in place, instead of the department's row or at the top of the list
- **ui-next**: Card | title Text as="h3": "Edit Counseling" or "Add department"
- **ui-next**: SelectField | "Department": only when adding, required, lists the departments that don't offer this service yet. Error: "Choose a department."
- **rule**: the department can't be changed later: remove it and add it again
- **ui-next**: Button | "Cancel" variant="outline"; "Save department" variant="primary" ("Add department" when adding)
- **action**: saves this department only. Worked: the form closes, toast variant="success" "Counseling saved" or "(Department) added". Failed: the form stays open, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." Cancel with changes asks first, as closing the panel does

### Tutoring Center offers this service only as a workshop or open session, managed 

- **ui-next**: none | needs a new component: department list — name (as="h3"), the settings it set itself as a DefinitionList with a blue Badge "Set here", "Show all settings" (Button variant="link"), IconButton with a DropdownMenu Edit / Remove
- **action**: "Show all settings" lists every setting with a Badge saying where it comes from ("Set here", "Service", "Institution default", "Built in"); it then reads "Show only its own". Remove asks first (State "Remove department")
- **state**: none: EmptyState "No department offers this service yet"
- **state**: State "Departments: workshop only": the service is only a workshop or an open session. The count is 0 and an info Alert names the department that runs it
- **ui-next**: Alert | tone="info"
- **action**: "Workshops" is a link to the Workshops admin page

### Department

- **ui-next**: SelectField | label "Department"; lists the departments that offer the service
- **action**: shows the rules of that department's offering

### Access

- **ui-next**: Card | title as="h3", DefinitionList

### Edit in Settings

- **ui-next**: Button | variant="outline", size="sm"
- **action**: goes to the Settings tab, at Policy

### Audience

- **ui-next**: Card | "Audience": rules on who can book
- **data**: the rules of this offering, its service, its department and the institution
- **ui-next**: Table | Rule; Details, ending with where the rule was set ("This offering", "Service", "Department", "Institution"); Status "Required" or "Overridable"; DropdownMenu Edit / Delete
- **rule**: a rule set higher up (service, department, institution) can be changed only where it was set. EmptyState: "No audience rules. Anyone who can reach this service can book"

### Check a student

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Check a student" Sheet over this one

### Add audience rule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the rule form with no kind chosen

### How many students qualify for this offering now?

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the rule form with "Usage Limit" chosen (State "Add limit")
- **ui-next**: Card | one line and a Button variant="outline", size="sm"
- **action**: counts the students who pass every rule now and shows the number here. The result is OPEN QUESTIONS 6

### Attach topics

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Attach topics" DialogWindow

### Name

- **ui-next**: Table | Name, Category, Button variant="outline", size="sm" "Remove"
- **action**: Remove takes the topic off this service right away; the topic itself stays. Worked: toast variant="success" "(Topic) removed" with an "Undo". Failed: toast variant="destructive" "Couldn't remove (topic). Try again."
- **state**: none: EmptyState "No topics on this service yet"
- **phone**: cards below 1024px, with Remove at the top right

### Responses

- **ui-next**: SegmentedTabs | "Responses", "Summary"
- **ui-next**: Toolbar | SearchField "Student ID or name"; Button "Meeting dates" that opens a Popover with two DateFields, From and To; SelectField "Advisor"; SegmentedTabs All / Submitted / Drafts
- **action**: each one filters both the responses and the summary; nothing is saved
- **rule**: no visible labels on the search field and the "Advisor" filter, on purpose. All / Submitted / Drafts is there only on Responses
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged
- **phone**: right of the search button, an IconButton "Filters" (variant="outline", filter icon). The rest goes into a Sheet (from the bottom of the screen) with title "Filters", each under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Download CSV

- **ui-next**: Button | variant="outline", size="sm", download icon
- **action**: downloads the filtered responses as a CSV file. Failed: toast variant="destructive" "Couldn't download the responses. Try again."
- **rule**: disabled when there is nothing to download

### Student

- **ui-next**: Table, SortHeader | Student (name, ID), Met, Advisor, Saved, then one column per question. Met and Saved can be sorted; newest meeting first
- **rule**: wider than the panel: the table scrolls sideways, the page doesn't
- **phone**: below 1024px each response is a card with one label and value per question

### Rows per page

- **ui-next**: TablePaginationControl

### Drafts are counted once the student submits them.

- **state**: "Summary"
- **ui-next**: none | needs a new component: answer summary — the question (as="h3"), how many answered, then one Progress bar per option with its count and share; a text question shows only how many answered
- **rule**: drafts are not counted until the student submits them; say so above the summary

### No student has answered this service's survey yet

- **state**: nothing yet (State "Responses: none"). ui-next: EmptyState | "No student has answered this service's survey yet"; with filters on: "No responses match these filters"

### Responses

- **ui-next**: SegmentedTabs | "Responses", "Summary"
- **ui-next**: Toolbar | SearchField "Student ID or name"; Button "Meeting dates" that opens a Popover with two DateFields, From and To; SelectField "Completed by"
- **action**: each one filters both the responses and the summary; nothing is saved
- **rule**: no visible labels on the search field and the "Completed by" filter, on purpose
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged
- **phone**: right of the search button, an IconButton "Filters" (variant="outline", filter icon). The rest goes into a Sheet (from the bottom of the screen) with title "Filters", each under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Download CSV

- **ui-next**: Button | variant="outline", size="sm", download icon
- **action**: downloads the filtered responses as a CSV file. Failed: toast variant="destructive" "Couldn't download the responses. Try again."
- **rule**: disabled when there is nothing to download

### Student

- **ui-next**: Table, SortHeader | Student (name, ID), Met, Completed by, Saved, then one column per question. Met and Saved can be sorted; newest meeting first
- **rule**: wider than the panel: the table scrolls sideways, the page doesn't
- **phone**: below 1024px each response is a card with one label and value per question

### Rows per page

- **ui-next**: TablePaginationControl

### Session outcome and next steps

- **state**: "Summary"
- **ui-next**: none | needs a new component: answer summary — the question (as="h3"), how many answered, then one Progress bar per option with its count and share; a text question shows only how many answered

### No outcome form has been filled in for this service yet

- **state**: nothing yet (State "Responses: none"). ui-next: EmptyState | "No outcome form has been filled in for this service yet"; with filters on: "No responses match these filters"

### Add service

- **ui-next**: Sheet | title "Add service". The first three sections of the service form; the rest is set after the service exists
- **action**: "Add service" creates it. Worked: the panel turns into the new service, on the Departments tab, toast variant="success" "(Name) added". Failed: the form stays, toast variant="destructive" "Couldn't add the service. Try again." Pressed with no name: error under Name

### Identity

- **ui-next**: CollapsiblePanel | one per section of the form; open at first, the title is a Text as="h3"
- **ui-next**: TextInput in Field | "Name" (required), "Description"
- **rule**: Name is required. Error under it: "Enter a name." (State "Service: not valid")

### How it works

- **ui-next**: SelectField | label "How students sign up": By appointment only, Drop-in only, By appointment or drop-in. Then CheckboxRow
- **rule**: choosing one with drop-in shows "Drop-in queue size" below and the Drop-in queue section

### Scheduling defaults

- **ui-next**: NumberField in Field | with its unit after the number: Length, Capacity, Buffer before, Buffer after, Slot interval, Drop-in queue size
- **ui-next**: Switch, NumberField and SelectField | "Minimum notice" and "How far ahead": the switch turns the limit on; when off, the number and unit are replaced by "No minimum" / "No limit"
- **rule**: whole numbers. Length and Capacity 1 or more, the rest 0 or more. Error for each: "Enter a whole number of minutes, 1 or more." with its own unit and lowest number. Slot interval may be blank (placeholder "Same as length")
- **ui-next**: none | needs a new component: inherited setting — label, value, a grey Badge saying where the value comes from ("Institution default", "Built in", "From the service"), and a Button variant="outline", size="sm" "Change"
- **action**: "Change" swaps the value for the field itself, filled with that value, and shows the blue Badge "Set for this service". The link "Use the institution default (value)" puts the inherited value back. Both are saved with the form's Save
- **phone**: fields go one under another; the number, unit and words after them wrap

### Add limit

- RULE FORM, over the service panel. The same form as on the Eligibility page
- **ui-next**: Sheet | title "Add limit" or "Add audience rule"
- **ui-next**: SelectField "Applies to" (this offering, the service, the department, the institution); SelectField "Kind", required; RadioGroupField "Override"; then the fields of the chosen kind
- **rule**: with no kind chosen the fields are replaced by EmptyState "Choose a kind of rule first", and "Add rule" shows the error "Choose a kind." under Kind
- **rule**: "Within the last" and "Within the next" are there only for a rolling window ("next" only for appointments); "Per" only for the booked day or week. "Limit on" and "Most allowed" are required: "Choose what to limit.", "Enter a whole number, 1 or more."
- **action**: worked: the panel closes, the rule is in the list, toast variant="success" "Rule added". Failed: toast variant="destructive" "Couldn't add the rule. Try again."

### Advanced: edit as JSON

- **ui-next**: CollapsiblePanel | "Advanced: edit as JSON", closed
- **rule**: shows the same settings as raw JSON in a TextArea; not valid JSON: "This isn't valid JSON."

### Check a student

- **ui-next**: Sheet | title "Check a student"
- **ui-next**: SelectField | label "Student", searches by name or ID
- **action**: choosing a student lists each rule and whether the student passes it. The result is OPEN QUESTIONS 6

### Attach topics

- **ui-next**: DialogWindow | title "Attach topics", one Button "Done"
- **ui-next**: SearchField "Search topics"; Table: Name, Category, Button variant="tint", size="sm" "Attach"
- **action**: Attach adds the topic to this service right away; the button turns into the words "Attached". Failed: toast variant="destructive" "Couldn't attach (topic). Try again."
- **rule**: topics already on the service show "Attached" instead of the button. Nothing found: EmptyState "No topics match your search"

### Add topic

- **ui-next**: Sheet | title "Add topic"; TextInput "Name", required: "Enter a name."
- **rule**: a topic added here always has the category Text; course topics come from elsewhere. It can't be renamed later
- **action**: worked: the panel closes, the topic is in the list, toast variant="success" "(Name) added". Failed: toast variant="destructive" "Couldn't add the topic. Try again."

### Add form

- **ui-next**: Sheet | title "Add form" or "Rename form"; TextInput "Name", required: "Enter a name."; SelectField "Purpose"
- **rule**: Purpose is there only when adding; it can't be changed later. Its help text follows the choice
- **action**: Add: the question editor opens for the new form, empty (State "Questions: none yet"), toast variant="success" "(Name) added". Rename: the panel closes, toast "Form renamed". Failed: toast variant="destructive" "Couldn't save the form. Try again."

### Deactivate Career Counseling?

- **ui-next**: ConfirmDialog | "Deactivate (name)?", "Cancel", "Deactivate" variant="danger". One dialog for services, topics and forms
- **rule**: the sentence for a service: "Students can't schedule it while it's inactive. You can activate it again at any time."; for a topic: "Students can't pick it while it's inactive. N services use it."; for a form: "It can't be attached to a service while it's inactive. N services use it." The wording and what happens to booked appointments: OPEN QUESTIONS 3
- **action**: worked: the row leaves the Active list, toast variant="success" "(Name) deactivated". Failed: toast variant="destructive" "Couldn't deactivate (name). Try again."

### Remove Counseling from Career Counseling?

- **ui-next**: ConfirmDialog | "Remove (department) from (service)?"
- **action**: worked: the department leaves the list, toast variant="success" "(Department) removed". Failed: toast variant="destructive" "Couldn't remove (department). Try again."

### Unsaved changes

- **ui-next**: DialogWindow | "Unsaved changes" with three buttons
- **state**: closing the service panel, a department form or the question editor with unsaved changes
- **action**: "Keep editing" (outline) goes back; "Discard" (outline) closes without saving; "Save changes" (primary) saves, then closes; when the save fails the panel stays open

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
