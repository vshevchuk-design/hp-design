# Compare roles · Roles

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Compare roles | Roles › Compare roles | Setup > Roles |

## States to look at

- [Differences](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=default)
- [All permissions](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=all)
- [Both have extras](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=two-way)
- [No differences](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=same)
- [Search](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=search)
- [No results](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=no-results)
- [Change roles](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=change)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-compare.html#state=error-loading)

## Page

ARM Admin — Roles, compare two roles

## For

administrators who choose between two roles or check what a limited role lacks

## Purpose

Shows at a glance what one role can do that the other can't.

## Looks like

the live page has the same facts (two roles, every permission, on or off for each) as one list of 271 rows with grey checkboxes, where the 8 differences have to be hunted for. Here the answer is one sentence with three numbers, and the list opens on the differences only. The full list is one click away.

## URL

/arm/ui/roles/compare?roleId1=&lt;code>&roleId2=&lt;code>. The filter, search and page are not in the live address; keep them there if they stay.

## Known before load

the two role codes, from the address.

## Data

both roles' names and every permission with its area, code, description and on or off for each role: /arm/api/graphql (seen on the live page; the query's name was not checked). The numbers and the sentence are counted from it.

## Actions

show the differences or all permissions; search; change page and rows per page; choose other roles; go back to Roles. Nothing can be changed here.

## Items

- Area row: the area's name and "3 differences", or "No differences".
- Permission row: what it allows, its code, then On or Off for each role. A row that differs: the role that has it shows a green Badge "On", the other a grey Badge "Off"; among all permissions the whole row is also light blue. A row that is the same: plain grey text, no Badge.

## Open questions

1. Opening on "Differences" instead of the whole list, the summary, the search and the paging are new. OK?
2. "Change roles" is new here. The live page has the window only on the list of roles.
3. A missing or unknown role code in the address was not tried. The mockup has no look for it; ErrorState or back to Roles?
4. The lines saying which Settings pages a permission opens are on the role's own page but not here, as live.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Compare roles

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Compare roles

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Roles"
- **action**: a link to Roles

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading the comparison

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the summary and the rows

### Couldn't compare these roles

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't compare these roles", message "Check your connection and try again.", onRetry: asks for the page's data again

### Change roles

- **ui-next**: Card | the answer first
- **phone**: the sentence, the button under it, then the three numbers under each other

### Change roles

- **ui-next**: Text | as="h2"
- **rule**: only the first has more: "&lt;First> has 8 permissions that &lt;Second> doesn't." Only the second: the same the other way round. Both: "Each role has permissions the other doesn't." None: "Both roles have the same permissions." One permission: "1 permission"

### Change roles

- **ui-next**: Button | variant="outline", size="base", "Change roles"
- **action**: opens the "Compare roles" window with these two roles chosen

### Search permissions

- **ui-next**: Stat | three: "Only &lt;First>", "The same in both", "Only &lt;Second>"; under the first and last the role's code and how many of all permissions it has on, under the middle one how many are on and off
- **rule**: a number above 0 in the two outer ones is dark, 0 is muted

### Search permissions

- **ui-next**: Toolbar | the filter on the left, the search on the right
- **phone**: the filter takes the full width, the search is under it

### Show permissions

- **ui-next**: SegmentedTabs | "Differences" and "All permissions", each with a CountBadge; starts on "Differences"
- **action**: changes the list, from page 1; the search stays

### Search permissions

- **ui-next**: SearchField | placeholder "Search permissions"
- **action**: filters while typing, by description, code and area; goes back to page 1
- **rule**: no visible label, on purpose; the label is for screen readers

### Permissions

- **ui-next**: Card
- **ui-next**: Table | columns Permission, then one per role with the role's name (a long name wraps, never cut); rows grouped by area, no sorting. The header stays in view while the list scrolls
- **ui-next**: Badge | only in rows that differ: "On" tone="success", "Off" tone="neutral", appearance="tint", size="sm"
- **ui-next**: EmptyState | "No differences"; with a search "No permissions match your search"
- **phone**: below 1024px every permission is a card. Tablet: the two roles side by side under the description, name above value. Phone: one line per role, name and value

### Compare roles

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 (starts at 100), the range and page buttons; it counts permissions, not area rows
- **phone**: centred, on two lines when needed

### Compare roles

- **ui-next**: DialogWindow | title Text as="h2" "Compare roles"
- **action**: X, Cancel, Esc or a click outside closes it and changes nothing
- **phone**: 16px from the screen edges

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Cancel

- **ui-next**: Field + SelectField | "First role" and "Second role", both required; every role, its code as a second line in the list
- **rule**: checked on Compare. Empty: "Choose a role." The same role twice: "Choose a different role." under the second field. The live page keeps Compare disabled until both are chosen; here it is active and says what is missing

### Cancel

- **ui-next**: Button | variant="outline" "Cancel"; variant="primary" "Compare"
- **action**: Compare goes to /arm/ui/roles/compare?roleId1=&lt;first>&roleId2=&lt;second>. Nothing is saved
