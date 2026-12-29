# Student search · Student Lookup

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sl-search.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student search | Student Lookup › Search | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=default)
- [Students selected](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=selected)
- [Details open](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=details)
- [Find by name](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=find)
- [Filters](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=filters)
- [Filters, more filled in](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=filters-used)
- [Filters, errors](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=filters-errors)
- [Filters kept open](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=pinned)
- [Save filters](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=save-filters)
- [Send message](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=message)
- [Message several](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=message-many)
- [Send email](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=email)
- [Email, none found](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=email-none)
- [Add note](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=note)
- [Add to list](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=list)
- [Add to new list](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=list-new)
- [Create action item](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=action-item)
- [Service indicators](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=indicators)
- [Release indicator](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=release)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=form-errors)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=loading)
- [No filters](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sl-search.html#state=error-saving)

## Page

Student Lookup — Search

## For

advisors and other staff who look after students

## Purpose

Opens one student quickly, or finds a group of students with filters and acts on them (message, email, note, list, action item, campaign).

## Looks like

the current live page (same filters, columns and actions) in our hierarchy: find one student first, then the filtered list. Sample students are invented.

## URL

/arm/ui/student-lookup/search?filters={…}&sorting=[…]. The address keeps the applied filters and the sorting; keep page and rows per page there too. Open windows, ticked rows and open details are not kept.

## Known before load

the signed-in user, the institution chosen in Preferences, the user's default filters (live: Status "Active in program" and Assigned advisors = the user).

## Data 

(seen on the live page)
- Everything on this page comes from /arm/api/graphql: the students, the filter choices, saved filters, the quick search. Which query fills which part was not checked (OPEN QUESTIONS 1).
- "Data as of" is the time the student data was last refreshed from PeopleSoft.

## Actions

find one student and open the record; filter, clear, go back to the default filters; use, save, change or delete saved filters; sort; open details; open a student; act on one student or on all ticked ones; see and release service indicators; download the list; change page and rows per page.

## Items

- Row = one program and plan of a student, so a student with two programs has two rows. Shown: name with the ID under it; a star when the user advises the student; service indicators (only when there are any); career; plan with the sub-plan under it; "Primary" Badge on the primary plan; program; admit term; expected graduation term. Empty values: "–".
- Filter chip = one filled-in filter: "&lt;filter>: &lt;first value>", and "+&lt;n>" when more values are chosen. A comparison reads as words: "Units, Fall 2026: at least 12".
- Service indicator: its name, with the code under it, and Release.
- Actions on one student (row menu): Send message, Send email, Add note, Add to student list, Create action item, Add appointment, Send scheduling campaign; then "Act as this student": Dashboard, Degree progress, Unofficial transcript, Schedule builder. Service indicators is in the menu only when the student has any.
- Actions on ticked students: the same without Add appointment, Act as and Service indicators.

## Left out on purpose

"Send Appointment Campaign" (the first version of appointments is being retired).

## Open questions

1. Which GraphQL queries fill the list, the filter choices, the saved filters and the quick search.
2. The star in the live rows has no label. In Student Lookup v3 the same star is named "You advise this student", so it is drawn here with that meaning. Confirm. With the default filters every row has it: hide it then?
3. Are ticked rows kept when the user goes to another page or changes the filters? Drawn as: kept over pages, dropped when filters change.
4. When a student is ticked twice (two programs), they should get one message. Drawn that way ("3 students"); confirm.
5. Saving, changing and deleting saved filters: the live "Save/Edit Filters" window was not opened, because it was not clear if the button saves by itself. The "Save filters" window here is a proposal.
6. The live filters panel can be pinned to the side or laid out across the top. Both are for seeing filters and results together; here they are one option, "Keep filters open", above the list. Is that enough, and is the choice remembered?
7. What the list shows when every filter is removed (drawn: nothing, with a request to choose a filter).
8. "Expire thread" in Send message: what the user has to fill in after ticking it was not seen. AI assist and what it opens is not designed here.
9. Release of a service indicator: who may do it, and whether it can be undone. The live page releases without asking; a question is added here.
10. The most students one message, email or download can take.
11. Longest action item comment.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Search

- **ui-next**: Tabs | the pages of Student Lookup; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Find one student

- **ui-next**: Toolbar | find one student: SelectField, then SearchField, then Search
- **phone**: two rows: 1) the select (as wide as its value) and the search field, or First name and Last name; no Search button and no info button, the Search key of the keyboard starts it; 2) Filters and the applied filters

