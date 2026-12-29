# Student list details · Student Lookup

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sl-list.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student list detail | Student Lookup › Student Lists › the list | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=default)
- [Student details](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=details)
- [Selected](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=selected)
- [View only](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=view-only)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=many)
- [Add student](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=add)
- [Add, several found](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=add-results)
- [Add, none found](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=add-none)
- [Service indicators](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=indicators)
- [Remove students](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=remove)
- [Rules](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=rules)
- [Rules, empty](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=rules-empty)
- [New rule](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=new-rule)
- [New rule, errors](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=rule-errors)
- [Edit rule](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=edit-rule)
- [Rule preview](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=preview)
- [Rule history](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=history)
- [Delete rule](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=delete-rule)
- [Edit list](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=edit)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sl-list.html#state=error-saving)

## Page

Student Lookup, Student list details

## For

advisors working through one group of students

## Purpose

Shows who is on a list, lets the advisor contact or note them together, add and remove students, and set rules that keep the list up to date.

## Looks like

the current live page (same data, actions, rule form), drawn like the HighPoint design pages. All people are invented.
Differences from live: one row per student (live repeats the student on one row for every plan; the other plans are in the row's details); adding a student is a window that always shows who was found; the list's visibility, owner and department are shown under its name.
Student Lookup search keeps one row per plan, as live; the two pages should agree in the end (OPEN QUESTIONS 1).
Dropped on purpose: "Send Appointment Campaign" (old appointments are being retired).

## Seen live

the students table, row details, both menus, the service indicators window (code, name and Release only), the empty Rules tab, the New rule form. NOT SEEN: a list that has rules, the rule preview, history and delete windows, and the results of adding a student. They follow the app's own code and texts.

## URL

/arm/ui/student-lookup/student-lists/&lt;id>/details keeps sorting and page. The live page does not keep the tab.

## Known before load

the signed-in user, the institution, and what this person may do (change the list, send messages, add notes, release service indicators).

## Data

- The list's name, visibility, owner, department, its students and their number: /arm/api/graphql (seen on the live page).
- A student's details (contact, advisors, plans): fetched when the row is opened, /arm/api/graphql.
- Rules, preview and history: /arm/api/graphql, studentListRules (rules, previewRule, ruleExecutionHistory).

## Actions

edit, duplicate, archive, delete the list; download it as CSV; add students; remove students; open a student; message, email, note, action item or scheduling campaign for one or several students; act as a student; see and release service indicators; create, edit, turn on or off, preview, run, delete a rule and see its history.

## Items

- Student row: name, ID, "My advisee" Badge (star) when the signed-in person advises them, "&lt;n> service indicator(s)" Badge when there are any; career; program; the primary plan with its sub-plan under it and "+&lt;n> more plan(s)"; admit term; expected graduation term. A missing value is "–".
- Student details: photo, phone, email, advisors; one block per plan: Career, Program, Plan (Badge "Primary" on the primary one), Sub-plan, Status, Admit term, Expected graduation, Requirement term.
- Rule row: name with its description under it; criteria as a sentence; last run ("Never" if none); on or off; menu.
    Criteria sentence: "&lt;field> is &lt;value>", "&lt;field> is not &lt;value>", "&lt;field> is any of &lt;values>"; conditions in a group joined with "or", groups joined with "and".
- Rule condition: field Career, Program, Plan, Program status or Student group; operator "is" (EQUALS), "is not" (NOT_EQUALS), "is any of" (IN). The value list depends on the field and is searched as you type.

## Open questions

1. Grouping the plans into one row per student changes how the server pages and sorts. Can it return students instead of plan rows?
2. If someone removes a student whom a rule added, does the rule add them back on its next run? The confirmation should say so.
3. How often do the rules run by themselves? The page could say it next to "Last run".
4. Who sees the Rules tab? The app can hide it, but why was not visible. Here it is hidden for people who can't change the list.
5. The preview lists only student IDs live. Can it show names too?
6. What the edit form should do with the description (see Student lists, question 2).
7. Removing students and running a rule happen at once on the live page. Here removing asks first; should "Run now" ask too?
8. The live star on some rows has no label. This mockup reads it as "the signed-in person advises this student". Is that right?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student list

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Student list

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to student lists"
- **action**: a link to student lists

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Search

- **ui-next**: Tabs | the pages of Student Lookup; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### &lt;button class="tab" type="button" role="tab" data-tab=

- **ui-next**: DetailHeader | the list's name Text as="h2", under it the visibility Badge, the owner and the department; the menu button on the right
- **data**: name, visibility, owner, department of this list. An archived list also has a Badge tone="warning" "Archived"
- **phone**: a long name wraps; the menu stays top right

### More actions for this list

- **ui-next**: IconButton | variant="outline", size="base", more icon, aria-label "More actions for this list", with DropdownMenu
- **action**: Edit, Duplicate and Delete open their windows. Archive / Unarchive works at once, toast "Student list archived" / "Student list unarchived". Download CSV downloads the students of the list as a file; failed: toast variant="destructive" "Couldn't download the list. Try again."
- **rule**: Edit and Archive only for people who may change the list; Duplicate not for a Public list when the person may not create public lists; Download CSV disabled while the file is being made

### Students

- **ui-next**: Toolbar | SegmentedTabs on the left, the open tab's own button on the right
- **phone**: stacked, full width

### Students

- **ui-next**: SegmentedTabs | Students and Rules, each with a CountBadge: students on the list, rules
- **rule**: Rules is hidden for people who can't change the list (OPEN QUESTIONS 4); then there are no tabs at all

### Add student

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add student"
- **state**: Students tab
- **rule**: only for people who may change the list
- **action**: opens the "Add student" DialogWindow

### New rule

- **ui-next**: Button | variant="primary", size="base", plus icon, "New rule"
- **state**: Rules tab
- **action**: opens the "New rule" Sheet

### Loading the student list

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load this student list

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this student list", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the list again

### Students

- **ui-next**: Card | the Students tab

### Send message

- **ui-next**: Toolbar | light blue row that covers the column headings, except the "Select all" checkbox, so the rows do not move: Text "&lt;n> selected", Buttons variant="outline" size="sm" "Send message", "Send email", "More" with a chevron (DropdownMenu), Button variant="ghost" size="sm" "Clear"
- **state**: "Selected", at least one student ticked
- **action**: "More" holds Add note, Create action item, Send scheduling campaign and, for people who may change the list, Remove from list. Each action uses all ticked students, also those on other pages
- **phone**: (and tablet) there are no headings to cover: the row sits at the top of the card and stays at the top of the screen while scrolling. Phone: the count is on its own line, the buttons under it

### &lt;!-- rule: hidden while the list is empty, loading or failed. The live pa

- **ui-next**: Table | columns Student, Career, Program, Plan, Admit term, Grad term and a last column with only a screen-reader heading "Actions"
- **ui-next**: SortHeader | every column but the last; Student sorts by last name, then first (live has separate sorts for ID, first name and last name)
- **ui-next**: Checkbox | in the Student column, aria-label "Select &lt;name>"; in the header "Select all students", mixed when some are ticked
- **ui-next**: IconButton | variant="ghost", size="sm", chevron, aria-label "Show details of &lt;name>", aria-expanded; in the header "Show details of all students"
- **action**: opens the student's details under the row; they are fetched the first time, LoadingState label "Loading details" meanwhile
- **ui-next**: Badge | star icon, "My advisee", tone="primary", appearance="tint", size="sm"
- **ui-next**: Badge | warn icon, "&lt;n> service indicator(s)", tone="warning", appearance="tint", size="sm"; a button when the person may release them
- **action**: opens the "Service indicators" DialogWindow of that student
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;name>": a link to the student's Overview; the address carries this list's id, so Back returns here
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "More actions for &lt;name>", with DropdownMenu: Send message, Send email, Add note, Create action item, Send scheduling campaign; "Act as this student": Dashboard, Degree progress, Unofficial transcript, Schedule Builder (staff); Service indicators (live "Release Service Indicators"), only when the student has any; Remove from list
- **rule**: every menu item is shown only when the person may do it; Remove from list only when they may change the list
- **action**: message, email, note and action item open the app's shared windows with the student filled in; the campaign goes to New campaign with the students chosen; the four "Act as" items open the student's own page as that student
- **ui-next**: EmptyState | "No students on this list yet"
- **phone**: from 1024 to 1279px the avatars are hidden to give the plan more room. Below 1024px every row is a card, no sort headers and no "select all". Tablet: name and badges on top, facts side by side with the label above. Phone: label and value on one line each. The checkbox and the chevron stay before the name; View and the menu at the bottom; open details show contact, advisors and plans one under another

### Rules

- **ui-next**: Card | the Rules tab

### New student list

- **ui-next**: Table | columns Rule, Who it adds, Last run, On and a last column with only a screen-reader heading "Actions"
- **ui-next**: Switch | aria-label "&lt;rule> is on"
- **action**: saves at once. Failed: it goes back, toast variant="destructive" "Couldn't change the rule. Try again."
- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "More actions for &lt;rule>", with DropdownMenu: Edit, Preview, Run now, History, Delete
- **action**: Run now runs the rule at once; toast variant="success" "Rule run", description "+&lt;added> added, −&lt;removed> removed (&lt;matched> matched)"; the students and counts refresh. Failed: toast variant="destructive" "Couldn't run the rule. Try again."
- **rule**: Run now is disabled while the rule is off
- **ui-next**: EmptyState | "No rules yet. Add one to keep this list up to date by itself."
- **phone**: below 1024px every rule is a card: name, the switch top right, the menu next to the switch, criteria and last run under them

### New student list

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–8 of 8" and page buttons on the right; Students tab only, the live rules table has no pages
- **rule**: hidden while the list is empty, loading or failed. The live page starts at 10 rows

### Actions

- **ui-next**: DropdownMenu | the menu of one list or row, opened by its IconButton; destructive item red and last, after a Separator

### New student list

- **ui-next**: DialogWindow | title Text as="h2" "New student list" or "Edit student list", Cancel and one primary button at the bottom
- **state**: after "New list" (empty form) or after "Edit" (filled with the list's values)
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### New student list

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Couldn't save the list.

- **ui-next**: Alert | tone="danger", title "Couldn't save the list", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Name

- **ui-next**: Field + TextInput | label "Name", required
- **rule**: empty: "Enter a name." If the name is taken, the server's message appears here, under the field

### Description

- **ui-next**: Field + TextInput | label "Description", optional
- **rule**: only when creating. The live edit form has no description (OPEN QUESTIONS)

### Who can see it

- **ui-next**: RadioGroupField | label "Who can see it", required; Private, Department, Public, each with one line of help
- **rule**: "Public" is offered only to people allowed to create public lists, or when the list is already public. New lists start as Private
- **action**: Department shows the Department field; when editing, Private hides the Owner field

### Cancel

- **ui-next**: Field + SelectField | "Department" (required, only for Department lists) and "Owner" (required), both with search inside the list
- **data**: departments of the institution; owners are found by name or ID as you type, ten at a time. The owner starts as the signed-in person
- **rule**: empty: "Choose a department." / "Choose an owner." When editing, Owner is hidden for Private lists, as live

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the window without saving

### Create list

- **ui-next**: Button | variant="primary"; "Create list" or "Save changes"; disabled while saving
- **action**: checks the fields, shows errors and moves to the first. Then saves. Worked: the window closes, the list refreshes, toast variant="success" "Student list created" / "Student list updated". Failed: the window stays open and shows the Alert

### Duplicate student list

- **ui-next**: DialogWindow | title Text as="h2" "Duplicate student list"
- **state**: after "Duplicate"

### Name of the copy

- **ui-next**: Field + TextInput | label "Name of the copy", required; starts empty
- **rule**: empty: "Enter a name." Taken name: the server's message under the field

### Duplicate list

- **ui-next**: Button | variant="primary"
- **action**: creates the copy; toast variant="success" "Student list duplicated"; the user stays where they were. Failed: toast variant="destructive" "Couldn't duplicate the list. Try again.", the window stays open

### Delete student list?

- **ui-next**: ConfirmDialog | title "Delete student list?", text names the list, Cancel and a danger Button "Delete list"
- **state**: after "Delete"
- **action**: Delete list removes it; toast variant="success" "Student list deleted"; from the list's own page the user goes back to Student lists. Failed: toast variant="destructive" "Couldn't delete the list. Try again.", nothing changes

### Add student

- **ui-next**: DialogWindow | title Text as="h2" "Add student"
- **state**: after "Add student"
- **phone**: fields under each other; the window scrolls inside when it is taller than the screen

### Find by

- **ui-next**: SegmentedTabs | aria-label "Find by": ID or email, Name, Phone
- **action**: changes the fields below and empties them and the results

### Find student

- **ui-next**: Field + TextInput | "Student ID or email" / "First name" and "Last name" / "Phone number"
- **rule**: Name needs at least one of the two; its hint: "Use * after part of a name: Alex* finds Alex, Alexander and Alexis." Nothing typed: "Enter a student ID or email." / "Enter a first or last name." / "Enter a phone number."

### Find student

- **ui-next**: Button | variant="primary", "Find student"; disabled with a spinner while searching. Enter in a field does the same
- **action**: checks the fields, then looks for students in this institution and lists them below. Failed: toast variant="destructive" "Couldn't search. Try again."

### Done

- **ui-next**: none | needs a new component: a short list of people, each with name, ID and one Button; the nearest is a Table without headings
- **ui-next**: EmptyState | "No students found"
- **ui-next**: Button | variant="tint", size="sm", "Add", accessible name "Add &lt;name>"; turns into Text "On the list"
- **action**: adds that student at once; toast variant="success" "&lt;name> added"; the window stays open for the next one. Failed: toast variant="destructive" "Couldn't add the student. Try again."
- **rule**: the live page adds a single match without showing it first; here the person always sees who it is

### Students

- **ui-next**: DialogWindow | the app's shared windows "Send message", "Send email", "Add note", "New action item"
- **action**: sends or saves for every chosen student, closes, toast variant="success" "Message sent" / "Email sent" / "Note added" / "Action item created"; errors as in the shared window
- **rule**: this is only a stand-in with the chosen students filled in. Use the shared window, not these fields; note and action item are designed on the student's Notes page and in Action Items

### Cancel

- **ui-next**: ConfirmDialog | title "Remove &lt;n> student(s) from the list?", text, Cancel and a danger Button "Remove"
- **state**: "Remove students", from the bulk bar or a row's menu
- **action**: removes them; toast variant="success" "&lt;name> removed" or "&lt;n> students removed"; the ticks are cleared. Failed: toast variant="destructive" "Couldn't remove the students. Try again."

### Service indicators

- **ui-next**: DialogWindow | title Text as="h2" "Service indicators", the student's name under it
- **data**: each indicator: code and name; also department, start and end date and term, contact, reason, comments when the server sends them. The one opened live had only a code and a name. Empty ones are left out
- **ui-next**: EmptyState | "No service indicators"

### Close

- **ui-next**: DefinitionList | the facts of one indicator under its name Text as="h3"
- **ui-next**: Button | variant="outline", size="sm", "Release"; only on the ones this person may release
- **action**: opens the ConfirmDialog below

### Release service indicator?

- **ui-next**: ConfirmDialog | title "Release service indicator?", text names the indicator and the student, Cancel and Button "Release"
- **action**: releases it; toast variant="success" "Service indicator released". Failed: toast variant="destructive" "Couldn't release it. Try again."

### New rule

- **ui-next**: Sheet | title Text as="h2" "New rule" or "Edit rule"; Cancel and the primary button stay at the bottom
- **state**: after "New rule" or a rule's Edit
- **action**: X, Cancel, Esc or a click outside closes it and drops the changes
- **phone**: full screen; in each condition the field has its own line, the operator and the value share the next one

### Couldn't save the rule.

- **ui-next**: Alert | tone="danger", title "Couldn't save the rule", detail "Your entries are still here. Try again."
- **state**: "Error saving" on the Rules tab

### Rule name

- **ui-next**: Field + TextInput | label "Rule name", required
- **rule**: empty: "Enter a rule name."

### Description

- **ui-next**: Field + TextArea | label "Description", optional, 2,000 characters, counter "0 / 2,000"

### Rule is on

- **ui-next**: SwitchRow | label "Rule is on", hint "When it is off, it doesn't add or remove anyone."; on for a new rule

### Who to add

- **ui-next**: Text | as="h3" "Who to add", under it "A student is added when every group below is true."

### Add group

- **ui-next**: Card | one per group: "Group &lt;n>" Text as="h4" with "Any of these is true", its conditions with "or" between them; the word "and" between groups
- **ui-next**: SelectField | three per condition, accessible labels "Field", "Is or is not", "Value"; MultiSelectCombobox for the value when the operator is "is any of"
- **rule**: changing the field empties the value; leaving "is any of" keeps only the first value. No value: "Choose at least one value."
- **ui-next**: Button | variant="outline", size="sm": "Add condition" inside a group, "Add group" under the groups; variant="ghost", size="sm" "Remove group"; IconButton x "Remove condition"
- **rule**: there is always one group with one condition: "Remove" is shown only when there are two or more. A new condition starts as Career, is, no value

### Cancel

- **ui-next**: Button | variant="primary", "Create rule" / "Save changes"
- **action**: checks everything, shows the errors and moves to the first. Then saves; toast variant="success" "Rule created" / "Rule saved"; the rules refresh. Failed: the panel stays open with the Alert

### What would change if this rule ran now.

- **ui-next**: DialogWindow | title Text as="h2" "Preview: &lt;rule>", under it "What would change if this rule ran now."
- **state**: after a rule's Preview; LoadingState label "Checking students" while it is counted
- **ui-next**: Stat | Matched, Added by rules, Added by hand
- **ui-next**: PillList | "To add" and "To remove", each with a CountBadge; the students' IDs
- **rule**: an empty group is left out
- **ui-next**: EmptyState | "Nothing would change. The list is up to date."

### Runs of the last 30 days.

- **ui-next**: DialogWindow | title Text as="h2" "History: &lt;rule>", under it "Runs of the last 30 days."
- **state**: after a rule's History
- **ui-next**: Table | Date, Result, Added, Removed, Matched, Run by; newest first; the live window shows ten per page, with a TablePaginationControl
- **ui-next**: Badge | "Done" tone="success", "Failed" tone="danger" with the reason under it
- **ui-next**: EmptyState | "No runs in the last 30 days"
- **phone**: every run is a card, label and value on one line each

### Delete rule?

- **ui-next**: ConfirmDialog | title "Delete rule?", the text names the rule, Cancel and a danger Button "Delete rule"
- **action**: deletes the rule and removes the students it added; toast variant="success" "Rule deleted"; students and counts refresh. Failed: toast variant="destructive" "Couldn't delete the rule. Try again."
