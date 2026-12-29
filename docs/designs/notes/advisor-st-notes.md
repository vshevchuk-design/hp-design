# Student: Notes and action items · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-notes.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: notes & action items | Student › Notes & Action Items | Advisor > Student Lookup |
| Student: reassign action item | Student › Notes & Action Items › Reassign action item | Advisor > Student Lookup |
| Student: resolve action item | Student › Notes & Action Items › Close action item | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=default)
- [Action items and notes](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=filtered)
- [Row opened](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=expanded)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=many)
- [Add note](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-note)
- [Add note, topics and file](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-note-filled)
- [Add note, AI assist](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-note-ai)
- [Add note, errors](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-note-errors)
- [Add note, draft kept](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-note-draft)
- [Edit note](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=edit-note)
- [Delete note](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=delete-note)
- [Older note](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=older-note)
- [Action item](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=item)
- [Action item, view only](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=item-view)
- [Action item, outreach](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=item-outreach)
- [Action item, closed](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=item-closed)
- [Editing a comment](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=edit-comment)
- [Close](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=close)
- [Close, errors](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=close-errors)
- [Reassign](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=reassign)
- [Reopen](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=reopen)
- [Delete action item](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=delete-item)
- [Delete a comment](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=delete-comment)
- [Stop outreach](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=stop)
- [New action item](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-item)
- [New action item, type chosen](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-item-type)
- [New action item, errors](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-item-errors)
- [New action item, draft kept](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-item-draft)
- [New action item, already open](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=add-item-duplicate)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=loading)
- [Nothing on file](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=error-saving)
- [Download failed](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=error-download)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-notes.html#state=not-found)

## Page

Student record, Notes and Action Items (the live tab is called "History")

## For

advisors and other staff who want to know what was already said and agreed with this student

## Purpose

One list of everything written about the student: notes, action items, past appointments and older notes from the system before; and the place to add a note or an action item.

## Looks like

