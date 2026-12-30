# Eligibility · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Eligibility rules | Settings › Eligibility | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=default)
- [One department](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=department)
- [All departments](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=all-departments)
- [One service](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=service)
- [Workshop service](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=workshop)
- [No service chosen](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=service-none)
- [Inactive shown](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=inactive)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=empty)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=error-loading)
- [Many rows](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=many)
- [Add rule](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add)
- [Add limit](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-limit)
- [Form errors](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-errors)
- [Add rule, class sections](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-class)
- [Add rule, holds](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-holds)
- [Add rule, past courses](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-history)
- [Add rule, raw JSON](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=add-json)
- [Edit rule](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=edit)
- [Check a student](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=check)
- [Unsaved](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=unsaved)
- [Deactivate](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=deactivate)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-eligibility.html#state=error-saving)

## Page

Settings — Eligibility

## For

staff who manage scheduling settings for the institution (which permission exactly: OPEN QUESTIONS 1)

## Purpose

Decides which students can schedule which services, and how often, and shows which rules a given student passes.

## Looks like

the current live page (same scopes, lists, forms and order), drawn like the HighPoint design pages.

## URL

/arm/ui/settings/eligibility. The live page does not keep the scope, department, service or offering in the address (OPEN QUESTIONS 8).

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Words

an offering is one service in one department. A cohort is one series of a workshop. A narrower rule wins over a wider one: offering or cohort, then service, department, institution.

## Data 

(seen on the live page)
- Rules in a list: GET /scheduling/eligibility-rules, for the chosen scope.
- Scopes: GET /scheduling/eligibility-rules/scopes.
- Rule types with their description and their own fields: GET /scheduling/eligibility-rules/strategy-schemas. The form's "Rule settings" are drawn from it, so a new rule type needs no new screen.
- Departments, services, offerings, cohorts and the service's access facts: which call fills them is not confirmed (OPEN QUESTIONS 2).

## Actions

choose what the rules apply to; show inactive rules; add, edit, deactivate and reactivate a rule; check a student; count the students who qualify; open the service's settings; read more in the Page guide and the info button.

## Items

- Rule row: the rule type, its details in words, where it is set, status, row menu. Badges next to the details: "Term-specific" (amber) when the rule holds for one term only; "Invalid: blocks everyone until fixed" (red, warning icon) when its settings can't be read.
- Rule type (form): its name in the list and one or two sentences about it under the field.
- Rule setting (form): Field with label, hint and required mark from the schema; a list value is a SelectField, several values a MultiSelectCombobox, a number a NumberField, yes/no a CheckboxRow, text a TextInput. Error by kind: "Choose an option for [label]." / "Enter a whole number." / "Enter [label]."

## Open questions

1. Which roles can change rules, and does anyone see them read-only?
2. Which calls fill the departments, services, offerings, cohorts and the access facts.
3. All 15 rule types are drawn. To confirm: what happens when every optional setting is left empty (Cumulative GPA without a minimum or a maximum, Enrollment History with nothing chosen); whether Enrolled Units offers the same six comparisons as Enrollment History; whether the minimum may be above the maximum. On the live page, choosing Assigned Advisor showed "Something went wrong" once; its list of advisors didn't load.
4. The result of "Check a student" and of "Count students" was not opened (real student data). Both are a proposal here.
5. "Set for" names the department or service in the "All departments" and "All services" lists. The live lists don't say it, so several rows look the same. Does the rules call return that name?
6. Raw JSON replaces the fields, as on the live page. When it is turned off again, do the fields take over what was typed there or go back to what they held?
7. Does the live page ask before deactivating a rule? A confirmation is added here, because it opens scheduling to more students at once.
8. Should the scope be kept in the address, so a link can open one department's rules?
9. "Edit service": assumed to open that service on the Services page.
10. What the server uses when an optional choice of a usage limit is left empty.
11. Do usage limits count drop-ins? The live page says both: the rule type's text says drop-in visits aren't limited, the note under a workshop's rules says limits apply to appointments and drop-ins. This page says appointments only.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Settings

