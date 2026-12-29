# Add appointment · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-add.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Add appointment | Scheduling › Add appointment | Advisor > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=default)
- [Filled in](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=ready)
- [Another time](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=custom)
- [Several students](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=group)
- [Repeating](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=repeating)
- [Repeating, conflicts](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=conflicts)
- [Opened as repeating](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=recurring-link)
- [Finding a student](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=find-student)
- [No student found](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=no-student)
- [No open times](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=no-times)
- [No location](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=no-location)
- [Errors](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=errors)
- [Many students](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=many)
- [Leaving](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=leave)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=loading)
- [Loading times](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=loading-times)
- [No services](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=error-loading)
- [Error, times](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=error-times)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-add.html#state=error-saving)

## Page

Scheduling — Add appointment

## For

advisors and other staff who book appointments with students in their own schedule

## Purpose

Books one appointment, a group appointment, or a repeating series of either, for one or more students.

## Looks like

the current live page (same fields and rules), drawn like the HighPoint design pages. Changed on purpose: the service comes first, because it decides whether several students can be added; the choices and the preview sit side by side with a summary; the second "First occurrence" field of a series is gone, because it repeats the date and time chosen above it. The sample people are invented.

## URL

four addresses, one form: /arm/ui/scheduling/staff/add, /add-group, /add-recurring and /add-recurring-group. The two "recurring" ones open with "Repeat this appointment" already on (seen live; State "Opened as repeating"). "add-group" looks the same as "add" until a service is chosen. What is typed is not kept in the address.

## Known before load

the signed-in advisor and the institution chosen in Preferences.

## Data 

(paths seen on the live page; which call fills which part is a guess, OPEN QUESTIONS 1)
- Services the advisor offers, with their length: /scheduling/appointments/api/meeting-types
- Students, searched while typing: /scheduling/appointments/api/students/search
- The advisor's open times for a service, the next 14 days: /scheduling/appointments/api/my-slots
- Reasons of a service: /scheduling/services/(id)/reasons
- What each date of a series runs into: /scheduling/calendar-conflicts-check

## Actions

choose a service, one or several students, a time (open or another), a location and a reason; repeat it by the week or by the day; leave out single dates; add the appointments; leave without adding.

## Items

- Service in the list: name and length ("Advising · 30 min").
- Student in the search: name, then the student ID. Once chosen: Avatar, name, ID, assigned advisor ("No assigned advisor" when there is none) and major.
- Location: way of meeting and the place ("In person · Library, Room 214").
- Date in the series preview: "Appointment" (blue), "On your calendar or teaching" (amber), "Holiday or exam" (red), "Another appointment or session" (violet), "Skipped" (grey, crossed out). Every date with a clash is also written out under the calendar, so colour is never the only sign.

## Open questions

1. Which call fills which part, and what each of them answers when it fails.
2. Several students: no service in the live system allows it, so the picker, the limit and the messages are assumed. Is there a lowest number of students?
3. No service had open times, so the calendar of days with its times is a proposal. The live page only says how many days it looks ahead (14).
4. A time always came back without a location in the live system. The list of locations, and that an appointment can't be added without one, are assumed.
5. The page asks for a service's reasons but none came back. The Reason field, and when it is required, are assumed from Settings, Services.
6. When a date of a series clashes, is it still added? The live button counts it. This mockup counts it too and says so.
7. A series seems to stop at 100 dates (a daily one ran to 99 plus 1 skipped). Is that the limit, and does a skipped date count towards "After 4 appointments"? Here it does.
8. Changing "Length" in a series: is it allowed for a time picked from the open times?
9. Where the page goes after adding. Here: the list of appointments. Adding was never pressed, so the success and failure messages are proposals.
10. Can another page open this one with the student already filled in?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Add appointment

- **ui-next**: TopBar | back button, page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Add appointment

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Appointments"
- **action**: a link to Appointments

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **action**: a link to the Scheduling admin pages (/arm/ui/scheduling/admin)
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page. "Add appointment" is left out here: this is that page
- **phone**: icon only

### Alerts

- **ui-next**: Button | variant="outline", size="base", "Alerts"
- **action**: the same Alerts as on every staff Scheduling page, described on the Today page; not opened from here
- **phone**: icon only

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Today

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Loading the form

- **state**: "Loading", while the services are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the form and the summary; no spinner

### Couldn't load your services

- **state**: "Error loading", when the services couldn't be fetched
- **ui-next**: ErrorState | title "Couldn't load your services", message "Nothing has been added. Check your connection and try again.", onRetry: fetches them again

### You don't offer any services yet

- **state**: "No services", when the advisor offers none: nothing can be added
- **ui-next**: EmptyState | "You don't offer any services yet"

### New appointment

- **phone**: from 1024 to 1199px the summary is narrower (264px), so the form keeps its two columns and two months; below 1024px the summary goes under the form; on a phone both cards run edge to edge

### New appointment

- **ui-next**: Card | three parts with a Separator between them, each with a Text as="h2": "Service and students", "Time", "Repeat"

### &lt;div class="fs" id="p

- **ui-next**: SelectField in Field | label "Service", required; options as in ITEMS
- **action**: loads the service's open times and reasons. Choosing another service empties the time, location, reason and skipped dates; if the new one is one-on-one, only the first student stays
- **rule**: empty: "Choose a service."

### &lt;!-- ui-next: RadioGroupField | label "Location", required; shown o

