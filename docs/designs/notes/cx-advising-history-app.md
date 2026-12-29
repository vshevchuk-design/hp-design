# History — mockup

Prototype: https://hp-design-brown.vercel.app/designs/cx-advising-history-app.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| History: summaries | History › Summaries | Advising > History |
| History: cancellations | History › Cancellations | Advising > History |
| History: no-shows | History › No Shows | Advising > History |
| Note detail | History › the note | Advising > History |
| Past appointment detail | History › the appointment | Advising > History |

## Page

History

## For

student (signed in; sees only their own records)

## Purpose

Lets a student look back at what their advisors recorded about them (notes, action items, past appointments) and open any note or appointment in full.

## URL

?q=&lt;text> (Notes search), ?tab=summaries|noshows|cancellations (selected Appointments tab), ?note=&lt;id> / ?appointment=&lt;id> (the open record; Copy note link copies the ?note= one). Page numbers, rows per page, the sort order and collapsed sections are not kept in the URL.

## Known before load

whose history it is comes from the signed-in user (the student) — never from the address. From the address: the search text, the Appointments tab, and which record to open on arrival (?note= / ?appointment=; if that id isn't one of this student's records, the page loads normally and the Sheet shows "Record not found").

## Data

- Signed-in student: whose records to show; name + initials for the student's own Avatar ("You" in Booked by). Source: the sign-in session.
- Notes (list): category, subject, author name + department, created date/time. Source: not known yet.
- Note (opened): full text, attachments (file name, type, size, download link), topics. Source: not known yet.
- Action items: type, author name + department, created date/time, comment (full text, shown in the list). Source: not known yet.
- Appointments (list): past appointments in three groups (Summaries, No Shows, Cancellations): department, appointment type, department member, booked by, created on; for Cancellations also the cancellation reason. Source: not known yet.
- Appointment (opened): summary / no-show note / cancellation reason (may be empty), summary attachments, the student's reason for visit, topics. Source: not known yet.
- Each list comes with its total count (shown next to the section title and on each tab).
- People's photos for the Avatars (advisors, authors, bookers, the student); initials when there is no photo. Source: not known yet.
- Whether each advisor can receive a message (hides Message advisor — see OPEN QUESTIONS 3) and whether an appointment type can still be booked (hides Book again). Source: not known yet.

## Actions

