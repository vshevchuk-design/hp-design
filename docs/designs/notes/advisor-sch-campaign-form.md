# New and edit campaign · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Edit campaign | Scheduling › Campaigns › Edit campaign | Advisor > Scheduling |
| New campaign | Scheduling › Campaigns › New campaign | Advisor > Scheduling |

## States to look at

- [1. Basics](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=default)
- [Basics, filled](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=basics-filled)
- [Basics, warnings](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=basics-warning)
- [Basics, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=basics-errors)
- [2. Students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=students)
- [Everyone, with conditions](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=students-everyone)
- [Add a condition](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=students-condition)
- [Students, error](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=students-errors)
- [Add specific students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=add)
- [Exclude students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=exclude)
- [Find a student, no results](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=no-results)
- [3. Message](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=message)
- [Reminders on](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=reminders)
- [Message, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=message-errors)
- [4. Review](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=review)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=error-saving)
- [Leave without saving](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=leave)
- [Edit campaign](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=edit)
- [Edit, students](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=edit-students)
- [Edit, message](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=edit-message)
- [Edit, error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=edit-error)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-campaign-form.html#state=error-loading)

## Page

Scheduling (staff) — New campaign, and Edit campaign

## For

advisors and department staff who invite students to book an appointment

## Purpose

Sets up one invitation: what it promotes, who gets it, what it says and when it runs.

## Looks like

the steps of the New progress report campaign page. The live page is one long form with the same fields; its bar of missing fields is replaced by checks on each step. Names and texts are invented.

## URL

new: /arm/ui/scheduling/staff/campaigns/create; edit: /arm/ui/scheduling/staff/campaigns/&lt;id>/edit. Keep the open step or tab in the address (?step=basics | students | message | review). Nothing typed is kept there.

## Known before load

the signed-in user, the institution, today's date in the institution's time zone; for Edit the campaign's id.

## Data 

(paths seen on the live page)
- Services and the departments that offer them: /scheduling/campaigns/services. Advisor roles: /scheduling/lookups/advisor-role.
- Open times for the chosen service and advisor: /scheduling/campaigns/availability. Regarding values: /scheduling/campaigns/regardings. Variables: /scheduling/campaigns/message-variables.
- Edit also loads the campaign: /scheduling/campaigns/&lt;id>. Which call fills the student preview and its count, the advisors and the condition choices was not identified.

## Actions

move between steps; fill in the fields; add or exclude students by ID; add or remove conditions; find a student in the preview; write the message and the reminder; save the message as the service's default or go back to that default; create or save the campaign; cancel.

## Items

- New: four steps in order, Basics, Students, Message, Review. "Next" checks the step it leaves. A finished step can be opened again from the row of steps.
- Edit: the same Basics, Students and Message as SegmentedTabs, in any order, with one "Save changes". No Review. Single students are added or excluded on the campaign's own page, as live.
- Service in the list: name, then the department, or "&lt;n> departments".
- Students meet with, and the sentence under it:
    Me: "Every student books with you. They're messaged once you have open times for this service."
    A specific advisor: "Every student books with the advisor you choose. They're messaged once that advisor has open times." Adds a required Advisor field.
    Their assigned advisor (default): "Each student books with their own advisor in this department. They're messaged once they have one with open times."
    Their advisor for a role: "Each student books with their advisor in the role you choose. They're messaged once they have one with open times." Adds a required Advisor role field.
    Any department member: "Each student can book with anyone in this department who offers the service. They're messaged once someone has open times."
- Conditions: 13 kinds. Each has one line that explains it and its own fields: Academic level (career, levels, use the end-of-term level); Admit term; Advisor role; Assigned advisor (advisors, or committee members, with a search); Career (career, term); Course section enrollment (career, term, subject, course, class numbers; each waits for the one before; a waitlisted student counts too); Cumulative GPA (minimum, maximum, both included); Enrolled units (term, comparison, units); Enrollment history (subject, catalog number, grade comparison, grade points, term comparison, term; all optional); Expected graduation term; Program status (status, career, program, plan, sub-plan; blank status means Active); Service indicator (codes, reasons, leave out or invite only); Student group (groups, leave out or invite only).
- Comparisons, everywhere: Exactly, At least, At most, More than, Fewer than, Not. For a term they read In, In or after, In or before, After, Before, Not in. The live page prints "≥ (at least)" and so on for both.
- Text styles in the editor: Normal, Large heading, Medium heading, Small heading, Quote, Bulleted list, Numbered list. Align: Left, Center, Right, Justify.
- Variables: Student first name, last name, full name, Department name, Appointment type, Start date, End date. The editor shows them as small blue labels, not as {{student.firstName}}.

