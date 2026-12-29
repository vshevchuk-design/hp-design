# Advisors — mockup

Prototype: https://hp-design-brown.vercel.app/designs/advising-advisors-app.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| My advisors | Advisors › My Advisors | Advising > Advisors |
| Find an advisor | Advisors › search | Advising > Advisors |

## Page

Advisors

## For

student (signed in)

## Purpose

Lets a student find the advisor they need — their own assigned advisors or anyone in the advisor directory — and then message them, book time with them, or just look up their departments, phone and email.

## Looks like

the current live Advisors page (same parts), drawn like the HighPoint staff Message Center design page — a table in a card, SegmentedTabs and filters above it. The look comes from the HighPoint design pages; only the component names come from ui-next.

## URL

?tab=my|search (selected tab; default my), ?q=&lt;text> (Advisor Search text), ?dept=&lt;id>,&lt;id> (Advisor Search department filter). Page number, rows per page and the sort order are not kept in the URL.

## Known before load

whose advisors to show comes from the signed-in user (the student) — never from the address. From the address: the tab, the search text and the departments.

## Data

- Signed-in student: whose assigned advisors to show, and what the Actions menu is checked against. Source: the sign-in session.
- My Advisors: the student's assigned advisors — photo, name, role (the advisor's role for this student, e.g. "Advisor", "Faculty Advisor"), departments, phone, email, and which Actions menu items each one has. Source: not known yet (OPEN QUESTIONS 2).
- Advisor Search: every advisor the student may see, their own assigned advisors included — the same fields without the role, plus the advisor ID (searched, not shown). Filtered, sorted and paged by the request (search text, departments, sort, page, rows per page). Source: not known yet (OPEN QUESTIONS 2).
- Departments for the filter: every department that has at least one advisor the student can see, loaded with the Advisor Search tab. Source: not known yet (OPEN QUESTIONS 2). If they fail to load, the tab shows the same ErrorState as the list.
- Per advisor, which Actions menu items are available (rules in the Actions menu note), sent with each advisor as one yes/no per item, already checked for this student. Worked out from: department messaging + scheduling settings, the advisor's role permissions, Scheduling Settings, the advisor's bookable services.
- Each list comes with its total count ("of &lt;n>" in the pagination; no count on the tabs or above the table).
- New message window: the advisor's departments the student may message them in (per advisor); sending goes to the Message Center (the new thread is in the student's Message Center). AI Writing Assist: the same AI service as in Message Center. Source: as in Message Center.
- Page messages: 0..n messages set up for this page by the institution (info / warning / error). Source: page message settings (same as on the live page).

## Actions