the current live tab with the same columns, filters and actions. Changed on purpose:
- Type says only what the row is. Live it mixes the kind with the result ("Completed", "Cancellation", "Action Item", "Note", "Legacy"); here the result is a Badge in Details.
- The start of the text is under the subject, so most rows need no opening. The arrow still opens the full text in place.
- No filter chip chosen shows everything. Live all four start chosen, and seeing only notes takes three clicks.
- An action item opens in a Sheet over the list, exactly as on the Action Items page (live it leaves the student's record). Close and Reassign are DialogWindows there, not pages of their own.
- An older note can also be opened with View; live it only opens in the row.
The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/notes?noteTypes=["action-item","note"] (seen on the live page; which names the other two have: "legacy-note" was seen, appointments were not). Also q, sort, page, size, and item=&lt;id> while an action item's Sheet is open. The addresses /notes/action-items/&lt;id>/reassign and /resolve open this page with that window; the open action items count in the header should link here with only Action items chosen.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Data

/arm/api/graphql (the only data call seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1):
- The rows for the chosen types, search, order and page, with the total: kind, date, department, subject, created by, text, and per kind what ITEMS lists, with the user's rights on each row.
- Departments, categories and topics for the note form; action item types, department members and outcomes for the action item windows.

## Actions

filter by type; search; sort; page; open a row's text; open a note, an action item, an appointment, an older note; add, comment on, edit, download, delete a note; comment on, close, reassign, reopen, delete an action item, stop its outreach; create an action item; edit or delete an appointment. Nothing saves by itself.

## Items 

(one row each)
- Note: subject, start of the text; Details = category, under it "Visible to student" (eye) or "Staff only" (crossed eye). Opened: the full text, topics, files. View goes to the note's page. Menu: Comment, Download PDF, Edit, Delete.
- Action item: its type, the newest comment; Details = Badge "Open" (blue) with "Due &lt;date>", or tone="danger" "&lt;n> days overdue" with the due date, or tone="success" "Closed" with the outcome. Opened: its comments. View opens the Sheet. Menu: Comment, Close, Reassign, Delete; closed: Reopen, Delete.
- Appointment: its type, the start of the summary or the student's reason; Details = Badge "Completed" (success), "No show" (danger) or "Cancelled" (neutral) with the cancellation reason, or whether the student sees the summary. Opened: reason, summary, topics. View goes to the appointment. Menu: Edit, Delete.
- Older note: subject, start of the text; Details = category and subcategory. No department ("Not set") and no menu: it cannot be changed. Opened or View: status, contact type, and its entries, each with author, date and text.
- Rights: a menu line appears only when the user has the right for that row. The sample user may not close, reassign or delete another department's action item, or edit another person's note.

## Open questions

1. Which GraphQL queries fill the list and the forms, and can one query sort and page across all four kinds.
2. What Search looks in. Here: subject, text, person and department.
3. Date of an appointment. The live list shows the day its record was created (a September meeting stood under December). Here it is the day of the meeting. Which one is right?
4. Are upcoming appointments in this list? None was seen; here only past ones are, and upcoming ones stay on Appointments.
5. Delete on an appointment row: does it delete the appointment itself or only its summary? The live window was not opened; here it is the appointment's own Delete.
6. Is a note template from Settings, Note categories put into the form when the category is chosen, and what happens to text that is already there?
7. AI assist: how the live answer gets into the note, how long the conversation is kept, and what the transcript holds. The five ready requests are written for messages, not for notes: should notes have their own? The panel was opened but nothing was asked, so the answer and "Put in the note" are assumed.
8. Does a note form that was closed keep its text? Here both Add and Edit do, so a click outside loses nothing.
9. Action items: the open questions of the Action Items page apply here too. Close, Reassign and New were seen on this tab; Reopen, Delete, outreach and the duplicate answer were not.
10. Status of an older note: the live page shows a raw code ("OP"). What are the codes, and what words should stand here? "Closed" is assumed.
11. Name of the tab: "Notes and Action Items" here, "History" live. The live name can be changed per institution, it seems. Not checked.

## States

see the dark bar. "Error saving" shows the failure Alert every window here uses.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Back to Student Lookup

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Student Lookup"; it sits in the TopBar, before the title
- **action**: a link back to the search results the advisor came from, with the same filters; opened from a direct link it goes to the empty search

### ID/Email

- **ui-next**: SelectField | what to search by: ID/Email (default), Name, Phone
- **ui-next**: SearchField | placeholder follows the choice: "ID or email address", "First or last name", "Phone number"
- **ui-next**: Button | variant="outline", "Search"
- **action**: Search or Enter: opens Student Lookup with this search; exactly one student found: opens that student. OPEN QUESTION: does the live page do the same with one match
- **rule**: neither field has a visible label, on purpose; both keep an accessible one. Empty: nothing happens, focus stays in the field
- **phone**: below 1024px only an IconButton with the search icon is left; it opens the same fields in a DialogWindow

### Student

- **ui-next**: DetailHeader | Avatar with initials or photo, the student's name as="h2", pronouns, ID; facts under it; Career, Send message and Actions on the right
- **data**: the student record of the ID and career in the address (/student-lookup/search/&lt;ID>/&lt;career>/&lt;tab>)
- **state**: "Loading record": grey lines in the same shape (SkeletonLine), the tabs stay; "Student not found": the header and the tabs are not shown
- **phone**: below 1024px Send message is only in Actions. Below 768px: avatar, name and Actions on one row, then one summary line ("Junior · GPA 2.746 · 60 units") that opens the career and all facts

### ID

- **ui-next**: Badge | tone="warning", size="sm", warning icon, "1 hold" / "&lt;n> holds"
- **data**: how many negative service indicators the student has
- **action**: a link to Overview, where they are listed first
- **rule**: hidden when there are none

### ID

- **ui-next**: IconButton | variant="ghost", size="sm", copy icon, aria-label "Copy student ID"
- **action**: copies the ID; toast "Student ID copied"

### Career

- **ui-next**: SelectField | the student's careers, no visible label (the value names it), accessible label "Career"
- **action**: loads the header, Overview and Academics for that career; kept in the address, so every tab opens with it
- **rule**: with one career it is plain text, not a select

### Send message

- **ui-next**: Button | variant="outline", chat icon
- **action**: opens the new message form over the page (drawn on the Messages tab)

### Actions

- **ui-next**: DropdownMenu | trigger Button variant="outline" "Actions" with a chevron
- **action**: Send message, Add note and New action item open their forms over the page (drawn on the Messages and Notes tabs). Add appointment opens the booking page with this student chosen. Add to student list opens the DialogWindow below
- **action**: "Act as student" links open that student page in a new tab, signed in as the student
- **rule**: an action the advisor has no permission for is not shown; no "Act as student" links, no group heading

### Term

- **ui-next**: LabelValue | six in a row: Term, Level, Cumulative GPA, Total units, In progress, Open action items
- **data**: the student's latest started term in the chosen career; future terms are left out, a graduate keeps the final term. Open action items count all careers
- **rule**: a fact with no value shows "Not set"; the live page leaves the place empty
- **phone**: one per line, label left, value right, only when opened

### Where these numbers come from

- **ui-next**: InfoButton | Popover with "Where these numbers come from"

### Open action items

- **action**: the number is a link to the open action items on the Notes and Action Items tab

### Find a student

- **ui-next**: DialogWindow | "Find a student", only below 1024px

### Add to student list

- **ui-next**: DialogWindow | "Add to student list", the student's name and ID under the title
- **action**: X, Cancel, Esc or a click outside closes it and drops the entries
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Existing list

- **ui-next**: SegmentedTabs | "Existing list" (default), "New list"

### Couldn't add the student.

- **ui-next**: Alert | tone="danger", title "Couldn't add the student.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Student list

- **ui-next**: Field + SelectField | label "Student list", required, with search inside the list
- **data**: lists the advisor may change; the ones the student is already on are left out
- **rule**: empty: "Choose a list."

### Name

- **ui-next**: Field + TextInput | "Name" and "Description", both required
- **rule**: empty: "Enter a name." / "Enter a description."

### Owner

- **ui-next**: Field + SelectField | "Owner", the signed-in advisor by default; the live field has no label

### Visibility

- **ui-next**: Field + SelectField | "Visibility", required: Public, Private, Department
- **rule**: empty: "Choose who can see the list."

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Add to list", or "Create list and add" for a new one
- **action**: checks the fields, then adds the student (and creates the list first). Worked: closes, toast variant="success" "Added to &lt;list>", and the list shows on Overview. Failed: stays open with the Alert
- **rule**: always active; the live page keeps Add disabled without saying what is missing

### Overview

- **ui-next**: Tabs | the pages of Student record; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Notes

- **ui-next**: Toolbar | four type filters on the left; search and Add on the right of the same row
- **phone**: two rows: the filters in one line that scrolls sideways, then the search with Add at its right

### Notes

- **ui-next**: ChipSelect | several choices: "Notes", "Action items", "Appointments", "Older notes"; accessible group name "Show"
- **action**: shows only the chosen kinds, page 1, kept in the address. None chosen: everything
- **rule**: "Older notes" is there only when the institution brought notes over from an earlier system (assumed)

### Search notes and action items

- **ui-next**: SearchField | placeholder "Search"
- **rule**: no visible label on purpose; a screen-reader label "Search notes and action items". Starts at 2 characters, 300 ms after typing stops

### Add

- **ui-next**: DropdownMenu | trigger Button variant="primary", size="base", plus icon and chevron, "Add"; the only primary button on the page: "Note", "Action item"
- **action**: opens the form below; the header's Actions menu opens the same two forms
- **rule**: a kind the user may not create is left out; with one kind left the button opens it directly

### Loading notes and action items

- **state**: "Loading" (filters, search or page changed) and "Loading record" (the page is opened)
- **ui-next**: SkeletonLine | grey lines in the shape of the rows, no spinner

### Couldn't load notes and action items

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load notes and action items", message "Nothing has changed. Check your connection and try again.", onRetry: loads the list again

### Student not found

- **state**: "Student not found"
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or search again."; here with a link instead of Try again

### Notes and action items

- **ui-next**: Card
- **ui-next**: Table | columns: an arrow (screen-reader heading "Show text"), Subject, Type, Date, Department, Created by, Details, and a last one with the screen-reader heading "Actions"
- **rule**: between 1024 and 1199px there is no Department column; the department stands under Created by
- **ui-next**: SortHeader | Subject, Type, Date (default, newest first), Department, Created by; the header text stays grey, only the arrow of the sorted column is darker
- **ui-next**: IconButton | variant="ghost", size="sm", chevron, aria-label "Show text of &lt;subject>", aria-expanded
- **action**: opens the full text under the row; several rows can be open
- **ui-next**: Badge | appearance="tint", size="sm"; tones in ITEMS
- **ui-next**: AnchorButton (note, appointment) or Button (action item, older note) | variant="tint", size="sm", "View", accessible name "View &lt;subject>, &lt;date>"
- **ui-next**: IconButton + DropdownMenu | variant="ghost", size="sm", more icon, aria-label "Actions for &lt;subject>, &lt;date>"; lines in ITEMS, Delete red after a separator
- **action**: Comment opens the note's page or the action item's Sheet with the cursor in the comment field. Download PDF: toast "Note downloaded"; failed: toast variant="destructive" "Couldn't download the note. Try again." Edit (note) opens the note form. Edit and Delete of an appointment go to the appointment's page with that window open (drawn on st-appointment). The others open their window
- **ui-next**: EmptyState | "No notes or action items yet"; with a filter or search "Nothing matches your search and filters"
- **phone**: below 1024px every row is a card without the arrow: subject and two lines of the text (the full text is behind View), then Type, Date, Department, Created by and Details. Tablet: side by side, label above value, View and the menu top right. Phone: label and value lines, View full width at the bottom with the menu next to it

### Add note

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 164" and page buttons on the right. The live page starts at 10
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, on two lines

### Add note

- **ui-next**: DialogWindow | the note form, 640px, title Text as="h2" "Add note" or "Edit note"; the title and the buttons stay in place, the fields between them scroll
- **ui-next**: IconButton | variant="ghost", size="sm": "Fill the screen" (Fill the screen / Leave full screen) and "Close"
- **action**: X, Cancel, Esc or a click outside closes it. Add note keeps what was typed until the page is left; the next opening brings it back with InlineAlert tone="status" "Draft from before." and a link button "Start over". Edit note keeps them too, per note: "Changes from before, not saved yet." with "Discard changes", which puts the saved note back
- **phone**: covers the screen minus 16px on each side

### Draft from before.

- **ui-next**: InlineAlert | tone="status"
- **state**: a draft was kept

### Couldn't save the note.

- **ui-next**: Alert | tone="danger", title "Couldn't save the note", detail "Your text is still here. Try again."
- **state**: "Error saving"

### Subject

- **ui-next**: Field + TextInput | "Subject", required, up to 50 characters, counter "0/50" on the right of the label
- **rule**: empty: "Enter a subject."

### Topics

- **ui-next**: Field + SelectField | "Department" and "Category", both required, side by side
- **data**: departments this user may write notes in; the active categories of the chosen department (Settings, Note categories)
- **rule**: with one department it is already chosen. Category waits for the department ("Choose a department first") and is emptied when the department changes. Empty: "Choose a department." / "Choose a category."
- **phone**: one under another

### Topics

- **ui-next**: CheckboxGroup | "Topics": the topics of the chosen category
- **rule**: shown only when the category has topics; at least one is required: "Choose at least one topic." The group draws the red * itself (CheckboxGroup has no required mark)

### Note

- **ui-next**: none | needs a new component: rich text editor (undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email link), the same as in messages; Button variant="tint", size="sm" "AI assist" at the end of its bar
- **rule**: required: "Write the note." If the category has a note template, it fills the empty editor (OPEN QUESTIONS)
- **action**: AI assist opens and closes the writing panel

### Visible to student

- **ui-next**: CheckboxRow | "Visible to student", off for a new note, hint "The student can read this note and its files on their History page."

### Attachments

- **ui-next**: none | needs a new component: file drop area with a button for the file picker; under it the chosen files as hp-design Attachment with a remove button
- **rule**: bmp, doc, docx, jpeg, jpg, ogg, pdf, png, tif, tiff or zip, up to 6 MB each. Wrong type: "&lt;file> can't be added. Choose one of the types below." Too large: "&lt;file> is larger than 6 MB." The other files stay
- **action**: files are uploaded with the note, on Save
- **phone**: the drop text is hidden, only the button is left

### AI writing assist

- **ui-next**: none | needs a new component: AI writing panel, the same as in messages. On the live page its width can be dragged; here it is fixed at 360px. Title, "Download transcript", "Start over", "Close"; the conversation; five ready requests as action chips; a TextArea "Ask AI to write or improve the note"; SelectField "Tone" and "Length"; IconButton "Ask AI"
- **state**: "Add note, AI assist"
- **action**: Ask AI sends the request with the tone and length and shows the answer; "Put in the note" adds it to the editor, where it can be changed. Nothing is saved until Save note. Start over empties the conversation
- **rule**: Ask AI with an empty field does nothing, focus stays in it. Download transcript is disabled until there is an answer. Failed: InlineAlert tone="error" "Couldn't get an answer. Try again."
- **phone**: below 1024px the panel takes the place of the fields; "Close" brings them back

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Save note"
- **action**: checks every field, shows the errors and moves to the first one. Then saves the note and its files; while saving disabled, "Saving…". Add worked: closes, toast variant="success" "Note added", the note is first in the list. Edit worked: closes, toast "Note saved"
- **rule**: always active; the live form keeps Save grey without saying what is missing

### Close panel

- **ui-next**: Sheet | one action item, 560px wide; the same Sheet as on the Action Items page (advisor/ai-items.html), without the student, who is on the page behind it
- **ui-next**: Text | as="h2" the type; Badges Open (blue) or Closed (success), "Visible to student" (warning, eye icon)
- **ui-next**: IconButton | previous and next action item of the list as it is shown, "1 of 4" between them
- **ui-next**: DefinitionList | Assigned to, Due (with time), Outcome (closed only), Department, Created, Escalated (only when it was)
- **ui-next**: Table | "Student outreach", only when the type sends it: step, channel, what happened; Button variant="outline" size="sm" "Stop" while messages are left
- **ui-next**: Text | as="h3" "Comments" + CountBadge, oldest first; Avatar (needs a new component, hp-design Avatar 24px), author, Badges "First comment", "Closing", "Reopened", "Edited", date with time zone; Edit and Delete by the comment's own right
- **ui-next**: Field + TextArea | "Add a comment" with Button variant="outline" size="sm" "Comment". Empty: "Enter a comment." Worked: toast "Comment added". Failed: "Couldn't add the comment. Your text is still here. Try again."
- **ui-next**: Toolbar | footer: Button variant="primary" "Close action item", variant="outline" "Reassign", ghost red "Delete"; closed: "Reopen" and "Delete"
- **rule**: each by its own right; without any the footer is hidden and a line says "You can comment on this item, but not close, reassign or delete it."
- **phone**: full screen; footer buttons share the width

### Older note, read only

- **ui-next**: Sheet | one older note, 560px wide, read only: Text as="h2" the subject, "Older note" under it
- **ui-next**: DefinitionList | Date, Created by, Category, Status, Contact type
- **ui-next**: Text | as="h3" "Entries" + CountBadge: author, date with time zone, HtmlContent with links and lists
- **phone**: full screen

### New action item

- **ui-next**: DialogWindow | "New action item", 640px, for this student only: no student field, the name and ID are under the title
- **ui-next**: Field + SelectField | "Type", required, the types this user may create, A to Z. Empty: "Choose a type." For a type of a department: hint "Goes to &lt;department>"
- **ui-next**: Alert | tone="info", the type's description and "Due in &lt;n> days. The exact date shows on the item."; tone="warning" "The student will see this item and your comment on their Records page." for types visible to students
- **ui-next**: Field + SelectField | "Send to", optional: "Default (&lt;advisor role>)" and the student's advisors; only for types that go to an advisor
- **ui-next**: Field + TextArea | "Comment", required. Empty: "Enter a comment."
- **ui-next**: SwitchRow | "Notify student", hint "Send the student an email about this action item.", off; for a type with outreach "Send student outreach", on
- **state**: "New action item, draft kept": InlineAlert tone="status" "Draft from before." with "Start over". "New action item, already open": Alert tone="warning" "Not created. &lt;student> already has an open &lt;type>." with "View it"
- **action**: Create checks the fields, shows the errors and moves to the first one. Worked: the window closes, toast "Action item created", the list and the count in the header are updated and the new item opens in the Sheet. Failed: Alert tone="danger" "Couldn't create the action item." "What you typed is still here. Try again."
- **phone**: 16px from the screen edges, scrolls inside

### Close

- **ui-next**: DialogWindow | "Close action item": RadioGroupField "Outcome", required, "Choose an outcome."; Field + TextArea "Comment", required. Toast "Action item closed"; the open count in the header goes down by one
- **ui-next**: DialogWindow | "Reassign action item": RadioGroupField "Assign to": "Everyone in &lt;department>", "One person" with Field + SelectField "Person" (the department's members, with search), "Choose a person."; "Comment", required. Toast "Action item reassigned"
- **ui-next**: DialogWindow | "Reopen action item": Field + TextArea "Reason", required, "Enter a reason.". Toast "Action item reopened"
- **ui-next**: ConfirmDialog | "Delete action item?" with a required "Reason"; "Delete comment?"; "Stop student outreach?"; toasts "Action item deleted", "Comment deleted", "Student outreach stopped"
- **ui-next**: ConfirmDialog | "Delete note?": "“&lt;subject>” with its comments and files will be deleted." and, for a visible note, "The student will no longer see it."; Button variant="danger" "Delete note"; toast "Note deleted"
- **phone**: all of them 16px from the screen edges
