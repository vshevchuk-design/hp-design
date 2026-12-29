# New and edit workshop · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New workshop | Scheduling › Workshops › New workshop | Advisor > Scheduling |
| Edit workshop | Scheduling › Workshops › Edit workshop | Advisor > Scheduling |

## States to look at

- [New](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=default)
- [Filled in](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=filled)
- [Repeating, conflicts](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=repeating)
- [For a course](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=course)
- [No limit, all students](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=no-limit)
- [Two series](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=two)
- [Minimum sessions](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=minimum)
- [Errors](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=errors)
- [Edit](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=edit)
- [Edit, for a course](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=edit-course)
- [Edit, error](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=edit-errors)
- [Leaving](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=leave)
- [Checking conflicts](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=checking)
- [Check failed](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=check-failed)
- [Many conflicts](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=error-saving)
- [Edit, error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-workshop-form.html#state=edit-error-saving)

## Page

Scheduling (staff), New workshop and Edit workshop

## For

advisors and department staff who may create workshops

## Purpose

Creates a workshop together with its first series and all their sessions, or changes the name and description of one that exists.

## Looks like

the live form regrouped in the same way as Add appointment: the form on the left, a summary with the button beside it. The chips of missing fields in the live bar at the bottom are the list "Still needed" in the summary. Names are invented samples.

## URL

/arm/ui/scheduling/staff/workshops/create and /workshops/&lt;id>/edit. Nothing typed is kept in the address.

## Known before load

the signed-in person (chosen as the organizer) and their department.

## Seen live

both forms, with every switch and choice turned on without saving. A course and a term were not chosen, so the class section part and the error texts come from the app's own texts.

## Data

- Careers and terms: /scheduling/lookups/career, /scheduling/lookups/term (seen); organizers: /scheduling/lookups/organizers (seen); locations: /scheduling/lookups/locations (seen)
- Subjects: /scheduling/lookups/subject (seen when the course switch was turned on)
- Clashes of the planned dates: /scheduling/calendar-conflicts-check (seen: it ran when the form opened and again after changes)
- Edit: the workshop from /scheduling/workshops/api/workshops/&lt;id>
- Departments, courses and class sections: OPEN QUESTIONS 1

## Actions

fill in the workshop and one or more series; add, fold and remove a series; leave out dates; create; or change the name and description and save.

## Items

- Series: seats or no limit; who can register; career and term; when registration opens and closes; the rule that closes it; organizer; location; one date or a repeating pattern; the length. Every series has the same fields.
- The head of a series: "Series 1", and when folded a short line of what is chosen, for example "2027 Spring, Undergraduate · 12 sessions · 20 seats".
- Date in the preview: Session (blue); On the organizer's calendar or teaching (amber); Holiday or exam (red); Another appointment or session (violet); Left out (grey, struck through).
- Location: how people meet and where: "In person · Library, Room 214", "Phone · &lt;number>", "Virtual · &lt;link>". A list set up by the department, with search inside.

## Open questions

1. Where departments, courses and class sections come from.
2. Are Department, Organizer, Career and Term the only required fields besides the name and the seats? That is what the live form lists; Location, both registration dates and the description can be left empty.
3. Does a clash ever stop the workshop from being created? Nothing on the live page says so; here it only warns.
4. The same preview in another form has a "Skip" for a date. Does it also work here? Drawn as in Add appointment.
5. With both a closing date and a "Close registration" rule, which one wins? Drawn as: whichever comes first.
6. "Minimum sessions" is asked for only with the second rule. Is there another place where a minimum is set?
7. What is the series called? The live form has no name field; it becomes "Series 1", "Series 2" and can be renamed later in Manage series.
8. Can the department of a workshop change later? The live Edit form doesn't show it.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### New workshop

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### New workshop

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Workshops"
- **action**: a link to Workshops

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

### Loading the form

- **state**: "Loading": while the lists for the form are being fetched, or the workshop when editing
- **ui-next**: SkeletonLine | the shape of the form and the summary

### Couldn't load the form

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the form", message "Check your connection and try again.", onRetry: fetches the lists again

### &lt;!-- ui-next

- **phone**: one column below 1024px, the summary with the button under the form

### Workshop

- **ui-next**: Card | Text as="h2" "Workshop"
- **ui-next**: Field + TextInput | "Workshop name", required, placeholder "For example, Math tutoring drop-in"
- **rule**: empty: "Enter a name."
- **ui-next**: Field + SelectField | "Department", required, starts with the signed-in person's department
- **rule**: empty: "Choose a department."
- **ui-next**: Field + TextArea | "Description", optional
- **ui-next**: SwitchRow | "Supplemental Instruction for a course", hint "Links the workshop to one course. This can't be changed later."
- **action**: on shows Subject and Course; off empties them
- **ui-next**: Field + SelectField | "Subject" and "Course", both required while the switch is on, with search inside; Course waits for Subject: "Choose a subject first"
- **rule**: "Choose a subject." "Choose a course." Changing the subject empties the course and the class sections
- **phone**: fields side by side go one under another

### Add another series

- **ui-next**: CollapsiblePanel | one per series, Text as="h2" "Series 1"; folded: a line of what is chosen (ITEMS)
- **ui-next**: Button | variant="ghost", size="sm", "Remove", accessible name "Remove series 2"
- **rule**: only when there is more than one series. Removes it at once; the others are numbered again
- **ui-next**: Field + NumberField | "Seats", required, starts at 20; Switch "No limit" beside it disables it
- **rule**: "Enter a whole number, 1 or more."
- **ui-next**: RadioGroupField | "Who can register": "Students in the career and term below" (at first), "All students". With All students the hint under Career and Term says "Used only for holidays and term dates. It doesn't limit who can register."
- **ui-next**: Field + SelectField | "Career" and "Term", both required; Term waits for Career: "Choose a career first"
- **rule**: "Choose a career." "Choose a term." Changing the career empties the term
- **ui-next**: Field + SelectField | "Class section", optional; hint "Warns about class meetings and skips exam days in the schedule."
- **state**: only for a course, after the term is chosen
- **ui-next**: CheckboxRow | "Only students enrolled in this section can register"
- **rule**: disabled until a section is chosen
- **ui-next**: Field + DateTimeField | "Registration opens" and "Registration closes", optional: empty means from now, and until the rule below
- **rule**: closes before opens: "This must be after registration opens."
- **ui-next**: RadioGroupField | "Close registration", three choices with a hint each: "After the first session starts", "When the minimum can't be reached any more", "Never"
- **ui-next**: Field + NumberField | "Minimum sessions", required, empty at first
- **state**: only with the second choice
- **rule**: "Enter a whole number, 1 or more."
- **ui-next**: Field + SelectField | "Organizer", required, starts with the signed-in person; "Location", optional, "No location"; both with search inside
- **rule**: "Choose an organizer."
- **ui-next**: RadioGroupField | "Schedule": "One session" (at first), "Repeats"
- **ui-next**: Field + DateField "First session", Field + TimePicker "Starts", Field + NumberField "Length" in minutes, starts at 60
- **rule**: the date is empty at first on purpose; the live form fills in today, which is easy to create by accident. "Choose a date." "Choose a time." "Enter a whole number, 1 or more."
- **ui-next**: RadioGroupField | "How often": Weekly, Daily; NumberField "Every" with "week(s)" or "day(s)"; for Weekly ChipSelect "On" with the seven days, several choices; RadioGroupField "Ends": "After" + NumberField + "sessions" (12), or "On date" + DateField, the field of the other choice disabled
- **state**: only for Repeats
- **rule**: "Choose at least one day." "Choose a date after the first session."
- **data**: the preview is worked out again after every change; the clashes come from the server for the chosen organizer. Checking: Text "Checking for conflicts…". Failed: InlineAlert tone="error" "Couldn't check for conflicts." with Button variant="link" "Try again"; the workshop can still be created
- **ui-next**: Calendar | two months side by side, colours as in ITEMS, arrows for later months. A click on a session leaves it out, a second click puts it back; other days can't be picked. Accessible name: "Friday, January 22, session"
- **ui-next**: Text | the list of clashes: date, what it clashes with, Button variant="outline" size="sm" "Skip" or "Keep" (accessible name with the date). At most 5, then Button variant="link" "Show all"
- **rule**: every date left out: InlineAlert tone="error" "Keep at least one date." and the workshop can't be created
- **phone**: one month at a time; the days of the week share one row; the pairs of fields go one under another

### Add another series

- **ui-next**: Button | variant="outline", plus icon, "Add another series"
- **action**: folds the others and opens an empty series under them, with the same organizer

### Summary

- **ui-next**: Card | Text as="h2" "Summary", DefinitionList, the primary Button
- **data**: the name, department and course; per series its dates, seats and term
- **rule**: stays in view while the form scrolls, from 1024px

### Couldn't create the workshop

- **ui-next**: Alert | tone="danger", title "Couldn't create the workshop", detail "Nothing was created and your entries are still here. Try again."
- **state**: "Error saving"

### Create workshop

- **ui-next**: Text | "Still needed" and a Button variant="link" per missing required field; with several series the number stands in front, "Series 2: Term"
- **action**: opens the series if it is folded and moves to that field
- **rule**: left out when nothing is missing; read out politely when it changes

### Create workshop

- **ui-next**: Button | variant="primary", "Create workshop"; while saving it is disabled and says "Creating…"
- **action**: checks the form; if something is wrong, shows every error and moves to the first. Then creates the workshop, its series and sessions. Worked: opens the new workshop, toast variant="success" "Workshop created". Failed: the Alert above
- **rule**: always active

### Cancel

- **ui-next**: AnchorButton | variant="outline", "Cancel"
- **action**: a link to Workshops; asks first when something was entered

### Leave without saving?

- **state**: "Edit": only the name and the description can change here. Series are changed in Manage series, Reschedule and Add session on the workshop's page
- **ui-next**: Card | Text as="h2" "Workshop"; TextInput "Workshop name", required ("Enter a name."); TextArea "Description", optional
- **ui-next**: LabelValue | "Supplemental Instruction for": the course, hint "The course is set when the workshop is created and can't be changed."
- **state**: "Edit, for a course"
- **ui-next**: Alert | tone="danger", title "Couldn't save the workshop", detail "Your changes are still here. Try again."
- **state**: "Edit, error saving"
- **ui-next**: Button | variant="primary", "Save changes"; "Saving…" and disabled while it saves
- **action**: checks the name and saves both. Worked: opens the workshop's page, toast variant="success" "Workshop updated". Failed: the Alert
- **ui-next**: AnchorButton | variant="outline", "Cancel"
- **action**: a link back to the workshop's page; asks first when something was changed
- **phone**: the two buttons share the row

### Leave without saving?

- **ui-next**: ConfirmDialog | title "Leave without saving?", text "What you entered here will be lost.", buttons "Keep editing" and "Leave"
- **state**: "Leaving": a link, a tab or Back was pressed after something was entered. Closing the browser tab shows the browser's own question
