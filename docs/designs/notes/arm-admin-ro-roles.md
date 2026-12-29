# Roles · Roles

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Roles | Roles | Setup > Roles |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=default)
- [Many rows](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=many)
- [Compare roles](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=compare)
- [Compare, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=compare-errors)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-roles.html#state=error-loading)

## Page

ARM Admin — Roles

## For

administrators who need to know what a role allows

## Purpose

Lists every ARM role, opens one to see its permissions, and starts a comparison of two.

## Looks like

the current live page (same list and window), drawn like the HighPoint design pages. The three custom roles at the end are invented.

## URL

/arm/ui/roles. The live page keeps nothing in the address; the mockup's page and rows per page can stay out of it too.

## Known before load

the signed-in user. The page needs the permission "Access Roles page".

## Data

the roles, code and description: /arm/api/graphql (seen on the live page; the query's name was not checked).

## Actions

open a role; compare two roles; change page and rows per page.

## Items

- Role row: the description as the name, the role's code under it, View. A custom role whose description is only its code shows the code once.

## Open questions

1. Which query fills the list, and in which order. The live page sorts by code.
2. Roles can't be added or changed here. Are they kept in PeopleSoft Security, and should the page say so or link there?
3. Can a role be compared with itself on the live page? The mockup refuses it.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Roles

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### A role decides what a person can see and do in ARM.

- **ui-next**: Toolbar | one line of text on the left, Compare roles on the right
- **phone**: the button goes under the text, full width

### A role decides what a person can see and do in ARM.

- **ui-next**: Text | as="p", secondary colour

### Compare roles

- **ui-next**: Button | variant="outline", size="base", "Compare roles"
- **action**: opens the "Compare roles" window with both fields empty
- **rule**: hidden while there are fewer than two roles

### Loading roles

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load roles

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load roles", message "Check your connection and try again.", onRetry: asks for the page's data again

### Roles

- **ui-next**: Card
- **ui-next**: Table | one named column, Role, and a last column with only a screen-reader heading "Actions"
- **ui-next**: AnchorButton | variant="tint", size="sm", "View", accessible name "View &lt;role>": a link to /arm/ui/roles/&lt;code>/permissions
- **ui-next**: EmptyState | "No roles"
- **phone**: below 1024px every row is a card: name, code under it. The whole card is the link, with a chevron top right instead of View

### Compare roles

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 on the left, the range and page buttons on the right
- **rule**: hidden while the list is empty, loading or failed. The live page shows every role at once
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