- **ui-next**: TopBar | title "Settings" with the institution name under it; search and the global Settings button on the right
- **data**: the institution chosen in Preferences
- **rule**: the menu button of the app's general navigation will stand at the left end of this bar; it is not part of this page and is not drawn here. The settings sections open from the page title, never from that button
- **phone**: side padding 16px; the line under "Settings" is cut with "…"; a tap on it shows all of it. Phone and tablet: search shows only its icon (40×40, with an aria-label), white like the button beside it

### PeopleSoft University · switch institutions in Preferences

- **ui-next**: Popover | the institution line, one line, cut with "…" when it doesn't fit; a tap or click on a cut line opens the whole text under it. When it fits, it is plain text and not a button

### Search settings, lists and guides

- **ui-next**: Button | variant="outline", size="base", search icon, "Search settings, lists and guides", shortcut ⌘K
- **action**: opens the settings search window (Command, at the end of this file)

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Setup Checklist

- **ui-next**: none | needs a new component: settings side menu — grouped links, one group title per group, the current page highlighted (light blue fill, blue semibold text)
- **data**: the settings pages this user may open; Setup Checklist shows "done/required"; System Status shows "Jobs stopped" while a background job hasn't run on schedule
- **rule**: pages the user can't open are not listed; a page with changes not saved yet shows an amber "Unsaved" Badge
- **action**: a group title closes or opens its group; a closed group shows how many pages it holds. Closed groups stay closed on the next page; the group of the open page starts open
- **phone**: below 1024px the same menu drops down from the page title, 8px under it. Phone: as wide as the screen less 16px on each side. Tablet: 320px. It scrolls inside when long and opens at the current page. A tap outside or Escape closes it, choosing a page opens that page

### Eligibility

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Rules to show

- **ui-next**: Card
- **data**: the scopes, departments and services of the institution

### Rules to show

- **ui-next**: InfoButton | aria-label "About rules"; opens a Popover

### Applies to

- **ui-next**: SelectField | label "Applies to"; options Institution, Department, Service; Institution is chosen at first
- **action**: shows that scope's rules below; nothing is saved. Choosing Department or Service adds the fields next to it
- **phone**: the fields go under each other, full width

### Department

- **ui-next**: SelectField | label "Department"; "All departments" first, then the departments by name
- **state**: when "Applies to" is Department or Service

### Service

- **ui-next**: SelectField | label "Service", placeholder "Choose a service"; "All services" first, then the services the chosen department offers, by name
- **state**: when "Applies to" is Service

### Choose a service to see its rules

- **ui-next**: EmptyState | "Choose a service to see its rules"
- **state**: "Applies to" is Service and no service is chosen yet

### Institution rules

- **ui-next**: Card
- **state**: "Applies to" is Institution or Department, or "All services" is chosen
- **data**: the rules of that scope, GET /scheduling/eligibility-rules

### Show inactive

- **phone**: the buttons go under the title, in one row

### Show inactive

- **ui-next**: Button | variant="ghost", size="sm"; "Show inactive" / "Hide inactive"
- **action**: adds inactive rules to the list or takes them out again. Not saved

### Check a student

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Check a student" Sheet
- **rule**: hidden for "All departments" and "All services": a student is checked against one target at a time. The line under the title then says "Choose one department to add a rule or check a student." or "Choose one service to add a rule or check a student."

### Add rule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add rule" Sheet for this target
- **rule**: hidden for "All departments" and "All services"

### Offering

