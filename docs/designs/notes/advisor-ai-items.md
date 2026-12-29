# Action items · Action Items

Prototype: https://hp-design-brown.vercel.app/designs/advisor-ai-items.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Action items | Action Items | Advisor > Action Items |
| Action item detail | Action Items › the action item | Advisor > Action Items |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=default)
- [Overdue](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=overdue)
- [Closed](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=closed)
- [Closed, nothing in range](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=closed-empty)
- [Closed, calendar](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=range)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=filters)
- [Filtered](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=filtered)
- [Selected](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=selected)
- [Details](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details)
- [Details, class and outreach](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details-outreach)
- [Details, view only](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details-view)
- [Details, closed](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details-closed)
- [Editing a comment](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=edit-comment)
- [Close](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=close)
- [Close, errors](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=close-errors)
- [Close several](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=close-bulk)
- [Some not closed](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=bulk-failed)
- [Reassign](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=reassign)
- [Reopen](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=reopen)
- [Delete](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=delete)
- [Delete a comment](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=delete-comment)
- [Stop outreach](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=stop)
- [New](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new)
- [New, type chosen](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new-type)
- [New, with outreach](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new-outreach)
- [New, errors](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new-errors)
- [New, draft kept](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new-draft)
- [New, already open](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=new-duplicate)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=loading)
- [Nothing open](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=empty)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=no-results)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=error-loading)
- [Details loading](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details-loading)
- [Details, error](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=details-error)
- [Item not available](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=not-available)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-ai-items.html#state=error-saving)

## Page

Action Items

## For

advisors and other staff who follow up on students

## Purpose

Shows the work waiting for the advisor and their department, what is late first, and lets them comment, close, reassign, reopen, delete and create action items.

## Looks like

rebuilt from the current live page (/action-items/items and /action-items/items/&lt;id>/details). Every action and field of both pages is here. What changed on purpose:
- Details opens in a Sheet over the list, not on a page of its own, so the advisor keeps their place; Previous and Next walk through the list.
- Late items come first (live: newest created first) and say how late they are.
- Nine columns became five. Student ID sits under the student, Department under the type, Created by under Created. Sorting by those four is replaced: search finds IDs, there is a Department filter, the "Created by me" view and the tabs replace Created by and Status.
- Every form keeps its button active and says what is missing; the live forms keep it grey.

## URL

?tab=open|overdue|closed, ?view=department|assigned|created, ?q=, ?type=, ?dept=, ?assignee=, ?from= and ?to= (Closed only), ?sort=, ?page=, ?size=, ?item=&lt;id> while a Sheet is open. The old address /action-items/items/&lt;id>/details opens this page with that item's Sheet. The live page also keeps filters and sorting in its address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

all from /arm/api/graphql (the only data call seen on the live page):
- Items for the chosen tab, view, filters, sort and page, with the total: id, student (id, name), type, department, people it is assigned to (none = the whole department), created by and on, due, overdue, outcome, and four rights: reassign, close, delete, reopen.
- One item (Sheet): the same, plus comments, class, escalation, student outreach, time to complete of its type, the right to comment, the right to open the student's record.
- Types for the New form, with description, visible to students, time to complete, outreach steps, advisor role, and whether they go to a department.
- The student's advisors; members of the item's department; outcomes of a type; all outcomes of the institution (closing several).
- Counts on Open and Overdue: one extra count each, OPEN QUESTIONS 1.

## Actions

switch tab and view; search; filter; choose the date range on Closed; sort; page; open an item, go to the previous or next; open the student's record; comment, edit and delete comments; close one or several; reassign; reopen; delete; stop student outreach; create. Nothing saves by itself.

## Items

- Row: student (Avatar, name, ID); type with department under it; who it is assigned to; created date with "by &lt;name>"; due date with a line under it (DUE below); View and a menu. Closed: Outcome with the due date under it in place of Due; no checkbox.
- DUE: past = Badge tone="danger" "&lt;n> days overdue" ("Overdue since &lt;time>" on the same day); today = Badge tone="warning" "Today, &lt;time>"; later = grey "in &lt;n> days, &lt;time>" (the time of an overdue item is in the Sheet); none = grey "No due date". Closed items show only "Due &lt;date>", grey.
- Assigned to: "You" for the signed-in user; a person with a small Avatar; a whole department with the group icon and the department's name. More than one person: names separated by commas.
- Rights: each of Close, Reassign, Reopen, Delete appears only when the item's own right says so. A row with none of them has no checkbox and no menu, View stays.
- Comment: Avatar, author ("You"), Badges ("First comment" neutral on the one written at creation; "Closing" success; "Reopened" blue; "Edited" neutral), date and time with time zone, text with its line breaks. Edit and Delete each appear only when the comment's own right says so; the live page lets some staff edit comments of others.