- Search notes by text.
- Collapse / expand each section.
- Switch the Appointments tab (Summaries, No Shows, Cancellations).
- Sort each table by a column (click the header; again to flip the order).
- Change rows per page (5, 10, 20) and page through each list on its own.
- Open a note or an appointment: a Sheet (side panel) on this page shows the full record. Action items are not opened; the list shows the whole comment.
- In the Sheet: download an attachment; Copy note link (notes only); Message advisor (opens Message Center, another page); Book again (appointments only, opens Scheduling, another page — designer's proposal).
- Nothing on this page saves or sends anything, and nothing saves automatically.

## Items

- Note row — Table row (768px+) or a card (below 768px): created date + time, subject (cut after 2 lines with …), category Badge (amber tint, the same for any category), Avatar + author name over department (one line each, cut with …). View / tapping the card opens the note. No messages of its own.
- Action item row — Table row or card: created date + time, type, Avatar + author over department, the comment in full. Not openable. No messages of its own.
- Appointment row — Table row or card: type (+ the cancellation reason on Cancellations), Avatar + department member over the appointment's department (one line each, cut with …), Avatar + booked by ("You" when the student booked it), created date + time. View / tapping the card opens the appointment.
- Attachment (in the Sheet) — one per file: file icon, file name (one line, cut with …), type · size, download. Failure message: see the Attachment note.
- Topic (in the Sheet) — a neutral pill with the topic name; the Topics row is hidden when there are none.
- Details row (in the Sheet) — label + value; a row with no value is hidden, never shown as "—".
- Record text (in the Sheet) — any length, line breaks kept; when an appointment has no text, one grey line replaces the section (text in the Sheet's rule note).

## Open questions

1. Does ui-next Table have a stacked layout for phone width? Below 768px this mockup shows each row as a card; if Table can't, which component should the cards be?
2. What does Notes search match: subject, category, author, the note text?
3. When is "Message advisor" hidden? In the current build some appointments have no Send Message button (e.g. an advisor who may have left). Which advisors can't be messaged, and should the button be hidden or disabled with a reason?
4. Data sources (for the developers): where notes, action items, appointments, people's photos, the "advisor can receive messages" flag and the "type can still be booked" flag come from — every DATA line says "Source: not known yet".
5. Avatar and Attachment are not in the guide's ui-next list. They are used on the live History page, but their exact ui-next names and settings weren't checked (the Storybook needs a sign-in). Please confirm.
6. "Record not found" needs no "Try again" (retrying can't help). Can ErrorState be shown without its button? If not, show the same title and message as plain Text in the Sheet body instead.

## States not shown

"Error saving" — nothing on this page saves; the only things that can fail after load are a download and copying a link, shown as "Download failed". "One section failed" (not needed for now; if one list fails the whole page shows Error loading). Other user types — only students use this page, so there is one view.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### History — mockup

- **ui-next**: SkeletonLine | 3 lines per list while it loads, and in the Sheet body while a record loads; used on their own, not inside LoadingState
- rule (all three lists): while a list loads it shows 3 SkeletonLine rows on their own (no LoadingState around them); with no records it shows an EmptyState: one short line on a grey pill, centred, no icon, no heading — each list's text is in its own note

### History

- **ui-next**: TopBar
- **data**: page title "History"; on the right the app's global Settings button (the same on every page)
- **phone**: below 768px the bar's side padding drops from 24px to 16px

### History

- **ui-next**: Text | as="h1"

### Preferences

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings" — the app's global header button, drawn the same on every page
- **ui-next**: DropdownMenu | opens under the button, right-aligned; a group label "Preferences", then two items: "Institutions", "About"
- **action**: part of the app's global header, not tied to this page: each item opens that app page (Institutions, About); nothing on this page changes
- **phone**: the same below 768px

### We couldn't load your history

- **ui-next**: ErrorState | title "We couldn't load your history", message "Something went wrong on our side. Your records are safe — try again in a moment.", onRetry = request all three lists again (the Loading state shows while it waits; if it fails again, this ErrorState comes back)
- **state**: "Error loading": the history couldn't load. Replaces all three sections.
- **rule**: also shown when a later request fails (a new page, rows per page, a tab, a search): one failure anywhere replaces the whole page, see STATES NOT SHOWN
- **phone**: below 768px it runs edge to edge like the sections (no side borders, no rounded corners)

### Notes

- **ui-next**: CollapsiblePanel | header = title + CountBadge + SearchField
- **data**: notes for the signed-in student, newest first; CountBadge = total notes (not the filtered count)
- **action**: clicking the title collapses / expands the section; nothing is saved
- **rule**: all three sections are open on every visit — collapsing is not remembered. All three are always shown, also when empty; only the student whose history it is can see it
- phone (all three sections): below 768px a section loses its side borders and rounded corners and runs edge to edge, with 16px between sections

### Search notes

- **ui-next**: CountBadge
- **state**: "Loading": shows "–" until the counts arrive (same on the other two sections and on the tabs)

### Search notes

- **ui-next**: SearchField | small (same height as the section's buttons), placeholder "Search notes", accessible label "Search notes" (not shown)
- **rule**: no visible label on purpose: a search field with the search icon in a section header is the agreed exception to "every input has a visible label"
- **data**: search text, kept in the URL as ?q=
- **action**: filters the Notes list as the user types; the X clears it and shows all notes; any change goes back to page 1 and updates ?q=
- **action**: the request failing → page ErrorState (Error loading)
- **rule**: optional, any text; no minimum length (see OPEN QUESTIONS 2 for what it matches)
- **rule**: hidden while the section is collapsed
- **state**: "Loading": the field is shown but disabled until the notes have loaded; on "Error loading" it goes away with the sections
- **phone**: below 768px the field moves under the section title and goes full width

### Action Items

- **ui-next**: Table | columns: Date · Subject · Category · Created by · (View); each of the four named columns has a SortHeader
- **ui-next**: SortHeader | on Date, Subject, Category, Created by (sorts by the author's name)
- action (sorting, all three tables): clicking a header sorts the whole list by that column (not just the visible page) and goes back to page 1; clicking it again flips the order. A date column starts newest first, a text column starts A→Z. One column at a time; as the ui-next Table draws it: header text stays grey, the active column's arrow is dark grey, the others a light grey arrow. Default: Date (Created on in Appointments), newest first. Not kept in the URL and not remembered; the search and the Appointments tab keep the chosen sort. Nothing is saved. While the sorted list loads it shows SkeletonLine rows; if the request fails → page ErrorState (Error loading).
- phone (sorting): cards have no headers, so below 768px the list can't be re-sorted and shows the default order (newest first) — or the order picked on a wider screen
- **data**: per row — created date ("Tuesday, December 3, 2024" over "8:54 AM"), subject, category, author name over author department
- **state**: "Loading": 3 SkeletonLine rows instead of the table / cards. "Many rows": long subjects cut after 2 lines, long names and departments cut to one line
- **state**: no notes → EmptyState "No notes yet"; a search with no match → EmptyState "No notes match “&lt;search text>”"
- **rule**: the note text is NOT shown in the list; View opens it
- **rule**: Created by: name and department each stay on one line; a long one is cut with "…" (the full department in a Tooltip on hover/focus)
- **rule**: a long subject is cut after 2 lines with "…" (table and cards); the full subject is the Sheet title
- phone (all three lists; widths are of the content area, not the window): 768px and wider = table. Tablet, 560–767px: each row becomes a card — a 112px column on the left with the date over the time, and the rest of the row stacked on the right. Phone, below 560px: the same card with the date and time on one line on top ("Oct 22, 2026 · 12:12 PM"). See OPEN QUESTIONS 1.
- phone (Notes card): subject + category Badge, then Avatar + author over department; a chevron on the right; tapping anywhere on the card opens the note (there is no View button)
- **ui-next**: none | not in the guide's list, but ui-next has it — use the Avatar already on the live History page: Avatar (32px circle; the person's photo when they have one, otherwise their initials; background colour picked from the name, so the same person always gets the same colour; on this page only blue, green, magenta, teal, violet — never amber/orange (clashes with the amber category Badge) or red (reads as an error); decorative, aria-hidden). Shown before the author name in the Created by column on desktop; phone and tablet cards show it too (name over department, one line each, cut with …)
- **ui-next**: Badge | tone="amber", appearance="tint", size="sm"
- **data**: the note's category, whatever it is; every category gets the same amber Badge
- **ui-next**: Button | variant="tint" size="sm" (light blue fill), label "View", accessible name "View note: &lt;subject>"
- **action**: opens the Sheet for that note and adds ?note=&lt;id> to the address; closing the Sheet removes it

### Action Items

- **ui-next**: TablePaginationControl | rows per page 5 / 10 / 20 (default 5), range "1–5 of 15", page buttons
- phone (all three lists): below 768px rows per page and the page buttons are centred and wrap onto two lines when they don't fit
- **action**: changing rows per page goes back to page 1; a page button loads that page. Each list pages on its own. Not saved; a fresh visit starts at 5 rows, page 1. While a page loads the list shows SkeletonLine rows; failing → page ErrorState
- **rule**: page buttons are hidden when everything fits on one page; the control is hidden when the list is empty
- **state**: "Loading" and "Empty": the whole control is hidden. "Many rows": the page buttons shorten to the first two, the pages around the current one and the last two, with "…" between (1 2 … 10 11)

### Action Items

- **ui-next**: CollapsiblePanel | title + CountBadge
- **data**: action items for the student, newest first; CountBadge = total

### Appointments

- **ui-next**: Table | columns: Date · Type · Created by · Comment
- **ui-next**: SortHeader | on Date, Type, Created by; Comment is not sortable (sorting works as in Notes)
- **data**: per row — created date/time, action item type, author name over department, comment (full text)
- **ui-next**: none | Avatar from ui-next (not in the guide's list), same as in Notes
- **state**: "Loading": 3 SkeletonLine rows. "Many rows": long comments wrap in full (they are never cut)
- **state**: no action items → EmptyState "No action items"
- **rule**: list only: no View button, rows can't be opened, nothing to do with an action item here; the comment is shown in full and wraps
- phone (Action Items card): type, Avatar + author · department, then the comment in a light amber box (4px more space above it than between the other lines, so it sits apart from the author); the card is not tappable and has no chevron

### Appointments

- **ui-next**: TablePaginationControl | same as Notes

### Appointments

- **ui-next**: CollapsiblePanel | title + CountBadge (total of all three tabs)
- **data**: past appointments for the student, newest first, in three groups

### Summaries

- **ui-next**: Tabs | underline style; each tab has a CountBadge
- **data**: selected tab, kept in the URL as ?tab=
- **action**: switches the list below; resets Appointments to page 1 and updates ?tab=; the list shows SkeletonLine rows while it loads; failing → page ErrorState
- **phone**: below 768px the tab row starts 16px from the screen edge (the section has no side border then); when the tabs don't fit they keep their size and scroll sideways; a fade on the right edge shows there is more, and goes away once scrolled to the end

### &lt;!-- rule: body order: text section ("Note" for a note; "Summary" / "Note" / "Ca

- **ui-next**: Table | columns: Type · Department member · Booked by · Created on · (View) — no Department column: the department is the grey line under the department member
- **ui-next**: SortHeader | on all four named columns; default Created on, newest first (sorting works as in Notes); switching tabs keeps the sort
- **data**: per row — appointment type, department member (the advisor the meeting was with) over the appointment's department, who booked it ("You" when the student booked it), created date/time
- **rule**: the grey line under the department member is the APPOINTMENT's department (where the meeting was), not the advisor's home department; it reads as "with Alexander Robinson, Academic Advising". One line, cut with "…", full text in a Tooltip
- **state**: "Loading": 3 SkeletonLine rows. "Many rows": long names and departments cut to one line; a long cancellation reason wraps under the type
- **state**: per tab, no rows → EmptyState "No appointment summaries" / "No missed appointments" / "No cancelled appointments"
- **ui-next**: none | Avatar from ui-next (not in the guide's list), same as in Notes; before the Department member (name over department) and Booked by (name only, no department line) names; "You" gets the student's own Avatar
- **rule**: Cancellations tab shows the cancellation reason as a quiet line under the type
- **ui-next**: Button | variant="tint" size="sm" (light blue fill), label "View", accessible name "View &lt;type> appointment, &lt;date>"
- **action**: opens the Sheet for that appointment and adds ?appointment=&lt;id> to the address; closing the Sheet removes it
- phone (Appointments card): type (+ the cancellation reason on Cancellations), then Avatar + department member over department; a chevron on the right; tapping the card opens the appointment

### &lt;!-- action: opened by View, tapping a card, or arriving with ?note= / ?appointm

- **ui-next**: TablePaginationControl | same as Notes; switching tabs goes back to page 1

### &lt;!-- ui-next: none | not in the guide's list, but ui-next has an Attachment — us

- **ui-next**: Sheet | opens from the right, 480px wide; header = title + Badge + close IconButton; body = sections; footer = the actions below (the Sheet's own footer, not a separate component)
- **data**: note: subject (title), category (amber Badge, the same as in the list), full text, attachments (0..n: file name, type, size), topics (0..n), author name + department, created date + time with time zone. Appointment: type (title), status (Completed / No show / Cancelled — read from the record itself, so it also works when the appointment is opened from a link), department, the summary / no-show note / cancellation reason, summary attachments (0..n), the student's reason for visit (optional), department member, booked by, created on, topics (0..n).
- **rule**: an appointment can have no text at all (no-shows often don't): then the body shows one muted line "&lt;first name> didn't add a note." instead of an empty section. Empty rows (Topics) are hidden, never shown as "—".
- **rule**: body order: text section ("Note" for a note; "Summary" / "Note" / "Cancellation reason" for an appointment) → "Attachments" (only when there are files) → appointment only: "Reason for visit" (only when the student wrote one); then "Details", pinned above the footer. The date is only in Details, not in the header.
- **action**: opened by View, tapping a card, or arriving with ?note= / ?appointment= in the address; closed by the X, Esc or clicking outside; focus goes back to what opened it. Read only: nothing in the Sheet saves.
- **state**: "Record open": the note or appointment in full. "Long note" / "Long summary": text much taller than the panel scrolls under the pinned Details
- **state**: "Record loading": SkeletonLine rows on their own in the body, footer hidden; title and Badge are already known from the list
- **state**: "Record not found": the id in the address isn't one of this student's records. ErrorState in the body | title "This note isn't available" (or "This appointment isn't available"), message "The link may be out of date, or it may belong to another student. Your own notes and appointments are listed on this page.", no "Try again" (trying again can't help) — see OPEN QUESTIONS 6. Footer hidden; the Sheet title is just "Note" (or "Appointment") and there is no Badge — nothing is known about the record
- **state**: "Record error": the record couldn't be read. ErrorState in the body | title "We couldn't open this note" (or "We couldn't open this appointment"), message "Something went wrong on our side. Try again in a moment.", onRetry = read the record again. Footer hidden
- **state**: "Record without actions": an appointment whose advisor can't receive messages (OPEN QUESTIONS 3) and whose type can't be booked any more — both footer buttons are hidden, so the footer is hidden too and Details sit at the bottom of the panel
- **phone**: below 480px the Sheet takes the whole screen width; header and body padding drop from 24px to 16px

### &lt;!-- state

- **ui-next**: Text | as="h2" (Sheet title; looks 18px semibold)

### &lt;!-- ui-next: DefinitionList | label col

- **ui-next**: Badge | note: same as the list (tone="amber", appearance="tint", size="sm"); appointment: "Completed" tone="success", "No show" / "Cancelled" tone="neutral", appearance="tint", size="sm" — as on the Scheduling past-appointment page
- **data**: appointment only: the department, 14px text secondary, after the Badge

### Close

- **ui-next**: IconButton | icon close, aria-label "Close"

### Book again

- **ui-next**: Text | section labels as="h3" (look: 12px semibold, grey): "Note", "Summary", "Cancellation reason", "Attachments", "Reason for visit", "Details"
- **ui-next**: Text | the record text, 14px, line breaks kept
- **ui-next**: none | not in the guide's list, but ui-next has an Attachment — use it. Look (as the hp-design DS Attachment): 40px file tile, file name (one line, cut with …), "PDF · 182 KB" small and grey, download IconButton; max 320px wide, never stretched to the panel width. One per file, stacked 8px apart.
- **action**: the download button (or the whole attachment) downloads the file in a new browser download; nothing else changes on the page
- **state**: "Download failed": the Sheet stays as it was; toast | variant="destructive", title "Couldn't download &lt;file name>", description "Try again."
- **rule**: appointments always show both With and Booked by, also when they're the same person. Booked by shows "You" (with the student's own Avatar) when the student booked it themselves
- **ui-next**: DefinitionList | label column 144px (96px under 480px), muted; note: Created by (Avatar + name + department), Created on ("Oct 22, 2026 · 12:12 PM PDT"), Topics (PillList, row hidden when there are none) — no Category row, it is already the Badge in the header. Appointment: Type, With (Avatar + department member name), Booked by (Avatar + name), Created on, Topics (PillList, hidden when none) — no Department row, the department sits next to the Badge
- **ui-next**: none | Avatar from ui-next (not in the guide's list), same as in the tables
- **phone**: below 480px the label column narrows from 144px to 96px
- **rule**: while the Sheet is open the page behind it doesn't scroll; scrolling inside the Sheet never passes through to the page. The body (text, attachments, reason for visit) is the only part that scrolls; Details stay pinned between it and the footer (a hairline on top), so a long text scrolls under them. If Details are taller than 45% of the panel, they scroll on their own.

### Book again

- **rule**: footer = the Sheet's own footer: buttons on the right; hidden while loading, on errors, and when it has no buttons
- **phone**: below 480px the buttons share one row and fill it (Copy note link loses its icon); when they don't fit, each takes the full width, Message advisor on top

### Book again

- **ui-next**: AnchorButton | variant="outline", size="base", "Book again" — appointments only
- **action**: opens Scheduling with this appointment type and department picked (another page); the student books there as usual; booking and its errors happen there
- **rule**: DESIGNER'S PROPOSAL — not in the current build; taken from the Scheduling past-appointment page. Hidden when this appointment type can no longer be booked.

### Copy note link

- **ui-next**: Button | variant="outline", size="base", icon link, "Copy note link" — notes only
- **action**: copies a link that opens this note (the page URL with ?note=&lt;id>), then toast | variant="success", title "Link copied". If the browser blocks copying: toast | variant="destructive", title "Couldn't copy the link"
- **rule**: the link only works for this student when signed in; anyone else lands on their own History and sees "Record not found"

### Part of the page

- **ui-next**: AnchorButton | variant="primary", size="base", icon chat, label "Message advisor", aria-label "Message &lt;full name>" (note: the author; appointment: the department member)
- **action**: opens a new message to that person in the Message Center (another page), recipient filled in; sending and its errors happen there
- **rule**: hidden when that advisor can't receive messages (see OPEN QUESTIONS 3)

### Part of the page

- **ui-next**: toast | the texts are in the notes of the parts that show them (Copy note link, Attachment); disappears after a few seconds