- Switch tabs: My Advisors, Advisor Search.
- Advisor Search: search by name or ID; filter by one or more departments. Below 768px the search is opened with a search button beside the filter and closed with ×.
- Sort the table by Advisor (and by Role on My Advisors).
- Change rows per page (10, 20, 50) and page through the list.
- Call or email an advisor (tel: / mailto: links on the phone number and email; they open the device's own apps).
- Per advisor, from the Actions menu (each item only when that advisor allows it): Send message (opens the New message window on this page — see its notes), New appointment (old scheduling, its own page — drawn in this mockup, see the "NEW APPOINTMENT PAGE" note), Schedule with this advisor (new Scheduling → Book, filtered to this advisor, another page — its back link and advisor filter are drawn in this mockup, see the "SCHEDULING → BOOK" note). The two scheduling items open in the same browser tab; what happens there (booking and its errors) belongs to that page.
- In the New message window: pick a department, write a subject and a message (rich text), attach files, ask the AI Writing Assist for a draft (Copy / Replace message / Regenerate), Send or Cancel (with a "Discard draft?" check when anything was typed).
- Settings button in the top bar: the app's global Preferences menu (Institutions, About), the same on every page.
- Close a page message.
- The only thing this page sends is a message from the New message window. Nothing saves automatically, and there are no drafts.

## Items

- Advisor row — Table row (768px+) or a card (below 768px): PersonAvatar (photo or initials), name, departments (all of them, comma-separated, cut with … — one line in the table, two on cards; the full list in a Tooltip: on hover in the table, on tap on cards), role (My Advisors only), phone (tel: link), email (mailto: link, cut with …), Actions. Any field the advisor doesn't have (no phone, no email, no departments) is left out, not shown as "—". No messages of its own.
- Actions menu item — DropdownMenu item, shown only when its rule (in the Actions menu note) is met for that advisor. The Actions button is hidden for an advisor with no items.
- Department option — one per department that has at least one advisor the student can see, A→Z, with a checkbox; any number can be picked. The search box in the list matches any part of the name; no match → "No results".
- Page message — Alert, one per message, in the order set up; tone from its type (info / warning / error → tone="info" / "warning" / "danger").

## Open questions

1. Role: is the role always set for an assigned advisor? If it can be empty, the cell is left empty (mockup does that).
2. Data sources: where do the assigned advisors, the advisor directory, the departments, the advisor photos and the per-advisor Actions flags come from (PeopleSoft pages or HighPoint services)?
3. New appointment page: see its own OPEN QUESTIONS (data).

## Checked in the ui-next gallery 

(2026-11-19, avatars again 2026-12-16) PersonAvatar (sizes sm / base / lg, square, generic; palettes teal, orange, red, amber, violet, pink, blue, green), Dropdown Menu, Select with multiple + searchable (the gallery's "Select multiple" block), Table.

## States not shown

Other user types — only students use this page. ("Error saving" is "Message not sent", the only thing this page sends.)

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Advisors

- **ui-next**: TopBar | title on the left, the global Settings button on the right
- **phone**: below 768px the bar's side padding drops to 16px on both sides (the Settings button has an outline, so it lines up with the 16px edge like everything below it)

### Back to Advisors

- **ui-next**: AnchorButton | variant="outline", size="base", icon only (arrow back), aria-label "Back to Advisors" — a link to the Advisors page
- **state**: only on the New appointment page
- **action**: back to the Advisors page as it was (same tab, search and filter, from the URL); a half-filled form is dropped without asking (nothing is booked until Schedule appointment)

### Advisors

- **ui-next**: Text | as="h1" — "Advisors", or "New appointment" on the New appointment page
- **phone**: on the New appointment page below 768px the title is 16px (it shares the bar with the back button and the Settings button)

### Preferences

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings" — the app's global header button, drawn the same on every page
- **ui-next**: DropdownMenu | opens under the button, right-aligned; a group label "Preferences", then two items: "Institutions", "About"
- **action**: part of the app's global header, not tied to this page: each item opens that app page (Institutions, About); nothing on this page changes
- **phone**: the same below 768px

### Part of the page

- **ui-next**: Alert | one per page message; tone from the message type: info → tone="info", warning → tone="warning", error → tone="danger"; the message text as set up (it can have bold words and links, so render it with HtmlContent); a close IconButton (variant="ghost", size="sm", aria-label "Close message") on the right
- **data**: the page messages the institution set up for this page, in their order; none → nothing is shown and there is no gap
- **action**: close hides that message until the page is opened again; nothing is saved
- **state**: "Page messages" shows three
- **phone**: below 768px the messages keep 16px from the screen edges

### My Advisors

- **ui-next**: Toolbar | one row on the page (not in a card): SegmentedTabs on the left; on Advisor Search the department filter, then the SearchField, on the right of the same row (the same order as on phone). No count heading and no counters — the total is only in the pagination ("1–10 of 49")
- **phone**: below 768px the row stacks: the tabs full width, then one row with the department filter (fills the row) and a search Button on its right; the button opens the SearchField over that row (see the search Button note). 16px from the screen edges. The filters also drop under the tabs on a desktop window too narrow to fit them beside the tabs

### My Advisors

- **ui-next**: SegmentedTabs | the regular (not the small) size, tabs 40px tall; plain labels, no CountBadge (user decision, 2026-12-16: a counter on a tab means "something needs you", and the number of advisors isn't that)
- **data**: selected tab, kept in the URL as ?tab= (default my; any other value opens My Advisors)
- **rule**: both tabs are shown to every signed-in student, also when they have no assigned advisor (My Advisors then shows its EmptyState). Advisor Search can't be turned off (user answer, 2026-12-16)
- **action**: switches everything below and updates ?tab=. Each tab keeps its own search, filter, sort and page while the page is open. The list shows SkeletonLine rows while it loads; failing → ErrorState
- **phone**: below 768px the tabs stretch to full width (16px from the screen edges), the two tabs share it equally

### Department

- **ui-next**: SelectField | the student can pick several departments, and the option list has its own search box (as the gallery's "Select multiple" example: checkboxes, a search box on top with "No results", an "&lt;n> selected · Clear all" row, the first choice and "+N" in the field); 40px tall, the same as the search field; placeholder "All departments"; accessible label "Department" (not shown); one option per department, A→Z
- **rule**: no visible label on purpose (user decision, 2026-11-19): the placeholder "All departments" already says what it filters, as on the Scheduling filters
- **data**: the field shows "All departments" when nothing is picked, else the first picked department (cut with …) and a "+N" for the rest
- **data**: picked departments, kept in the URL as ?dept= (department IDs; an ID that is no longer in the list is ignored)
- **data**: options — every department that has at least one advisor the student can see, A→Z, loaded with the Advisor Search tab; failing → the tab shows ErrorState
- **action**: each tick filters the list at once (an advisor matches when they belong to any picked department) and goes back to page 1; unticking all shows every advisor. "Clear all" (shown once anything is picked) unticks every department at once: the list shows every advisor again from page 1, the field goes back to "All departments", ?dept= is removed, and the option list stays open. Closes on Esc or clicking outside. The request failing → ErrorState
- **rule**: Advisor Search tab only. State "Loading": disabled
- **phone**: below 768px the field fills the row left of the search Button, and is hidden while the search is open; the option list is as wide as the field

### Search advisors

- **ui-next**: SearchField | 40px tall, the same as the department filter; placeholder "Search by name or ID", accessible label "Search advisors" (not shown)
- **rule**: no visible label on purpose: the agreed exception for search fields (search icon + placeholder only)
- **data**: search text, kept in the URL as ?q=
- **action**: filters the list as the user types, once typing stops for about 300 ms (matches the advisor's first name, last name, full name or ID); the X clears it at once; any change goes back to page 1 and updates ?q=. While the new results load the card shows SkeletonLine rows; the request failing → ErrorState
- **rule**: Advisor Search tab only; any text, no minimum length. Search and department filter work together (both must match). With no search text and no department, the tab lists every advisor the student can see (their own assigned advisors included)
- **state**: "Loading": shown but disabled

### Search advisors

- **ui-next**: Button | variant="secondary", size="base", a search icon and no text, aria-label "Search advisors"
- **action**: opens the search: the SearchField slides open from the button to the full row width, covering the department filter and this button, and gets focus (keyboard opens)
- **rule**: below 768px only (on wider screens the SearchField is always shown). Shown again after closing. State "Loading": disabled
- **ui-next**: IconButton | variant="ghost", size="base", icon close, aria-label "Close search", right of the open SearchField. While it is shown, the SearchField's own clear (×) is hidden so there is one × only
- **action**: clears the search text, closes the field and brings back the department filter and the search button (focus goes to the search button). Esc in the field does the same. The picked departments stay applied the whole time
- **rule**: below 768px, only while the search is open. When the page opens with search text (?q=), the search starts open

### Advisors

- **ui-next**: Card | no inner padding (the table runs to the card's edges); holds only the Table (or its ErrorState / SkeletonLine rows)
- **phone**: below 768px the card loses its side borders and rounded corners and runs edge to edge

### We couldn't load advisors

- **ui-next**: Table | My Advisors columns: Advisor · Role · Phone · Email · (Actions). Advisor Search: Advisor · Phone · Email · (Actions)
- **ui-next**: SortHeader | (as the ui-next Table draws it: the header text stays grey; the sorted column only darkens its arrow) on Advisor (by last name, then first name; default A→Z) and on Role (My Advisors only). Clicking sorts the whole list and goes back to page 1; again flips the order. Not kept in the URL. While the sorted page loads the card shows SkeletonLine rows; failing → ErrorState
- **data**: per row — PersonAvatar (photo or initials), full name, departments (all, comma-separated, A→Z), role (My Advisors), phone, email
- **ui-next**: PersonAvatar | the middle of its three sizes (40px), round (not the square shape), in the table and on cards; the advisor's photo when they have one, otherwise their initials on a palette colour PersonAvatar picks from the name (the same person always gets the same colour; the mockup's colours only illustrate this). Decorative (aria-hidden) — the name is written next to it. Not in the guide's list but in the ui-next gallery ("Person avatar · sm / base / lg, square, generic"); not the plain Avatar ("as V3 uses it")
- **rule**: departments: one line under the name, cut with "…" when they don't fit; the full list in a Tooltip on hover. The name is one line, cut with "…" (the full name in the Tooltip too). The text is only cut visually — screen readers read it in full, so the Tooltip needs no keyboard trigger. On cards (below 768px) there is no hover: when the departments are cut, tapping them shows the same Tooltip with the full list (above the text, or below when there is no room); tapping anywhere else, scrolling or Esc hides it. The card itself is not clickable, so the tap does nothing else. When the list fits in 2 lines, tapping does nothing
- **rule**: phone is a tel: link, email a mailto: link (cut with "…" when long, full address in a Tooltip). A missing value leaves the cell empty
- **action**: phone opens the device's phone app (or the computer's calling app) with the number; email opens the student's email app with a new email to the advisor. Nothing is sent from this page and nothing can fail here
- **state**: "Loading": 3 SkeletonLine rows. "No advisors" (My Advisors): EmptyState "No advisors assigned to you yet". "No search results": EmptyState "No advisors match “&lt;search text>”" — or "No advisors in the selected departments" when only the filter is on, "No advisors match these filters" when both are on
- phone (widths of the content area): 768px and wider = table. Tablet, 560–767px: each row becomes a card — PersonAvatar, then name, role, departments (up to 2 lines, then …), then phone and email, always on two lines (phone first; a missing one is left out); the "Actions" Button at the top right of the card, like the table's Actions column. Phone, below 560px: the same card, with the "Actions" Button full width at the bottom of the card (under the avatar and text); its DropdownMenu is as wide as the button. The Actions button stays a labelled Button at every width — it is the main action on this page, never a ⋯ icon.
- **ui-next**: none | below 768px the Table is not used (ui-next Table has no stacked layout — checked in the gallery: below md it only goes full-bleed and hides its header). Instead the Card holds a plain list (ul / li), one item per advisor, separated by a 1px divider, each built from existing parts: PersonAvatar, Text (name semibold; role, departments grey 12px), the phone and email links, and the Actions Button. Same data, order, pagination and Actions menu as the table; no sort controls (cards keep the current sort). No new component needed (user decision, 2026-12-16)
- **ui-next**: Button | variant="outline", label "Actions" with a chevron-down icon, aria-label "Actions for &lt;full name>"; size="sm" in the table, size="base" on cards (below 768px, an easier tap target)
- **ui-next**: DropdownMenu | opens under the button, right-aligned (above it when there is no room below); each with an icon, in this order (item 1 opens a window on this page, items 2 and 3 are links to other pages):
- **rule**: while an institution runs old and new scheduling side by side, a student can see both 2 and 3 (they open two different systems). Each item is checked on its own, per advisor. When no item is available the Actions button is hidden and the cell is empty
- **action**: items 2 and 3 open their page in the same browser tab (Back returns here with the same tab, search and filter, from the URL). The menu closes on Esc, clicking outside or picking an item; focus goes back to the button. Nothing on this page changes
- **data**: which items each advisor has comes with the advisor list (one yes/no per item, already checked for this student) — the page doesn't work the rules out itself

### We couldn't load advisors

- **ui-next**: ErrorState | title "We couldn't load advisors", message "Something went wrong on our side. Try again in a moment.", onRetry = load the current tab again (SkeletonLine rows while it waits; failing again brings this back)
- **state**: "Error loading": shown inside the card instead of the table; the search, filter and pagination are hidden; the tabs stay so the student can switch

### &lt;!-- data: the advisor (from the row the menu was opened on) and their departmen

- **ui-next**: EmptyState | on the page in place of the card (texts in the Table's state note)

### &lt;div class="cm" id="cm" role="dialog" aria-moda

- **ui-next**: TablePaginationControl | under the card, on the page: "Rows per page" + a small select (10 / 20 / 50, default 10) on the left; on the right the range "1–10 of 49" and the page buttons
- **action**: changing rows per page goes back to page 1; a page button loads that page. Not saved; a fresh visit starts at 10, page 1. While a page loads the card shows SkeletonLine rows; failing → ErrorState
- **rule**: shown whenever the list has rows; the page buttons are hidden when everything fits on one page (usually the case on My Advisors). Hidden while loading, on errors and when the list is empty. "Many rows": page buttons shorten with "…" (1 2 … 5 6)
- **phone**: below 768px rows per page, the range and the page buttons are centred, 16px from the screen edges (like the tabs and filters above), and wrap onto two lines when they don't fit

### New message to Tony Reed

- **ui-next**: DialogWindow | title "New message to &lt;advisor's full name>"; a close IconButton (variant="ghost", size="sm", icon close, aria-label "Close"); about 560px wide, 920px wide while the AI Writing Assist panel is open beside the form (1024px and wider)
- **state**: opened by "Send message" in an advisor's Actions menu; the switcher states "New message", "New message · AI draft", "Message not sent" and "Discard draft?" show it
- **data**: the advisor (from the row the menu was opened on) and their departments the student may message them in
- **rule**: it is the same New message window as in the student Message Center, with the recipient already chosen (so there is no "To" field) and the rich editor + AI Writing Assist from the staff Message Center. Build it once and reuse it in both places
- **action**: closing (×, Cancel, Esc, clicking outside) with nothing typed closes at once; with anything typed or picked it first asks with the "Discard draft?" ConfirmDialog. Nothing is saved as a draft
- **phone**: below 768px the window fills the whole screen (no rounded corners, no space around it); the footer buttons share its width 50/50. Below 1024px the AI panel is not beside the form: SegmentedTabs "Edit message" / "AI writing assist" at the top switch between them, and the toolbar's AI Assist button is hidden

### Edit message

- **ui-next**: SegmentedTabs | small size, full width; "Edit message" and "AI writing assist" (with the AI sparkle icon in violet)
- **rule**: below 1024px only. Switching keeps everything typed on both sides

### Your message wasn't sent.

- **ui-next**: Alert | tone="danger", title "Your message wasn't sent", detail "Check your connection and try again. Your text is still here."
- **state**: "Message not sent": shown at the top of the form after Send fails; hidden again when Send is pressed

### Department

- **ui-next**: Field | label "Department", required
- **ui-next**: SelectField | placeholder "Select a department"; one option per department this advisor can be messaged in by this student, A→Z; one choice
- **data**: the advisor's departments where messaging is on for this student (the same check as the Send message menu item)
- **rule**: required. When there is only one department it is already picked. The message goes to the advisor in that department's Message Center

### Subject

- **ui-next**: Field | label "Subject", required; under the input on the right a counter "&lt;n>/50"
- **ui-next**: TextInput | at most 50 characters (typing stops at 50)
- **rule**: required; spaces only don't count

### Message

- **ui-next**: Field | label "Message", required
- **ui-next**: none | the rich text editor of the staff Message Center's New Message: a toolbar on top (Undo, Redo · text style "Normal" · Bold, Italic, Underline, Strikethrough, Code, Align, Insert link, Insert email · "AI Assist" on the right, violet light fill) and the text area under it (placeholder "Write your message...", grows to about 300px, then scrolls)
- **rule**: required; empty formatting doesn't count. The toolbar buttons only format the text
- **action**: AI Assist (1024px and wider) opens the AI Writing Assist panel beside the form and widens the window; pressing it again, or the panel's hide button, closes the panel

### Attach file

- **ui-next**: Button | variant="ghost", size="sm", icon attach_file, label "Attach file"
- **rule**: kept on purpose (user decision 2026-12-16): the live New Message to an advisor has no attachments, Message Center does
- **action**: opens the device's file picker; each picked file shows as a chip under the button with its name and a remove ×, as in Message Center (file types, size limits and upload errors as in Message Center)

### Cancel

- **ui-next**: Button | Cancel: variant="secondary", size="base". Send: variant="primary", size="base"
- **rule**: Send is disabled until Department, Subject and Message are all filled
- **action**: Send sends the message to the advisor (with the picked department and any files). While sending, Send shows "Sending…" and both buttons are disabled. Sent → the window closes and a toast (variant="success", title "Message sent", description "Your message to &lt;full name> is in your Message Center.") shows; the advisors list stays as it was. Failing → the window stays open with everything typed, and the Alert above appears. Cancel = close (see the DialogWindow note)
- **phone**: below 768px Cancel and Send share the footer width 50/50

### AI Writing Assist

- **ui-next**: none | the AI Writing Assist panel of the staff Message Center's New Message (reuse it): a 40px header (hide-panel IconButton on the left at 1024px+, title "AI Writing Assist" with the sparkle icon in the middle, "Download transcript" and "Start over" IconButtons on the right), the conversation, suggestion chips, and a prompt box at the bottom
- **data**: suggestions for a student writing to an advisor: "Request appointment", "Ask a question", "Follow up". Tone options: Formal (default), Friendly, Casual, Direct, Persuasive, Empathetic. Length: Short (default), Medium, Long
- **action**: a suggestion chip or the prompt (Enter or the arrow Button) asks the AI; the student's request shows on the right ("You"), the AI's draft on the left ("Assistant") with three buttons: "Copy" (to the clipboard, toast "Copied to clipboard"), "Replace message" (puts the draft into the Message field, replacing what was there; toast "Added to message") and Regenerate (an IconButton, writes another version in the same place). The chips hide after the first request. "Start over" clears the conversation and brings the chips back; "Download transcript" saves the conversation as a text file. Nothing the AI writes is sent until the student presses Send
- **rule**: the AI failing shows, in place of its draft, "Couldn't write a draft. Try again." with a "Try again" Button (variant="secondary", size="sm")
- **phone**: below 1024px the panel takes the whole window under the tabs (see the DialogWindow note)

### Tone:

- **ui-next**: TextArea | placeholder "Ask AI to write or improve a message..."; grows to about 5 lines; Enter sends, Shift+Enter adds a line
- **rule**: no visible label on purpose (a chat-style prompt, as in Message Center); its screen-reader label is the placeholder text. Tone and Length are DropdownMenus (current value in bold); the arrow is an IconButton (variant="primary", size="sm", aria-label "Ask AI"), disabled while the prompt is empty

### Discard draft?

- **ui-next**: ConfirmDialog | title "Discard draft?", message "Your message hasn't been sent — it will be lost if you close now.", buttons "Keep editing" (variant="secondary") and "Discard" (variant="danger")
- **action**: Keep editing goes back to the message as it was; Discard closes both windows and drops what was typed. Esc = Keep editing
- **state**: "Discard draft?": closing the New message window after typing or picking anything

### Advisors

- **ui-next**: AnchorButton | variant="link", size="sm", an arrow-back icon before the label, label "Advisors" (a link to the Advisors page) — the same as "All services" on Pick a time
- **state**: only when Book was opened from the Advisors page (from=advisors in the URL). It stays while the student uses Book — changing filters or tabs, removing the advisor filter, going into Pick a time and back to Book; it is not there when Book is opened any other way
- **action**: back to the Advisors page as the student left it (same tab, search, department filter and page, from its URL) — the same as the browser's Back would do

### Advisor:

- **ui-next**: FilterChip | on (selected) look — primary light fill and primary border, label "Advisor: &lt;full name>" (the name semibold), with a remove × (aria-label "Remove advisor filter")
- **state**: shown while Book is filtered to one advisor (advisor in the URL); there is no way to pick an advisor on Book itself — the filter only comes from "Schedule with this advisor"
- **rule**: filters the list to what this advisor offers: their appointment services (the student then picks a time with this advisor only — Pick a time opens with the advisor already chosen), their drop-in desks and their workshops. It works together with Search, Department and the type tabs. Nothing of this advisor's → the Book page's own empty state with "Remove the advisor filter to see everything."
- **action**: × removes the filter: the list shows everything again, the Chip goes away (and the advisor leaves the URL); the back link stays. Replaces the live page's "Show all advisors" link
- **phone**: below 768px the search button and the Department select stay as on Book; this Chip goes on its own row under them, as wide as its text and never wider than the row (a long name is cut with "…")

### Tony Reed

- **ui-next**: PersonAvatar | the middle of its three sizes (40px), round, as in the Advisors list
- **ui-next**: Text | the advisor's full name as a heading (24px, 20px below 768px); under it the role, secondary text

### Department

- **rule**: the three fields sit in one row of equal columns at 768px and wider; below 768px each takes the full width, one under another

### Department

- **ui-next**: Field | label "Department", required; under it the chosen department's description (12px, secondary text), as written by the department
- **ui-next**: SelectField | placeholder "Select a department"; options = the advisor's departments where the student can book them, A→Z; one choice. Only one department → no select: its name as plain text
- **action**: changing it clears Meeting type and the picked time

### Meeting type

- **ui-next**: Field | label "Meeting type", required; under it the chosen type's description (12px, secondary text)
- **ui-next**: SelectField | placeholder "Select a meeting type"; with a search field on top ("Search meeting types") when there are more than 6; options = the chosen department's meeting types, A→Z, each with its length on the right ("60 min"); one choice; disabled until a department is chosen
- **action**: changing it clears the picked time and loads the open times

### Meeting modes

- **ui-next**: Field | label "Meeting modes" (not required)
- **ui-next**: SelectField | several can be picked (each option with a checkbox), "Select all" on top; options In person, Phone, Virtual (only the modes the meeting type allows); all checked by default, the trigger reads "All modes" then, otherwise the checked names ("In person, Phone"); disabled until a meeting type is chosen
- **rule**: a filter, not a choice — it hides times where none of the checked modes is free. Unchecking all = all (the trigger goes back to "All modes")

### Choose a department and meeting type to see open times.

- **ui-next**: EmptyState | text "Choose a department and meeting type to see open times."
- **state**: until both required fields are chosen; also "&lt;advisor first name> has no open times for &lt;meeting type> right now. Try another meeting type, or send &lt;first name> a message." when the advisor has no open time at all for it from today on are none (the switcher's "no open times")

### Dec 16 – 22

- **ui-next**: Text | the week shown, "Dec 16 – 22" (18px, semibold)
- **ui-next**: IconButton | two, variant="secondary", size="sm", icons chevron_left / chevron_right, aria-labels "Previous week" / "Next week"
- **rule**: weeks start today; there is no limit on how far ahead the student can look (user decision 2026-12-16); "Previous week" is disabled on the first week, "Next week" is never disabled. A week with no open times: every tile reads Full or Closed and, in place of the times, "No open times this week. Try the next week." (12px, secondary)

### Any time

- **ui-next**: SegmentedTabs | small size: Any time / Morning (before 12 PM) / Afternoon (12–5 PM) / Evening (after 5 PM); full width below 768px
- **action**: filters the day tiles' counts and the times; the picked time stays picked even if it's filtered out of view

### Days

- **ui-next**: none | the day tiles of Scheduling's "Pick a time" (reuse): 7 toggle tiles, each weekday, date and "&lt;n> times" / "Full" / "Closed"; Full and Closed tiles are disabled; the chosen day has the primary tint and border
- **rule**: the first day with open times is chosen when the week opens
- **phone**: below 768px the tiles are 64px wide and scroll sideways, edge to edge

### Times shown in your time zone (PST).

- **ui-next**: Text | the chosen day in full, "Wednesday, December 16" (semibold); on the right "&lt;n> open times" (12px, secondary)

### Open times

- **ui-next**: none | the time slots of Scheduling's "Pick a time" (reuse): toggle tiles in two columns (one below 768px), each the start time and, on the right, the icons of the free meeting modes (In person, Phone, Virtual — each with its name as a tooltip / aria-label); the picked one has the primary tint and border
- **action**: picking a time fills "When" in the summary and shows "How you'll meet"
- **rule**: times already past today are not shown

### Times shown in your time zone (PST).

- **ui-next**: Text | 12px, secondary: "Times shown in your time zone (&lt;zone>)."

### Your appointment

- **ui-next**: Card | title "Your appointment" (1024px and wider)
- **rule**: 1024px and wider: always shown on the right; sticks to the top while the left column scrolls
- **ui-next**: Sheet | below 1024px only: opens from the bottom, title "Your appointment", the Schedule appointment Button in its footer
- **phone**: below 1024px there is no card: picking a time opens the same content in a Sheet from the bottom (full width, rounded top corners, at most 80% of the screen height, the page dimmed behind it): header = "Your appointment" + close IconButton (variant="ghost", size="sm", aria-label "Close"); body = everything below, scrolling when it's long; footer = the Schedule appointment Button, full width. Closing (×, tapping the dimmed page, Esc, swiping down) keeps the picked time and everything typed; tapping a time again opens it again. This is how Scheduling's "Pick a time" works below 1024px

### That time was just taken.

- **ui-next**: Alert | tone="danger", title "That time was just taken", detail "Pick another time — everything else is kept."
- **state**: "time taken": Schedule appointment failed because someone booked that time first; the time disappears from the list and the pick is cleared. Any other failure: "Your appointment wasn't scheduled. Try again." with the pick kept

### Pick a time to choose how you'll meet.

- **ui-next**: PersonAvatar | small (32px); the advisor's name and role beside it

### Pick a time to choose how you'll meet.

- **ui-next**: none | a label / value list (label secondary on the left, value semibold on the right), as in Scheduling's "Your appointment"; an empty value reads in muted text: "Choose a department", "Choose a meeting type", "Pick a time"

### Pick a time to choose how you'll meet.

- **ui-next**: ChipSelect | one choice; label "How you'll meet" above it (semibold); drawn like Scheduling's segmented control — a light gray track the full width of the card, options of equal width, the chosen one white; a choice, so not SegmentedTabs (those switch panels); one tab per mode free at the picked time and allowed by the Meeting modes filter, each with its icon before the name (In person, Phone, Virtual); the first is chosen when a time is picked; only one mode → just that tab
- **ui-next**: none | under it the where, on a light gray block with the mode's icon: In person → the department's location; Phone → "&lt;first name> calls you at the phone number in your profile."; Virtual → "The video link comes in your confirmation email."
- **state**: hidden until a time is picked; then shown instead of the hint "Pick a time to choose how you'll meet."

### What would you like to accomplish?

- **ui-next**: Field | label "What would you like to accomplish?", required
- **ui-next**: TextArea | placeholder "For example: plan my classes for spring"; about 3 lines, grows
- **data**: goes to the advisor with the appointment

### Schedule appointment

- **ui-next**: Button | variant="primary", size="base", full width, "Schedule appointment"
- **rule**: disabled until Department, Meeting type, a time, how you'll meet and "What would you like to accomplish?" are all filled
- **action**: books it. While booking: "Scheduling…" and disabled. Booked → back to the Advisors page as it was, with a toast (variant="success", title "Appointment scheduled", description "&lt;Day, Mon D> at &lt;time> with &lt;full name>. It's in your Appointments."). Failed → the Alert at the top of this card

### Part of the page

- **ui-next**: DropdownMenu | the Actions menu described in the Table notes above (one menu, opened from the row's Actions button)