## Open questions

1. Counts on the Open and Overdue tabs need two more counts from the server with the same view and filters. The live page shows one count for the current list only.
2. The default order (late first, then soonest due, then no due date by newest) is a design decision; the live page starts with the newest created. Can the server sort like that across pages, with "no due date" last?
3. Closed: the range works on the date the item was created, as on the live page, which is why the field says "Created". A range by closing date would answer "what did we close last week" better. The item has no closing date in the list today. The live page starts at Last 7 days and is often empty; this page starts at Last 30 days.
4. "Send to" appears only when the feature "action item advisor picker" is on and the type does not go to a fixed department; "Due in" only when "show due within" is on. Seen in the app's code, not on screen.
5. Reopen, Reassign, Close, Delete, outreach, class, escalation and results are drawn from the live app's own texts and form code; they were not opened, because this system is shared. What the escalation text looks like is assumed.
6. When is a second item of the same type refused as a duplicate (the type's own rule), and what is the exact message?
7. Reassign: the live form offers only the item's own department and its members. Moving an item to another department is not possible there, so it is not here either.

## States

see the dark bar. "Error saving" shows the failure Alert that every window uses. The toast for a failure outside a window: variant="destructive" with "Couldn't &lt;do it>. Try again."

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Action Items

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New action item

- **ui-next**: Button | variant="primary", size="base", plus icon, "New action item"; the only primary button on the page
- **action**: opens the "New action item" DialogWindow
- **phone**: icon only, aria-label "New action item"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Open

- **ui-next**: Toolbar | two rows. First: SegmentedTabs on the left, search on the right. Second: the filters side by side, the same as on the Analytics pages
- **phone**: two rows at most: the tabs, then the search with a Button "Filters" beside it. The second row goes into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Open

- **ui-next**: SegmentedTabs | "Open" with CountBadge, "Overdue" with a red CountBadge (hidden at 0), "Closed" without a count
- **data**: counts follow the view, search and filters; "–" while loading or when it failed
- **rule**: overdue items are also in Open. Overdue is decided by the server (the item's isOverdue)
- **action**: changes the list, goes back to page 1 and drops the selection; view, search and filters stay

### Search by student

- **ui-next**: SearchField | placeholder "Search name or ID"
- **rule**: no visible label on purpose; a screen-reader label "Search by student". Starts at 2 characters, 300 ms after typing stops
- **action**: the list shows only matching students; X clears. The live page has a "Student ID" select that searches and picks one student

### Filters

- **rule**: the filters have no visible label because their text names what they filter; each has an accessible label ("Type: all"). A filter that is set turns blue and shows its value, or its name and a CountBadge when several are chosen. There are no filter chips
- **action**: every choice applies at once and goes back to page 1

### Choose dates

- **ui-next**: none | needs a new component: DateRangePicker, the same one as on the Analytics pages. Closed tab only, the first filter: a button with a calendar icon and the range, "Nov 29 – Dec 28, 2026" (the date the item was created)
- **ui-next**: Popover | presets on the left ("Last 7 days", "Last 30 days", the default, "Last 90 days", "Last 180 days"), two Calendars, Reset and Apply
- **action**: a day sets the start, the next one the end; nothing changes until Apply. Reset goes back to Last 30 days. Days after today can't be chosen
- **phone**: in the Sheet under the label "Created"; the presets become a row that scrolls sideways, one month at a time

### My departments

- **ui-next**: SelectField | accessible label "Show"; options "My departments" (default; the live page calls it "Department"), "Assigned to me", "Created by me"
- **rule**: the live page offers "Assigned to me" and "Department" only to staff with that access: show only the options the user has, and hide the field when one is left

### Clear filters

- **ui-next**: MultiSelectCombobox | three: "All types", "All departments", "Anyone" (who it is assigned to). Each opens a Popover with a Checkbox per option, and a SearchField on top when there are more than 7
- **rule**: several values in one filter mean any of them; the filters work together

### Clear filters

- **ui-next**: Button | variant="ghost", "Clear filters"; only when a filter is set
- **action**: puts every filter back, also Show and the Created range; the tab and the search stay

### Loading action items

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows, no spinner

### Couldn't load action items

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load action items", message "Nothing has changed. Check your connection and try again.", onRetry: loads the list again

### Action items

- **ui-next**: Card | holds the selection bar and the Table
- **phone**: edge to edge, hairlines between the cards

### Close

- **ui-next**: Toolbar | selection bar, light blue, laid over the header row to the right of its Checkbox, so the rows do not move; stays in view while scrolling: "3 selected", Button variant="outline" size="sm" "Close", Button variant="ghost" size="sm" "Clear selection"
- **state**: while at least one row is selected; it covers the column names, so sorting waits until the selection is cleared. The selection stays when paging; a new tab, view, search or filter drops it
- **action**: Close opens the Close DialogWindow for all of them. Closing is the only action for several items, as on the live page
- **phone**: below 1024px there are no checkboxes and no selection bar, as on the live page's phone list

### Part of the page

- **ui-next**: Table | columns: Checkbox, Student, Action item, Assigned to, Created, Due, and a last one with only a screen-reader heading "Actions". Closed: no Checkbox, and Outcome (due date under it) in place of Due
- **ui-next**: Checkbox | in the header selects every row on this page that the user may close (half-filled when only some are); in a row aria-label "Select &lt;type>, &lt;student>". A row the user may not close has none
- **ui-next**: SortHeader | Student, Action item, Assigned to, Created, Due (default, OPEN QUESTIONS 2); Closed starts with Created, newest first
- **ui-next**: Avatar | initials on a colour picked from the name; decorative
- **ui-next**: Badge | the overdue and today lines, DUE in ITEMS, appearance="tint", size="sm"
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View &lt;type>, &lt;student>"
- **action**: opens the item's Sheet and sets ?item=
- **ui-next**: IconButton + DropdownMenu | variant="ghost", size="sm", more icon, aria-label "Actions for &lt;type>, &lt;student>"; open items: Close, Reassign, Delete (red, after a separator); closed items: Reopen, Delete
- **action**: each opens its own window, see below. Nothing happens straight from the menu
- **ui-next**: EmptyState | Open "Nothing open", Overdue "Nothing overdue", Closed "No closed items created &lt;range>"; with search or filters "No action items match your search and filters". On Closed a Button variant="outline" under it widens the range: "Show the past year", then "Show the year before"
- **phone**: below 1024px a card per row. Tablet: student on top, then Due, Action item, Assigned to and Created side by side, label above value (two by two below 768px). Phone: the same as label and value lines, Due first. View full width at the bottom with the menu next to it (tablet: both in the top right corner of the card)

### &lt;!-- ui-next: Table | "Student outreach", only when the type sends it: a line pe

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 69" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed
- **phone**: centred, on two lines

### Close panel

- **ui-next**: Sheet | one action item, 560px wide; opened by View, by a new item, and by ?item=&lt;id>. Closes on X, Esc or a click outside
- **ui-next**: Text | as="h2" the type; under it Badges: Open (blue), Closed (success), "Visible to student" (warning, eye icon). Overdue is said once, next to the due date
- **ui-next**: IconButton | two, variant="ghost", size="sm", previous and next, aria-label "Previous action item" / "Next action item", with "3 of 69" between them; then the X
- **action**: moves through the list in the order it is shown, without closing the Sheet. An item that was just closed keeps its place until the Sheet is closed. A comment that was typed and not sent stays with its item until the page is left
- **rule**: hidden when the item was opened from an address that is not in the current list
- **ui-next**: Avatar + Text | the student: name (a link to their record, only when the user may open it) and ID
- **ui-next**: DefinitionList | Assigned to (with their staff ID, grey), Due (with time), Department, Created (date, by, staff ID), Outcome (closed only), Escalated (only when it was)
- **ui-next**: DefinitionList | "Class", only for an item that came from a class: Course, Section and class number, Term
- **ui-next**: Table | "Student outreach", only when the type sends it: a line per message with its step, channel and what happened; a summary next to the heading and Button variant="outline" size="sm" "Stop"
- **rule**: Stop shows while messages are left, the item is open and the user may close it. Opens the Stop window
- **ui-next**: Text | as="h3" "Comments" + CountBadge; the comments, oldest first (ITEMS)
- **action**: Edit turns the text into a Field + TextArea "Edit comment" with Cancel and Save; empty: "Enter a comment."; worked: toast "Comment saved". Delete opens the Delete comment window
- **rule**: comments of a closed item cannot be deleted; editing follows the comment's own right
- **ui-next**: Field + TextArea | "Add a comment", always open under the comments; Button variant="outline" size="sm" "Comment"
- **rule**: shown when the user has the right to comment. Empty: "Enter a comment."
- **action**: adds the comment at the end; toast "Comment added". Failed: InlineAlert tone="error" "Couldn't add the comment. Your text is still here. Try again."
- **ui-next**: Toolbar | footer: Button variant="primary" "Close action item", Button variant="outline" "Reassign", and "Delete" on the right (ghost, red text). Closed: "Reopen" (outline) and "Delete"
- **rule**: each by its own right; without any the footer is hidden and a line above the comments says "You can comment on this item, but not close, reassign or delete it."
- **state**: "Details loading": SkeletonLine. "Details, error": ErrorState "Couldn't load this action item" with Try again. "Item not available": Text "This action item isn't available" and "It may have been deleted, or you may not have access to it."
- **phone**: full screen; footer buttons share the width, Delete under them

### New action item

- **ui-next**: DialogWindow | "New action item", 640px; Cancel and Create action item at the bottom
- **ui-next**: Field + SearchField | "Student", required; "Search by name, ID or email", results from 2 characters with name and ID; no match "No students found". The chosen student shows as Avatar, name, ID with "Change". Empty: "Choose a student."
- **rule**: opened from a student's record or a student list, the student is already known. For several students the field is replaced by "For 12 students"; that way in is not part of this page
- **ui-next**: Field + SelectField | "Type", required, the types this user may create, A to Z. Empty: "Choose a type." A type that is gone meanwhile: "This type is no longer available. Choose another."
- **ui-next**: Alert | tone="info", the type's own description; under it "Due in &lt;time>. The exact date shows on the item." (OPEN QUESTIONS 4)
- **state**: only after a type is chosen, and only the parts the type has
- **ui-next**: Field + SelectField | "Send to", optional: "Default (&lt;advisor role>)" and the student's advisors. Disabled until a student is chosen, then loads (OPEN QUESTIONS 4). For a type of a department: hint under Type "Goes to &lt;department>"
- **ui-next**: Alert | tone="warning", "The student will see this item and your comment on their Records page." for types visible to students
- **ui-next**: Field + TextArea | "Comment", required. Empty: "Enter a comment."
- **ui-next**: SwitchRow | "Notify student", hint "Send the student an email about this action item.", off. For a type with outreach instead: "Send student outreach", hint "Send this type's 3 messages by email and text.", on
- **ui-next**: InlineAlert | tone="status", "Draft from before." with a link button "Start over"
- **state**: "New, draft kept": closing the window without creating keeps what was typed; the next opening brings it back. Start over empties the form
- **ui-next**: Alert | tone="warning", "Not created. &lt;student> already has an open &lt;type>." with a link button "View it"
- **state**: "New, already open": the server answered that it is a duplicate; the live page shows this in a results window
- **action**: Create checks every field, shows the errors and moves to the first one. Worked: the window closes, toast "Action item created", the list reloads and the new item opens in the Sheet, so the due date and the assignee can be checked. Failed: Alert tone="danger" "Couldn't create the action item." "What you typed is still here. Try again."
- **phone**: 16px from the screen edges, scrolls inside

### Close

- **ui-next**: DialogWindow | "Close action item" / "Close 3 action items"
- **ui-next**: RadioGroupField | "Outcome", required, the outcomes of the item's type; more than six, and when closing several: Field + SelectField with every outcome of the institution. Empty: "Choose an outcome."
- **ui-next**: Field + TextArea | "Comment", required; several items: hint "Added to every item." Empty: "Enter a comment."
- **action**: closes the item and adds the comment with the Badge "Closing". Toast "Action item closed" / "3 action items closed". From the Sheet, the Sheet stays and shows it closed, with Next still there
- **ui-next**: DialogWindow | "Reassign action item": RadioGroupField "Assign to" with "Everyone in &lt;department>" and "One person"; "One person" adds Field + SelectField "Person", required, the department's members with search. Empty: "Choose a person." Field + TextArea "Comment", required
- **action**: saves the new assignee; toast "Action item reassigned". It leaves the list when the view is "Assigned to me"
- **ui-next**: DialogWindow | "Reopen action item": Field + TextArea "Reason", required, "Enter a reason."; for a type with a time to complete the line "New due date: &lt;time> after reopening."; for a type with outreach a Checkbox "Restart student outreach", hint "Sends the messages again from the first one."
- **action**: opens the item again; the reason is added as a comment with the Badge "Reopened"; toast "Action item reopened"
- **ui-next**: ConfirmDialog | "Delete action item?": "&lt;type> for &lt;student> and its comments will be deleted." Field + TextArea "Reason", required; Button variant="danger" "Delete"
- **action**: removes it from the list and closes the Sheet; toast "Action item deleted"
- **ui-next**: ConfirmDialog | "Delete comment?" with the start of the text; Button variant="danger" "Delete comment"; toast "Comment deleted"
- **ui-next**: ConfirmDialog | "Stop student outreach?": "&lt;student> won't get the messages that are left. Messages already sent stay sent. This can't be undone. If the item is reopened later, outreach can start again from the first message." Button variant="danger" "Stop outreach"; toast "Student outreach stopped"
- **ui-next**: DialogWindow | results after closing several, only when some failed: "2 of 3 action items closed", then the failed ones with student, type and the server's reason; Button "Done". The failed ones stay selected
- **phone**: all of them 16px from the screen edges