- **ui-next**: Table | columns Rule, Details, Set for, row menu (header "Actions" for screen readers); headers don't sort. The same table is used by every rule list on this page
- **rule**: "Set for" only in "All departments" and "All services" (the department, or the service and department) and for one service (This offering / This cohort, Service, Department or Institution: where the rule comes from)
- **ui-next**: Badge | tone="danger" "Inactive" right after the rule name, on inactive rules only (no Status column); next to the details amber "Term-specific" and tone="danger" "Invalid: blocks everyone until fixed"
- **ui-next**: DropdownMenu | on an IconButton variant="ghost", icon more, aria-label "Actions for" plus the rule and its details. Active rule: Edit, Deactivate (red). Inactive rule: Reactivate
- **action**: Edit opens the Sheet filled in; Deactivate opens the ConfirmDialog; Reactivate saves at once: toast variant="success" "Rule is active again", failed: toast variant="destructive" "Couldn't reactivate the rule. Try again."
- **phone**: below 1024px each row is a card: rule and menu on top; tablet: the facts in columns, label above value; phone: label left, value right
- **state**: "Loading": SkeletonLine rows in place of the list
- **state**: "Error loading": ErrorState, title "Couldn't load the rules", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the rules again
- **state**: "Empty": EmptyState "No rules. Nothing is restricted at this level."; when only inactive rules exist: the same line, and "Show inactive" lists them
- **ui-next**: TablePaginationControl | "Rows per page" 10, 25 or 50 on the left, "1–10 of 58" and page buttons on the right
- **rule**: only when the list has more than 10 rows

### Offering

- **state**: one service is chosen (States "One service" and "Workshop service"): Offering, Access, and then the lists for how that service is scheduled

### Offering

- **ui-next**: SelectField | label "Offering"; one option per department that offers the service; the first is chosen
- **rule**: when one department offers it, or a department is chosen above, there is nothing to choose: LabelValue "Offering" and the department's name instead
- **action**: shows that offering's access and rules
- **phone**: full width

### Access

- **ui-next**: Card
- **data**: three settings of the service, read-only here

### Edit service

- **ui-next**: AnchorButton | variant="outline", size="sm"
- **action**: opens this service on the Services page (OPEN QUESTIONS 9)

### Student self-scheduling

- **ui-next**: DefinitionList
- **phone**: name on the left, value on the right

### Appointments and drop-ins

- **state**: a service scheduled as appointments or drop-ins

### Who can book

- **ui-next**: Card
- **data**: rules of this offering except usage limits
- **state**: empty: EmptyState "No rules. Anyone who can reach this service can book it."

### Check a student

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Check a student" Sheet for this offering

### Add rule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add rule" Sheet with "Applies to" set to this offering

### Limits

- **ui-next**: Card
- **data**: usage limits of this offering
- **state**: empty: EmptyState "No limits on this offering"

### Add limit

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the same Sheet with the rule type already set to Usage Limit

### Students who qualify for this offering

- **ui-next**: Card
- **data**: nothing until the button is pressed; then the number of students who pass every rule of this offering

### Counted only when you ask.

- **ui-next**: InlineAlert | tone="status" "[N] students qualify now"; failed: tone="error" "Couldn't count the students. Try again."
- **state**: after "Count students" (the result is a proposal, OPEN QUESTIONS 4)

### Count students

- **ui-next**: Button | variant="outline", size="sm"
- **action**: counts and shows the number in this card; the button is disabled and reads "Counting…" meanwhile. Nothing is saved
- **phone**: full width, under the text

### Workshops and open sessions

- **state**: a service held as workshops or open sessions

### Who can register

- **ui-next**: Card
- **state**: empty: EmptyState "No rules. Anyone who can reach this service can register."

### Add rule

- **ui-next**: Button | variant="outline", size="sm", plus icon
- **action**: opens the "Add rule" Sheet with "Applies to" set to this cohort

### Cohort

- **ui-next**: SelectField | label "Cohort"; the service's cohorts: series, career and term. The first is chosen
- **action**: shows that cohort's rules

### Add rule

- **ui-next**: Sheet | title "Add rule" or "Edit rule", the target under it
- **state**: after "Add rule" or "Add limit", or Edit in a row menu
- **phone**: the panel takes the full width; the two buttons share its bottom row

### Applies to

- **ui-next**: SelectField | label "Applies to"; "This offering ([department])" and "This service (all departments)"; for a workshop the first is "This cohort ([name])"
- **state**: only when adding from one service's page

### Rule type

