# Progress Report Settings · Progress Reports

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Progress report settings (admin) | Progress report settings | Advisor > Progress Reports |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=unsaved)
- [Reminder error](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=reminder-error)
- [Question errors](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=question-errors)
- [Turning off](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=turning-off)
- [Turn off, confirm](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=confirm-off)
- [Turned off](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=off)
- [Bounced addresses](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=bounced)
- [Many bounced](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=many)
- [Email preview](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=email)
- [Leaving unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=leaving)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-pr-settings.html#state=error-saving)

## Page

ARM Admin — Progress report settings

## For

Progress Reports administrators

## Purpose

Sets what every progress report campaign starts with, for the whole institution, and lists instructor addresses that bounced.

## Looks like

the Settings view the team already agreed in advisor-progress-reports.html (same cards, wording and reminder strip), with what the live page has on top of it. Each card saves by itself, as on the live page.

## URL

/arm/ui/progress-reports/admin/settings; nothing else is kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences, never from the address.

## Data 

(paths seen on the live page; matched to the cards by their names, not by reading the answers, OPEN QUESTIONS 1)
- On or off, response window, reminders, replies: /progress-reports/api/admin/config
- Question and concerns: /progress-reports/api/admin/template
- Address type and where it is set: /progress-reports/api/admin/email-type
- How many instructors have no address of that type: /progress-reports/api/admin/preflight
- Bounced addresses: /progress-reports/api/admin/suppression

## Actions

turn progress reports on or off for advisors; set the response window and reminders; edit the question and concerns; open the instructor's form; preview the request email; choose where replies go; go to the setting that decides the address type; let a bounced address be tried again; go back to Progress Reports. Every card with fields has its own Cancel and Save.

## Items

