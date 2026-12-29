# My availability and waitlist · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| My availability & waitlist | Scheduling › My Availability | Advisor > Scheduling |

## States to look at

- [Week](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=default)
- [Day](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=day)
- [Month](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=month)
- [One block per way to meet](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=split)
- [Hours open](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=details)
- [Time away open](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=away-details)
- [Display menu](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=display)
- [Filters open](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=filters)
- [Alerts open](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=alerts)
- [Add availability](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=add)
- [Add, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=add-errors)
- [Edit all dates](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=edit)
- [Edit: which dates](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=edit-which)
- [Edit one date](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=edit-date)
- [Blocked time](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=blocked)
- [No place to meet](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=no-place)
- [Add a location](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=add-location)
- [Move appointments](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=move)
- [Remove](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=remove)
- [Add time away](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=away-add)
- [Time away, errors](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=away-errors)
- [Cancel appointments](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=away-cancel)
- [Remove time away](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=away-remove)
- [Too few hours](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=short)
- [Many](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=many)
- [No results](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=no-results)
- [Empty](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=empty)
- [No department](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=no-department)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=error-saving)
- [Unsaved changes](https://hp-design-brown.vercel.app/designs/advisor-sch-availability.html#state=unsaved)

## Page

Advisor, Scheduling, My availability

## For

advisors and other staff whom students can book

## Purpose

The person sets the hours students can book with them, blocks time, plans time away and sees which students wait for an opening.

## Looks like

the current live page (same options and answers) with the calendar of the Calendar page and the form of Settings, Advisor Availability. Everyone and everything in it is invented. Different on purpose:
- Live draws one block for each way to meet, so three stand next to each other for the same hours. Here one block has them all; "One block for each" in Display brings back ways to meet or locations.
- Live has a "Type" filter, "Layers" and a colour key. Here one row of FilterChips does all three, and Department, Service and Way to meet are behind one "Filters" button.
- "Away from Appointments" is "Time away", "Availability Alerts" is "Waiting for an opening"; both stand next to the calendar.
- "This date only" or "All dates" is asked in a small dialog, not in a list of buttons.
- Pressing an empty time fills in its day and start time; live opens an empty form.

## URL

/arm/ui/scheduling/staff/availability?view=week&date=2026-12-09

## Known before load

the signed-in user, the departments where they give appointments, the time zone, the view and the date.

## Data 

(paths seen on the live page)
- Hours on each day, time away and blocked time: /scheduling/appointments/api/my-availability/projections. The hours and their rules: /scheduling/appointments/api/my-availability.
- Last change: /scheduling/appointments/api/my-availability/last-changes. Locations: /scheduling/appointments/api/my-locations.
- Required hours: /scheduling/appointments/api/me/contract-progress. Services: /scheduling/lookups/services.
- Students who wait: /scheduling/appointments/api/waitlist/roster.

## Actions

change the period and the view; filter; add, edit and remove hours, for one date or for all; block time; add a location; add and remove time away; add an appointment (header).

## Items

- Hours: services (the first, then "+2 more"), start and end, ways to meet with their icons. Blue: appointments, also when drop-ins are taken too, then with "Drop-ins too". Teal: drop-ins only. Amber stripes: "Away". Grey stripes: "Blocked", or the name of its activity code. The kind is in the accessible name of every block.
- Details of hours: services by department, date, time, how often they repeat, each way to meet with its place, "Edit" and "Remove". Time away: dates, message, "Remove".
- Time away: first and last moment, the automatic reply or "No automatic reply".
- Student who waits: name, service, the dates they can come. Oldest first.
- Required hours: "25 hours this week", with the required and the target hours. Only for people who have a contract.

## Open questions

1. Can time away be changed? The live page can only add and remove it.
2. What can be done for a student who waits? Live only lists them. A "Book" button that opens Add appointment for that student and service would save steps.
3. When hours are removed for all dates, what happens to appointments in them? The live text says it only for one date: they stay booked. The mockup says the same for both.
4. Hours before 7 AM or after 8 PM: does the calendar grow to show them? Live has no "All hours" option here, unlike the Calendar page.
5. The list of activity codes was empty on the live page, so their look in the form is from its code. Are the names, like "Committee work", short enough for a block?
6. Is a time away that is longer than a day drawn in every day it covers, also in the month? The mockup does so.
7. Live lets one location be used for services of several departments and warns about it in a hint. Is that wanted, or a mistake to prevent?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Admin

- **ui-next**: AnchorButton | variant="ghost", "Admin", accessible name "Open the admin tools"
- **rule**: only for people who may open the admin tools; the same on every staff Scheduling page
- **phone**: icon only

### Alerts

- **ui-next**: Popover | trigger Button variant="outline", bell icon, "Alerts"; title "When a student arrives", two CheckboxRow: "Play a sound", "Desktop notifications while this tab is in the background"
- **action**: each checkbox works at once, there is no Save. The second one makes the browser ask for permission first
- **rule**: when the browser blocks notifications, the second checkbox is off and disabled, with InlineAlert tone="error" under it: "Your browser blocks notifications from this site. Allow them in the browser's site settings."
- **phone**: icon only; the popover keeps 8px from the screen edge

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

### Today

- **ui-next**: IconButton | variant="outline", size="base", chevrons, aria-label "Previous week" / "Next week" (day, month by the view)
- **action**: moves one day, week or month; the view and the date are written to the address

### Today

- **ui-next**: Button | variant="outline", size="base", "Today"
- **action**: goes to today in the same view

### Go to date

- **ui-next**: none | needs a new component: DateNavigator (hp-design has it): the period as Text as="h2" in a ghost button with a chevron, which opens a Popover with a Calendar. Until then: Button variant="ghost" + Popover + Calendar
- **action**: choosing a day goes to it, or to its week or month; live has only the text, without the calendar
- **phone**: the period comes first and the buttons go to the right end

### Pacific Time

- **ui-next**: Text | small, secondary
- **data**: the institution's time zone
- **phone**: hidden here, it stands under the calendar, also from 1024 to 1199px

### Day

- **ui-next**: SegmentedTabs | Day, Week, Month; accessible label "Calendar view"
- **action**: redraws the same date in that view; kept in the address
- **phone**: takes the free width of the second row; beside it Add availability and Filters as icons. What is shown and the filters go into a Sheet (from the bottom of the screen) with title "Filters", every filter under its own visible label, and two buttons: "Clear all" (variant="outline") and "Show results" (variant="primary", closes it). A choice applies at once, as on a desktop. The Filters button has a CountBadge with the number of filters that are set and turns blue; it is not shown at 0

### Display

- **ui-next**: Button | variant="outline", size="base", eye icon, "Display"
- **ui-next**: Popover | RadioGroupField "One block for each": Set of hours (at first), Way to meet, Location; SwitchRow "Weekends", off at first
- **action**: each choice works at once and is remembered on this computer
- **rule**: the month always has weekends
- **phone**: hidden; the list has every day that has something

### Add availability

- **ui-next**: Button | variant="primary", size="base", plus icon, "Add availability"
- **action**: opens the Sheet; nothing is saved yet
- **rule**: disabled while loading and for a person without a department
- **phone**: a plus icon beside the view tabs, aria-label "Add availability"

### &lt;button class="btn" t

- **ui-next**: Toolbar

### Shown in the calendar

- **ui-next**: FilterChip | four: Appointments, Drop-ins, Away, Blocked; a dot in the kind's colour, so the row is also the colour key
- **action**: shows or hides that kind at once; hours that take both stay while one of the two is on. Remembered on this computer
- **rule**: all on at first
- **phone**: in the Filters Sheet, on as many lines as they need

### Filters

- **ui-next**: Button | variant="outline", size="base", filter icon, "Filters", with a CountBadge of the filters in use (hidden at 0)
- **ui-next**: Popover | three Field + SelectField one under another: "Department" (All departments), "Service" (All services), "Way to meet" (All ways to meet); Button variant="ghost" "Clear" and Button variant="outline" "Done", both size="sm"
- **data**: the person's departments; their services (only those of the chosen department)
- **action**: each choice shows only the hours that match, at once; away and blocked time stay. "Clear" puts the three back, "Done", Esc or a click outside closes it
- **rule**: a new department puts Service back to "All services". One department only: no department field
- **phone**: icon only, at the right end of the row, always in view while the chips scroll; the accessible name says how many are in use

### Day

- **ui-next**: ChipSelect | the seven days of the week, one chosen: weekday, date, number of blocks; only on a phone, only in the Day view
- **action**: shows that day

### Loading your availability

- **state**: "Loading"; also while another period loads. The bar above can still be used
- **ui-next**: SkeletonLine | grey blocks in the shape of the calendar

### Couldn't load your availability

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load your availability", message "Nothing has changed. Check your connection and try again.", onRetry: loads the period again. If only one of the two cards on the right fails, the ErrorState stands inside it

### You can't set availability yet.

- **state**: "No department"
- **ui-next**: Alert | tone="warning"
- **rule**: instead of the calendar

### Clear filters

- phone and tablet: below 1200px the two cards stand under the calendar

### Your availability

- **ui-next**: Card

### Clear filters

- **ui-next**: Text | "25 hours this week", small after it "24 required, target 28"; short: amber, warning icon, "18 hours this week, 6 short of the 24 required", then "Target 28"
- **data**: hours in the week, required and target hours
- **rule**: only for people with a contract, and in the week they look at; the Day and Month views show the week of the chosen date
- **ui-next**: Text | small, secondary, on the right: "Last changed by you, Dec 4, 2026, 9:39 AM", or the name of the person who changed it
- **phone**: on two lines

### Clear filters

- **state**: "Empty" / "No results"; the calendar stays under it
- **ui-next**: EmptyState | "No hours set this week" (this day, this month), or "No hours match your filters" with Button variant="outline" "Clear filters", which turns every filter off

### Time away

- **ui-next**: WeekSchedule | Week view
- **ui-next**: DayCalendar | Day view
- **ui-next**: Calendar | Month view: up to three blocks a day, more: two and "+2 more", which opens that day. If the library's Calendar can't hold events: needs a new component
- **rule**: opens at 8 AM; a red line marks the current time. Blocks at the same time stand side by side
- **action**: a block opens its details. Pressing an empty time opens Add availability with that weekday and start time. Keyboard users have the "Add availability" button
- **phone**: below 768px lists instead of the grid, as on the Calendar page: every row is at least 64px high and opens the details. In the Day view "Add availability" fills in the chosen day

### Time away

- **ui-next**: Card | "Time away" as Text as="h2"
- **data**: now and later, soonest first

### Add

- **ui-next**: Button | variant="outline", size="sm", plus icon, "Add", accessible name "Add time away"
- **action**: opens the Sheet "Add time away"

### Waiting for an opening

- **ui-next**: IconButton | variant="ghost", size="sm", trash icon, aria-label "Remove time away, &lt;dates>"
- **action**: asks first (ConfirmDialog below)
- **ui-next**: EmptyState | "No time away planned"

### Waiting for an opening

- **ui-next**: Card | "Waiting for an opening" as Text as="h2"
- **ui-next**: CountBadge | the number of students, from 1
- **rule**: students who asked to hear when a time opens with this person. Nothing can be done with a row on the live page (OPEN QUESTIONS 2). More than five: "Show all 14", Button variant="link"
- **ui-next**: EmptyState | "No one is waiting"

### Times are in Pacific Time

- **ui-next**: Text | small, secondary: "Times are in Pacific Time"
- **state**: below 768px and from 1024 to 1199px, where the bar above has no room for the time zone

### Which dates do you want to change?

- **ui-next**: Popover | details of a block (ITEMS); close IconButton
- **ui-next**: Button | variant="outline" "Edit"; variant="ghost" "Remove"
- **action**: Edit and Remove ask which dates when the hours repeat; otherwise Edit opens the form at once
- **phone**: stands at the bottom of the screen over a dark layer; the buttons share the width

### Which dates do you want to change?

- **ui-next**: DialogWindow | title "Which dates do you want to change?"
- **state**: Edit on hours that repeat
- **ui-next**: RadioGroupField | "Only Wed, Dec 9" (at first) and "All dates"
- **action**: "Continue" opens the form

### Remove these hours?

- **ui-next**: ConfirmDialog | title "Remove these hours?", the hours by name, buttons "Keep" and "Remove" (variant="danger"; "Removing…" while it saves)
- **ui-next**: RadioGroupField | "Only Wed, Dec 9" (at first) and "All dates from today"
- **rule**: only when the hours repeat
- **data**: appointments booked in them: "2 appointments are booked in these hours and stay booked. To cancel them, add time away."
- **rule**: without appointments the line is not there
- **action**: Worked: the block leaves the calendar, toast variant="success" "Hours removed". Failed: the dialog stays, toast variant="destructive" "Couldn't remove these hours. Try again."

### Close

- **ui-next**: Sheet | title Text as="h2" "Add availability", "Edit availability" or "Edit Wed, Dec 9"
- **action**: X, Cancel, Esc or a click outside closes it; with changes it asks first ("Discard your changes?")
- **phone**: full screen, the two buttons share the width

### Couldn't save your availability.

- **ui-next**: Alert | tone="danger", title "Couldn't save your availability.", detail "Your changes are still here. Try again."
- **state**: "Error saving"

### Changes apply from now on. Appointments and drop-ins that are already booked sta

- **ui-next**: Alert | tone="info"
- **state**: only when editing

### When

- **ui-next**: Text | as="h3"

### Type

- **ui-next**: Field + SelectField | label "Type": Appointments, Drop-ins, Appointments and drop-ins, Blocked
- **action**: "Blocked" shows Activity code instead of Who and how

### From

- **state**: all dates; for one date a single DateField "Date" stands here

### From

- **ui-next**: Field + DateField | "From", required, today at first
- **rule**: "Enter a start date."

### Until

- **ui-next**: Field + DateField | "Until", optional: empty means no end
- **rule**: before the start: "This must be after the start date."

### Days

- **ui-next**: ChipSelect | "Days", required, several can be chosen
- **rule**: "Choose at least one day."

### Repeats

- **ui-next**: Field + SelectField | "Repeats": Every week, Every other week, Every 3 weeks, Every 4 weeks; not every week: hint "Counted from the week of Dec 7. For the weeks between, add other hours that start a week later."

### Date

- **ui-next**: Field + DateField | "Date", required
- **state**: only one date is edited

### Start time

- **ui-next**: Field + TimePicker | "Start time" and "End time", required; 8:00 AM and 5:00 PM at first
- **rule**: "Enter a start time." / "Enter an end time." / "This must be after the start time." For one date the end may be on the next day: hint "Ends on Thu, Dec 10."

### Time zone

- **ui-next**: Field + SelectField | "Time zone", the institution's at first
- **phone**: under the two times, full width

### Changed dates

- **ui-next**: none | needs a new component: a short list with a button on each row (LabelValue + Button variant="link")
- **state**: all dates are edited and some were removed or changed on their own
- **action**: "Restore" brings that date back when the form is saved
- **rule**: "Changed" dates keep their own hours until those are removed

### Activity code

- **state**: type "Blocked"

### No code

- **ui-next**: RadioGroupField | "No code" (at first) and the activity codes, each with its colour
- **data**: the activity codes of the institution
- **rule**: none set up: only "No code" and the hint "There are no activity codes yet. An administrator can add them."

### Services and ways to meet

- **state**: every type except "Blocked"

### Services

- **ui-next**: CollapsiblePanel | one for each department: its name, "4 selected" or "None selected"
- **ui-next**: CheckboxRow | service and length
- **ui-next**: NumberField | "Max a day", only for a chosen service, "No limit"
- **rule**: at least one: "Choose at least one service." Max: a whole number from 1, else "Enter 1 or more."
- **phone**: "Max a day" goes under the service

### Ways to meet

- **ui-next**: CheckboxRow | In person, Phone, Virtual
- **ui-next**: SelectField | the location for that way; "Department default" at first; disabled until the way is chosen
- **rule**: at least one: "Choose at least one way to meet." A chosen location is used for every department of these hours

### Counseling has no default place for in-person meetings, so students wouldn't kno

- **ui-next**: InlineAlert | tone="status", amber, with the department's name
- **state**: In person at "Department default" and the department has none. It can be saved

### Add a location

- **ui-next**: Button | variant="link", plus icon, "Add a location"
- **action**: opens the small form below in place

### Department

- **state**: "Add a location"
- **ui-next**: Card | a small form inside the Sheet

### Department

- **ui-next**: Field + SelectField | "Department" and "Way to meet", required

### Name

- **ui-next**: Field + TextInput | "Name", required, placeholder "Room 214" or "Online, video room"
- **rule**: "Enter a name."

### Address

- **ui-next**: Field + TextInput | in person "Address", phone "Phone number", both optional

### Meeting link

- **ui-next**: RadioGroupField | "Meeting link": "A new link for each booking" (at first), "Always the same link", which shows Field + TextInput "Link", required: "Enter a link that starts with https://."
- **state**: way to meet "Virtual"

### Cancel

- **ui-next**: Button | size="sm": variant="outline" "Cancel", variant="tint" "Add location" ("Adding…" while it saves)
- **action**: saves the location at once, also when the hours are not saved later, and chooses it above

### Most appointments a day

- **ui-next**: Field + NumberField | "Most appointments a day", optional, "No limit"; hint "All services together."

### Cancel

- **ui-next**: Button | variant="outline"

### Move 3 appointments to another location?

- **ui-next**: Button | variant="primary", "Add availability" or "Save availability"; "Saving…" and disabled while it saves
- **rule**: always active
- **action**: checks the fields; if one is wrong, shows the errors and moves to the first. Worked: the Sheet closes, toast variant="success" "Availability added" or "Availability saved". Appointments that meet at a place the hours no longer have: the Move dialog comes next. Failed: the Sheet stays with the Alert

### Move 3 appointments to another location?

- **ui-next**: DialogWindow | title "Move 3 appointments to another location?"
- **state**: after saving, when booked appointments meet at a place the hours no longer have
- **ui-next**: Field + SelectField | "Move them to", required: the locations of the hours
- **ui-next**: CheckboxGroup | the appointments, all chosen: student, date and time, today's place
- **rule**: none chosen: "Choose at least one appointment."
- **action**: "Move" changes the location, the times stay. Students are told; the advisor gets an email unless they turned it off. Toast variant="success" "3 appointments moved". "Leave as is" closes it; the hours are saved either way

### Add time away

- **ui-next**: Sheet | title "Add time away", under it "Students can't book you, and you are taken off drop-in queues."
- **phone**: full screen

### You leave

- **ui-next**: DateTimeField | "You leave" and "You are back", required
- **rule**: "Choose a date and time." / back not after leaving: "Choose a time after you leave."

### Automatic reply

- **ui-next**: Field + TextArea | "Automatic reply", optional, up to 500 characters with a counter; hint "Sent to students who message you while you are away."

### Cancel my appointments in this time

- **ui-next**: Checkbox | "Cancel my appointments in this time", hint "Students are told that you are away."
- **rule**: off at first: booked appointments stay

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Save time away"
- **action**: with appointments to cancel it asks first (next dialog). Worked: toast variant="success" "Time away added"; failed: toast variant="destructive" "Couldn't add your time away. Try again.", the form stays

### Cancel 3 appointments?

- **ui-next**: ConfirmDialog | title "Cancel 3 appointments?", the students with date and time, "They are told right away. This can't be undone.", buttons "Go back" and "Cancel appointments" (variant="danger")
- **state**: Save time away with "Cancel my appointments" on and appointments in that time
- **action**: saves the time away and cancels them; "Go back" returns to the form

### Remove this time away?

- **ui-next**: ConfirmDialog | title "Remove this time away?", text with the dates, buttons "Keep" and "Remove" (variant="danger")
- **action**: Worked: toast variant="success" "Time away removed". Failed: the dialog stays, toast variant="destructive" "Couldn't remove your time away. Try again."

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", buttons "Keep editing" and "Discard" (variant="danger")
- **state**: "Unsaved changes": closing a form after something was changed