### ID or email

- **ui-next**: SelectField | accessible label "Find a student by": ID or email (default), Name, Phone
- **rule**: no visible label on purpose, the choice names itself. Changing it empties the search field and closes the results

### Use * after part of a name: Alex* finds Alex, Alexander and Alexis.

- **ui-next**: SearchField | placeholder "Student ID or email", "Phone number"; for Name two fields side by side, "First name" and "Last name"
- **rule**: the missing label is on purpose (search field); keep a screen-reader label with the same words as the placeholder
- **ui-next**: Popover | the results, under the field: one link per student, name on the left and ID on the right; more than 8 scroll inside
- **action**: a result opens that student's record; the filters below are not touched
- **state**: while searching LoadingState "Searching…"; nobody found: EmptyState "No students match your search"; failed: InlineAlert tone="error" "Couldn't search. Try again."

### Use * after part of a name: Alex* finds Alex, Alexander and Alexis.

- **ui-next**: InfoButton | text "Use * after part of a name: Alex* finds Alex, Alexander and Alexis."
- **state**: only when searching by name

### Search

- **ui-next**: Button | variant="outline", size="base"
- **action**: shows the matching students under the field; Enter does the same. With nothing typed it moves to the field

### Filters

- **ui-next**: Button | variant="outline", size="base", filter icon, "Filters", with a CountBadge of the filled-in filters
- **action**: opens the "Filters" Sheet with the applied values. Nothing changes until Apply
- **state**: hidden while the filters are kept open above the list
- **phone**: moves to the start of the second row, before the applied filters

### Applied filters

- **ui-next**: FilterChip | removable, one per filled-in filter (ITEMS); accessible name of the × "Remove filter &lt;filter>"
- **action**: × removes that filter and loads the list again at once, from page 1
- **ui-next**: Button | variant="link" "Clear all" and "Use my defaults"
- **action**: Clear all removes every filter; Use my defaults puts back the default ones (Status and Assigned advisors). Both load the list again
- **rule**: Clear all is hidden with no filters; Use my defaults is hidden while the defaults are what is applied
- **phone**: one line that scrolls sideways, after the Filters button; Clear all is its last item

### Filters

- **ui-next**: Card | title Text as="h2" "Filters", the same form in three columns, Clear, Use my defaults and Apply at the bottom
- **state**: after "Keep filters open" in the Sheet, from 1024px wide. The same button closes it
- **phone**: not offered below 1024px

### Couldn't load students

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load students", message "Your filters are still here. Check your connection and try again.", onRetry: loads the list again

### Data as of Dec 28, 2026, 4:50 AM PST

- **ui-next**: LabelValue | the number of students found, and the number of programs when it is higher (one student can have several)
- **data**: counts for all pages, not just this one; "–" while loading
- **ui-next**: Text | as="p", small and grey: "Data as of &lt;date>, &lt;time> &lt;time zone>"

### Sort by

- **ui-next**: SelectField | accessible label "Sort by": Last name, First name, Student ID, Career, Program, Plan, Sub-plan, Admit term, Expected graduation
- **action**: sorts the whole list and goes to page 1; kept in the address. The column headers do the same for the columns you can see
- **rule**: no visible label on purpose, the value starts with "Sort:"
- **phone**: moves into the Filters Sheet as its first field, with the label "Sort by" above it and without "Sort:" in the value. It does not count as a filter. Below 1024px it is the only way to sort

### Open all details

- **ui-next**: DropdownMenu | behind an IconButton variant="outline", size="base", aria-label "List options": "Open all details" or "Close all details", "Download CSV"
- **action**: Open all details opens or closes the details of every student on this page. Download CSV gets every row that matches the filters, not just this page. Worked: the browser saves the file, toast "The file is downloading". Failed: toast variant="destructive" "Couldn't download the list. Try again."
- **rule**: disabled while the list is empty or loading