## Open questions

1. When do the first invitations go out: on creating, on the start date, or when someone starts a send? The page should say so next to "Create campaign".
2. Choosing "Assigned advisor" on the live page showed an error ("Something went wrong"), so its list of advisors was not seen. Is it every advisor, or only this department's?
3. How added conditions are listed was not seen. Must a student match all of them? "All" is assumed.
4. What may still be changed once invitations have gone out (service, start date, message)? The live edit form leaves everything open, even for an ended campaign.
5. "Save as service default": who may do it, and does it change the message for everyone at once?
6. "Insert as a conditional section": the live menu offers it for Department name, Start date and End date. Assumed: that part of the message is left out when the value is empty.
7. Grade comparison and Grade points belong together, and so do Term comparison and Term. The live page lets you fill in only one of a pair. Here the missing one is asked for: is that right?
8. Longest name, subject and message, and the latest end date.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### New campaign

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New campaign

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Campaigns"
- **action**: a link to Campaigns

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Button | variant="outline", size="base", "Alerts"
- **action**: the same Alerts as on every staff Scheduling page; what it opens is described on the Today page and was not opened from here
- **phone**: icon only

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", "Add appointment"
- **action**: a link to Add appointment (/arm/ui/scheduling/staff/add)
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Loading campaign

- **state**: "Loading": Edit, until the campaign is there. A new campaign shows its form at once; only the service list waits
- **ui-next**: SkeletonLine | the shape of the form

### Couldn't load this campaign

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this campaign", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### Steps

- **ui-next**: Stepper | New only: Basics, Students, Message, Review; done steps have a check mark
- **action**: a done step is a Button that opens it; what was entered stays
- **phone**: only the current step shows its name

### Campaign settings

- **ui-next**: SegmentedTabs | Edit only: Basics, Students, Message; accessible name "Campaign settings"
- **rule**: after a failed check, a tab with an error in it is opened

### Your entries are still here. Try again.

- **ui-next**: Alert | tone="danger", title "Couldn't create the campaign" ("Couldn't save the changes" for Edit), detail "Your entries are still here. Try again."
- **state**: "Error saving" and "Edit, error saving"

### What you're inviting students to

- **ui-next**: Card | title Text as="h3" "Basics"

### Name

- **ui-next**: Field + TextInput | label "Name", required, placeholder "Fall midterm check-in", hint "Helps staff find this campaign."
- **rule**: empty: "Enter a name."

### Students meet with

- **ui-next**: Field + SelectField | label "Service", required, placeholder "Choose a service"; the department in grey after the name
- **action**: choosing one fills the message with that service's default, unless you already changed it, and loads its departments, advisors and Regarding values
- **rule**: empty: "Choose a service." With one department the hint is "Offered by &lt;department>."

### Students meet with

- **ui-next**: Field + SelectField | label "Department", required, hint "This service is offered by several departments. Choose the one this campaign promotes."
- **state**: only when the service has more than one department
- **rule**: empty: "Choose a department."

### Students meet with

- **ui-next**: Alert | tone="warning"; one Alert per warning
- **state**: "Basics, warnings"
- **rule**: neither stops you from going on. No open times: "No open times for this service yet", detail "Students will see an empty schedule until times are added." (for one advisor: "&lt;advisor> has no open times for this service yet"). Not linked: "&lt;department> can't send messages yet", detail "It isn't linked to a Message Center department. Ask an administrator to link it."

### Students meet with

- **ui-next**: RadioGroupField | label "Students meet with", required; choices, sentences and extra fields in ITEMS
- **rule**: "Choose an advisor." / "Choose a role." when the extra field is empty; those fields wait for the service and department

### When it runs

- **ui-next**: Card | title Text as="h3" "When it runs"

### Let invited students book past a usage limit

- **ui-next**: Field + DateField | two: "Start date" (starts as today) and "End date", both required
- **rule**: empty: "Choose a start date." / "Choose an end date." End before start: "The end date must be on or after the start date."
- **phone**: side by side; one under the other below 360px

### Let invited students book past a usage limit

