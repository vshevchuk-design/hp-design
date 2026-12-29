# LMS event push · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| LMS event push | Action Item Automation › LMS Event Push | Automation > Action Item Automation |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=default)
- [No events for a day](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=no-events)
- [Failed events](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=failed)
- [Add rule](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=add)
- [Add rule, tags](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=add-tags)
- [Add rule, course completed](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=add-completed)
- [Add rule, errors](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=add-errors)
- [Edit rule](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=edit)
- [Rule, error saving](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=rule-error)
- [Delete rule](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=delete)
- [Delete rule, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=delete-error)
- [Many rules](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=many)
- [Unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=unsaved)
- [Leaving unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=leaving)
- [New addresses](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=regenerate)
- [New addresses, error](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=regenerate-error)
- [Turned off](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=off)
- [Not set up](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=not-set-up)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-au-lms.html#state=error-saving)

## Page

ARM Admin — Action Item Automation, LMS Event Push

## For

administrators who connect Canvas to ARM

## Purpose

Creates action items by itself when something happens in Canvas, and shows whether events still arrive.

## Looks like

the current live page (same three parts, fields and choices) in another order: is it working, the rules, then the connection, which is set once. The failed events table, the confirmations and the messages come from the texts of the live app; that table was not on the live page because nothing had failed. All sample values are invented.

## URL

/arm/ui/action-item-automation/lms. The institution is not kept in the address (OPEN QUESTIONS 2).

## Known before load

the signed-in user; the institution chosen in Preferences, the starting value of Institution.

## Data

everything of the chosen institution (on or off, addresses, Canvas account ID, health figures, failed events, rules, active action item types): /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

change institution; replay a failed event; add, edit, turn on or off, delete a rule; turn the push on or off; copy an address; make new addresses.

## Items

- Rule row: the event; the condition in words; action item type; policy; on or off.
- Events. For each: condition field and its starting value; condition in the table; starting comment; tags that can be used.
    Grade change: "Create when the grade is below (%)" 60; "Grade below 60%"; "Low grade ({score}). Outreach recommended."; score, courseName, assignmentTitle, course_id.
    Course grade change: "Create when the course grade is below (%)" 60; "Course grade below 60%"; "Low course grade ({current_score}%). Outreach recommended."; current_score, final_score, courseName, course_id.
    Grade override: "Create when the overridden grade is below (%)" 60; "Overridden grade below 60%"; "Grade override ({override_score}%). Outreach recommended."; override_score, courseName, course_id.
    Missing submission: "Create when missing assignments reach" 1; "At least 1 missing assignment"; "Missing submissions ({missingCount}). Outreach recommended."; missingCount, assignment, course, dueAt.
    Inactive login: "Create when inactive for (days)" 14; "No login for 14 days"; "No login for {daysSinceLogin} days. Outreach recommended."; daysSinceLogin, lastLoginAt.
    Course completed: no field, the text "Fires on every course completed event."; "Every time"; "Course milestone reached for {courseName}. Please review."; courseName.
    Every event also has eventType, occurredAt, lmsUserSisId (seen on the live page for Grade change; assumed for the others).
- Failed event row: the event and its time, the error, the number of attempts, Replay.

## Open questions

1. Which GraphQL queries fill which part.
2. Should the chosen institution be kept in the address?
3. Does a rule's switch save at once on the live page? The mockup assumes it does.
4. The Canvas account ID was disabled on the live page, already filled in. Is it locked once known? The mockup shows it as text then, and a field only while it is empty.
5. What the live page shows before the first save was not seen; only its text "Save to generate a webhook URL".
6. The amber warning on the live page was shown with the push on. Is it hidden while the push is off? Assumed yes.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Action Item Automation

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Run Controls

- **ui-next**: Tabs | the pages of Action Item Automation; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Institution

- **ui-next**: Toolbar | institution on the left; on the right Badge "Event push on" tone="success" or "Event push off" tone="neutral", as last saved
- **phone**: the select takes the full width, the badge under it

### Institution

