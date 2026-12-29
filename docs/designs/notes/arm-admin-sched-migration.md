# Scheduling Migration · Scheduling

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Scheduling migration | Scheduling Migration | Setup > Scheduling Migration |

## States to look at

- [Side by side](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=default)
- [Old scheduling only](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=not-started)
- [No old data](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=nothing)
- [Nothing imported yet](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=first)
- [Importing](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=importing)
- [Import failed](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=error-import)
- [Replace setup](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=rep-setup)
- [Replace schedules](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=rep-sched)
- [Replace refused](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=rep-refused)
- [Switch over](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=switch)
- [Switch, no import](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=switch-noimp)
- [Switched over](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=switched)
- [Hide old screens](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=hide)
- [Old screens hidden](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=hidden)
- [Notes open](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=notes)
- [No notes](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=no-notes)
- [Unbookable availability](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=unbookable)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-sched-migration.html#state=error-loading)

## Page

Scheduling Migration — move the institution from the old scheduling system to the new one

## For

the ARM administrator, or a HighPoint consultant, who leads the move; used a few times, then never again

## Purpose

Shows where the move is, imports setup and history from the old system, and switches the institution over to new scheduling.

## Looks like

the current live page, drawn like the HighPoint design pages: the status, four numbered steps in order, then what the imports left to check. Texts are the live ones, shortened. Sample data is invented.

## URL

/arm/ui/scheduling/migration. Nothing is kept in the address. Opened from the "Migration" link on Scheduling Admin.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(seen on the live page)
- Status, last imports and their results: /scheduling/admin/migration/state.
- Import notes: /scheduling/admin/migration/log. Unbookable availability: /scheduling/admin/migration/stranded-windows.
- Estimate for the chosen amount of history: /scheduling/admin/migration/stage/data/estimate, asked again when the choice changes.

## Actions

import the setup, with or without advisor schedules; replace the imported setup or schedules; import history; switch over, with or without a last import; hide the old screens or show them again; read and download the import notes.

## Items

- Import row: what it covers, result (Not imported, Imported, Imported with warnings, Failed), when it last ran, how many items to review.
- Note: what happened, how many records, what to do, the records it touched.

## Open questions

1. No button here was pressed on the live page: it is shared and most actions can't be taken back. Never seen, drawn from the page's and the guide's texts: every confirmation, a running import, a failed one, "Old scheduling only", "Switched over", step 4 when it is available, and an institution without old data. Check each against the real behaviour.
2. Do "Import setup" and "Import data" start at once, or ask first? The mockup starts at once, because the live page calls the import "safe to run more than once" and only the Replace buttons end with "…".
3. While an import runs: can it be stopped, does it go on when the page is closed, and is there a percentage? The mockup shows only that it runs.
4. The live notes show only the latest import (history). The setup and schedule rows say "45 items to review" and "15 items to review", but those notes aren't on the page. Can the notes be shown per import? The mockup adds a choice of import for this.
5. The affected records are raw on the live page (record numbers, user IDs, UTC times). Can they come with names and local times, as in the mockup?
6. Unbookable availability was empty on the live page. What does a row hold, and is it fixed here or in Availability? The mockup shows the advisor and times with a link to Availability.
7. Who may switch over? Should one person be enough for a step that can't be undone here?
8. After the switch, do steps 1 to 3 stay on the page? The mockup replaces them with one line, since imports stop.
9. The guide "How new scheduling works" (/arm/ui/scheduling/migration/guide) is a separate page and isn't in this set. Should it be mocked too?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling Migration

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Scheduling Migration

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Scheduling Admin"
- **action**: a link to Scheduling Admin

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Move your institution from the old scheduling system to the new one. New to it? 

- **ui-next**: Text + AnchorButton | variant="link", "How new scheduling works"
- **action**: opens the guide (/arm/ui/scheduling/migration/guide), OPEN QUESTIONS 9

### On this page

- **ui-next**: none | plain links that scroll to the cards; only the cards on the page are listed
- **phone**: hidden; wraps to a second line on a tablet