- Reminder strip: "Day 0 Request email", one step per reminder ("Day &lt;n x days apart> Reminder &lt;n>"), "Day &lt;response window> Responses close". More than 6 reminders: the first 6, then "… &lt;N> more". A reminder on or after the closing day is red.
- Concern: TextInput with a screen-reader label "Concern &lt;n>"; the text is used word for word on the instructor's form and in the advisors' filter. Its error is in the note on the part.
- Bounced address row: address, instructor, date it bounced ("Mon D", with the year when it isn't this one), the reason in words, Try again.

## Open questions

1. Data source: which call fills which part, and whether one slow or failed call should hold back the whole page or only its card. The mockup treats the page as one.
2. Concerns: the live page only shows them, it has no way to change their wording. The agreed design lets an admin edit the wording. Can they be edited?
3. Turning off: the live page says it stops new campaigns, sends and reminders for the whole institution. The team decided (Dec 16, 2026) that it stops only new campaigns by advisors; admins can still start them and sent campaigns carry on. The page says what the team decided, so the system has to change to match.
4. "Progress reports at your institution", "Deadline and reminders" and "Replies go to the advisor" are one form with one Save on the live page. Can each be saved without sending the other two?
5. The bounced list was empty on the live page. Which facts are stored about a bounce (instructor, date, reason)?
6. When few instructors have no address, should the box be amber, or not shown? The live page always shows the number and says "if that number is large".
7. Request email: the live preview has the subject "Progress report request: &lt;campaign name>" and no deadline line. The agreed design puts the deadline in both. Which one is sent?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Progress report settings

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Progress report settings

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Progress Reports"
- **action**: a link to Progress Reports

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Set what every progress report campaign starts with. Only administrators see thi

- **ui-next**: Text as="p", then Badge | appearance="tint": "On" tone="success", "Off" tone="neutral"
- **data**: whether progress reports are on, as last saved; it does not follow the switch until the card is saved
- **rule**: hidden while loading and when loading failed. Screen readers hear "Progress reports: On"
- **phone**: the badge wraps under the text

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load progress report settings

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load progress report settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the settings again

### Progress reports at your institution

- **ui-next**: Card

### Let advisors run progress reports

- **ui-next**: SwitchRow | label, one line of help, "On" / "Off" in words before the switch
- **action**: marks the card as changed; nothing happens until "Save setting"

### Advisors can't start campaigns.

- **ui-next**: Alert | tone="warning", title "Advisors can't start campaigns."
- **data**: how many campaigns are open now
- **state**: while the switch is off. Not saved yet (State "Turning off"): "Once you save, only admins can create new ones. The 2 open campaigns carry on as usual." Saved (State "Turned off"): "Only admins can create new ones. The 2 open campaigns carry on as usual." One: "The 1 open campaign carries on as usual." None: leave the sentence out

### Unsaved changes

- **ui-next**: none | needs a new component: card save row — amber "Unsaved changes" Badge, Cancel, Save; the same row the Settings pages use
- **state**: only once something in this card has changed. The same in every card below
- **rule**: leaving the page with unsaved changes asks first, see the "Leave without saving?" note
- **phone**: the badge on its own line, the two buttons share the width under it

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts this card back as last saved

### Save setting

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…". The same in every card
- **action**: turning off asks first (the "Turn off progress reports?" note); turning on saves at once. Saves only this card. Worked: the row closes, the Badge at the top changes, toast variant="success" "Setting saved". Failed: the changes stay, toast variant="destructive" "Couldn't save. Your changes are still here. Try again." (State "Error saving"; the same failure message in every card)

### Deadline and reminders

- **ui-next**: Card
- **rule**: while progress reports are off for advisors this card and the next two are drawn paler; they still work, because admins can still run campaigns

### Response window

- **ui-next**: NumberField | label "Response window", minus and plus buttons, the unit "days" after it
- **rule**: a whole number from 1 to 365. Otherwise, under the strip: "The response window needs at least 1 day." or "The response window can be 365 days at most."
- **phone**: the field goes under its text

### Automatic reminders

- **ui-next**: two NumberFields in one sentence: "Send [2] reminders, [1] days apart" | labels for screen readers "Number of reminders" and "Days between reminders"
- **rule**: reminders 0 to 20, days apart 1 to 365. With 0 reminders "days apart" is hidden and the sentence is "Send [0] reminders". "reminder" and "day" when the number is 1; with 1 reminder the sentence ends "&lt;n> days after the request"
- **phone**: the sentence wraps; a field is never split from its word

### What an instructor who doesn't respond gets

- **ui-next**: none | needs a new component: reminder strip — an ordered list of small boxes with arrows between them; request blue, reminders amber, close grey, a reminder that is too late red
- **data**: worked out from the three numbers above, on every change (ITEMS)
- **ui-next**: InlineAlert | tone="error", under the strip
- **rule**: a reminder on or after the closing day: "Reminder &lt;n> would go out on day &lt;d>, when responses have already closed (day &lt;window>). Send fewer reminders, space them closer, or make the window longer." The fields turn red too, and Save doesn't save until it is fixed (State "Reminder error"). A number out of range: "Send 20 reminders at most." / "Leave 1 to 365 days between reminders."
- **phone**: the strip wraps onto more lines

### Unsaved changes

- **action**: checks the numbers; a problem moves to the field and nothing is saved. Success toast "Deadline and reminders saved". Campaigns already sent keep their own dates

### What instructors are asked

- **ui-next**: Card

### What instructors are asked

- **ui-next**: AnchorButton | variant="link", "Preview the form": a link to the instructor's form with this question and these concerns, as last saved

### Question

- **ui-next**: Field + TextArea | label "Question", required, hint "Shown above the student list on the form."
- **rule**: empty: "Enter a question."

### Concerns an instructor can flag

- **ui-next**: Field + TextInput | one per concern (ITEMS), under the group label "Concerns an instructor can flag" and its hint
- **rule**: concerns can be reworded, not added or removed. Whether they can be edited at all is OPEN QUESTIONS 2. Empty: "Enter a name for this concern."

### Unsaved changes

- **action**: checks the fields; an empty one shows its error and gets the focus, nothing is saved. Success toast "Question and concerns saved"

### Instructor email

- **ui-next**: Card

### Request email

- **ui-next**: Button | variant="outline", size="sm", mail icon, "Preview email"
- **action**: opens the "Instructor email" DialogWindow. Nothing is sent
- **phone**: the button goes under the text

### Replies go to the advisor

- **ui-next**: SwitchRow | label, help, "On" / "Off" in words before the switch
- **action**: marks the card as changed; saved with "Save replies"

### Instructor address used

- **ui-next**: LabelValue | two read-only rows: "Instructor address used" and "Where it comes from", each with one line of help
- **data**: the address type's code and name; where it is set
- **phone**: the value goes under its text

### 87 of 89 instructors have no MSFT (Microsoft) address

- **ui-next**: Alert | tone="danger", title "&lt;N> of &lt;all> instructors have no &lt;address type> address — they won't get progress report emails.", detail as shown
- **ui-next**: AnchorButton | variant="link", "Change it in ARM Global Settings": a link to the staff email type setting
- **data**: instructors teaching this term or next, and how many of them have no address of this type
- **rule**: hidden when every instructor has one. The detail sentence is for a large share only (OPEN QUESTIONS 6)

### Addresses that bounced

- **ui-next**: Card
- **ui-next**: Table | columns Address, Instructor, Bounced, Reason, and a last column with only a screen-reader heading "Actions"; newest first
- **ui-next**: EmptyState | "No addresses have bounced"
- **ui-next**: Button | variant="outline", size="sm", "Try again", accessible name "Try &lt;address> again"
- **action**: takes the address off the list at once, no Save needed. Nothing is emailed now. Worked: toast variant="success" "&lt;Instructor>'s address will be tried again on the next campaign". Failed: the row stays, toast variant="destructive" "Couldn't remove the address. Try again."
- **phone**: below 1024px every row is a card. Tablet: the address on top, Instructor, Bounced and Reason side by side, label above value. Phone: one line each, label and value; Try again full width at the bottom

### Instructor email

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, "1–25 of 58" and page buttons on the right
- **rule**: only when there are more than 25 addresses (State "Many bounced")
- **phone**: centred, the two parts wrap onto two lines

### Instructor email

- **ui-next**: DialogWindow | title Text as="h2" "Instructor email", one line under it, Close at the bottom
- **state**: "Email preview", after "Preview email"
- **data**: the saved question and response window; the rest is sample text. The sender, the deadline and the subject are filled in from the campaign when it is sent
- **ui-next**: DefinitionList | From, Reply to, Subject. "Reply to" follows the saved reply switch: on "The advisor, or your institution's address if they have none"; off "Your institution's address"
- **rule**: "Open the progress report" is a picture of the button in the email, not a control
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### From

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Close

- **ui-next**: Button | variant="outline"

### Turn off progress reports?

- **ui-next**: ConfirmDialog | title "Turn off progress reports?", buttons "Keep them on" and "Turn off" (variant="danger")
- **state**: "Turn off, confirm": Save setting pressed with the switch off while it is saved as on
- **action**: "Turn off" saves the card, then the toast and failure of its note. "Keep them on", Esc or a click outside closes this and leaves the change unsaved

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", buttons "Keep editing" and "Discard changes" (variant="danger")
- **state**: "Leaving unsaved": Back or any link on this page while a card has unsaved changes. Closing the browser tab shows the browser's own question
- **action**: "Discard changes" goes to where the link leads; nothing is saved