- **ui-next**: SelectField | label "Rule type", required, placeholder "Choose a rule type"; the types by name, with the type's description as the hint once chosen
- **data**: strategy-schemas. Exclusive Registration is offered only for workshops, Usage Limit only outside them
- **rule**: disabled when editing: the type of a rule can't change. Error on save: "Choose a rule type."

### Can staff override it?

- **ui-next**: RadioGroupField | label "Can staff override it?"; two RadioRows, each with one line of help
- **state**: once a rule type is chosen
- **rule**: for Usage Limit the second line also says that a campaign can let its invited students book one appointment past the limit. Usage Limit, Student Group and Exclusive Registration start with the second choice, the other 12 types with the first, as on the live page

### Rule settings

- **state**: once a rule type is chosen

### Student groups

- **ui-next**: MultiSelectCombobox | label "Student groups", required; code and name; chosen groups as chips
- **rule**: at least one. Error: "Choose at least one student group."

### Which students can book

- **ui-next**: RadioGroupField | label "Which students can book"; the live page has one checkbox for this, "Treat as allow-list (instead of block-list)": unchecked = block-list, the default

### Limit on

- **ui-next**: SelectField | label "Limit on", required; Appointments, No-shows, Cancellations, Missed appointments cancelled afterwards. Error: "Choose what to limit."

### Maximum

- **ui-next**: NumberField | label "Maximum", required. Error: "Enter a whole number."

### Counted across

- **ui-next**: SelectField | label "Counted across"; Everywhere, This offering only, This service only, This department only

### Period to count

- **ui-next**: SelectField | label "Period to count" (live: "Counted"); Over a rolling window (history), Within the booked day or week
- **rule**: a rolling window shows "Days back", and "Days ahead" when the limit is on appointments; the booked day or week shows "Calendar period". The live form always shows all three with a note saying when they count

### Days back

- **ui-next**: NumberField | "Days back" (live: "Within last N days") and "Days ahead" (live: "Within next N days"), unit "days". Error: "Enter a whole number of days."

### Calendar period

- **ui-next**: RadioGroupField | label "Calendar period" (live: "Calendar bucket"); Per day, Per week; in the institution's time zone

### Which registrations count

- **ui-next**: RadioGroupField | label "Which registrations count" (live: the select "Lifecycle"): Active, the default, or Ever

### Message to the student

- **ui-next**: SelectField, MultiSelectCombobox (chosen values as chips), NumberField, TextInput, RadioGroupField | by the kind of each setting; long lists (advisors, subjects, courses, class numbers, programs, plans) are searched by typing
- **rule**: a field that depends on another is disabled and says what to choose first; changing the first one clears the ones after it
- **rule**: Academic Level: Career*, Term* (after career), Allowed academic levels* (several), "Level to compare" (live: the checkbox "Use end-of-term academic level", off at first)
- **rule**: Admit Term: Admit terms* (several). Expected Grad Term: Graduation terms* (several). Advisor Role: Advisor roles* (several). Assigned Advisor: Advisors* (several)
- **rule**: Career: Career*, Term* (after career). Course-Section Enrollment: Career*, Term*, Subject*, Course*, Class numbers* (several), each after the one before
- **rule**: Cumulative GPA: Minimum and Maximum, both optional; a maximum below the minimum: "Enter a number that isn't below the minimum."
- **rule**: Enrolled Units: Term*, Comparison*, Units*. Enrollment History, all optional: Subject, Catalog number, Grade comparison with Grade points, Term comparison with Term; one of a pair without the other: "Choose a comparison." or "Enter the grade points." / "Choose a term." (proposed)
- **rule**: Program Status, all optional: Status (empty = Active), Career, Program, Plan, Sub-plan
- **rule**: Service Indicator: Indicator codes (several), Indicator reasons (several, optional), "Which students can book" (live: the checkbox "Require the indicator (instead of blocking it)", off at first). The live form doesn't mark the codes as required
- **state**: a list is loading: SelectField disabled, "Loading…". It failed: "Couldn't load the list. Try again." under the field with a link-style Button "Try again"

### Message to the student