- **ui-next**: RadioGroupField | label "Who is coming", choices "One student" and "Several students" side by side
- **rule**: "Several students" is disabled until a service that allows groups is chosen. The hint next to it says why: "Choose a service first." or "This service is one-on-one."
- **ui-next**: none | needs a new component: select with search (DS ComboboxField / InfiniteComboboxField) — label "Student", required, placeholder "Find a student"; opens a list with a SearchField "Name or student ID" on top
- **ui-next**: MultiSelectCombobox | for several students: label "Students", with "3 of 8" at the end of the label, the same list with a tick on the chosen ones; it stays open while choosing
- **data**: students found while typing, from the first letter; name and ID in each row
- **state**: nothing typed: EmptyState "Type a name or student ID"; searching: LoadingState label "Searching"; nothing found: EmptyState "No students found" (State "No student found"); failed: InlineAlert tone="error" "Couldn't search. Try again."
- **rule**: empty: "Choose a student." The group is full: the other rows are disabled
- **ui-next**: LabelValue | under the field, the chosen student (ITEMS) with Avatar; for a group one row each with an IconButton variant="ghost", aria-label "Remove &lt;name>"
- **phone**: the list is as wide as the field

### Part of the page

- **ui-next**: SegmentedTabs | "Open times" and "Another time"; the heading is "Time", or "First appointment" while it repeats
- **rule**: before a service is chosen only EmptyState "Choose a service first"
- **action**: switching keeps nothing from the other tab: only one time can be chosen
- **ui-next**: Calendar | the month; only days with open times in the next 14 days can be picked, today has a ring; next to it the chosen day's times
- **ui-next**: ChipSelect | one choice, the start times of the chosen day ("9:30 AM"), accessible name "Times on Wednesday, January 13"
- **rule**: the first day with open times is already chosen, so its times show at once; no time is chosen for the person
- **state**: "Loading times": SkeletonLine instead of both; "No open times": EmptyState "No open times in the next 14 days. Use Another time."; "Error, times": ErrorState title "Couldn't load your open times", message "You can still pick another time.", onRetry: fetches them again
- **ui-next**: Field + DateField "Date" and Field + TimePicker "Time", every 15 minutes, for "Another time"; hint "For a time outside your open hours. Notice rules, blocked and out-of-office time, and conflicts still apply."
- **rule**: no time: "Choose a time."; under Another time: "Choose a date." and "Choose a time."
- **ui-next**: RadioGroupField | label "Location", required; shown once a time is chosen; the first (the department's default) is already picked
- **ui-next**: Alert | tone="warning", title "No location for this time", detail "Your hours at this time don't include a way of meeting with a default location. Choose another time, or ask an administrator to set a department default."
- **state**: "No location"
- **ui-next**: Field + SelectField | label "Reason", required or "(optional)" as the service says; only when the service has reasons
- **rule**: empty while required: "Choose a reason."
- **phone**: the times go under the calendar; date and time stack

### Summary

- **ui-next**: CheckboxRow | "Repeat this appointment"
- **rule**: disabled until a time is chosen, with the hint "Choose the first time above." If the page was opened as repeating it is ticked but still disabled until then
- **action**: shows or hides everything below it; hiding it drops the series settings when the appointment is added
- **ui-next**: Field + TextInput | "Series name", optional, placeholder "For example, Weekly check-ins"
- **ui-next**: Field + NumberField | "Length", in minutes, starts at the service's length; "Every", followed by "week(s)" or "day(s)", starts at 1
- **ui-next**: RadioGroupField | "Repeats": Weekly, Daily
- **ui-next**: ChipSelect | several choices, label "On", the seven days; the first appointment's day is picked to start with (the live page shows none picked and uses that day silently); only for Weekly
- **ui-next**: RadioGroupField | "Ends": "After" + NumberField + "appointments" (starts at 4), or "On date" + DateField; the field of the other choice is disabled
- **rule**: whole numbers, 1 or more: "Enter a whole number, 1 or more." No day: "Choose at least one day." End date missing or before the first: "Choose a date after the first appointment."
- **data**: the preview is worked out again after each change; the clashes come from the server, and until they arrive the dates are shown without them
- **ui-next**: Calendar | two months side by side, colours as in ITEMS, arrows for later months. A click on a date of the series leaves it out ("Skipped"); a second click puts it back. Other days can't be picked. Accessible name of a day: "Wednesday, January 13, appointment"
- **ui-next**: Text | the list of clashes: date, what it clashes with, and Button variant="outline", size="sm" "Skip" / "Keep" (accessible name with the date). At most 5, then a Button variant="link" "Show all"
- **rule**: a clash doesn't stop the appointment from being added (OPEN QUESTIONS 6)
- **phone**: one month at a time, with the same arrows; the days of the week share one row

### Summary

- **ui-next**: Card | Text as="h2" "Summary", DefinitionList, the primary Button
- **data**: only what is chosen in the form; "Not chosen yet" for what is missing; Location "None for this time" in State "No location"; Reason only when the service has reasons
- **rule**: stays in view while the form scrolls, from 1024px

### Couldn't add the appointment

- **ui-next**: Alert | tone="danger", title "Couldn't add the appointment", detail "Nothing was added and your entries are still here. Try again." If the server says the time has just been taken: title "That time was just taken", detail "Choose another time." and the times load again
- **state**: "Error saving"

### Add appointment

- **ui-next**: Button | variant="primary"; "Add appointment", or "Add 4 appointments" for a series ("Add appointment" while the series has no dates or one); while saving it is disabled and says "Adding…"
- **action**: checks the form; if something is wrong, shows the errors and moves to the first one. Worked: opens the list of appointments, toast variant="success" "Appointment added" / "4 appointments added". Failed: the Alert above
- **rule**: always active; the live page keeps it disabled without saying what is missing

### Leave without adding?

- **ui-next**: ConfirmDialog | title "Leave without adding?", text "What you entered here will be lost.", buttons "Keep editing" and "Leave"
- **state**: "Leaving": a link, a tab or Back was pressed after something was entered. The live page shows the browser's own question; closing the browser tab still does