- **ui-next**: SwitchRow | label "Let invited students book past a usage limit", detail below; on by default for a new campaign
- **rule**: only for usage limits set to Overridable, one appointment per student; after that the limits apply again

### Who to invite

- **ui-next**: Card | title Text as="h3" "Who to invite"; a line with the service's name

### Add students or invite everyone who can book this service.

- **ui-next**: InlineAlert | tone="error", "Add students or invite everyone who can book this service."
- **state**: "Students, error"

### Specific students

- **ui-next**: none | needs a new component: settings row — title, one line, one Button at the right
- **ui-next**: Button | variant="outline", size="sm", "Add students"; "Edit list" once there are some
- **action**: opens the panel. The line then says "&lt;n> students"
- **rule**: New only; Edit shows instead "To add or exclude single students, use the campaign's page." with a link to it

### Everyone who can book this service

- **ui-next**: CheckboxRow | label "Everyone who can book this service", detail "New students are invited automatically as they become eligible."
- **action**: shows the conditions and loads the preview

### Only my advisees

- **state**: "Everyone, with conditions"

### Only my advisees

- **ui-next**: CheckboxRow | "Only my advisees"
- **action**: narrows the preview and its count to students you advise

### &lt;!-- action: opens the panel. These students are never invited, also if they mat

- **ui-next**: none | needs a new component: condition row — its name, what was chosen, remove IconButton (aria-label "Remove &lt;condition>")
- **action**: remove takes it away at once and refreshes the preview
- **rule**: a student must match all conditions (OPEN QUESTIONS 3)

### Never invite

- **ui-next**: Field + SelectField | label "Add a condition", placeholder "Choose a condition", the 13 kinds in ITEMS
- **action**: choosing one opens its fields under the list
- **state**: "Add a condition"
- **ui-next**: SelectField, MultiSelectCombobox, TextInput, NumberField, CheckboxRow, RadioGroupField | the fields of that condition; required ones marked
- **ui-next**: Button | variant="outline", size="sm", "Add condition"; and variant="ghost", size="sm", "Cancel"
- **action**: checks the fields, adds the condition to the list, closes the fields, refreshes the preview. Cancel drops them
- **rule**: a required field left empty: "Choose a &lt;field>." or "Enter &lt;field>."; GPA with both empty: "Enter a minimum or a maximum."; Enrollment history with half of a pair: "Choose a grade comparison.", "Enter grade points.", "Choose a term comparison." or "Choose a term."; changing a field clears those that wait for it; a field that waits for another is disabled and says "Choose a career first"

### Never invite

- **ui-next**: Button | variant="outline", size="sm", "Exclude students" or "Edit list"
- **state**: New, only while everyone is invited
- **action**: opens the panel. These students are never invited, also if they match; it applies before the first send

### Who gets it

- **ui-next**: Card | title Text as="h3" "Who gets it"; stays in view on a wide screen while the left side scrolls
- **phone**: under the choices

### Find a student by name or ID

- **ui-next**: Stat | "≈ 7,040", with "students can book this service today"
- **data**: the server's estimate for the conditions; "Counting…" while it refreshes. Only specific students: their number and "students you added"

### Find a student by name or ID

- **ui-next**: SearchField | placeholder "Find a student"
- **rule**: no visible label on purpose; searches name and ID

### No one chosen yet

- **ui-next**: Table | Student, ID; not selectable, only to check who is in
- **ui-next**: EmptyState | "No students match"

### No one chosen yet

- **ui-next**: TablePaginationControl | rows per page 10, 25 or 50
- **phone**: centred, on two lines

### No one chosen yet

- **ui-next**: EmptyState | "No one chosen yet"

### Invitation

- **ui-next**: Card | title Text as="h3" "Invitation"

### Service default

- **ui-next**: DropdownMenu | trigger Button variant="ghost", size="sm", "Service default": Save as service default, Reset to service default
- **action**: Save opens a ConfirmDialog; worked: toast variant="success" "Saved as the default for &lt;service>"; failed: toast variant="destructive" "Couldn't save the default. Try again." Reset puts the service's default subject and message back: toast variant="default" "Message reset"
- **rule**: disabled until a service is chosen

### Subject

- **ui-next**: Field + TextInput | label "Subject", required
- **rule**: empty: "Enter a subject." Starts with the default's subject

### Remind students who haven't scheduled

- **ui-next**: Field + SelectField | label "Regarding", optional, "None" first
- **rule**: disabled with "No values for this department" when the department has none