### Loading students

- **state**: "Loading", while the list is being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Select all on this page

- **ui-next**: Toolbar | light blue bar on top of the table: Text "&lt;n> students selected", Button variant="outline" size="sm" "Send message" and "Add to student list", DropdownMenu "More actions" with the rest (ITEMS), Button variant="ghost" size="sm" "Clear selection"
- **state**: when at least one row is ticked
- **rule**: a student ticked on two rows counts once
- **phone**: the count is on its own line, the buttons wrap under it

### Select all on this page

- **ui-next**: CheckboxRow | "Select all on this page"
- **phone**: only below 1024px, above the cards; on desktop the checkbox is in the table header

### Filters

- **ui-next**: Table | columns Student, Career, Plan, Program, Admit term, Expected graduation, and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | every column; the header text stays grey, only the arrow of the sorted column is darker. Student sorts by last name
- **ui-next**: Checkbox | first in each row, accessible name "Select &lt;name>, &lt;plan>"; in the header "Select all on this page", with the mixed state when only some are ticked
- **ui-next**: IconButton | variant="ghost", size="sm", chevron, aria-label "Show details of &lt;name>"
- **action**: opens a row under this one: contact (phone and email; none: "No phone or email"), advisors (none: "No advisors"), and all programs of the student as small cards (career, program, plan, sub-plan, status, requirement term, expected graduation). Only the details of one student on one row; others stay as they are
- **ui-next**: Tooltip | on a small amber star icon after the name, text and accessible name "You advise this student"
- **state**: only when the signed-in user is one of the student's assigned advisors
- **phone**: the same star; the details list the advisors, so the tooltip is not needed on touch
- **ui-next**: Badge | tone="warning", size="sm", warning icon and the number of service indicators, as a button with the accessible name "&lt;n> service indicators of &lt;name>"
- **action**: opens the "Service indicators" DialogWindow
- **ui-next**: Badge | tone="primary", size="sm", "Primary", on the primary plan
- **ui-next**: AnchorButton | variant="tint", size="sm", "Open", accessible name "Open &lt;name>": a link to the student record
- **ui-next**: DropdownMenu | behind an IconButton variant="ghost", size="sm", aria-label "More actions for &lt;name>"; items in ITEMS
- **action**: Add appointment and Send scheduling campaign are links to their pages with the student filled in; Act as this student opens the student's own page in a new tab; the others open a window below
- **ui-next**: EmptyState | filters but no students: "No students match these filters"; no filters: "Choose a filter to see students"
- **phone**: below 1024px every row is a card and the sort headers are gone. Tablet: name on top, the values in columns, label above value. Phone: label and value on one line each; Open full width at the bottom with the menu next to it

### Filters

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–12 of 12" and page buttons on the right. Counts rows (programs), like the live page
- **rule**: hidden while the list is empty, loading or failed. The live page starts at 10 rows
- **phone**: centred, the two parts wrap onto two lines

### Filters

- **ui-next**: Sheet | title Text as="h2" "Filters", IconButton "Keep filters open", IconButton "Close", the form, and Clear, Use my defaults, Apply filters at the bottom
- **action**: X, Esc or a click outside closes it without applying
- **phone**: full screen width

### Keep filters open above the list

- **ui-next**: IconButton | variant="ghost", size="sm", pin icon, aria-label "Keep filters open above the list", pressed when on
- **action**: moves the form above the list and back; what is typed stays

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Sort by

- **ui-next**: Field + SelectField | label "Sort by", the first field; only on a phone, on wider screens it stands above the list
- **action**: sorts at once, "Apply filters" is not needed

### &lt;!-- action: Apply filters checks the form, closes the Sheet, loads the

- **ui-next**: Field + SelectField | label "Saved filters", placeholder "Choose saved filters", with search inside the list
- **action**: choosing one fills in the form below; Apply filters runs it
- **ui-next**: Button | variant="outline", "Save…"
- **action**: opens the "Save filters" DialogWindow

### Clear

