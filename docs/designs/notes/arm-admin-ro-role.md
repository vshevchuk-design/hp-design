# Role permissions · Roles

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Role permissions | Roles › the role | Setup > Roles |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=default)
- [Only on](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=on)
- [Search](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=search)
- [No results](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=no-results)
- [Role with nothing on](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=none)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ro-role.html#state=error-loading)

## Page

ARM Admin — Roles, one role's permissions

## For

administrators who need to know what a role allows

## Purpose

Shows every ARM permission and whether this role has it.

## Looks like

the current live page (same areas, permissions and order), drawn like the HighPoint design pages. The permissions and what the ARM Advisor role has are as seen live; other roles opened from the list show made-up values.

## URL

/arm/ui/roles/&lt;role code>/permissions. The filter, search, page and rows per page are not in the live address (it has none of them); keep them there if the filter and search stay.

## Known before load

the role's code, from the address.

## Data

the role's name and every permission with its area, code, description and on or off: /arm/api/graphql (seen on the live page; the query's name was not checked). All 271 come at once.

## Actions

show all, only on or only off; search; change page and rows per page; go back to Roles. Nothing can be changed here: the live page's checkboxes are all disabled.

## Items

- Area row: the area's name and "21 of 39 on". When an area goes on to the next page, its row is repeated there.
- Permission row: what it allows, its code, and for some a line saying which Settings pages it opens; "On" with a check, or "Off". The live page draws disabled checkboxes, which look like something to press.

## Open questions

1. The filter (All, On, Off), the search and the paging are new: the live page is one list of 271 rows. OK to add?
2. The live list is not in one order inside an area: first the ones the role has, then the rest. The mockup keeps that. Is it on purpose?
3. Where are permissions changed: in PeopleSoft Security? A line or link here would answer the first thing people ask.
4. An unknown role code in the address was not tried. Show ErrorState or go back to Roles?
5. Permissions of the old appointment, campaign and drop-in screens are still in the list, because roles still hold them. Do they leave together with those screens?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### ARM Advisor

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### ARM Advisor

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Roles"
- **action**: a link to Roles

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Read only: permissions can't be changed here.

- **ui-next**: Text | as="p", secondary colour: the role's code in a fixed-width font, then "Read only: permissions can't be changed here." The TopBar already has the role's name as the h1, and the tabs below count what is on
- **phone**: the code above the sentence

### Search permissions

- **ui-next**: Toolbar | the filter on the left, the search on the right
- **phone**: the filter takes the full width, the search is under it

### Show permissions

- **ui-next**: SegmentedTabs | "All", "On", "Off", each with a CountBadge; starts on "All"
- **action**: shows only those permissions, from page 1; areas with none are left out

### Search permissions

- **ui-next**: SearchField | placeholder "Search permissions"
- **action**: filters while typing, by description, code and area; goes back to page 1. Works together with the filter
- **rule**: no visible label, on purpose; the label is for screen readers

### Loading permissions

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load this role

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load this role", message "Check your connection and try again.", onRetry: asks for the page's data again

### Permissions

- **ui-next**: Card
- **ui-next**: Table | columns Permission and Access; rows grouped by area, no sorting. The header stays in view while the list scrolls
- **ui-next**: Text | the area's row: as="h2" on a light grey row, its count at the right end
- **ui-next**: none | plain text with the check icon: "On" in secondary grey with a blue check, "Off" in muted grey without an icon. Not a Checkbox: nothing can be changed
- **ui-next**: EmptyState | "No permissions match your search", or with a filter only "No permissions are on" / "No permissions are off"; "No permissions" when ARM returns none
- **phone**: below 1024px every permission is a card: description and code on the left, On or Off top right; the area rows stay between them

### Part of the page

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100 (starts at 100), the range and page buttons; it counts permissions, not area rows
- **phone**: centred, on two lines when needed
