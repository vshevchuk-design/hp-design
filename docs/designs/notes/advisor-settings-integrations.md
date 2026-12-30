# Integrations · Settings

Prototype: https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| LMS settings | Settings › Integrations › Learning management system | ARM Admin > Institution Settings |
| Scheduling settings: integrations | Settings › Integrations | ARM Admin > Scheduling |
| Online meeting integration | Settings › Integrations › Online meetings | ARM Admin > Scheduling |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=default)
- [Testing](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=testing)
- [Test passed](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=passed)
- [Test found problems](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=missing)
- [Unsaved credentials](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=editing)
- [Disconnect Google Meet](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=disconnect)
- [Teams tab](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=teams)
- [Zoom tab](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=zoom)
- [Connect Teams, errors](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=connect-errors)
- [Student sync on](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=student-sync)
- [Student sync being removed](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=student-removing)
- [Forget events](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=forget)
- [LMS not authorized](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-waiting)
- [LMS authorization ended](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-ended)
- [Connect LMS](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-connect)
- [Edit LMS credentials](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-edit)
- [Disconnect LMS](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-disconnect)
- [Remove LMS](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=lms-remove)
- [Nothing connected](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=nothing)
- [Loading](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/advisor-settings-integrations.html#state=error-saving)

## Page

Settings — Integrations

## For

staff who connect ARM to the institution's other systems (which permission exactly: OPEN QUESTIONS 8)

## Purpose

Connects the learning management system, the online meeting and calendar provider, and shows whether email and texting are connected.

## Looks like

the current live page (same cards and order), drawn like the HighPoint design pages. The Google Meet form and its status lines are one step instead of two boxes.

## URL

/arm/ui/settings/integrations; the chosen provider tab isn't kept in the address

## Known before load

the signed-in user and the institution chosen in Preferences — never from the address.

## Data 

(all seen on the live page; parts matched to calls by name)
- Learning management system: GET /arm/api/settings/lms; GET /arm/api/settings/lms/canvas/admin-rights (whether the person who authorized ARM is an administrator there: the LMS statuses).
- Online meetings: GET /scheduling/online-meeting/integration-status; email types GET /scheduling/lookups/email-type. Sync switches: probably GET /scheduling/institution-settings. GET /scheduling/ae-status is also called; what it fills wasn't clear.
- Connection status: integration-status above, GET /scheduling/email-config/status, GET /scheduling/sms-config/status.
- Whether this user may open the page: GET /arm/api/settings/access.

## Secrets

keys and client secrets are write-only. The page never gets them back and never shows them, not even masked characters of the real length.

## Actions

connect, authorize, edit, disconnect or remove an LMS; copy the redirect URL; turn calendar sync on or off; look at each meeting provider; connect a provider, update or disconnect its credentials; copy the PowerShell commands; run student calendar sync now, or forget events that can't be removed; run the connection test; verify the SMTP server; open the Page guide.

## Items

- LMS block: name, status, connection name, client ID, address, redirect URL, row menu. Same block for Canvas and D2L Brightspace. Canvas asks for its full address, Brightspace for a host name only.
- Provider: tab with its status, one sentence saying whether it is active, four steps (credentials, access at the provider, test, permissions). Same order for every provider; fields and scopes differ.
- Permission row: what it allows, the scope to grant, "Allowed" or "Missing".

## Open questions

1. Do the two sync switches save at once? The live page shows no Save button for them. Should turning on sync for every advisor ask for confirmation first?
2. Whether Canvas and Brightspace can be connected at the same time.
3. Student calendar sync could not be seen running, because Teams isn't connected here. Its texts come from the live page's code; which numbers it shows after "Last checked" is still to be confirmed.
4. Error answers for a wrong key, an unknown EMPLID and a test that times out.
5. What the permission rows look like after a test; no test was run.
6. What "Verify" does (does it send an email?) and what it shows afterwards.
7. What happens to Teams or Meet when the other one is connected while this one is active.
8. Which roles can change integrations, and does anyone see them read-only?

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

### Integrations

- **ui-next**: DetailHeader | title Text as="h1", one line under it, "Page guide" on the right (Button, outline, sm, info icon)
- **phone**: below 768px the line under the title is not shown (the Page guide says it); the title and the button stand on one line, a long title wraps
- **ui-next**: Button in the Text as="h1" | below 1024px the title is a button with a chevron after the text, aria-expanded, accessible name "&lt;page>, change section". From 1024px up it is plain text, because the side menu is there
- **action**: opens the settings sections (the side menu above)

### Page guide

- **ui-next**: Button | variant="outline", size="sm", info icon
- **action**: opens the Page guide, a SlideOverPanel. Nothing is saved.

### Loading integrations

- **state**: "Loading", while the connections are being fetched. Each card loads on its own, so one can be ready before another
- **ui-next**: SkeletonLine | grey lines in the shape of the three cards; no spinner

### Couldn't load integrations

- **state**: "Error loading", in place of any card whose data couldn't be fetched; the other cards still show. The mockup shows it for all three at once
- **ui-next**: ErrorState | title "Couldn't load integrations", message "Your connections haven't changed. Check your connection and try again.", onRetry: fetches that card's data again

### Learning management system

- **ui-next**: Card
- **data**: which learning management system is connected, its address and client ID, and the redirect URL

### Connect Canvas

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Connect Canvas" Sheet.
- **state**: only while Canvas isn't connected (State "Nothing connected")

### Connect D2L Brightspace

- **ui-next**: Button | variant="outline", size="sm"
- **action**: opens the "Connect D2L Brightspace" Sheet
- **state**: only while Brightspace isn't connected

### Authorized

- **ui-next**: StatusBadge | "Authorized" green; "Not authorized" grey; "Not an administrator" and "Authorization ended" amber

### Connected as ARM Canvas Connector. Client ID 170000000000214 at https://psu.inst

- **data**: the name the system gave the connection, then the client ID and address

### Edit credentials

- **ui-next**: IconButton | variant="ghost", size="sm", more icon, aria-label "Actions for" and the system's name; opens a DropdownMenu: "Edit credentials", "Disconnect" (red), "Remove" (red)
- **action**: "Edit credentials" opens the Sheet below. "Disconnect" and "Remove" each open their ConfirmDialog

### Canvas is saved but not authorized yet. Authorize it with an account that is an 

- **ui-next**: Alert | tone="warning"; for "Not authorized" tone="info" with a Button (variant="outline", size="sm") "Authorize Canvas"
- **state**: States "LMS not authorized" and "LMS authorization ended". "Not an administrator" uses the same warning: "[Name] isn't an administrator in Canvas, so staff may not see its data. Disconnect, then authorize ARM again with an administrator account." If the check itself fails, a line of grey text: "Couldn't reach Canvas to check whether [name] is an administrator there."
- **action**: "Authorize Canvas" opens the system's own sign-in page; the person signs in there with an administrator account and comes back to this page

### Redirect URL

- **ui-next**: TextInput | label "Redirect URL", read-only, with an IconButton (copy icon, aria-label "Copy redirect URL") after it
- **action**: the IconButton copies the address; toast variant="default" "Redirect URL copied"
- **phone**: the button stays beside the field

### No learning management system connected

- **ui-next**: EmptyState | "No learning management system connected"
- **state**: State "Nothing connected"

### Online meetings

- **ui-next**: Card
- **data**: calendar sync settings and the state of Microsoft Teams, Google Meet and Zoom

### No calendar is connected.

- **ui-next**: Alert | tone="warning"
- **state**: State "Nothing connected", while neither Teams nor Meet is connected

### Sync every advisor's calendar

- **ui-next**: SwitchRow | one row per sync setting; heading "Calendar sync" above both
- **action**: saves at once, without a Save button (assumed: OPEN QUESTIONS 1). The switch is disabled while it saves. Worked: toast variant="success" "Advisor calendar sync is on" or "… is off". Failed: the switch goes back, toast variant="destructive" "Couldn't change calendar sync. Try again."

### Sync students' calendars

- **rule**: the student switch works only while Microsoft Teams is connected; until then it is off and disabled, and the last line says why
- **action**: turning it off starts removing the events (State "Student sync being removed")

### Last checked December 24, 2026, 6:00 AM. 1,284 students up to date, 12 waiting.

- **ui-next**: none | Text with the last check and its counts, then Buttons (variant="outline", size="sm") on the right
- **data**: when the sync last ran and what it did (OPEN QUESTIONS 3)
- **state**: States "Student sync on" and "Student sync being removed"; not there while Teams isn't connected
- **phone**: the button goes under the text

### Run now

- **action**: "Run now" starts the sync at once: the button reads "Starting…", then toast variant="default" "Sync started. The counts update as it runs." Failed: toast variant="destructive" "Couldn't start the sync. Try again."

### Forget remaining events

- **action**: opens the ConfirmDialog "Forget the remaining events?"

### Not scheduled: students' calendars are updated only when you press Run now. Ask 

- **ui-next**: Alert | tone="warning"
- **state**: only while no schedule runs the sync. If Microsoft refuses to write to students' mailboxes, the same Alert says: "A Microsoft 365 administrator needs to let the app write to student mailboxes: grant Calendars.ReadWrite, and include students in any application access policy."

### Meeting providers

- **ui-next**: SegmentedTabs | "Microsoft Teams", "Google Meet", "Zoom", each with a Badge: "Active" (green: meetings are created here), "Connected" (green, Zoom), "Connected, not active" (grey), "Not connected" (grey), "Checking…" while its status loads. A warning icon after the Badge (screen readers hear "needs attention") when the provider's last check failed. Opens on the active provider, or on Microsoft Teams when there is none
- **action**: shows that provider's setup below. It only changes the view; it never changes which provider is active
- **phone**: the three tabs share the full width, each Badge under its name

### The last connection test failed.

- **ui-next**: Alert | tone="warning", with a Button (variant="outline", size="sm") in it
- **state**: whenever the last recorded check failed (State "Default"). After a test run in this visit, step 4 shows the details instead and this goes
- **action**: "Run connection test" does the same as the button in step 3
- **phone**: the button goes under the text, as on desktop

### Service account

- **ui-next**: DefinitionList
- **data**: the saved service account and email type, and whether attendance was verified. The key itself is never shown
- **state**: while credentials are saved

### Service account key (JSON)

- **ui-next**: TextArea | label "Service account key (JSON)"
- **rule**: a saved key is never sent back to the page. With a key saved, an empty field keeps it and typing replaces it. With none saved the field is required: "Paste the service account key." How a wrong key is reported: OPEN QUESTIONS 4

### Email type

- **ui-next**: SelectField | label "Email type"
- **data**: PeopleSoft email types, GET /scheduling/lookups/email-type (seen on the live page)

### Unsaved changes

- **ui-next**: Button | variant="primary", "Update credentials" ("Connect Google Meet" while nothing is saved); before it the amber "Unsaved changes" Badge once something changed; "Disconnect" variant="outline", red text, replaced by "Cancel" variant="outline" while there are unsaved changes
- **action**: "Cancel" puts back what is saved: the key field empties, Email type returns to its saved value, errors go, and "Disconnect" is back. Nothing is saved or asked. Clearing the fields by hand does the same
- **action**: "Update credentials" saves both fields. Worked: the key field empties, toast variant="success" "Google Meet credentials updated", and step 3 has to be run again. Failed: the fields keep what was typed, toast variant="destructive" "Couldn't save the credentials. Your changes are still here. Try again." (State "Error saving")
- **action**: "Disconnect" opens its ConfirmDialog
- **rule**: "Update credentials" is disabled until something changes. Leaving the page with unsaved changes asks first, as on every settings page. "Disconnect" is hidden while nothing is connected
- **phone**: the buttons share the full width, the Badge above them

### https://www.googleapis.com/auth/calendar

- **ui-next**: DefinitionList | each scope in monospace text, what ARM uses it for, and a grey Badge "Required" or "For attendance"
- **data**: fixed text, the same for every institution
- **phone**: the Badge goes under the text

### Test organizer EMPLID

- **ui-next**: TextInput | label "Test organizer EMPLID", optional, hint "Leave empty to use your own mailbox."
- **rule**: optional. An EMPLID that doesn't exist: OPEN QUESTIONS 4

### Run connection test

- **ui-next**: Button | variant="primary", "Run connection test"; reads "Testing…" and is disabled while the test runs
- **action**: runs the test for the organizer entered. Passed: the warning goes, steps 1 and 4 update (State "Test passed"). Found missing permissions: step 4 lists them (State "Test found problems"). The test itself couldn't run: toast variant="destructive" "Couldn't run the test. Try again."
- **rule**: disabled while no credentials are saved or while step 1 has unsaved changes
- **phone**: full width, under the field

### Creating a test meeting. This can take a moment.

- **ui-next**: InlineAlert | tone="status"
- **state**: State "Testing"

### The last test failed. Run the test in step 3 to see which permissions are missin

- **ui-next**: DefinitionList | one row per permission: what it allows, the scope to grant, StatusBadge "Allowed" (green) or "Missing" (red)
- **data**: read from Google by the test in step 3; the details are kept only until the page is left, only the result is saved
- **state**: States "Test passed" and "Test found problems". Before a test in this visit: the line of text instead. The rows weren't seen live: OPEN QUESTIONS 5
- **phone**: the Badge goes under the text

### Microsoft Teams isn't connected, so ARM can't create Teams meetings.

- **state**: when the "Microsoft Teams" tab is chosen

### Credentials

- **ui-next**: DefinitionList
- **state**: while credentials are saved

### Client ID

- **ui-next**: Field + TextInput | "Client ID", "Client secret" (password type), "Tenant ID", all required; Field + SelectField "Email type", required, placeholder "Choose an email type"
- **data**: PeopleSoft email types, GET /scheduling/lookups/email-type
- **rule**: errors under the field: "Enter the client ID.", "Enter the client secret.", "Enter the tenant ID.", "Choose an email type." A saved secret is never sent back; left empty, it is kept
- **phone**: one field per row

### Unsaved changes

- **ui-next**: Button | variant="primary", "Connect Microsoft Teams" ("Update credentials" once saved); "Disconnect" variant="outline", red text, once saved; "Unsaved changes" Badge and "Cancel" as for Google Meet
- **action**: checks the fields, then saves. Worked: toast variant="success" "Microsoft Teams connected", then run step 3. Failed: toast variant="destructive" "Couldn't save the credentials. Your changes are still here. Try again."

### OnlineMeetings.Read.All

- **ui-next**: DefinitionList | as step 2 of Google Meet

### PowerShell commands

- **ui-next**: none | needs a new component: code block — monospace text that wraps, a title and a "Copy" Button (variant="ghost", size="sm")
- **data**: fixed text. Once Teams is connected, the saved client ID and tenant ID are filled in
- **action**: "Copy" copies all the lines; toast variant="default" "Commands copied"

### Test the connection

- **ui-next**: TextInput | label "Test organizer EMPLID", optional, hint "Leave empty to use your own mailbox." An EMPLID that doesn't exist: OPEN QUESTIONS 4
- **ui-next**: Button | variant="primary", "Run connection test"; reads "Testing…" and is disabled while the test runs. Under the row then: InlineAlert tone="status" "Creating a test meeting. This can take a moment."
- **action**: runs the test for the organizer entered. Passed: "Not verified" in step 1 becomes "Verified" and step 4 shows every permission as "Allowed". Found missing permissions: step 4 lists them. The test itself couldn't run: toast variant="destructive" "Couldn't run the test. Try again."
- **rule**: the button is disabled while Microsoft Teams isn't connected or while step 1 has unsaved changes
- **phone**: the button takes the full width, under the field

### Permissions

- **ui-next**: DefinitionList | one row per permission: what it allows, the scope to grant (the scopes of step 2), StatusBadge "Allowed" (green) or "Missing" (red)
- **data**: read from Microsoft Teams by the test in step 3; the details are kept only until the page is left, only the result is saved
- **state**: after a test, drawn as in the Google Meet States "Test passed" and "Test found problems"; with something missing, a line under the rows: "Grant the missing scopes as described in step 2, then run the test again." Before a test: the line of text shown here. While it runs: "Waiting for the test to finish." If the provider returns no permissions: "Microsoft Teams did not return its permissions. Fix step 3 first, then run the test again."
- **phone**: the Badge goes under the text

### Zoom isn't connected, so ARM can't create Zoom meetings. It is optional.

- **state**: when the "Zoom" tab is chosen

### Credentials

- **ui-next**: DefinitionList
- **state**: while credentials are saved

### Account ID

- **ui-next**: Field + TextInput | "Account ID", "Client ID", "Client secret" (password type), all required; Field + SelectField "Email type", required
- **rule**: errors: "Enter the account ID.", "Enter the client ID.", "Enter the client secret.", "Choose an email type."
- **phone**: one field per row

### Unsaved changes

- **ui-next**: Button | variant="primary", "Connect Zoom" ("Update credentials" once saved); "Disconnect", "Unsaved changes" Badge and "Cancel" as for Microsoft Teams
- **action**: as for Microsoft Teams; toast "Zoom connected"

### Test the connection

- **ui-next**: TextInput | label "Test organizer EMPLID", optional, hint "Leave empty to use your own mailbox." An EMPLID that doesn't exist: OPEN QUESTIONS 4
- **ui-next**: Button | variant="primary", "Run connection test"; reads "Testing…" and is disabled while the test runs. Under the row then: InlineAlert tone="status" "Creating a test meeting. This can take a moment."
- **action**: runs the test for the organizer entered. Passed: "Not verified" in step 1 becomes "Verified" and step 4 shows every permission as "Allowed". Found missing permissions: step 4 lists them. The test itself couldn't run: toast variant="destructive" "Couldn't run the test. Try again."
- **rule**: the button is disabled while Zoom isn't connected or while step 1 has unsaved changes
- **phone**: the button takes the full width, under the field

### Permissions

- **ui-next**: DefinitionList | one row per permission: what it allows, the scope to grant (the scopes of step 2), StatusBadge "Allowed" (green) or "Missing" (red)
- **data**: read from Zoom by the test in step 3; the details are kept only until the page is left, only the result is saved
- **state**: after a test, drawn as in the Google Meet States "Test passed" and "Test found problems"; with something missing, a line under the rows: "Grant the missing scopes as described in step 2, then run the test again." Before a test: the line of text shown here. While it runs: "Waiting for the test to finish." If the provider returns no permissions: "Zoom did not return its permissions. Fix step 3 first, then run the test again."
- **phone**: the Badge goes under the text

### Connection status

- **ui-next**: Card
- **data**: calendar and Zoom from GET /scheduling/online-meeting/integration-status; email from GET /scheduling/email-config/status; texting from GET /scheduling/sms-config/status (matched by name; seen on the live page)

### Calendar connection

- **ui-next**: DefinitionList | name, value, and a StatusBadge: "Active" / "Configured" green, "Optional" grey
- **rule**: account numbers show only their last four characters
- **phone**: name on the left, value on the right, the Badge after the value; it goes under the value only when they do not fit on one line

### Set in the PeopleSoft app server's SMTP settings (psappsrv.cfg).

- **ui-next**: Button | variant="outline", size="sm", "Verify"
- **action**: checks that ARM can reach the mail server. What exactly it does and what the user sees afterwards: OPEN QUESTIONS 6
- **phone**: this line takes the full width under the row, text at the left, "Verify" at the right

### Connect D2L Brightspace

- **ui-next**: Sheet | title "Connect" and the system's name; "Save" and "Cancel"
- **state**: State "Connect LMS". Brightspace was seen on the live page; Canvas has the same fields with its own address field
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Redirect URL

- **ui-next**: TextInput | label "Redirect URL", read-only, with a copy IconButton; toast "Redirect URL copied"

### Client ID

- **ui-next**: TextInput | label "Client ID", required
- **rule**: required; error "Enter the client ID."

### Client secret

- **ui-next**: TextInput | password type, label "Client secret"
- **rule**: required; error "Enter the client secret."

### Brightspace host name

- **ui-next**: TextInput | required. Brightspace: label "Brightspace host name", hint "The host name only, such as school.brightspace.com.", error "Enter the host name." Canvas: label "Canvas address", hint "The full address, such as https://school.instructure.com.", error "Enter the address."

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"; to the right of it variant="primary", "Save"
- **action**: "Save" saves the credentials. Worked: the panel closes, the system's block appears as "Not authorized" with its "Authorize" button (State "LMS not authorized"), toast variant="success" with the system's name and "saved. Authorize it to finish." Failed: the panel stays, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Edit Canvas credentials

- **ui-next**: Sheet | title "Edit" and the system's name "credentials"; "Save credentials" and "Cancel"
- **state**: State "Edit LMS credentials"
- **phone**: covers the full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", close icon, aria-label="Close"
- **action**: the same as Cancel

### Canvas address

- **ui-next**: TextInput | label "Address", required
- **rule**: required; error "Enter the address."

### Client ID

- **ui-next**: TextInput | label "Client ID", required
- **rule**: required; error "Enter the client ID."

### Client secret

- **ui-next**: TextInput | password type, label "Client secret"
- **rule**: a saved secret is never sent back to the page or shown; left empty, the saved one is kept. Canvas only: with a new address the secret is required, "Enter the client secret for the new address." For Brightspace the first field is "Brightspace host name" and the hint is "A secret is saved. Leave this empty to keep it."

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"; to the right of it variant="primary", "Save credentials"
- **action**: saves the credentials. Worked: the panel closes, toast variant="success" "Canvas credentials saved" (with the system's name). Failed: the panel stays, toast variant="destructive" "Couldn't save. Your changes are still here. Try again."

### Disconnect Canvas?

- **ui-next**: ConfirmDialog | title "Disconnect" and the system's name, danger confirm "Disconnect", cancel "Cancel"
- **state**: State "Disconnect LMS".
- **action**: "Disconnect" acts at once. Worked: the Badge changes, toast variant="success" "Canvas disconnected". Failed: nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Remove Canvas?

- **ui-next**: ConfirmDialog | title "Remove" and the system's name, danger confirm "Remove", cancel "Cancel"
- **state**: State "Remove LMS"
- **data**: the last sentence is for Canvas only; Brightspace has no action item automation
- **action**: "Remove" acts at once. Worked: the system's block goes, toast variant="success" "Canvas removed". Failed: as for Disconnect
- **phone**: 16px from the screen edges

### Disconnect Google Meet?

- **ui-next**: ConfirmDialog | title "Disconnect" and the provider's name, danger confirm "Disconnect", cancel "Cancel"
- **state**: State "Disconnect Google Meet"
- **action**: "Disconnect" acts at once. Worked: the provider becomes "Not connected", toast variant="success" "Google Meet disconnected". Failed: nothing changes, toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **data**: text by provider. Google Meet and Microsoft Teams: "ARM stops reading advisors' calendars and creating meetings for new appointments, and advisors can't take appointments until Google Meet or Microsoft Teams is connected. Meetings already created keep working." Zoom: "ARM stops creating Zoom meetings for new appointments. Meetings already created keep working." Then what is deleted: Google "The saved key is deleted; to connect again, paste it again." Teams and Zoom "The saved credentials are deleted; to connect again, enter them again."
- **rule**: while students' calendars are synced, Teams stays connected until their events are removed (State "Student sync being removed")
- **phone**: 16px from the screen edges

### Forget the remaining events?

- **ui-next**: ConfirmDialog | title "Forget the remaining events?", danger confirm "Forget events", cancel "Cancel"
- **state**: State "Forget events", from "Forget remaining events"
- **action**: ARM stops tracking the events and Microsoft Teams can be disconnected. Toast variant="success" "Remaining events forgotten". Failed: toast variant="destructive" "Couldn't save. Nothing has changed. Try again."
- **phone**: 16px from the screen edges

### Discard your changes?

- **ui-next**: ConfirmDialog | title "Discard your changes?", text "You have changes that aren't saved. If you close this form, they will be lost.", danger confirm "Discard changes", cancel "Keep editing"
- **state**: closing any side panel on this page (Cancel, X, Escape or a click outside) after something in it was changed; a panel with no changes closes at once
- **action**: "Discard changes" closes the panel and saves nothing. "Keep editing" goes back to the panel as it was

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