- **ui-next**: Field + TextInput | label "Message to the student", optional (live: "Denial message"), hint
- **state**: rule types that have it: Usage Limit and Exclusive Registration do, the others don't

### Show raw JSON (advanced)

- **ui-next**: CheckboxRow | "Show raw JSON (advanced)"; checking it puts a TextArea "Rule settings as JSON" in place of all the fields above, filled with the same settings as text
- **rule**: saved exactly as typed. Error on save: "This isn't valid JSON." Key names here are samples (OPEN QUESTIONS 6)

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: closes the panel; with changes it asks first (Discard changes)

### Add rule

- **ui-next**: Button | variant="primary"; "Add rule" when adding, "Save changes" when editing
- **action**: checks the fields, then saves. The rule works at once. Worked: the panel closes, the list shows the rule, toast variant="success" "Rule added" or "Rule saved". Failed: the panel stays open with everything entered, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Check a student

- **ui-next**: Sheet | title "Check a student", the target under it
- **state**: after "Check a student"
- **phone**: full width

### Student

- **ui-next**: SelectField | label "Student", placeholder "Search by name or ID"; type to search, results show name and ID
- **action**: choosing a student checks them at once and shows the result below. Nothing is saved
- **state**: no match: "No students match" in the list

### Only the rules set at this level are checked. A service or offering can have its

- **state**: after a student is chosen; while checking: LoadingState label "Checking the rules"; failed: ErrorState title "Couldn't check this student", message "Try again in a moment.", onRetry: checks again

### Only the rules set at this level are checked. A service or offering can have its

- **ui-next**: Alert | tone="info"
- **rule**: only for an institution or a department; not for one offering, where every rule is checked

### Deactivate this rule?

- **ui-next**: ConfirmDialog | title "Deactivate this rule?", buttons "Cancel" (variant="outline") and "Deactivate" (variant="danger")
- **state**: Deactivate in a row menu
- **rule**: the message names the rule type, its details and its target: "[Rule type]: [details] will stop applying to [target]. Students it stops now will be able to book." Then "You can reactivate it later."
- **action**: Deactivate saves at once: the row leaves the list (or turns inactive while inactive rules are shown), toast variant="success" "Rule deactivated". Failed: the window stays open, toast variant="destructive" "Couldn't deactivate the rule. Try again."
- **phone**: the two buttons share the full width

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", buttons "Keep editing" (variant="outline") and "Discard changes" (variant="danger")
- **state**: Cancel, the X, Escape or a click outside a side panel in which something was changed. With no changes the panel just closes
- **action**: "Discard changes" closes the panel, nothing is saved; "Keep editing" goes back to it
- **phone**: the two buttons share the full width

### Page guide

- **ui-next**: SlideOverPanel | right, 480px, title "Page guide", with an overlay
- **data**: the text for this page: about, guides ("How to"), terms. A page without guides or terms leaves those parts out
- **action**: "Page guide" beside the page title opens it; X, Escape or a click outside closes it
- **phone**: the panel covers the whole width

### How to

- **ui-next**: Accordion | one guide open at a time, the first one open; steps are a numbered list
- **action**: "Show" scrolls to that setting and outlines it for 2.4 seconds; the panel closes first. A step about another page opens that page at the setting

### Move

- **ui-next**: Command | in a Dialog 640px wide, at the top of the window so it doesn't move as results change; placeholder "Search settings, lists and guides"
- **data**: every setting, list, guide and term on the pages this user may open, with the setting's current value
- **action**: opens with a click on the search button, ⌘K (Ctrl K) or "/". Results appear while typing. Up and Down move, Enter or a click opens the page at that setting and outlines it; a guide or a term opens the Page guide at it. Escape, X or a click outside closes it. An example fills the field
- **rule**: every word must match; "quotes" match a phrase; in: is a page or group, is: is on, off or changed, type: is setting, section, list, guide or term. A group name beside other words narrows too. What was understood shows as chips under the field; removing a chip takes that word out
- **state**: empty field: eight examples. Nothing found: "No settings match …" with a hint
- **phone**: the window covers the whole screen; the keyboard hints are hidden
