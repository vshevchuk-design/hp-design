# Compliance · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Service purposes | Settings › Compliance › Service purposes | ARM Admin > Scheduling |
| Activity codes | Settings › Compliance › Activity codes | ARM Admin > Scheduling |
| Contact requirements | Settings › Compliance › Contact requirements | ARM Admin > Scheduling |
| Report crosswalk (CCC MIS) | Settings › Compliance › Report mapping | ARM Admin > Scheduling |
| MIS-SS configuration | Settings › Compliance › MIS-SS | ARM Admin > Scheduling |
| Vision-aligned reporting configuration | Settings › Compliance › VAR | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=default)
- [Add activity code](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=add-code)
- [Edit activity code](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=edit-code)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=form-errors)
- [Add purpose](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=add-purpose)
- [Add requirement](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=add-req)
- [By offering](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=add-req-off)
- [Add mapping](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=add-map)
- [Discard changes](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=discard)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=deactivate)
- [Delete mapping](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=delete-map)
- [Unsaved VAR](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=unsaved)
- [MIS-SS saved](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=profile-saved)
- [Many codes](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=many)
- [No search results](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=no-results)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-compliance.html#state=error-saving)

## Page

Settings — Compliance

## For

staff who set up state reporting, mainly at California community colleges (which permission exactly: OPEN QUESTIONS 8)

## Purpose

Keeps the codes, rules and maps that the state report files (CCC MIS SS and VR) are built from. The files themselves are exported in Scheduling Admin, not here.

## Looks like

