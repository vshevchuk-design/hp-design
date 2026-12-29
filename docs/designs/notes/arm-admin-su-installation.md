# Installation: migration scripts · Setup

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Migration scripts | Installation | Setup > Installation |

## States to look at

- [Up to date](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=default)
- [Scripts waiting](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=pending)
- [Run migrations](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=run)
- [Running](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=running)
- [Run failed](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=error-run)
- [Run grants](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=grants)
- [Drift: none](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=drift)
- [Drift: found](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=drift-found)
- [Test error handler](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=test)
- [Release lock](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=lock)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-su-installation.html#state=error-loading)

## Page

ARM Admin — Installation

## For

technical staff who install and update ARM

## Purpose

Says whether the database matches the installed version of ARM, updates it, and lists every migration script that has run.

## Looks like

the current live page (same facts, table and actions), drawn like the HighPoint design pages: the answer "is it up to date" first, the history under it. The connection address and scripts are invented.

## URL

/arm/ui/installation/installation. The live page keeps nothing in the address.

## Known before load

the signed-in user. Reading needs the permission "Read migrations", running "Update migrations".

## Data

whether the database is up to date, the connection address, and the scripts (id, description, when installed, status): /installation/api/graphql (seen on the live page; which query fills which part was not checked).

## Actions

run migrations; download the list as CSV; run grants; check schema drift; test the error handler; release the Liquibase lock; open the configuration and the installation guide; change page and rows per page.

## Items

- Script row: description, the script's id under it, date and time installed with the time zone, status. The live page cuts long descriptions; here they wrap. Newest first.
    Status: EXECUTED "Executed", plain text because it is nearly always this one. Others were not seen: a waiting script is drawn as Badge "Waiting" tone="warning", a failed one as "Failed" tone="danger".

## Open questions

1. No action was pressed on the live page, because each may change the database. Only "up to date" with "Executed" rows was seen. Everything else is assumed: whether actions ask first, all dialog texts, "Scripts waiting", "Running", "Run failed" and the results of the drift check.
2. What does each tool do exactly: Run grants, Check schema drift, Test error handler, Release Liquibase lock? The dialogs describe them by their names only.
3. Which statuses exist besides EXECUTED, and are waiting scripts in this list?
4. Can Run migrations be pressed when nothing is waiting? It is active on the live page, so it stays here, as a quieter button.
5. While scripts run: how is progress known, and does it go on if the page is closed?
6. The live page starts at 10 rows per page; the mockup uses the common 25, 50 and 100.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Installation

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the installation

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the status and the rows

### Couldn't load the installation

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the installation", message "Nothing was changed. Check your connection and try again.", onRetry: asks for the page's data again

### Database

- **ui-next**: Card | title Text as="h2" "Database"
- **phone**: the buttons go under the title; Run migrations fills the row, the menu stays beside it

### Run migrations

- **ui-next**: Button | "Run migrations", size="base"; variant="primary" while scripts are waiting, otherwise variant="outline"
- **action**: opens the ConfirmDialog "Run migrations?"
- **rule**: disabled while scripts run

### Check schema drift

- **ui-next**: DropdownMenu | trigger IconButton variant="outline", size="base", aria-label "More database tools": Check schema drift, Run grants, Test error handler, a line, Release Liquibase lock
- **action**: each opens its own window first; nothing runs from the menu itself
- **rule**: disabled while scripts run

### This environment's database is up to date with this build.

- **state**: nothing is waiting
- **ui-next**: Alert | tone="success", title "This environment's database is up to date with this build."

### 3 migration scripts are waiting.

- **state**: "Scripts waiting"
- **ui-next**: Alert | tone="warning", title "3 migration scripts are waiting", detail "Running them updates the database schema. Back up the database first."

### Running migration scripts. The list updates when it's done.

- **state**: "Running"
- **ui-next**: LoadingState | label "Running migration scripts. The list updates when it's done."

### The run stopped at a script that failed.

- **state**: "Run failed"
- **ui-next**: Alert | tone="danger", title "The run stopped at a script that failed", detail "The scripts after it did not run. The failed one is first in the list."

### Connection address

- **ui-next**: DefinitionList | Connection address, Configuration, Documentation
- **ui-next**: AnchorButton | variant="link", "Application configuration" and "Installation guide", both open in a new tab
- **action**: both links only open a page; nothing changes here
- **phone**: label above value. Tablet: the address on its own line, the two links side by side under it; phone: all three under each other

### Migration scripts

- **ui-next**: Text | as="h2"

### Download CSV

- **ui-next**: Button | variant="outline", size="base", download icon, "Download CSV"
- **action**: downloads the whole list, not only this page. Failed: toast variant="destructive" "Couldn't download the list. Try again."
- **rule**: hidden when the list is empty

### Migration scripts

- **ui-next**: Card
- **ui-next**: Table | columns Script, Installed on, Status; newest first, no sorting
- **ui-next**: EmptyState | "No migration scripts"
- **phone**: below 1024px each script is a card: description and id, then Installed on and Status (side by side on a tablet, one line each on a phone)

### &lt;div class="

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, the range and page buttons
- **phone**: centred, on two lines when needed

### Cancel

- **ui-next**: ConfirmDialog | one for each action: title, text, "Cancel" and the action's own name. Run migrations: "Run migrations?" "This updates the database schema and can't be undone from here. Back up the database first." primary "Run migrations". Check schema drift: "Check schema drift?" "This compares the database with what this build expects. It can take a few minutes." primary "Check schema". Run grants: "Run grants?" "This gives ARM's database users access to its tables again." primary "Run grants". Test error handler: "Test the error handler?" "This causes an error on purpose, to check that errors are caught and recorded." primary "Send test error". Release Liquibase lock: "Release the Liquibase lock?" "Do this only when a run stopped and left the lock behind. Releasing it while scripts are running can damage the database." danger "Release lock"
- **action**: Run migrations closes the window and shows "Running" in the card; done: toast variant="success" "Migrations finished"; failed: State "Run failed". Check schema drift opens the "Schema drift" window. Run grants: "Grants finished". Test error handler: "Test error sent". Release Liquibase lock: "Lock released". Failed: toast variant="destructive" "Couldn't &lt;do it>. Try again."
- **phone**: 16px from the screen edges

### Schema drift

- **ui-next**: DialogWindow | title "Schema drift": first a LoadingState "Comparing the database with this build.", then the result
- **action**: Close, Esc or a click outside closes it; nothing in the database changes. Check failed: closes, toast variant="destructive" "Couldn't check the schema. Try again."
- **ui-next**: Alert | nothing found: tone="success" "The database schema matches this build."; found: tone="warning" "2 differences found", then a plain list
- **phone**: 16px from the screen edges; scrolls inside when long