### Loading the migration

- **ui-next**: SkeletonLine | grey lines in the shape of the cards
- **state**: "Loading"

### Couldn't load the migration

- **ui-next**: ErrorState | title "Couldn't load the migration", message "Check your connection and try again.", onRetry: loads the page again. No step is shown, so nothing can be started without knowing the status
- **state**: "Error loading"

### Migration status

- **ui-next**: Card | title Text as="h2" "Migration status"
- **ui-next**: Stepper | three stages: "Old scheduling only", "Running side by side", "Switched over", each with one line; the current one has Badge "You are here", the ones before a check
- **rule**: shows the status only, a stage can't be clicked
- **ui-next**: Button | variant="primary", "Start running side by side"
- **state**: "Old scheduling only" (not seen, OPEN QUESTIONS 1)
- **action**: makes new scheduling available next to the old one; toast variant="success" "Both systems are now available"
- **ui-next**: Button | variant="primary", "Start with new scheduling"
- **state**: "No old data" (known from the guide only)
- **action**: goes straight to "Switched over"; whether it asks first or offers to hide the old screens at the same time: OPEN QUESTIONS 1
- **phone**: the stages stand under each other

### Step 1: Import setup

- **ui-next**: Card | title Text as="h2" "Step 1: Import setup"
- **state**: steps 1 to 3 are on the page only while both systems run (assumed, the other stages were not seen)

### Also import advisor schedules

- **ui-next**: DefinitionList + StatusBadge | one row per import: name, "Last imported Oct 6, 2026, 10:01 AM · 45 items to review", and Badge: "Not imported" tone="neutral", "Imported" tone="success", "Imported with warnings" tone="warning", "Failed" tone="danger"
- **action**: "45 items to review" goes to Import notes with this import chosen

### Also import advisor schedules

- **ui-next**: CheckboxRow | "Also import advisor schedules"
- **rule**: only while the schedules were never imported. After that the live page keeps it disabled with a hint to use "Replace imported schedules…"; here it goes away and that button takes its place

### Import setup

- **ui-next**: Button | variant="primary", "Import setup"
- **action**: starts the import (OPEN QUESTIONS 2); run again, it adds what is new and leaves existing values alone. The row shows it runs; when done toast variant="success" "Setup imported"
- **ui-next**: Button | variant="outline", "Replace imported setup…" and "Replace imported schedules…"
- **action**: each opens its ConfirmDialog
- **state**: only after that part was imported
- **rule**: while any import runs, all buttons that start something are disabled and the running line says why

### Step 2: Import appointments and campaigns

- **ui-next**: Card | title Text as="h2" "Step 2: Import appointments and campaigns"

### Importing. The other steps are available when it's done.

- **ui-next**: LoadingState | label "Importing appointments and campaigns"
- **state**: "Importing" (not seen, OPEN QUESTIONS 3)

### The import didn't finish.

- **ui-next**: Alert | tone="danger", title "The import didn't finish", detail "Run it again: what was already imported is refreshed, not doubled."
- **state**: "Import failed" (not seen)

### How much history

- **ui-next**: Field + SelectField | "How much history", options: Future appointments only, Last 1 month, Last 3 months (recommended), Last 6 months, Last 1 year, Last 3 years, All history
- **action**: asks for a new estimate
- **rule**: the last import of step 3 uses the same choice

### Import only what changed since the last import

- **ui-next**: CheckboxRow | "Import only what changed since the last import"
- **state**: only after a first import

### Import data

- **ui-next**: Card | grey box "About 614 appointments, 20 attachments (21 MB) and 52 campaigns", then what is already imported, what can't be imported, and the time it takes
- **data**: the estimate; while it loads a SkeletonLine, if it fails "Couldn't estimate the import." and the import still works

### Import data

- **ui-next**: Button | variant="primary", "Import data"
- **action**: starts the import (OPEN QUESTIONS 2); when done toast variant="success" "Appointments and campaigns imported" and the notes are loaded again

