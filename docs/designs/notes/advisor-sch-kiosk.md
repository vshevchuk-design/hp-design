# Drop-in kiosk · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Drop-in kiosk | Drop-in kiosk (full screen, no menu) | Advisor > Scheduling |

## States to look at

- [Queue QR](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=default)
- [Queue QR, long name](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=qr-long)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=error-loading)
- [Unknown queue](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=not-found)
- [Kiosk set-up](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=setup)
- [Set-up, extra access](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=setup-access)
- [Set-up, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=setup-errors)
- [Set-up, nothing to serve](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=setup-none)
- [Student ID](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=id)
- [Student ID, empty](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=id-errors)
- [ID not recognized](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=not-recognized)
- [Where are you going?](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=choose)
- [Joined a queue](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=joined)
- [Joined, intake](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=joined-intake)
- [Checked in](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=checked-in)
- [Already checked in](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=already)
- [Check out?](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=leave)
- [Checked out](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=checked-out)
- [Visit already closed](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=closed-visit)
- [In another line](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=other-line)
- [Nothing open](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=nothing-open)
- [Kiosk error](https://hp-design-brown.vercel.app/designs/advisor-sch-kiosk.html#state=kiosk-error)

## Page

Scheduling (staff) — Drop-in kiosk

## For

students standing at the front desk; staff only set it up

## Purpose

Lets a student join a drop-in queue without help: by scanning a code with their own phone, or by typing their student ID on a shared screen.

## Looks like

the current live pages in a bigger, calmer layout for a tablet or a wall screen. Two addresses in one mockup: the QR page of one queue, and the check-in kiosk with its set-up. Sample people are invented.

## URL

/arm/ui/scheduling/staff/dropins/kiosk/&lt;queue id> (QR page), /arm/ui/scheduling/staff/check-in-kiosk (set-up and kiosk). Both open in a new tab. Nothing the student typed is ever kept in the address.

## Known before load

the queue's id from the address; the staff account the screen is signed in with.

## Data

- QR page: the queue's name from /scheduling/dropins/api/queues/&lt;id> (seen). The code is the address of the student's own page for this queue.
- Set-up: open sessions and drop-in queues this account can serve, with department and "Open now" or "Not open now". Which call fills it: OPEN QUESTIONS 1.

## Actions

QR page: none, it is only read and scanned. Set-up: choose what the kiosk serves, write a message, start. Kiosk: enter an ID, choose where to go, check in, check out, join a queue, finish.

## Shell

both pages hide the staff header, tabs and side menu. No way back is shown to students; staff close the tab.

## Items

- Choice in the set-up: name, "department · Open now" or "· Not open now".
- Choice for the student: "Check in to &lt;session>" or "Join the &lt;queue> queue", one large button each.
- Result screen: one icon, one title, one or two short sentences, one button "Done".

## Seen

the QR page and the first step of the set-up. The student's screens are drawn from the app's own texts (they are quoted from it, in sentence case); the kiosk was not started. The live account has no open sessions, so that group of choices is drawn from the texts too.

## Open questions

1. Which call lists what a kiosk can serve.
2. After how many seconds a result screen returns to "Enter your student ID" by itself, so the next student doesn't see a name. The mockup has only "Done".
3. Can a card reader fill the ID field? Then the field must always have the focus and Enter must continue.
4. Should the ID be hidden while typing? Others may stand behind the student.
5. How staff leave the kiosk. The set-up warns that anyone who leaves the page can act as the account.
6. The QR page looks the same when the queue is closed (seen live). Should it say so?
7. The words after checking out: the text was not found in the app.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Drop-in kiosk

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the code…

- **state**: "Loading"
- **ui-next**: LoadingState | label "Loading the code…"

### We couldn't load this queue

- **state**: "Error loading"
- **ui-next**: ErrorState | title "We couldn't load this queue", message "Please ask a staff member.", onRetry: fetches the queue again
- **rule**: it also tries again by itself every 10 seconds, because nobody watches a wall screen

### This queue doesn't exist

- **state**: "Unknown queue": the address points to a queue that doesn't exist
- **ui-next**: ErrorState | title "This queue doesn't exist", message "Open the kiosk again from the queue's page.", no button

### Join this queue with your phone.

- **ui-next**: none | needs a new component: full-screen display with a QR code. Two columns: words on the left, the code on the right, sized to the screen height so it is never cut off
- **phone**: one column: name, code, steps. Below 1024px the code comes right under the name

### Join this queue with your phone.

- **ui-next**: Text | as="h1"; wraps on several lines, never cut
- **data**: the queue's name

### Join this queue with your phone.

- **ui-next**: Text | as="p"

### Scan the code with your phone

- **ui-next**: Stepper | three steps in words, none marked as current

### &lt;path d="M1 1h7v1h-7zM9 1h2v1h-2zM12 1h1v1h-1zM17 1h2v1h-2zM20 1h5v1h-5zM27 1h7v

- **ui-next**: none | needs a new component: QR code. Black on white in both themes, a quiet zone of 4 modules, error level M, text alternative "Check-in QR code for &lt;queue>"
- **data**: the address of the student's page for this queue

### Check-in kiosk

- **ui-next**: Text | as="p", small: the same address, for those who can't scan. Show the shortest address that works

### Check-in kiosk

- **ui-next**: Text | as="h1" "Check-in kiosk", a line under it

### There are no open sessions or drop-in queues this account can serve

- **state**: "Set-up, nothing to serve"
- **ui-next**: EmptyState | "There are no open sessions or drop-in queues this account can serve"
- **rule**: then nothing else is on the page

### This account can do more than run the kiosk

- **ui-next**: Alert | tone="warning", title "This account can do more than run the kiosk", detail "Anyone who leaves the kiosk page can act as this account. Consider an account that can only run these sessions and queues. This covers ARM access only, not other PeopleSoft pages.", then "Other departments: &lt;list>" and "Other permissions: &lt;list>"
- **state**: "Set-up, extra access"; when the account can do anything besides what is ticked below
- **rule**: a warning only; the kiosk can still be started

### Choose at least one session or queue.

- **ui-next**: CheckboxGroup | one group "Open sessions", one group "Drop-in queues"; each row a CheckboxRow with the department and state as its second line. A group without choices is hidden
- **rule**: at least one in total: "Choose at least one session or queue." The live page keeps Start disabled instead
- **phone**: one column
- **rule**: the error stands above the first group and the first choice gets the focus

### Message on the kiosk screen

- **ui-next**: Field + TextInput | label "Message on the kiosk screen", optional, hint "Shown at the top of the kiosk, for example your opening hours."

### Start kiosk

- **ui-next**: Button | variant="primary", size="lg", "Start kiosk"
- **action**: this tab becomes the kiosk and shows "Enter your student ID". Nothing is saved for other screens
- **phone**: full width

### Enter your student ID

- **ui-next**: Banner | the staff's message, one or two lines on top of every kiosk screen; hidden when empty

### Enter your student ID

- **state**: "Student ID", the kiosk's resting screen

### Enter your student ID

- **ui-next**: Text | as="h1"; it is also the visible label of the field

### We don't recognize that ID

- **ui-next**: Alert | tone="danger", title "We don't recognize that ID", detail "Check the number and try again, or ask a staff member."
- **state**: "ID not recognized"; the number stays in the field, selected

### Enter your student ID.

- **ui-next**: Field + TextInput | labelled by the heading above, large, focus on load, no browser suggestions of earlier IDs
- **rule**: empty: "Enter your student ID." Enter does the same as Continue

### Continue

- **ui-next**: Button | variant="primary", size="lg", full width, "Continue"
- **action**: finds the student and what they can do. One possible place: checks them in or joins the queue at once. Several: "Where are you going?". Already checked in to a session: "Check out of &lt;place>?". Failed: "We couldn't complete that"

### Hi, Sofia

- **state**: "Where are you going?"
- **data**: the sessions and queues this kiosk serves that are open now

### Not you? Please tell a staff member.

- **ui-next**: Button | variant="outline", size="lg", full width, one per place, chevron at the end
- **action**: checks in or joins that queue, then shows the result

### Not you? Please tell a staff member.

- **ui-next**: Text | as="p"

### Start over

- **ui-next**: Button | variant="ghost", size="lg", "Start over"
- **action**: forgets the student and returns to "Enter your student ID"

### Part of the page

- **state**: every result screen
- **ui-next**: none | needs a new component: full-screen result: large status icon, title, text, one button. Titles, texts and icons per result are in the script's list R below; developers take the words from there
- **ui-next**: Button | variant="primary", size="lg", "Done" (after "Check out of …?": "Check out" and "Stay checked in")
- **action**: Done returns to "Enter your student ID" and forgets the student
