# Scheduling settings · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling settings (calendar sync, out of office) | Scheduling › My settings | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=default)
- [Sync off](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=sync-off)
- [Not connected](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=not-connected)
- [Connection problem](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=problem)
- [Meetings ready](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=meetings-ready)
- [Meetings not ready](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=meetings-not-ready)
- [Message set](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=away-set)
- [Choosing a date](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=pick-date)
- [Adding a link](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=link)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=unsaved)
- [Dates not valid](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=invalid)
- [Leaving](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=leave)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-settings.html#state=error-saving)

## Page

Scheduling — Settings (the advisor's own)

## For

the signed-in advisor, for themself. Nothing here changes other advisors or the institution

## Purpose

Keeps the advisor's two personal scheduling settings together: calendar sync, and the out-of-office message.

## Looks like

the finished Settings mockups Calendar Sync and Out of Office (same cards, texts and rules); keep them the same when either changes.

## URL

/arm/ui/scheduling/staff/settings. TODAY THIS ADDRESS HAS NO PAGE OF ITS OWN: on the live system it goes straight to Settings, Calendar Sync (/arm/ui/settings/calendar-sync). See OPEN QUESTIONS 1 before building it.

## Known before load

the signed-in advisor and the institution chosen in Preferences.

## Data 

(paths seen on the live pages)
- The connection, the calendar's address and whether sync is on: GET /scheduling/api/me/calendar-sync
- Online meeting status: GET /scheduling/online-meeting/integration-status (likely)
- The away message, its start and end: GET /arm/api/settings/away-message

## Actions

turn calendar sync on or off; check online meetings; set, change, format and save the away message, with web and email links in it; open My Availability; open the full Settings pages.

## Items

none; nothing on this page repeats.

## Not here on purpose

the schedules, locations and scheduling link of the original appointment screens, which are being retired. They stay on Settings, Calendar Sync.

## Open questions

1. Is this page needed at all? The live address only forwards to Settings, Calendar Sync. Keep forwarding (then this mockup is not built), or give advisors this short page inside Scheduling?
2. When does the sync switch save? Assumed: at once. It was not pressed.
3. What an advisor sees when no calendar is connected, or when the connection stops working: both states and their texts are proposals.
4. What the readiness check's results look like: it was not pressed, so "Ready" and "Not ready" are proposals.
5. While the Appointments tool is off, the live help text says away periods are set on the Out of Office page instead of My Availability. That form could not be seen.
6. Is the away message required, and how long may it be? How does an advisor remove a saved one or end it early? The live page shows no button for it.
7. Whose time zone is used for the away dates, and may the start be in the past? Here past days can't be chosen.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### My settings

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### My settings

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Scheduling"
- **action**: a link to Scheduling

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page.
- **phone**: icon only

### Alerts

- **ui-next**: Button | variant="outline", size="base", "Alerts"
- **action**: the same Alerts as on every staff Scheduling page, described on the Today page; not opened from here
- **phone**: icon only

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", "Add appointment"
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Only for you. Everything else is in

- **ui-next**: Text | one line under the title, with a link to the full Settings pages
- **action**: the link opens Settings, Calendar Sync (/arm/ui/settings/calendar-sync)

### Loading your settings

- **state**: "Loading", while both settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load your settings

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load your settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again
- **rule**: if only one of the two fails, the other card stays and this replaces the failed one

### Calendar sync

- **ui-next**: Card | title with a Badge after it
- **data**: the advisor's connection. Badge: "Active" tone="success"; "Off" tone="neutral"; "Not connected" tone="neutral"; "Connection problem" tone="danger"

### We can't reach your Google calendar

- **ui-next**: Alert | tone="danger", title "We can't reach your Google calendar", detail the rest
- **state**: State "Connection problem". The title names the provider: Google or Outlook
- **rule**: no reconnect button: the institution manages the connection

### No calendar is connected for you yet

- **ui-next**: Alert | tone="info"
- **state**: State "Not connected": the institution hasn't connected a calendar for this advisor. Replaces the switch and "Online meetings"

### Sync my Google calendar

- **ui-next**: SwitchRow | "Sync my Google calendar" ("Sync my Outlook calendar"), the calendar's address after it, an InfoButton, one line of help
- **action**: saves at once (assumed: OPEN QUESTIONS 2). While saving the switch is disabled. Worked: the Badge changes, toast variant="success" "Calendar sync turned off" / "Calendar sync turned on". Failed: the switch goes back, toast variant="destructive" "Couldn't save. Calendar sync hasn't changed. Try again." (State "Error saving"). Leaving the page while it saves doesn't stop the save
- **phone**: the address goes under the name

### Online meetings

- **ui-next**: LabelValue | "Online meetings" with an InfoButton; on the right the status and a Button
- **data**: the last check: "Not checked"; "Ready" Badge tone="success"; "Not ready" Badge tone="warning"
- **phone**: status and button go under the text

### Check readiness

- **ui-next**: Button | variant="outline", size="sm"
- **action**: asks the provider whether the advisor's mailbox can be used. While it runs: "Checking…" and the button is disabled. Then the status changes in place. Failed: toast variant="destructive" "Couldn't check online meetings. Try again."

### Away message for students

- **ui-next**: Card
- **data**: the signed-in advisor's own away message; the fields are empty when there is none (State "Default")

### Away from

- **ui-next**: DateTimeField in Field | label "Away from", required; date with a calendar, then time
- **action**: marks the card as changed; saved with "Save away message"
- **rule**: required. The time list has every half hour and opens at 8:00 AM. Errors under the field: no date or no time: "Choose a date and time."
- **phone**: "Back on" goes under "Away from"; date and time stay side by side

### Back on

- **ui-next**: DateTimeField in Field | label "Back on", required
- **rule**: required, and later than "Away from". Errors: missing: "Choose a date and time."; not later: "Choose a time after you leave." (State "Dates not valid"). Checked when "Save away message" is pressed

### Message

- **ui-next**: none | needs a new component: rich text editor — label "Message"; toolbar: Undo, Redo, Text style (Normal, Large heading, Medium heading, Small heading, Quote, Bulleted list, Numbered list), Bold, Italic, Underline, Strikethrough, Code, Align (Align left, Align center, Align right, Justify), Insert link, Insert email; the same editor as in Settings, Advising Notes; placeholder "I'm away until Monday. For urgent questions, contact the advising office."
- **action**: every tool changes the selected text, or what is typed next; a list shows its current choice with a tick. "Insert link" and "Insert email" open the dialog below. Nothing is saved until "Save away message"
- **rule**: whether the message is required is OPEN QUESTIONS 6
- **phone**: the toolbar wraps onto a second line

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save
- **state**: only once something in the card has changed (State "Unsaved"). The same row is used by every settings card
- **rule**: leaving the page with unsaved changes asks first: the ConfirmDialog at the end (State "Leaving")
- **phone**: the buttons share the row's full width

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts the dates and the message back as last saved

### Save away message

- **ui-next**: Button | variant="primary"
- **action**: checks the fields, then saves this card. Worked: the row goes away, toast variant="success" "Away message saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving")

### Away from appointments

- **ui-next**: Card

### Away from appointments

- **phone**: the button goes under the text, full width

### Open My Availability

- **ui-next**: AnchorButton | variant="outline", size="sm"
- **action**: opens My Availability in Scheduling, where away periods are set. With unsaved changes above, asks first
- **rule**: while the Appointments tool is off, away periods are set on this page instead (OPEN QUESTIONS 5)

### Insert link

- **ui-next**: DialogWindow | title "Insert link", or "Insert email"
- **ui-next**: Field + TextInput | "Text", what students read, and "Web address" (placeholder "https://"), or "Email address" (placeholder "name@example.edu")
- **action**: "Add" puts the link where the cursor was; "Cancel" closes and changes nothing. "Text" starts with the selected text; left empty, the address itself is shown
- **rule**: address missing or not valid: "Enter a web address that starts with https://." / "Enter an email address, such as name@example.edu."
- **phone**: the two buttons share the width
- **state**: "Adding a link"

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "Your changes to the away message will be lost.", buttons "Keep editing" and "Leave"
- **action**: "Leave" opens the page that was asked for; "Keep editing" closes the dialog
- **state**: "Leaving": a link or Back was pressed with unsaved changes; closing the browser tab shows the browser's own question
