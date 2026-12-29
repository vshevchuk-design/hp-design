# Student: Messages · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-messages.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: messages | Student › Messages | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=default)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=filters)
- [Filtered](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=filtered)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=no-results)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=many)
- [No messages](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=empty)
- [Thread](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=thread)
- [Thread, AI assist](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=thread-ai)
- [Closed thread](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=thread-closed)
- [Loading thread](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=thread-loading)
- [Thread not loaded](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=thread-error)
- [Reply not sent](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=reply-error)
- [New message](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=new)
- [New message, AI draft](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=new-ai)
- [New message, expires](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=new-expire)
- [New message, errors](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=new-errors)
- [Message not sent](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=new-failed)
- [Discard draft?](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=discard)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=error-loading)
- [Flag not saved](https://hp-design-brown.vercel.app/designs/advisor-st-messages.html#state=error-saving)

## Page

Student record, Messages

## For

advisors and other staff who write with one student

## Purpose

Shows every message thread with this student, lets the advisor read and answer one, and start a new one.

## Looks like

the live tab for features (list, filters, thread window), the staff Message Center design for the look and words: unread rows white and bold, read rows grey, message bubbles, the same editor and AI Writing Assist. Build the editor, the AI panel and the New message window once and use them in both places. The student, the staff and all messages are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/messages. The live page keeps neither the filters nor the open thread in the address.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Data

- Threads of this student (subject, last message, attachments, status, date, unread, flagged), one page at a time, newest first; the messages of one thread: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

choose All, Open or Closed; filter by involved, responsible, flagged and received date; search; flag a thread; open a thread, read it, download a file, answer it with or without replies allowed; use the AI assistant; start a new message; change page and rows per page.

## Items

- Thread row: flag; subject; Badge "Unread"; number of attachments when there are any; the last message on one line, cut with "…"; status Badge Open tone="primary" or Closed tone="neutral"; date and time of the last message; View. A read thread has a grey row and regular text, an unread one a white row and a bold subject.
- Message: sender, date and time, text, files. Staff on the right in light blue with "Seen &lt;date, time>" once the student has read it; the student on the left in white.
- File: name, type and size; a click downloads it.

## Open questions

1. Which GraphQL queries fill the list and a thread, and what marks a thread as read for staff.
2. Status words: this tab says Open and Closed live, the new staff Message Center says Inbox and Resolved. The draft keeps Open and Closed. Should both places use the same words?
3. "Participated" live is called "I'm involved" here, as in the Message Center. Is it the same thing? "Responsible" has no match in the Message Center: should it stay?
4. "Received date" is one day live. The draft shows threads whose last message came on that day. Or is it "since that day"?
5. A closed thread live has Allow replies switched off, and the editor still works. The draft says that sending with it ticked opens the thread again, and without it closes it. Is that right?
6. The live New message form was not opened, because that may start a draft. Its fields are taken from the staff Message Center design (department, subject, message, files, allow replies, expire thread). Does the live form differ?
7. Should this tab also show the expiration date and a Resolve button, as the staff Message Center does? The live tab has neither, so they are left out. The flag inside the thread is new there (live: only in the list); it comes from the Message Center.
8. May staff without the permission to send messages read this tab? The draft then hides the editor here, and the header hides Send message.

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

### All

- **ui-next**: Toolbar | status on the left; search and Filters on the right. No "New message" button: Send message in the student header is right above, as live
- **phone**: below 768px two rows at most: status, then the search with a Button "Filters" beside it. The filters go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0. The row of applied filters is left out

### All

- **ui-next**: SegmentedTabs | "All" (default), "Open", "Closed"
- **action**: loads the threads with that status, from page 1

### Search messages

- **ui-next**: SearchField | placeholder "Search messages"
- **action**: searches subject and message text after typing stops, from page 1
- **rule**: the missing visible label is on purpose; keep a screen-reader label

### Filters

- **ui-next**: Button | variant="outline", filter icon, "Filters", with a CountBadge of the filters that are on
- **ui-next**: Popover | the filters; each works at once, "Clear" removes them, "Done" closes it. A click outside or Esc closes it too

### Show only

- **ui-next**: FilterChip | three, on or off, together or alone: "I'm involved" (threads I wrote in), "I'm responsible" (threads assigned to me), "Flagged"

### Received on

- **ui-next**: Field + DateField | label "Received on", empty by default

### Applied filters

- **ui-next**: FilterChip | removable, one per filter that is on, then Button variant="ghost" size="sm" "Clear filters"
- **action**: × removes that filter at once
- **state**: only while a filter is on

### Loading messages

- **state**: "Loading" and "Loading record"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows; no spinner

### Couldn't load messages

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load messages", message "Check your connection and try again.", onRetry: fetches the list again

### Message threads

- **ui-next**: Card
- **ui-next**: Table | columns Subject and message (with the flag in front), Status, Last message, and a last column with only a screen-reader heading "Actions". No sorting: newest first, as live
- **ui-next**: IconButton | variant="ghost", size="sm", flag icon, aria-label "Flag for follow-up", pressed or not; filled and amber when on
- **action**: saves at once and changes only this flag. Failed: the flag goes back, toast variant="destructive" "Couldn't save the flag. Try again." (State "Flag not saved")
- **ui-next**: Badge | "Unread" tone="primary", appearance="solid", size="sm", so it is not mistaken for the light blue Open; the status as in ITEMS
- **ui-next**: Button | variant="tint", size="sm", "View", accessible name "View &lt;subject>"
- **action**: opens the thread in the Sheet below and marks it as read
- **ui-next**: EmptyState | "No messages with this student yet"; with a status, filter or search on: "No messages match"
- **phone**: below 1024px every row is a card: flag, subject and message, the status top right; under them the date with View on the right (tablet) or View full width at the bottom (phone)

### &lt;!-- ui-next: none | the message bubbles

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–3 of 3" and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed. Live starts at 10 rows per page
- **phone**: centred, two lines

### &lt;!-- rule: the whole answer area is hidden without t

- **ui-next**: Sheet | the thread: title Text as="h2" = the subject; under it status Badge, student name and ID, department
- **state**: after View; the switcher states "Thread…", "Closed thread" and "Reply not sent"
- **rule**: from 1024px the cursor starts in the answer field; below that focus goes to Close, so the keyboard doesn't cover the thread
- **action**: Close, Esc or a click outside closes it; with an unsent answer it first asks "Discard draft?"
- **phone**: full width; the expand button is only there from 1024px

### Flag for follow-up

- **ui-next**: IconButton | variant="ghost", size="sm": flag (the same as in the list), "Full width" / "Normal width" (live: Enter fullscreen), "Close"

### Message history

- **ui-next**: none | the message bubbles of the staff Message Center (reuse them): sender and time above, text and files inside, "Seen" under a staff message. Oldest on top, opened at the newest
- **action**: a file downloads. Failed: toast variant="destructive" "Couldn't download the file. Try again."
- **state**: "Loading thread": SkeletonLine. "Thread not loaded": ErrorState, title "Couldn't load this thread", message "Check your connection and try again."; the editor is hidden in both

### Your reply wasn't sent.

- **rule**: the whole answer area is hidden without the permission to send messages

### Your reply wasn't sent.

- **ui-next**: Alert | tone="danger", title "Your reply wasn't sent.", detail "Your text is still here. Try again."
- **state**: "Reply not sent"

### &lt;!-- action: empty: "Write a

- **ui-next**: InlineAlert | tone="status", "&lt;First name> can't reply to this thread. Allow replies to open it again."
- **state**: "Closed thread"

### Formatting

- **ui-next**: none | the rich text editor of the staff Message Center (reuse it): Undo, Redo, text style, Bold, Italic, Underline, Strikethrough, Code, Align, Insert link, Insert email, "More" (Merge tags, Hyperlinks), and "AI Assist" on the right. Placeholder "Reply to &lt;first name>…"; it grows with the text up to 300px, then scrolls
- **action**: AI Assist opens the AI panel beside the thread and widens the Sheet; pressed again it closes the panel
- **phone**: below 1024px the AI panel takes the place of the thread until it is closed. Below 768px only Bold, Italic, Underline, More and AI Assist are on the first line; More shows the rest

### Attach

- **ui-next**: Button | variant="ghost", size="base", paperclip icon, "Attach"
- **action**: opens the file picker; each file shows above with its name and a remove × (types and sizes as in the Message Center)
- **ui-next**: CheckboxRow | "Allow replies": on for an open thread, off for a closed one
- **rule**: sent without it, the thread becomes Closed; with it, Open
- **ui-next**: Button | variant="primary", "Reply" (live: Send)
- **action**: empty: "Write a message first." under the editor. While sending it says "Sending…" and is disabled. Worked: the message appears at the end, the editor empties, the list row updates. Failed: the Alert above

### AI Writing Assist

- **ui-next**: none | the AI Writing Assist panel of the staff Message Center (reuse it); described at the New message window

### New message

- **ui-next**: DialogWindow | title Text as="h2" "New message", under it "To &lt;student name> · &lt;ID>"; the student can't be changed here
- **state**: "New message": from the header's Send message, or its Actions menu. On another tab it opens over that tab
- **action**: Close, Cancel, Esc or a click outside: with something typed it first asks "Discard draft?"; nothing is kept as a draft
- **phone**: below 768px it fills the screen, Cancel and Send message share the last line. Below 1024px the AI panel is not beside the form: SegmentedTabs "Edit message" and "AI writing assist" switch between them and keep what was typed

### Edit message

- **ui-next**: SegmentedTabs | "Edit message", "AI writing assist"; below 1024px only

### Your message wasn't sent.

- **ui-next**: Alert | tone="danger", title "Your message wasn't sent.", detail "Your text is still here. Try again."
- **state**: "Message not sent"

### Department

- **ui-next**: Field + SelectField | label "Department", required, placeholder "Choose a department"
- **data**: departments the advisor may write from; with only one it is already chosen
- **rule**: empty: "Choose a department."

### Subject

- **ui-next**: Field + TextInput | label "Subject", required, counter "&lt;n>/50" on the right
- **rule**: 50 characters at most, typing stops there. Empty: "Enter a subject."

### Message

- **ui-next**: none | the same rich text editor as in the thread, label "Message", required, placeholder "Write your message…"
- **rule**: empty: "Write a message."

### Attach file

- **ui-next**: Button | variant="ghost", size="sm", paperclip icon, "Attach file"
- **action**: as Attach in the thread

### Expiration

- **ui-next**: RadioGroupField | label "Expiration": "Fixed date" (default) with a DateField, "Amount of time" with a NumberField and a SelectField (days, weeks, months)
- **state**: only while Expire thread is ticked
- **rule**: no date, or a day that has passed: "Choose a date after today." Amount empty or 0: "Enter 1 or more."

### Allow replies

- **ui-next**: CheckboxRow | "Allow replies" (on), "Expire thread" (off)
- **action**: Expire thread shows the Expiration fields

### Cancel

- **ui-next**: Button | Cancel variant="outline"; Send message variant="primary"
- **action**: Send message checks the fields and moves to the first wrong one. While sending it says "Sending…" and both are disabled. Worked: the window closes, the thread is first in the list, toast variant="success" "Message sent". Failed: the Alert above, everything typed stays

### AI Writing Assist

- **ui-next**: none | the AI Writing Assist panel of the staff Message Center (reuse it): hide button, title, "Download transcript" and "Start over"; the conversation; suggestions; a prompt with Tone (Formal, Friendly, Casual, Direct, Persuasive, Empathetic) and Length (Short, Medium, Long)
- **action**: a suggestion or a prompt (Enter or the arrow button) asks the AI. Each draft has "Copy" (toast "Copied"), "Use this text" (puts it in the message, replacing what was there) and "Write again". Start over clears the conversation; Download transcript saves it as a text file. Nothing is sent until the advisor presses Send message or Reply
- **rule**: failed: "Couldn't write a draft. Try again." in place of the draft. The prompt has no visible label on purpose; its screen-reader label is the placeholder

### Discard draft?

- **ui-next**: ConfirmDialog | title "Discard draft?", message "Your message hasn't been sent. It will be lost if you close now.", buttons "Keep editing" (outline) and "Discard" (danger)
- **state**: "Discard draft?"
- **action**: Discard closes both windows; Keep editing or Esc goes back to the text