### Remind students who haven't scheduled

- **ui-next**: none | needs a new component: rich text editor — label "Message", required; toolbar: Insert variable, Insert schedule link, undo, redo, text style, bold, italic, underline, strikethrough, code, align, link, email link
- **ui-next**: DropdownMenu | "Insert variable": the variables in ITEMS, then under "Only when it has a value" the three that can wrap a part of the message
- **action**: a variable, or the link "Schedule an appointment", goes in where the cursor is
- **rule**: empty: "Write the message." Without the schedule link: "Add the schedule link, so students can book." Starts with the service's default, or the institution's; until you change it the hint ends with "This is the institution's default message." ("This is the service's default message.")
- **phone**: the tools wrap onto more rows

### Remind students who haven't scheduled

- **ui-next**: Card | title Text as="h3" "Reminders"; Switch at the right, off by default

### Times are in the institution's time zone. Reminders come from its mailbox.

- **state**: "Reminders on"

### Times are in the institution's time zone. Reminders come from its mailbox.

- **ui-next**: Field + SelectField | three: "Frequency" (Daily, Weekly, Monthly), "Time" (every full hour), "Up to" (1 to 10 reminders). Start as Weekly, 9 AM, 3 reminders; hint "Times are in the institution's time zone. Reminders come from its mailbox."
- **phone**: Frequency and Time side by side, Up to under them

### Reminder subject

- **ui-next**: Field + TextInput | label "Reminder subject", required, hint "Can use the same variables, for example {{meetingType.name}}."
- **rule**: empty: "Enter a subject for the reminder."

### What students see

- **ui-next**: none | the same rich text editor, label "Reminder message", required
- **rule**: empty: "Write the reminder." Without the link: "Add the schedule link, so students can book."

### What students see

- **ui-next**: Card | title Text as="h3" "What students see"; stays in view on a wide screen
- **ui-next**: SegmentedTabs | Invitation, Reminder; only while reminders are on
- **ui-next**: HtmlContent | the subject and message with sample values, updated while typing. The live page opens the same preview with a button
- **phone**: under the form

### What students see

- **ui-next**: Card | one sentence in larger text: who is invited, what for, with whom, when

### What students see

- **ui-next**: Card + DefinitionList | three groups with Text as="h3": Basics, Students, Message; each with a Button variant="link" "Edit", accessible name "Edit &lt;group>"
- **action**: opens that step; Next then goes on from there

### Add students

- **ui-next**: Toolbar | "Step 2 of 4" on the left, two Buttons on the right
- **ui-next**: Button | variant="ghost", "Cancel" on the first step and in Edit, "Back" on the others
- **action**: Cancel leaves for Campaigns (Edit: the campaign); with something entered it asks first. Back keeps everything
- **ui-next**: Button | variant="primary", "Next"; "Create campaign" on Review; "Save changes" in Edit. While saving it is disabled: "Creating…" / "Saving…"
- **action**: Next checks the step; errors show under the fields and the first one gets the focus. Create: worked: opens the new campaign, toast variant="success" "Campaign created". Save: opens the campaign, toast "Changes saved". Failed: the Alert at the top
- **rule**: always active
- **phone**: below 1024px a bar that stays at the bottom of the screen; below 600px the step text is on its own line and the buttons share the width

### Add students

- **ui-next**: Sheet | title "Add students" (or "Exclude students"), Done and Cancel at the bottom
- **state**: "Add specific students" and "Exclude students"
- **ui-next**: Field + TextArea | label "Student IDs", hint "Separate them with spaces, commas or new lines." and the count "&lt;n> students" at the right
- **action**: Done keeps the list in the form; nothing is saved until the campaign is. Cancel, X, Esc or a click outside keeps the list as it was
- **rule**: the same ID twice counts once. An empty list is allowed and removes everyone from it
- **phone**: full screen width

### Cancel

- **ui-next**: DialogWindow | "Insert link" or "Insert email link": one Field, Cancel and Insert
- **rule**: link: "Enter a web address that starts with https://."; email: "Enter an email address."

### Save as the service default?

- **ui-next**: ConfirmDialog | title "Use this message for every &lt;service> campaign?"
- **state**: after "Save as service default"

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", red confirm button
- **state**: Cancel, Back to Campaigns or any link while something was entered; the browser asks the same when the tab is closed