### Step 3: Switch over

- **ui-next**: Card | title Text as="h2" "Step 3: Switch over"

### This can't be undone from this page.

- **ui-next**: Alert | tone="warning", title "This can't be undone from this page."

### Switch over…

- **ui-next**: Button | variant="danger", "Switch over…"
- **action**: opens the ConfirmDialog
- **ui-next**: Button | variant="link", "Switch over without importing again…"
- **action**: opens its own ConfirmDialog
- **state**: the second one only after a history import

### Step 4: Hide the old screens

- **ui-next**: Card | title Text as="h2" "Step 4: Hide the old screens"
- **state**: not on the page before both systems run (whether it is there live wasn't seen); before the switch only the text and "Available after you switch over."
- **ui-next**: Button | variant="primary", "Hide old screens…"; when hidden variant="outline", "Show old screens again"
- **action**: Hide opens the ConfirmDialog; Show brings them back at once; toast variant="success" "Old screens are shown again"
- **state**: "Switched over" and "Old screens hidden" (not seen, OPEN QUESTIONS 1)

### Import notes

- **ui-next**: Card | title Text as="h2" "Import notes"
- **data**: /scheduling/admin/migration/log

### No import notes

- **ui-next**: EmptyState | "No import notes"
- **state**: nothing imported yet, or nothing to report

### Import

- **ui-next**: Field + SelectField | "Import": "Appointments and campaigns", "Setup", "Advisor schedules"
- **rule**: the live page has only the latest import, OPEN QUESTIONS 4
- **ui-next**: Button | variant="outline", "Download full list (78)"
- **action**: downloads the whole list; the file type wasn't seen

### Unbookable availability

- **ui-next**: Accordion | "To review (22)", open: one note per problem with the number of records, what happened and what to do
- **ui-next**: CollapsiblePanel | "Affected records (13)" inside each note, closed at first
- **action**: opens the list of records in words; long lists show the first 20 and "Show all"
- **ui-next**: CollapsiblePanel | "Handled automatically (56), nothing to do", closed at first

### Unbookable availability

- **ui-next**: Card | title Text as="h2" "Unbookable availability"
- **data**: /scheduling/admin/migration/stranded-windows
- **ui-next**: Table | Advisor, Day and time, Location
- **ui-next**: EmptyState | "All availability can be booked"
- **state**: rows weren't seen, OPEN QUESTIONS 6
- **phone**: cards below 1024px

### Replace the imported setup?

- **ui-next**: ConfirmDialog | title "Replace the imported setup?", the list of what is lost, buttons "Keep it" and "Replace setup" (variant="danger"); when refused only "Close"
- **action**: removes the imported setup and imports it again
- **ui-next**: InlineAlert | tone="error", "Can't replace the setup: imported appointments still use it. Nothing was changed."
- **state**: "Replace refused", in the same window
- **rule**: the guide says it is refused while imported appointments or other records use the setup

### Replace all advisor schedules?

- **ui-next**: ConfirmDialog | title "Replace all advisor schedules?", buttons "Keep them" and "Replace schedules" (variant="danger")
- **action**: clears all availability and imports the schedules again

### Switch over to new scheduling?

- **ui-next**: ConfirmDialog | title "Switch over to new scheduling?", what happens, buttons "Not yet" and "Import and switch over" (variant="danger")
- **action**: runs the last import, then changes the status to "Switched over". If the import fails, whether the switch still happens: OPEN QUESTIONS 1

### Switch over without importing again?

- **ui-next**: ConfirmDialog | title "Switch over without importing again?", buttons "Not yet" and "Switch over" (variant="danger")
- **action**: changes the status at once, without an import

### Hide the old scheduling screens?

- **ui-next**: ConfirmDialog | title "Hide the old scheduling screens?", buttons "Keep them" and "Hide old screens" (variant="primary", it can be taken back)
- **action**: hides the screens; toast variant="success" "Old screens are hidden"
