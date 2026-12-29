# Exports · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| MIS SS06-SS11 export | Scheduling Admin › Exports › MIS-SS | ARM Admin > Scheduling |
| VAR export | Scheduling Admin › Exports › VAR | ARM Admin > Scheduling |

## States to look at

- [MIS-SS](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=default)
- [VAR](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=var)
- [MIS-SS preview](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=mis-preview)
- [VAR preview](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=var-preview)
- [Preview loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=preview-loading)
- [Preview empty](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=preview-empty)
- [Missing fields](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=missing)
- [Error preview](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=error-preview)
- [Error download](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=error-download)
- [View an export](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=view)
- [Delete](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=delete)
- [Many exports](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=many)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-exports.html#state=error-loading)

## Page

Scheduling Admin — Exports (MIS-SS and VAR)

## For

staff who prepare the state report files, mainly at California community colleges

## Purpose

Previews and downloads the two state files for a term, and keeps the history of what was exported.

## Looks like

the two current live pages, "MIS-SS Export" and "VAR Export" (same fields, buttons and history), drawn like the HighPoint design pages. On the live page the Exports tab is a menu with these two; here they are two tabs on one page. Names are the same as on Settings, Compliance, where both files are set up. Sample data is invented.

## URL

/arm/ui/scheduling/admin/mis-ss-export and /arm/ui/scheduling/admin/mis-vr-export. The term and the preview are not kept.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(seen on the live page)
- Submission history: /scheduling/reports/mis-ss/history and /scheduling/reports/mis-vr/history; names of the people: /scheduling/lookups/people/&lt;id>.
- Terms for VAR: /scheduling/lookups/term. What fills the preview: OPEN QUESTIONS 1.

## Actions

switch between the files; choose a term; preview the rows; download the file, which also adds it to the history; view, download again or delete a past export.

## Items

- History row: term in words (2026 Fall), date and time, who exported it, number of rows, checksum (first 12 characters, the whole one is what a screen reader and the copy get), row menu.
- Preview row, MIS-SS: one student with the values of SS06 to SS11. Preview row, VAR: one student, program and service with the number of contacts. Codes are shown with their names where there is one.

## Open questions

1. The previews and "View" weren't opened on the live page (they show real students). Their columns here come from the page's own texts: per student for SS06 to SS11, and per student, program and service for VAR. Confirm the columns and the call.
2. MIS-SS asks for the term as a typed code (STRM), VAR has a list of terms. Can MIS-SS use the same list? The mockup uses the list for both.
3. MIS-SS asks for the District-College ID here and again on Settings, Compliance. Should this field be filled from Settings, or go away?
4. What the page says when the ID in Settings is empty, or a file has errors the state would reject. The live text also says the MIS-SS column positions are "provisional pending DED verification": is that still true, and should users see it?
5. Does deleting from the history remove the file for good, and who may do it?
6. Is a term exported twice normal? The mockup adds a second row and doesn't warn.
7. Is the MIS-SS history the same table as VAR? It was empty on the live page.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling Admin

- **ui-next**: TopBar | page title Text as="h1", this page's own links or buttons, then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Migration

- **ui-next**: AnchorButton | variant="ghost", two links: "Migration" and "My schedule"
- **action**: Migration opens Scheduling Migration; My schedule opens the advisor's own Scheduling page (/arm/ui/scheduling/staff)
- **phone**: both move into a DropdownMenu behind an IconButton "More"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Appointments

- **ui-next**: Tabs | the pages of Scheduling; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### MIS-SS

- **ui-next**: SegmentedTabs | "MIS-SS" and "VAR"
- **action**: shows the other file and changes the address to its own (URL); a preview is dropped
- **phone**: the same, on the left

### District-College ID

- **ui-next**: Card | title Text as="h2" and one line: "MIS-SS export" / "The California Community Colleges Student Success file (SS06 to SS11) for one term. A download is added to the submission history; you send the file to the state." or "VAR export" / "The Vision-Aligned Reporting (VR) file for one term: how many contacts each student had, by program and service. A download is added to the submission history; you send the file through the usual MIS submission."

