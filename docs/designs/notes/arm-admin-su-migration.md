# Setup migration · Setup

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Setup migration (export/import configuration) | Setup Migration | Setup > Setup Migration |

## States to look at

- [Export](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=default)
- [Some chosen](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=some)
- [Export, nothing chosen](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=none)
- [Exporting](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=exporting)
- [Export failed](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=error-export)
- [Import](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=import)
- [File chosen](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=file)
- [Import, no file](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=no-file)
- [Wrong file type](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=wrong-type)
- [Confirm import](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=confirm)
- [Importing](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=importing)
- [Imported](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=imported)
- [Import failed](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=error-import)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-su-migration.html#state=error-loading)

## Page

ARM Admin — Setup Migration

## For

technical staff who set up a new ARM environment

## Purpose

Copies ARM's setup from one environment to another: export the chosen tables as a ZIP file, then import that file in the other environment.

## Looks like

the current live page (same tables, groups, order and texts, shortened), drawn like the HighPoint design pages. The live page has export and import under each other, with the import after 51 checkboxes; here they are two tabs, so nobody meets the destructive half by scrolling.

## URL

/arm/ui/setup-migration. The open tab is not in the live address (there are no tabs there); keep it there if the tabs stay.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

the groups and tables (name, description): /arm/api/graphql (seen on the live page; the query's name was not checked).

## Actions

choose tables one by one, by group or all; clear the choice; export; choose or drop a file; remove it; import it.

## Items

- Group: Checkbox with the group's name and how many of its tables are chosen; ticked when all are, a line when some are.
- Table: Checkbox, what the table holds, and its name in the database under it.

## Open questions

1. Nothing was exported, imported or uploaded on the live page. Assumed: the confirmation before an import, both running states, every success and error message.
2. Can the page read the file before the import and list its tables? The dialog should name them; now it can only name the file.
3. Does the import stop at the first error, and is anything already replaced then put back? The "Import failed" text depends on it.
4. Should the import be blocked, or ask harder, when people have already created data in this environment? The live page only warns.
5. Is there a largest file size?
6. Do some tables depend on others, for example meeting types and their topics? Exporting one without the other is possible now.
7. "LMS push" has tables that look like running data, not setup (event buffer, last login, poll lease, health). Do they belong here?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Setup Migration

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Use this only while setting up an environment.

- **ui-next**: Alert | tone="warning", title "Use this only while setting up an environment", detail as below; always shown, on both tabs

### Export

- **ui-next**: SegmentedTabs | "Export" and "Import"; starts on "Export"
- **action**: changes the panel; chosen tables and the chosen file stay
- **rule**: disabled while an export or import runs
- **phone**: the two share the full width

### Loading the tables

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the table list

### Couldn't load the tables

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the tables", message "Check your connection and try again.", onRetry: asks for the page's data again

### Export setup

- **ui-next**: Card | title Text as="h2" "Export setup", one line of help, Select all and Clear on the right
- **phone**: Select all and Clear go under the text

### Select all

- **ui-next**: Button | variant="outline", size="sm", "Select all" and "Clear"
- **action**: ticks or unticks every table
- **rule**: Clear is disabled while nothing is chosen

### No tables to export

- **ui-next**: EmptyState | "No tables to export"

### Import setup

- **ui-next**: CheckboxGroup | one per group: a Checkbox for the whole group, then a CheckboxRow per table in two columns
- **action**: a group's Checkbox ticks or unticks all its tables
- **phone**: one column

### Import setup

- **ui-next**: Toolbar | stays at the bottom of the screen while the list scrolls: "5 of 51 tables chosen" and Export
- **ui-next**: InlineAlert | tone="error": "Choose at least one table."; after a failed export "Couldn't export. Your choice is still here. Try again." Both in place of the count
- **ui-next**: Button | variant="primary", "Export 5 tables" ("Export 1 table", "Export" when none)
- **action**: makes the ZIP file and downloads it; meanwhile disabled, "Exporting…". Done: toast variant="success" "Setup exported"; the choice stays
- **rule**: always active; with nothing chosen it shows the error
- **phone**: the count above, the button full width

### Import setup

- **ui-next**: Card | title Text as="h2" "Import setup"

### Setup imported.

- **state**: "Imported"
- **ui-next**: Alert | tone="success", title "Setup imported", detail "The tables in &lt;file> were replaced."

### The import didn't finish.

- **state**: "Import failed"
- **ui-next**: Alert | tone="danger", title "The import didn't finish", detail "Some tables may already be replaced. Check the setup, then import the file again."

### File

- **state**: no file chosen
- **ui-next**: none | needs a new component: file drop area with a "choose a file" button inside (the same one as in Manual Assignment, Batch Assign)
- **rule**: one .zip file. Other type: "Choose a .zip file." Import without a file: "Choose a file."

### arm-setup-2026-12-28.zip

- **state**: a file is chosen
- **ui-next**: Text | a file icon (insert_drive_file), the file's name (cut with "…" when long) and its size

### Remove arm-setup-2026-12-28.zip

- **ui-next**: IconButton | variant="ghost", size="sm", trash icon, aria-label "Remove &lt;file name>"
- **action**: takes the file away and shows the drop area again. Disabled while importing

### Importing. Don't close this page.

- **ui-next**: LoadingState | label "Importing. Don't close this page."
- **state**: "Importing"

### Import…

- **ui-next**: Button | variant="primary", "Import…"
- **action**: opens the ConfirmDialog; nothing is sent before it is confirmed
- **rule**: always active, except while importing. After a finished import it waits for a new file
- **phone**: full width

### Replace this environment's setup?

- **ui-next**: ConfirmDialog | title "Replace this environment's setup?", text "Every table in &lt;file> is emptied here, then filled from the file. Appointments, notes and other records people already created can be lost. This can't be undone.", danger confirm "Replace setup", cancel "Cancel"
- **action**: "Replace setup" closes the window and starts the import. Done: State "Imported"; failed: State "Import failed"
- **phone**: 16px from the screen edges