- **ui-next**: Accordion | six sections, all open: Student, Assigned staff, Academic information, Terms, Units and GPA, Enrollment and service indicators
- **ui-next**: Field + TextInput / TextArea / NumberField / SelectField / MultiSelectCombobox | every field has its label above. The combobox has search, "Select all" and "&lt;n> selected, Clear"
- **data**: the choices of each list come from the institution's own set-up; long lists load while typing
- **rule**: Student IDs takes one or many, separated by commas, spaces or new lines
- **rule**: Sub-plan is disabled until a plan is chosen; Comparison and Units until the units term is; Lowest and Highest GPA until the GPA term is; Catalog number until the subject is. Changing the earlier field empties the later one
- **rule**: a term, subject or grade comparison works on what stands next to it; a value without a comparison means "Equal to"
- **rule**: checked on Apply. Lowest above highest: "The lowest GPA can't be above the highest." GPA outside the scale: "Enter a GPA from 0 to 4." Units without a number: "Enter the number of units."

### Clear

- **ui-next**: Button | "Clear" variant="ghost": empties the form; "Use my defaults" variant="ghost": puts back the default filters; "Apply filters" variant="primary"
- **action**: Apply filters checks the form, closes the Sheet, loads the list from page 1 and keeps the filters in the address. The first two change only the form

### Save filters

- **ui-next**: DialogWindow | title Text as="h2" "Save filters". A proposal, OPEN QUESTIONS 5
- **state**: after "Save…" in the filters

### Save as

- **ui-next**: RadioGroupField | label "Save as": "New saved filters" or "Replace &lt;name>"
- **state**: only when saved filters are chosen in the form

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name."; already used: "You already have saved filters with this name."

### Delete

- **ui-next**: Button | variant="ghost", "Delete"
- **state**: only when saved filters are chosen
- **action**: opens the ConfirmDialog below

### Cancel

- **ui-next**: Button | variant="outline"

### Save filters

- **ui-next**: Button | variant="primary"
- **action**: saves the filters as they are in the form now, for this user. Worked: the window closes, toast variant="success" "Filters saved". Failed: the red Alert, the name stays

### You can no longer choose these saved filters. The list on the page does not chan

- **ui-next**: ConfirmDialog | title "Delete &lt;name>?", text "You can no longer choose these saved filters. The list on the page does not change.", Cancel and Delete variant="danger"
- **action**: Delete removes them and shows toast variant="success" "Saved filters deleted"

### Send message

- **rule**: in every window Cancel, X, Esc and a click outside close it and drop what was typed; the main button is always active and shows what is missing under the fields. On opening, the first field has the focus
- **phone**: 16px from the screen edges; a window taller than the screen scrolls inside
- **ui-next**: DialogWindow | title Text as="h2" "Send message"

### Couldn't send the message.

- **ui-next**: Alert | tone="danger", title "Couldn't send the message", detail "Your text is still here. Try again."
- **state**: "Error saving"

### Subject

- **ui-next**: Field + SelectField | label "Department", required, starts with the user's own
- **rule**: "Choose a department."

### Subject

- **ui-next**: Field + TextInput | label "Subject", required, up to 50 characters with a counter "0/50"
- **rule**: "Enter a subject."

### Message

- **ui-next**: none | needs a new component: rich text editor (undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email link) with an "AI assist" Button variant="tint"
- **rule**: "Write a message."

### Attach file

- **ui-next**: Button | variant="outline", size="sm", clip icon, "Attach file"
- **action**: opens the computer's file picker; attached files are listed here with a remove button

### Allow replies

- **ui-next**: CheckboxRow | "Allow replies" (on), "Expire thread" (off, OPEN QUESTIONS 8)

### Draft

- **ui-next**: Badge | tone="neutral", "Draft"
- **rule**: the live form keeps an unsent message as a draft; when it saves was not seen
- **ui-next**: Button | variant="primary", "Send message"; while sending disabled, "Sending…"
- **action**: sends to every student listed on top. Worked: closes, toast variant="success" "Message sent"

### Send email

- **ui-next**: DialogWindow | title Text as="h2" "Send email". It does not send: it collects the addresses for the user's own email app

### Email addresses