### District-College ID

- **ui-next**: Field + SelectField | "Term", required, search inside the list; each term with its code, "2026 Fall (2609)", newest first
- **rule**: empty: "Choose a term." Changing it drops the preview

### District-College ID

- **state**: only for MIS-SS
- **ui-next**: Field + TextInput | "District-College ID", required, hint "3 characters, field GI01."
- **rule**: empty or not 3 characters: "Enter the 3-character ID."

### Preview

- **ui-next**: Button | variant="outline", "Preview"
- **action**: checks the fields, then loads the rows into the Preview card below; nothing is saved
- **rule**: both buttons are always active and say what is missing (disabled without a reason on the live page)

### Download file

- **ui-next**: Button | variant="primary", "Download file"; while preparing disabled, "Preparing…"
- **action**: checks the fields, builds the fixed-width file, downloads it and adds it to the submission history; toast variant="success" "File downloaded and added to the history". Failed: the Alert below; nothing is added to the history
- **rule**: works without a preview, as on the live page

### Couldn't create the file.

- **ui-next**: Alert | tone="danger", title "Couldn't create the file", detail "Nothing was added to the history. Try again."
- **state**: "Error download"

### Preview

- **ui-next**: Card | title Text as="h2" "Preview", under it the term and the number of rows
- **state**: after Preview; goes away when the term, the ID or the file changes
- **ui-next**: Table | MIS-SS: Student ID, SS06 Orientation, SS07 Assessment, SS08 Counseling, SS09 Education plan, SS10 Probation, SS11 Other services. VAR: Student ID, Program (VR01), Service (VR02), Contacts (VR03, on the right)
- **data**: OPEN QUESTIONS 1
- **rule**: an empty value shows "–"
- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 and page buttons, under the table
- **rule**: a term can have thousands of rows
- **ui-next**: LoadingState | label "Preparing the preview"
- **state**: "Preview loading"
- **ui-next**: EmptyState | "No contacts to report for 2026 Fall" (the chosen term)
- **state**: "Preview empty"
- **ui-next**: ErrorState | title "Couldn't load the preview", message "Check your connection and try again.", onRetry: loads the preview again
- **state**: "Error preview"
- **phone**: below 1024px every row is a card with the student ID on top; the values as columns on a tablet, as label and value lines on a phone

### Submission history

- **ui-next**: Card | title Text as="h2" "Submission history"
- **data**: past exports of the chosen file, newest first
- **ui-next**: Table | columns Term, Exported, By, Rows (on the right), Checksum, and a last column with only a screen-reader heading "Actions"
- **ui-next**: DropdownMenu | behind IconButton variant="outline", size="sm", "Actions for 2026 Fall, exported Dec 4, 2026, 10:11 AM": View, Download, a line, Delete (red)
- **action**: View opens the DialogWindow with the rows of that export; Download gets the same file again, toast variant="success" "File downloaded" and no new history row; Delete asks first
- **ui-next**: SkeletonLine | "Loading"; ui-next: ErrorState | title "Couldn't load the submission history", message "Check your connection and try again.", onRetry: loads it again. The file card above works meanwhile
- **ui-next**: EmptyState | "No exports yet"
- **phone**: cards below 1024px: the term with the menu top right, then Exported, By, Rows and Checksum

### Close

- **ui-next**: DialogWindow | title as="h2" "&lt;file> export, &lt;term>", under it "Exported &lt;date> by &lt;name> · &lt;n> rows"; the same table and pages as the preview; Close at the bottom
- **state**: after View
- **phone**: 16px from the edges, scrolls inside

### Delete this export?

- **ui-next**: ConfirmDialog | title "Delete this export?", text "The &lt;file> export for &lt;term>, made &lt;date> by &lt;name>, will be removed from the submission history.", buttons "Keep it" and "Delete" (variant="danger")
- **action**: removes the row; toast variant="success" "Export deleted". Failed: the window stays open with InlineAlert tone="error" "Couldn't delete it. Try again."