- **ui-next**: Field + SelectField | label "Institution", visible, in front of the select
- **action**: loads everything below for that institution; with unsaved connection changes asks first (the ConfirmDialog at the end)

### Loading LMS event push

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the three cards; no spinner

### Couldn't load LMS event push

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load LMS event push", message "Nothing has changed. Check your connection and try again.", onRetry: fetches everything again

### Health

- **ui-next**: Card | title Text as="h2" "Health" (live "Health & Monitoring"), one line of help

### Failed events

- **ui-next**: Alert | "No events for a day": tone="warning", title "No events for more than 24 hours.", detail "Canvas may have turned the subscription off. Check Canvas Data Services."
- **ui-next**: Alert | "Turned off": tone="info", title "Event push is off.", detail "New Canvas events don't create action items. Turn it on under Canvas connection."
- **ui-next**: Alert | "Not set up": tone="info", title "Canvas isn't connected yet.", detail "Save the connection below to get an address, then paste it into Canvas Data Services."
- **rule**: one at a time; "Canvas connection" is a link to that card

### Failed events

- **ui-next**: Stat | six; the label with an InfoButton after it, the value under it
- **data**: the live names are Last Event, Buffer Depth, Dead-Letters, Verification Failures, Cross-Check Mismatches, Max Ack Latency (ms)
- **rule**: nothing received yet: "–" for the last event and the slowest answer, 0 for the rest. Failed events above 0 is red
- **phone**: three in a row from 768px, two below

### Failed events

- **ui-next**: Table | title Text as="h3" "Failed events" (live "Dead-Lettered Events"); columns Event, Error, Attempts, and a last column with only a screen-reader heading "Actions"
- **state**: only when there are failed events
- **ui-next**: Button | variant="outline", size="sm", "Replay", accessible name "Replay event &lt;id>"
- **action**: puts the event back in the line; the row goes, toast variant="success" "Event queued for replay". Failed: toast variant="destructive" "Couldn't replay the event. Try again."
- **phone**: cards below 1024px

### Trigger rules

- **ui-next**: Card | title Text as="h2" "Trigger rules", one line of help, "Add rule" on the right
- **ui-next**: Table | columns When, Action item type, If one exists (the policy), On, and a last column with only a screen-reader heading "Actions"
- **ui-next**: Switch | aria-label "&lt;event>, &lt;condition>"
- **action**: saves at once (OPEN QUESTIONS 3), toast variant="success" "Trigger rule saved". Failed: the switch goes back, toast variant="destructive" "Couldn't save the rule. Try again."
- **ui-next**: IconButton | variant="ghost", size="sm", two: edit "Edit rule: &lt;event>" opens the form; trash "Delete rule: &lt;event>" asks first
- **ui-next**: EmptyState | "No trigger rules yet"
- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 and page buttons, under the table
- **rule**: hidden while there are no rules
- **phone**: cards below 1024px: event and condition with the switch top right, then type and policy, Edit and Delete at the bottom left

### Add rule

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add rule"
- **action**: opens the form with Grade change chosen

### Canvas connection

- **ui-next**: Card | title Text as="h2" "Canvas connection" (live "Canvas Event Push")

### Create action items from Canvas events

- **ui-next**: SwitchRow | label "Create action items from Canvas events", help, "On" / "Off" in words before the switch
- **action**: marks the card as changed; nothing happens until Save connection

### Webhook URL, IScript

- **ui-next**: Field + TextInput | two, read only: "Webhook URL, IScript" and "Webhook URL, Integration Broker"
- **ui-next**: Button | variant="outline", copy icon, "Copy", accessible names "Copy IScript webhook URL", "Copy Integration Broker webhook URL"
- **action**: copies the address, toast variant="success" "Copied to clipboard". Failed: toast variant="destructive" "Couldn't copy it. Try again."
- **rule**: before the first save the fields are empty with the placeholder "Save to get an address" and Copy is disabled. The addresses hold a secret key: whoever has one can send events
- **phone**: Copy stays beside the field, icon only

### Make new addresses

