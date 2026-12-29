# Student: Note details · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-note.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: note detail | Student › Notes & Action Items › the note | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=default)
- [Another person's note](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=view-only)
- [Staff only, no comments](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=private)
- [Long note](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=long)
- [Writing a comment](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=comment)
- [Comment, errors](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=comment-errors)
- [Editing a comment](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=edit-comment)
- [Delete a comment](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=delete-comment)
- [Edit note](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=edit)
- [Edit note, AI assist](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=edit-ai)
- [Edit note, errors](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=edit-errors)
- [Delete note](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=delete)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=error-saving)
- [Download failed](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=error-download)
- [Note not available](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=not-available)
- [Student not found](https://hp-design-brown.vercel.app/designs/advisor-st-note.html#state=not-found)

## Page

Student record, Note details

## For

advisors and other staff who read or continue one note about a student

## Purpose

Shows one note in full, with its files and comments, and lets staff comment on it, edit it, download it or delete it.

## Looks like

the current live page with the same facts and actions. Changed: the subject is the title (live the title is "Note Details" and the subject stands in a box below); the text comes first and the facts stand beside it; whether the student sees the note is said in words, not only with an eye icon; Delete is in the menu, not a red button next to Edit. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/notes/&lt;note ID>/details. The open form is not kept.

## Known before load

the signed-in user, the institution, the student ID, career and note ID from the address.

## Data

/arm/api/graphql (the only data call seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1):
- The note: subject, text, category, topics, department, visible to student, files, created on, author (name, role, email, phone), the student's email and phone, and the user's rights: comment, edit, delete.
- Its comments: author, date and time, text, whether it was edited, the right to edit and to delete each one.
- Departments, categories and topics, when Edit is opened.

## Actions

go back to the list; download the note as PDF; download a file; edit; delete; add, edit and delete a comment; email the author or the student. Nothing saves by itself.

## Items

- Comment: Avatar, author ("You" for the signed-in user), Badge "Edited" when it was changed, date and time with time zone, text with its line breaks; Edit and Delete each by the comment's own right.
- File: name (one line, cut with …), type and size, a download icon.
- Fact with no value: the row is left out, except Topics and phone: "None" and "Not set".

## Open questions

1. Which GraphQL query fills the page.
2. When the note is visible to the student, are its comments visible too? The live page does not say. If they are, the comment field must say so.
3. Who may edit or delete a note: its author only, or the whole department? Here another person's note can only be commented on and downloaded. The sample user on the live page could edit a colleague's note.
4. Files: the live note had none, so where they stand on the page is assumed.
5. Delete note and Delete comment were not opened on the live page; their texts are assumed.
6. The form's own open questions (note template, AI assist) are on the Notes and Action Items page.

## States

see the dark bar. "Error saving" shows the failure Alert of the form; a comment that fails keeps its text.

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

### Back to Notes & Action Items

- **ui-next**: AnchorButton | variant="link", left chevron, "Back to Notes & Action Items"
- **action**: a link back to the list as the user left it: filters, search, order and page

### Loading note

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the note, no spinner

### Couldn't load this note

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this note", message "Nothing has changed. Check your connection and try again.", onRetry: loads the note again

### This note isn't available

- **state**: "Note not available"
- **ui-next**: Text | "This note isn't available", "It may have been deleted, or you may not have access to it."

### Student not found

- **state**: "Student not found"
- **ui-next**: ErrorState | title "Student not found", message "Check the ID, or search again."; here with a link instead of Try again

### Edit

- **ui-next**: Card | the note and its comments

### Edit

- **ui-next**: Text | as="h2" the subject; under it Badge tone="warning", eye icon, "Visible to student", or tone="neutral", crossed eye, "Staff only"; then "&lt;date and time> by &lt;author>"
- **phone**: the buttons go under the title and share the width

### Edit

- **ui-next**: Button | variant="outline", pencil icon, "Edit"
- **action**: opens the note form, filled in
- **rule**: only with the right to edit

### Download PDF

- **ui-next**: Button | variant="outline", download icon, "Download PDF"
- **action**: downloads the note as a PDF; toast "Note downloaded". Failed: toast variant="destructive" "Couldn't download the note. Try again."

### Delete note

- **ui-next**: IconButton + DropdownMenu | variant="outline", more icon, aria-label "More actions": "Delete note", red
- **action**: opens the ConfirmDialog below
- **rule**: only with the right to delete; without it there is no menu

### Attachments

- **ui-next**: HtmlContent | the note's text with its paragraphs, lists and links

### Attachments

- **ui-next**: none | needs a new component: Attachment (in hp-design: file icon, name, type and size, download), max 320px each; heading Text as="h3" "Attachments"
- **action**: downloads the file; toast "File downloaded". Failed: toast variant="destructive" "Couldn't download the file. Try again."
- **rule**: hidden when the note has no files
- **phone**: full width, one under another

### Comments

- **ui-next**: Text | as="h3" "Comments" + CountBadge; the comments, oldest first (ITEMS)

### Add a comment

- **ui-next**: none | needs a new component: Avatar (hp-design), 24px
- **ui-next**: Text | author, date, comment
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Edit comment" and "Delete comment"
- **action**: Edit turns the text into a Field + TextArea "Edit comment" with Cancel and Save; empty: "Enter a comment."; worked: toast "Comment saved"; failed: the error under the field "Couldn't save the comment. Your text is still here. Try again." Delete opens the ConfirmDialog

### Add a comment

- **ui-next**: Field + TextArea | "Add a comment", always open; Button variant="outline" size="sm" "Comment"
- **rule**: shown with the right to comment. Empty: "Enter a comment."
- **action**: adds the comment at the end; toast "Comment added". Failed: InlineAlert tone="error" "Couldn't add the comment. Your text is still here. Try again."

### Details

- **phone**: below 1024px these cards come after the comments

### Details

- **ui-next**: Card | title Text as="h3" "Details"
- **ui-next**: DefinitionList | Category, Topics, Department
- **rule**: Department is the one the note was written for; the date stands under the title only

### Written by

- **ui-next**: Card | title Text as="h3" "Written by"
- **ui-next**: none | needs a new component: Avatar (hp-design), 32px, initials when there is no photo
- **ui-next**: Text | the name, the role under it
- **ui-next**: DefinitionList | Email (a mail link), Phone

### Student contact

- **ui-next**: Card | title Text as="h3" "Student contact"
- **ui-next**: DefinitionList | Email (a mail link), Phone; the name and ID are in the header of the record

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

### Nothing has changed. Try again.

- **ui-next**: ConfirmDialog | "Delete note?": "“&lt;subject>” with its comments and files will be deleted." and, for a visible note, "The student will no longer see it."; Button variant="danger" "Delete note"
- **action**: worked: goes back to the list, toast "Note deleted". Failed: Alert tone="danger" "Couldn't delete the note." "Nothing has changed. Try again."
- **ui-next**: ConfirmDialog | "Delete comment?" with the start of the text; Button variant="danger" "Delete comment"; toast "Comment deleted"
- **phone**: 16px from the screen edges