the current live page (same cards, fields and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/compliance. Card names in the address: #activity-codes, #service-purposes, #contact-requirements, #report-mapping, #mis-ss, #about-var, #var (these names are this mockup's; the live links are buttons). Search and filters aren't kept.

## Known before load

the signed-in user, the institution chosen in Preferences (never from the address), and whether "Compliance reporting" is on in Scheduling Features. While it is off the page isn't in the settings menu.

## Data 

(each card loads and fails on its own; all calls seen on the live page)
- Activity codes: /scheduling/activity-codes/search. Service purposes: /scheduling/service-purposes. Contact requirements: /scheduling/contact-requirements. Report mapping: /scheduling/report-crosswalk, choices from /scheduling/lookups/service-purposes and /scheduling/lookups/outcome-codes.
- MIS-SS: /scheduling/reports/mis-ss/profile. VAR: /scheduling/reports/mis-vr/profile, choices from /scheduling/services and /scheduling/lookups/term.
- Whether this user may open the page: /arm/api/settings/access.

## Actions

search and filter lists; add, edit or deactivate activity codes, service purposes and contact requirements; add, edit or delete mappings; save MIS-SS; add or delete VAR rows and save VAR; read about VAR. No export or report is started here.

## Items

- List row: code or name first, facts, row menu. Long names wrap.
- Panel form: required fields marked, each with its own message in its note; closing with changes asks first.
- Map row in VAR: what is mapped, the state code and its name, "Delete".

## Open questions

1. District-College ID is asked for twice, in MIS-SS and in VAR, and the two can differ (on the live page one is empty). Should it be one shared value?
2. The MIS-SS value maps. The live page shows them only after the first save, so they couldn't be seen.
3. Checks on MIS-SS fields: can it be saved without the ID, and are unknown career codes refused?
4. Longest code and label, and the message for a code that already exists.
5. What deactivating does to past records, reports, and mappings that use the code; and whether an inactive entry can be activated again (none existed on the live page).
6. Should the page remember which parts of "About Vision-Aligned Reporting" are open?
7. Activity codes whose saved colour isn't one of the 12 offered.
8. Which roles can change this page, does anyone see it read-only, and what does its address show while Compliance reporting is off?
9. Can a VAR row be changed, or only deleted and added again, as on the live page?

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

### Compliance

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### On this page

- **ui-next**: none | needs a new component: "On this page" links
- **action**: scrolls to the card; adds its name to the address
- **phone**: hidden

### Loading compliance settings

- **state**: "Loading". Each card loads on its own, so one can be ready before another
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Activity codes

- **ui-next**: Card
- **data**: activity codes, POST or GET /scheduling/activity-codes/search (seen on the live page; method not checked)

### Activity codes

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### Add activity code

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the Sheet for a new entry, empty

### Couldn't load activity codes

- **state**: State "Error loading": this card's list couldn't be fetched. Every card on the page fails on its own like this; the others still work
- **ui-next**: ErrorState | title "Couldn't load" and what the card lists, message "Nothing has changed. Check your connection and try again.", onRetry: fetches this card again

### Active

- **ui-next**: SegmentedTabs | "Active", "Inactive", "All", starting on "Active"; next to it SearchField, placeholder "Search code or label", clear button once something is typed
- **action**: both filter this card's list at once (by code or label, and by status). Nothing is saved or kept in the address
- **rule**: the search has no visible label on purpose; keep a screen-reader label. Search and tabs are hidden while the list has nothing at all
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Code

- **ui-next**: Table | columns Code, Label, Pay, and an unnamed one for the row menu. SortHeader on Code (first, A to Z) and Label
- **data**: a dot in the code's colour, the code, its label, and a green Badge "Billable" or the text "Unpaid"
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for" and the code; opens a DropdownMenu: "Edit", "Deactivate" (red). What an inactive code's menu offers wasn't seen: OPEN QUESTIONS 5
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### Rows per page

- **ui-next**: EmptyState | "No activity codes" when there are none at all (State "Empty"); "No activity codes found" when the search or filter finds nothing (State "No search results")

### Rows per page

- **ui-next**: TablePaginationControl | "Rows per page" on the left (10, 25, 50; starts at 10, the live page starts at 25), range and page buttons on the right
- **rule**: hidden when everything fits on one page of 10
- **phone**: centred, on two lines

### Service purposes

- **ui-next**: Card
- **data**: service purposes, GET /scheduling/service-purposes (seen on the live page)

### Service purposes

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### Add purpose

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the Sheet for a new entry, empty

### Active

- **ui-next**: SegmentedTabs | "Active", "Inactive", "All", starting on "Active"; next to it SearchField, placeholder "Search code or name", clear button once something is typed
- **action**: both filter this card's list at once (by code or name, and by status). Nothing is saved or kept in the address
- **rule**: the search has no visible label on purpose; keep a screen-reader label. Search and tabs are hidden while the list has nothing at all
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Code

- **ui-next**: Table | columns Code, Name, and an unnamed one for the row menu; in code order, no sorting
- **ui-next**: Badge | tone="danger" "Inactive", right after the name, on inactive rows only, whichever tab is open; active rows carry no badge and there is no Status column
- **ui-next**: DropdownMenu | "Edit", "Deactivate" (red)
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### Contact requirements

- **ui-next**: EmptyState | "No service purposes" when there are none at all (State "Empty"); "No service purposes found" when the search or filter finds nothing (State "No search results")

### Contact requirements

- **ui-next**: Card
- **data**: contact requirements, GET /scheduling/contact-requirements (seen on the live page, which had none)

### Contact requirements

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### Add requirement

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the Sheet for a new entry, empty

### Active

- **ui-next**: SegmentedTabs | "Active", "Inactive", "All", starting on "Active"; next to it SearchField, placeholder "Search group, tag or description", clear button once something is typed
- **action**: both filter this card's list at once (by group, tag or description, and by status). Nothing is saved or kept in the address
- **rule**: the search has no visible label on purpose; keep a screen-reader label. Search and tabs are hidden while the list has nothing at all
- **rule**: search looks through every row, whatever the status is: typing in the field moves the status to "All" (deactivated rows carry a red Badge), clearing it brings the earlier status back. Choosing a status while searching narrows the results and stays
- **phone**: the tabs fill the row and an IconButton (variant="outline", 40px, search icon, aria-label = the search field's label, aria-expanded) stands to their right. It opens the SearchField in place of the tabs, on the same row, and puts the cursor in it; the icon turns into an X, which clears the search, closes the field and brings the tabs back. The field stays open while it has text. 768px and up unchanged

### Student group

- **ui-next**: Table | columns Student group, Counts, Measured over, Minimum, and an unnamed one for the row menu
- **data**: Counts is "Service tag:" and the tag, or "Offering:" with the department and offering
- **ui-next**: DropdownMenu | "Edit", "Deactivate" (red); assumed from the other lists, because the live list was empty: OPEN QUESTIONS 5
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### Report mapping

- **ui-next**: EmptyState | "No contact requirements" when there are none at all (State "Empty"); "No contact requirements found" when the search or filter finds nothing (State "No search results")

### Report mapping

- **ui-next**: Card
- **data**: mappings, GET /scheduling/report-crosswalk (seen on the live page)

### Report mapping

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### Add mapping

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the Sheet for a new entry, empty

### Your code

- **ui-next**: Table | columns Your code, Code type, Element, Value, and an unnamed one for the row menu; in element order, no sorting
- **data**: the code with its name; "Purpose" or "Outcome"; the element; the value, or "None" in grey
- **ui-next**: DropdownMenu | "Edit", "Delete" (red)
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### MIS-SS

- **ui-next**: EmptyState | "No mappings" when there are none at all (State "Empty"); "No mappings found" when the search or filter finds nothing (State "No search results")

### MIS-SS

- **ui-next**: Card
- **data**: the MIS-SS profile, GET /scheduling/reports/mis-ss/profile (seen on the live page)

### MIS-SS

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### No District-College ID yet.

- **ui-next**: Alert | tone="warning"
- **state**: while no District-College ID is saved (every state except "MIS-SS saved")

### District-College ID (GI01)

- **ui-next**: TextInput | label "District-College ID (GI01)"
- **rule**: exactly 3 characters; otherwise "Enter the 3-character code." Whether it can be saved empty: OPEN QUESTIONS 3

### Student ID source (SB00)

- **ui-next**: RadioGroupField | label "Student ID source (SB00)", hint "Which PeopleSoft ID identifies the student." Starts on the first choice
- **rule**: "SSN" is disabled until the export supports it

### Noncredit career codes

- **ui-next**: TextInput | label "Noncredit career codes", optional
- **rule**: PeopleSoft academic career codes separated by commas. Whether unknown codes are refused: OPEN QUESTIONS 3

### After you save, you can add the maps from PeopleSoft values to MIS values.

- **state**: until the profile is saved for the first time

### Changes save when you press Save.

- **state**: State "MIS-SS saved". The value maps appear here: course of study (SS02, SS12), matriculation exemptions (SS03 to SS05), assessment (SS07). Not designed: OPEN QUESTIONS 2
- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: Cancel, Save and the Badge appear after a change. Until the profile exists, "Save MIS-SS" is always there, with "Not set up yet." before it
- **action**: "Save MIS-SS" saves only this card. Worked: toast variant="success" "MIS-SS saved" and the value maps appear. Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."
- **action**: "Cancel" puts back the last saved values
- **rule**: leaving the page with unsaved changes in any card asks first: ConfirmDialog "Leave without saving?", "Keep editing" and "Leave"
- **phone**: the buttons share the row's full width
- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### About Vision-Aligned Reporting

- **ui-next**: Card | with an Accordion inside; the first part starts open, the others closed
- **data**: fixed reference text about the state's VR file. Nothing to save
- **action**: opening or closing a part; several can be open at once. Not remembered between visits (OPEN QUESTIONS 6)

### The VR record (28 characters)

- **ui-next**: Table | columns Field, Columns, Format, Meaning
- **phone**: below 1024px each row becomes a card, as in the other tables

### VAR

- **ui-next**: Card
- **data**: the VAR profile, GET /scheduling/reports/mis-vr/profile; choices from the departments, GET /scheduling/services and GET /scheduling/lookups/term (seen on the live page; the departments' call wasn't identified)
- **rule**: everything in this card is one form. Adding or deleting a row changes only the page until "Save VAR"

### VAR

- **ui-next**: InfoButton | after the heading; opens a Popover with a longer explanation. Saves nothing

### District-College ID (GI01)

- **ui-next**: TextInput | label "District-College ID (GI01)"
- **rule**: exactly 3 characters; otherwise "Enter the 3-character code." Without it ARM doesn't create the submission file. The same ID is asked for in MIS-SS: OPEN QUESTIONS 1

### Department

- **ui-next**: Table | columns Department, VR01 program, and an unnamed one for the row menu
- **ui-next**: DropdownMenu | "Delete" (red) only
- **action**: takes the row out of the list on the page; it is deleted when the card is saved, and "Cancel" brings it back, so there is no confirmation
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### Department

- **ui-next**: SelectField | "Department" and "VR01 program", each with a search box at the top of its list
- **rule**: departments already mapped aren't offered again
- **ui-next**: Button | variant="outline", plus icon, "Add program"
- **action**: puts the row at the end of the list and empties both fields; saved with "Save VAR"
- **rule**: disabled until both fields are chosen
- **phone**: the fields and the button stack, full width

### ARM service

- **ui-next**: Table | columns ARM service, VR02 service, and an unnamed one for the row menu ("Delete" only, as in Programs)
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### Term

- **ui-next**: Table | columns Term, Term type, and an unnamed one for the row menu ("Delete" only)
- **phone**: below 1024px (tablet and phone) each row becomes a card: the first column as its title, row menu top right, the other columns as label and value

### No term overrides

- **ui-next**: EmptyState | "No term overrides"

### Changes save when you press Save.

- **ui-next**: Text | as="p", small muted grey text; one quiet line under the Card, outside its border; the Save sentence hides while the Save row is open

### Add activity code

- **ui-next**: Sheet | title "Add activity code", or "Edit" and the code; "Add code" ("Save" when editing) and "Cancel"
- **state**: States "Add activity code", "Form errors" and "Edit activity code"
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Code

- **ui-next**: TextInput | label "Code", required, hint "A short code. Saved in capital letters."
- **rule**: required; error "Enter a code." Turned into capitals while typing. A code that already exists and the longest length: OPEN QUESTIONS 4

### Label

- **ui-next**: TextInput | label "Label", required
- **rule**: required; error "Enter a label."

### Color

- **ui-next**: none | needs a new component: colour picker — one question with 12 round colour swatches, one chosen; behaves like radio buttons, each swatch has a colour name for screen readers
- **rule**: starts on the first colour. A saved colour that isn't one of the 12 (seen on the live page) shows as an extra swatch in front: OPEN QUESTIONS 7

### Billable

- **ui-next**: Checkbox | label "Billable", hint "Hours with this code count toward contracted pay and as billable in the Coverage report."

### Preview

- **ui-next**: none | the calendar block as advisors see it: code and label on the chosen colour; changes while typing. Text is white or dark, whichever reads better on the colour

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"; to the right of it variant="primary", "Add code" or "Save"
- **action**: checks the fields, then saves. Worked: the panel closes, the list updates, toast variant="success" "Activity code added" or "Activity code saved". Something missing: each field shows its error, focus goes to the first. Failed: the panel stays, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." All panels on this page behave the same

### Add service purpose

- **ui-next**: Sheet | title "Add service purpose", or "Edit" and the code; "Add purpose" ("Save" when editing) and "Cancel"
- **state**: State "Add purpose"
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Code

- **ui-next**: TextInput | label "Code", required; error "Enter a code." Turned into capitals while typing

### Name

- **ui-next**: TextInput | label "Name", required; error "Enter a name."

### Cancel

- **action**: as in the activity code panel. Toast "Service purpose added" or "Service purpose saved"

### Add contact requirement

- **ui-next**: Sheet | title "Add contact requirement", or "Edit" and the student group; "Add requirement" ("Save" when editing) and "Cancel"
- **state**: States "Add requirement" and "By offering"
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Student group

- **ui-next**: SelectField | label "Student group", required; error "Choose a student group."
- **data**: PeopleSoft student groups (the call wasn't identified)

### By service tag

- **ui-next**: SegmentedTabs | "By service tag", "By offering"; starts on "By service tag"
- **action**: swaps the fields below. What was chosen under the other one isn't saved

### Service tag

- **ui-next**: SelectField | label "Service tag", required; error "Choose a service tag."

### Department

- **ui-next**: SelectField | label "Department", required; error "Choose a department."

### Offering

- **ui-next**: SelectField | label "Offering", required; error "Choose an offering."
- **rule**: disabled until a department is chosen; changing the department empties it

### Measured over

- **ui-next**: SelectField | label "Measured over"; "Primary term (Fall / Spring)" (chosen at first), "Every term", "Annual"

### Minimum contacts

- **ui-next**: NumberField | label "Minimum contacts", required, starts at 1
- **rule**: a whole number, 1 or more; error "Enter a whole number, 1 or more."

### Description

- **ui-next**: TextInput | label "Description", optional

### Cancel

- **action**: as in the activity code panel. Toast "Contact requirement added" or "Contact requirement saved"

### Add mapping

- **ui-next**: Sheet | title "Add mapping", or "Edit mapping"; "Add mapping" ("Save" when editing) and "Cancel"
- **state**: State "Add mapping"
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Code type

- **ui-next**: SelectField | label "Code type"; "Purpose (kind of service)" (chosen at first), "Outcome (result of the meeting)"
- **action**: changes the next field to "Service purpose" or "Outcome" and empties it

### Service purpose

- **ui-next**: SelectField | label "Service purpose" or "Outcome", required; error "Choose a service purpose." or "Choose an outcome."
- **data**: GET /scheduling/lookups/service-purposes, GET /scheduling/lookups/outcome-codes (seen on the live page)

### State element

- **ui-next**: SelectField | label "State element"; SS06 to SS11, SS06 chosen at first

### Value

- **ui-next**: TextInput | label "Value", optional; the hint changes with the element
- **rule**: SS07 and SS11: a number from 1 to 4, else "Enter a number from 1 to 4." Other elements: one letter, A or C, else "Enter A or C." Empty means the element only records that the contact happened

### Cancel

- **action**: as in the activity code panel. Toast "Mapping added" or "Mapping saved"

### Deactivate?

- **ui-next**: ConfirmDialog | title "Deactivate" and the entry's code or name, danger confirm "Deactivate", cancel "Cancel"
- **state**: State "Deactivate", from the row menus of activity codes, service purposes and contact requirements
- **action**: "Deactivate" acts at once. Worked: the row leaves the "Active" list and shows under "Inactive", toast variant="success" with the code and "deactivated". Failed: nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **rule**: the second sentence depends on the list: activity code "Advisors can't put it on their calendar any more."; service purpose "Departments can't choose it any more."; contact requirement "Advisors no longer see it on their caseload." The effect on past records needs checking: OPEN QUESTIONS 5
- **phone**: 16px from the screen edges

### Delete the mapping?

- **ui-next**: ConfirmDialog | title "Delete the mapping for" and the code, danger confirm "Delete mapping", cancel "Cancel"
- **state**: State "Delete mapping"
- **action**: "Delete mapping" deletes it at once. Worked: the row goes, toast variant="success" "Mapping deleted". Failed: nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", danger confirm "Discard changes", cancel "Keep editing"
- **state**: closing any side panel on this page (Cancel, X, Escape or a click outside) after something in it was changed; a panel with no changes closes at once
- **action**: "Discard changes" closes the panel and saves nothing. "Keep editing" goes back to the panel as it was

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