- **ui-next**: Field + SelectField | label "Separate addresses with": "Semicolon (Outlook)", "Comma (Gmail)"
- **state**: only when there are addresses

### Email addresses

- **ui-next**: Field | label "Email addresses", the addresses as text to read; long lists scroll inside
- **data**: the preferred email address of each student; students without one are counted in the line on top

### No email addresses found

- **ui-next**: EmptyState | "No email addresses found"
- **state**: none of the students has an address; the two buttons are then disabled

### Cancel

- **ui-next**: Button | "Copy addresses" variant="outline": copies them, toast "Addresses copied"; "Open email app" variant="primary": opens a new email in the user's email app with the addresses in Bcc

### Add note

- **ui-next**: DialogWindow | title Text as="h2" "Add note"

### Subject

- **ui-next**: Field + TextInput | label "Subject", required, up to 50 characters with a counter
- **rule**: "Enter a subject."

### Description

- **ui-next**: Field + SelectField | "Department" and "Category", both required, side by side
- **rule**: Category is disabled until a department is chosen ("Choose a department first") and lists only that department's categories. Empty: "Choose a department." / "Choose a category."
- **phone**: stacked

### Description

- **ui-next**: none | the same rich text editor as in Send message
- **rule**: "Write the note."

### Visible to student

- **ui-next**: CheckboxRow | "Visible to student", off

### Attachments

- **ui-next**: none | needs a new component: file drop area with a "choose from your device" button
- **rule**: bmp, doc, docx, jpeg, jpg, ogg, pdf, png, tif, tiff or zip, not larger than 6 MB. Wrong type: "This type of file can't be added." Too large: "This file is larger than 6 MB."

### Cancel

- **ui-next**: Button | variant="primary", "Save note"
- **action**: adds the note to the record of every student listed on top. Worked: closes, toast variant="success" "Note saved"

### Add to student list

- **ui-next**: DialogWindow | title Text as="h2" "Add to student list"

### Existing list

- **ui-next**: SegmentedTabs | "Existing list", "New list"

### Name

- **ui-next**: Field + SelectField | label "Student list", required
- **data**: the lists this user may change
- **rule**: "Choose a list."

### Name

- **ui-next**: Field | "Name" and "Description" TextInput, "Owner" SelectField (starts with the user), "Visibility" SelectField; all required
- **rule**: "Enter a name.", "Enter a description.", "Choose who can see the list." The live choices of Visibility were not read: check them

### Cancel

- **ui-next**: Button | variant="primary", "Add to list" (existing) or "Create list and add" (new)
- **action**: adds the students; ones already on the list are skipped. Worked: closes, toast variant="success" "Added to &lt;list>"

### Create action item

- **ui-next**: DialogWindow | title Text as="h2" "Create action item"

### Comment

- **ui-next**: Field + SelectField | label "Type", required
- **data**: the action item types of the user's departments
- **rule**: "Choose a type."

### Comment

- **ui-next**: Field + TextArea | label "Comment", required
- **rule**: "Enter a comment."

### Notify student

- **ui-next**: SwitchRow | label "Notify student", text "Send the student an email about this action item.", off
- **action**: saves nothing by itself; used when the item is created

### Cancel

- **ui-next**: Button | variant="primary", "Create action item"
- **action**: creates one item per student. Worked: closes, toast variant="success" "Action item created"

### Service indicators

- **ui-next**: DialogWindow | title Text as="h2" "Service indicators"
- **state**: after the amber Badge in a row or "Service indicators" in the row menu

### Close

- **ui-next**: Button | variant="outline", size="sm", "Release", accessible name "Release &lt;indicator>"
- **action**: opens the ConfirmDialog below
- **rule**: only on indicators the user may release

### Cancel

- **ui-next**: ConfirmDialog | title "Release &lt;indicator>?", text "It is removed from &lt;name>'s record in PeopleSoft.", Cancel and Release variant="danger"
- **action**: Release: worked: closes both windows, the Badge in the row counts one less or goes, toast variant="success" "&lt;indicator> released". Failed: toast variant="destructive" "Couldn't release &lt;indicator>. Try again."
