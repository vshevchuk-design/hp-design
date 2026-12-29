# New and edit degree audit rule · Action Item Automation

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | New and edit degree audit rule |  |

## States to look at

- [New](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=default)
- [New, choosing a flag](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=flag-open)
- [New, filled in](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=filled)
- [New, inserting a tag](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=tags)
- [New, type that sends messages](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=outreach)
- [New, errors](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=errors)
- [New, ID too long](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=too-long)
- [Edit](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=edit)
- [Edit, unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=edit-unsaved)
- [Leaving unsaved](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=leaving)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-au-degree-form.html#state=error-saving)

## Page

ARM Admin — Action Item Automation, New and edit degree audit rule

## For

administrators who create action items for many students at once

## Purpose

Says which off-track flag a rule looks for and which action item each flagged student gets.

## Looks like

the current live form (same fields and choices) in three groups, like New run control. The empty new form, its career and type lists and the "About Policy" help were seen live. NOT SEEN, taken from the texts and queries of the live app: everything that appears after a choice (the registration, outreach and visibility notes, the tags) and the edit page. ARM's starting comments and the tags come from the server and are INVENTED here.

## URL

new /arm/ui/action-item-automation/degree-audit/new; edit /arm/ui/action-item-automation/degree-audit/&lt;id>/edit. What is typed is not kept.

## Known before load

the signed-in user; the institution chosen in Preferences, which is the starting value of Institution.
DATA, all from /arm/api/graphql:
- Flags, each with its label, starting comment, tags and whether it needs a registration period; the address of Process Monitor: DegreeAuditRuleFlags.
- Careers of the chosen institution: DegreeAuditRuleCareers.
- Active action item types of the chosen institution, each with whether students see it, whether it messages them, its due time and reminders: DegreeAuditRuleTypeOptions.
- The rule being edited: DegreeAuditRule. Saving: CreateDegreeAuditRule, UpdateDegreeAuditRule.

## Actions

choose a flag, career, type and policy; insert a tag; create or save; cancel. When editing also: run the rule, open Process Monitor.

## Items

- Flag choice: its label. When chosen, the comment starts from its default and the hint under the comment ends with:
    NotRegistered "Written once, listing every open term the student hasn't registered for."; BlockedByHold "Written once for each hold, one per line."; RecentDfw and CourseRepeats "Written once for each course, one per line."
    needsRegistrationWindow is true: the registration note under the flag. In the sample only NotRegistered has it.
- Tag choice: its label; choosing puts its token in the comment.
- Action item type choice: its name. escalates overdue items = the type has a due time and reminders (assumed from the query); sends student outreach = sendsStudentOutreach.

## Open questions

1. Choosing another flag after the comment was rewritten: the mockup keeps the person's text, although its tags may not work with the new flag. Does the live form replace it, and does the server check tags?
2. Editing: the live app hides the ID field and shows the ID as the page title. Can institution, flag and career really be changed on a saved rule?
3. Changing the institution: the mockup empties career and type, because both lists belong to the institution. Same on the live form?
4. After creating, the live app opens the new rule, where it can be run. The mockup goes back to the list, like New run control. Is that fine?
5. The real starting comments and tags of each flag, for the sample texts.
6. Editing a rule whose type was deleted: the mockup empties the field and says so. Is that what the live form does?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### New degree audit rule

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New degree audit rule

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Degree Audit"
- **action**: a link to Degree Audit

### Process Monitor

- **state**: both only when editing
- **ui-next**: AnchorButton | variant="ghost", size="base", open icon, "Process Monitor": the classic PeopleSoft page, in a new tab
- **rule**: hidden when the user has no address for it
- **phone**: icon only, same accessible name

### Run

- **ui-next**: Button | variant="outline", size="base", "Run"
- **action**: opens the "Run &lt;id>" window of the Degree Audit list (the mockup goes to that page)
- **rule**: disabled while something is unsaved, with the Tooltip "Save your changes before running."

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the rule

- **state**: "Loading", when editing or while the choices are fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the form; no spinner

### Couldn't load this rule

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this rule", message "Nothing has changed. Check your connection and try again.", onRetry: fetches it again

### Couldn't save the rule.

