# Student: Profile · Student record

Prototype: https://hp-design-brown.vercel.app/designs/advisor-st-profile.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Student: profile | Student › Profile | Advisor > Student Lookup |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=default)
- [Long values](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=many)
- [Little on file](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=partial)
- [Nothing on file](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=empty)
- [Loading record](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=loading-record)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-st-profile.html#state=error-loading)

## Page

Student record, Profile

## For

advisors who need to reach the student, or check a name, before or after a meeting

## Purpose

Shows the student's contact details, names, personal details and emergency contacts. Nothing can be changed here.

## Looks like

the current live page with the same facts. Changed: emails, phones and addresses are together in one card and come first; emails and phones are links. The student and all people are invented.

## URL

/arm/ui/student-lookup/search/&lt;student ID>/&lt;career>/profile. The career does not change this page.

## Known before load

the signed-in user, the institution, the student ID and career from the address.

## Data

- All parts: /arm/api/graphql (seen on the live page; which query fills which part was not checked, OPEN QUESTIONS 1).

## Actions

write an email; call a number.

## Items

- Email, phone, address: the type as the label (Campus, Personal, Mobile, Home, Mailing…, as named in PeopleSoft), the value next to it. An address keeps its lines; an empty line or a missing city is left out, without a lone comma.
- Name: the type as the label (Preferred, Primary, Former…) and Pronouns. The live label "Maiden" is shown as "Former" (OPEN QUESTIONS 2).
- Emergency contact: name, Badge "Primary" tone="primary" for the primary one, relationship, phone numbers.
- A part with no value is left out; a card with nothing at all shows its EmptyState.

## Open questions

1. Which GraphQL queries fill each part.
2. Is "Former" a correct name for the PeopleSoft name type "Maiden", or should each name type keep its own label?
3. Date of birth is masked on the live page and there is no way to show it. Who may see it, and should they see it here?
4. Can other parts be masked or hidden by a permission (addresses, emergency contacts, marital status)?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Lookup

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Back to Student Lookup

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Student Lookup"; it sits in the TopBar, before the title
- **action**: a link back to the search results the advisor came from, with the same filters; opened from a direct link it goes to the empty search

### ID/Email

- **ui-next**: SelectField | what to search by: ID/Email (default), Name, Phone
- **ui-next**: SearchField | placeholder follows the choice: "ID or email address", "First or last name", "Phone number"
- **ui-next**: Button | variant="outline", "Search"
- **action**: Search or Enter: opens Student Lookup with this search; exactly one student found: opens that student. OPEN QUESTION: does the live page do the same with one match
- **rule**: neither field has a visible label, on purpose; both keep an accessible one. Empty: nothing happens, focus stays in the field
- **phone**: below 1024px only an IconButton with the search icon is left; it opens the same fields in a DialogWindow

### Student

- **ui-next**: DetailHeader | Avatar with initials or photo, the student's name as="h2", pronouns, ID; facts under it; Career, Send message and Actions on the right
- **data**: the student record of the ID and career in the address (/student-lookup/search/&lt;ID>/&lt;career>/&lt;tab>)
- **state**: "Loading record": grey lines in the same shape (SkeletonLine), the tabs stay; "Student not found": the header and the tabs are not shown
- **phone**: below 1024px Send message is only in Actions. Below 768px: avatar, name and Actions on one row, then one summary line ("Junior · GPA 2.746 · 60 units") that opens the career and all facts

### ID

- **ui-next**: Badge | tone="warning", size="sm", warning icon, "1 hold" / "&lt;n> holds"
- **data**: how many negative service indicators the student has
- **action**: a link to Overview, where they are listed first
- **rule**: hidden when there are none

### ID

- **ui-next**: IconButton | variant="ghost", size="sm", copy icon, aria-label "Copy student ID"
- **action**: copies the ID; toast "Student ID copied"

### Career

- **ui-next**: SelectField | the student's careers, no visible label (the value names it), accessible label "Career"
- **action**: loads the header, Overview and Academics for that career; kept in the address, so every tab opens with it
- **rule**: with one career it is plain text, not a select

### Send message

- **ui-next**: Button | variant="outline", chat icon
- **action**: opens the new message form over the page (drawn on the Messages tab)