- **ui-next**: Button | variant="link", "Make new addresses" (live "Regenerate URL")
- **action**: asks first
- **state**: only when there are addresses

### Canvas root account ID

- **ui-next**: Field + TextInput | label "Canvas root account ID", optional, hint "Leave it empty to take it from the first event. Events from another account are dropped."
- **state**: only while no ID is known; once known, LabelValue with the same help (OPEN QUESTIONS 4)

### Unsaved changes

- **ui-next**: none | needs a new component: card save row, the same one the Settings pages use: amber "Unsaved changes" Badge, Cancel, Save
- **state**: once something in this card has changed; in "Not set up" Save connection is always there, without the badge and Cancel
- **phone**: the badge on its own line, the buttons share the width under it

### Save connection

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: Worked: toast variant="success" "Connection saved", the badge at the top follows; the first time the addresses appear. Failed: toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Close

- **ui-next**: DialogWindow | title Text as="h2" "Add trigger rule" or "Edit trigger rule"; Cancel and Add rule / Save rule at the bottom
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"
- **action**: X, Cancel, Esc or a click outside closes it and drops what was typed
- **phone**: 16px from the screen edges, fields one under another, scrolls inside

### Couldn't save the rule.

- **ui-next**: Alert | tone="danger", title "Couldn't save the rule.", detail "Your entries are still here. Try again."
- **state**: "Rule, error saving"

### Part of the page

- **ui-next**: Field + SelectField | label "Canvas event", the six events (ITEMS)
- **action**: changes the condition field, its value and the tags; the comment too, unless it was rewritten

### Comment

- **ui-next**: Field + NumberField | label and starting value by event (ITEMS); Course completed: only the text
- **rule**: empty or not a number: "Enter a number." Percent: 0 to 100, "Enter a number from 0 to 100." Others: 1 or more, "Enter 1 or more."

### Comment

- **ui-next**: Field + SelectField | label "Action item type", required, placeholder "Choose a type", the institution's active types
- **rule**: empty: "Choose an action item type."

### Comment

- **ui-next**: Field + SelectField | label "If the student already has one" (live "Duplication Policy"), starts at "Single open item"; the hint explains the choice: No duplicate items "Create nothing if they have one, open or closed."; Single open item "Create nothing if they have an open one."; Always issue "Create a new one every time. Use it only when repeating is intended."

### Comment

- **ui-next**: Field + TextArea | label "Comment", hint "The first comment on the action item. Tags are replaced with the event's own values."
- **ui-next**: DropdownMenu | behind Button variant="outline", size="sm", "Insert tag" (live "Insert Merge Tag"): the tags of the chosen event
- **action**: puts the tag where the cursor is
- **rule**: a tag of another event: "These tags don't work with this event: {score}." Nothing is saved until it is fixed

### Delete this trigger rule?

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: checks the fields, saves; the window closes, toast variant="success" "Trigger rule saved". Failed: the Alert
- **rule**: always active; the live one is disabled without saying why

### Delete this trigger rule?

- **ui-next**: ConfirmDialog | title "Delete this trigger rule?", text "“&lt;event>: &lt;condition>” will stop creating action items. The ones it already created stay. This can't be undone.", buttons "Keep it" and "Delete" (variant="danger")
- **action**: the row goes, toast variant="success" "Trigger rule deleted". Failed: the window stays, InlineAlert tone="error" "Couldn't delete it. Try again."

### Make new webhook addresses?

- **ui-next**: ConfirmDialog | title "Make new webhook addresses?", text as shown, buttons "Keep current" and "Make new addresses" (variant="danger")
- **action**: both addresses change at once, toast variant="success" "New addresses are ready. Update Canvas Data Services." Failed: the old ones keep working, InlineAlert tone="error" "Couldn't make new addresses. The current ones still work."

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "Your changes to the Canvas connection will be lost.", buttons "Keep editing" and "Leave" (variant="danger")
- **state**: another institution or a link to another page is chosen while the connection card has unsaved changes
- **action**: Keep editing closes the window and keeps the institution. Leave drops the changes and goes on