- **ui-next**: Card | three groups with a line between them; group title Text as="h2" and a line of help on the left, fields on the right
- **rule**: the page title in the TopBar is "New degree audit rule"; when editing "Edit rule"
- **phone**: below 1024px the group title goes above its fields; below 768px the card is full width and every field takes a full line

### Couldn't save the rule.

- **ui-next**: Alert | tone="danger", title "Couldn't save the rule.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Run control ID

- **ui-next**: Field + TextInput | label "Run control ID", required, hint "30 characters at most."
- **rule**: empty: "Enter a run control ID." Longer than 30: "Use 30 characters at most." Editing: LabelValue, not a field

### Only works while registration is open.

- **ui-next**: Field + SelectField | label "Institution", required; starts as the one from Preferences
- **action**: loads the careers and types of that institution and empties both fields (OPEN QUESTIONS 3)
- **rule**: empty: "Choose an institution."

### Only works while registration is open.

- **ui-next**: Field + SelectField | label "Off-track flag", required, placeholder "Choose a flag", the flags in ITEMS
- **action**: fills in the comment and turns on Insert tag; a comment already rewritten stays (OPEN QUESTIONS 1)
- **rule**: empty: "Choose a flag."

### Only works while registration is open.

- **ui-next**: Field + SelectField | label "Career", required, placeholder "Choose a career", search inside the list ("Search careers"): it has the focus and is empty each time the list opens; nothing found: "No careers match"
- **rule**: empty: "Choose a career."

### Only works while registration is open.

- **ui-next**: Alert | tone="info", title "Only works while registration is open.", detail "Between registration periods for this career, the rule creates nothing."
- **state**: only for a flag that needs a registration period

### If the student already has an item of this type

- **ui-next**: Field + SelectField | label "Type", required, placeholder "Choose an action item type", search inside the list ("Search types"), as in Career; nothing found: "No types match"
- **rule**: empty: "Choose an action item type." Editing a rule whose type was deleted since: the field is empty from the start, with "This type was deleted. Choose another."

### If the student already has an item of this type

- **ui-next**: Alert | tone="warning", title and detail by type. One run can create many items at once, so it names what follows.
- **state**: only when the chosen type escalates overdue items, sends student outreach, or both
- **rule**: escalates: title "This type escalates overdue items.", detail "One run can create many items at once, so department admins may get many escalation emails together." Outreach: title "This type sends messages to students.", detail "One run can create many items at once, so many students may be messaged at about the same time." Both: title "This type messages students and escalates overdue items.", detail "One run can create many items at once, so many students may be messaged at about the same time, and department admins may get many escalation emails together."

### If the student already has an item of this type

- **ui-next**: RadioGroupField | label "If the student already has an item of this type" (live "Policy"), required, three RadioRows with a line of help each; starts at "Single open item"
- **rule**: the live form hides these explanations behind an info button; here they sit under each choice

### Opening comment

- **ui-next**: Field + TextArea | label "Opening comment", required, hint "Starts from ARM's default for the chosen flag. Tags fill in each student's details." and the flag's own ending (ITEMS); before a flag is chosen "Choose a flag first to start from ARM's default and use its tags."
- **ui-next**: DropdownMenu | behind Button variant="outline", size="sm", "Insert tag": the tags of the chosen flag
- **action**: puts the tag where the cursor is, with a space before it when it follows a word
- **rule**: disabled until a flag is chosen
- **rule**: empty: "Enter a comment."
- **ui-next**: InlineAlert | tone="status", "Students can see this comment on their Records page. Check the wording before saving."
- **state**: only when the chosen type is visible to students

### Cancel

- **phone**: the two buttons share the width

### Cancel

- **ui-next**: AnchorButton | variant="outline": a link back to the list
- **action**: with changes, asks "Leave without saving?" first

### Create rule

- **ui-next**: Button | variant="primary", "Create rule"; editing "Save rule"; while saving it is disabled and says "Saving…"
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Worked: back to the list, toast variant="success" "Rule created" / "Rule saved". Failed: the Alert at the top, nothing is lost
- **rule**: always active

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "Your changes to this rule will be lost.", buttons "Keep editing" and "Leave" (variant="danger")
- **action**: Keep editing closes the window; Leave drops the changes and goes where the person was going
- **state**: leaving by Cancel, the back arrow or any other link with something changed
- **phone**: 16px from the screen edges