### Actions

- **ui-next**: DropdownMenu | trigger Button variant="outline" "Actions" with a chevron
- **action**: Send message, Add note and New action item open their forms over the page (drawn on the Messages and Notes tabs). Add appointment opens the booking page with this student chosen. Add to student list opens the DialogWindow below
- **action**: "Act as student" links open that student page in a new tab, signed in as the student
- **rule**: an action the advisor has no permission for is not shown; no "Act as student" links, no group heading

### Term

- **ui-next**: LabelValue | six in a row: Term, Level, Cumulative GPA, Total units, In progress, Open action items
- **data**: the student's latest started term in the chosen career; future terms are left out, a graduate keeps the final term. Open action items count all careers
- **rule**: a fact with no value shows "Not set"; the live page leaves the place empty
- **phone**: one per line, label left, value right, only when opened

### Where these numbers come from

- **ui-next**: InfoButton | Popover with "Where these numbers come from"

### Open action items

- **action**: the number is a link to the open action items on the Notes and Action Items tab

### Find a student

- **ui-next**: DialogWindow | "Find a student", only below 1024px

### Add to student list

- **ui-next**: DialogWindow | "Add to student list", the student's name and ID under the title
- **action**: X, Cancel, Esc or a click outside closes it and drops the entries
- **phone**: 16px from the screen edges; it scrolls inside when taller than the screen

### Existing list

- **ui-next**: SegmentedTabs | "Existing list" (default), "New list"

### Couldn't add the student.

- **ui-next**: Alert | tone="danger", title "Couldn't add the student.", detail "Your entries are still here. Try again."
- **state**: "Error saving"

### Student list

- **ui-next**: Field + SelectField | label "Student list", required, with search inside the list
- **data**: lists the advisor may change; the ones the student is already on are left out
- **rule**: empty: "Choose a list."

### Name

- **ui-next**: Field + TextInput | "Name" and "Description", both required
- **rule**: empty: "Enter a name." / "Enter a description."

### Owner

- **ui-next**: Field + SelectField | "Owner", the signed-in advisor by default; the live field has no label

### Visibility

- **ui-next**: Field + SelectField | "Visibility", required: Public, Private, Department
- **rule**: empty: "Choose who can see the list."

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Add to list", or "Create list and add" for a new one
- **action**: checks the fields, then adds the student (and creates the list first). Worked: closes, toast variant="success" "Added to &lt;list>", and the list shows on Overview. Failed: stays open with the Alert
- **rule**: always active; the live page keeps Add disabled without saying what is missing

### Overview

- **ui-next**: Tabs | the pages of Student record; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Loading profile

- **state**: "Loading" and "Loading record" (the page is opened)
- **ui-next**: SkeletonLine | grey lines in the shape of the cards; no spinner

### Couldn't load the profile

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the profile", message "Check your connection and try again.", onRetry: fetches it again

### Contact details

- **phone**: one column: contact details, emergency contacts, names, personal details

### Contact details

- **ui-next**: Card | title Text as="h3" "Contact details"; three groups with Text as="h4": Emails, Phones, Addresses
- **ui-next**: DefinitionList | the type is the label, the value next to it
- **action**: an email opens a new message in the mail app; a phone number starts a call
- **rule**: a group with no values shows "None on file" as its text. All three empty: EmptyState "No contact details"
- **phone**: label left, value next to it; long emails break onto a second line

### Emergency contacts

- **ui-next**: Card | title Text as="h3" "Emergency contacts"; one group per person, the primary one first
- **ui-next**: Badge | tone="primary", size="sm", "Primary"
- **ui-next**: DefinitionList | Relationship and phone numbers
- **ui-next**: EmptyState | "No emergency contacts"

### Names

- **ui-next**: Card | title Text as="h3" "Names"
- **ui-next**: DefinitionList | name types and pronouns
- **ui-next**: EmptyState | "No names on file"

### Personal details

- **ui-next**: Card | title Text as="h3" "Personal details" (live: "Biographical Information")
- **ui-next**: DefinitionList | date of birth, birth country, gender, marital status
- **rule**: the date of birth is masked with dots; a screen reader hears "Hidden". The real value must not be sent to the page
- **ui-next**: EmptyState | "No personal details"
