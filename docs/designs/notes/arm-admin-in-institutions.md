# Institution list · Institutions

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Institution list |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=default)
- [Many institutions](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=many)
- [Switch off ARM](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=switch-off)
- [Filter finds nothing](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=none-off)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=loading)
- [Empty](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=empty)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-in-institutions.html#state=error-saving)

## Page

ARM Admin — Institutions

## For

administrators who run ARM for more than one institution

## Purpose

Shows which institutions have ARM switched on, and switches it on or off.

## Looks like

the "Institutions" card in Settings, General Advising. The address of this page (/arm/ui/institution-settings/institutions) answered "Page Not Found" on 2026-12-28, so the page itself was never seen; its list now lives in that card. This mockup is the same list, with the same words and actions as our Settings mockup (../settings/general.html), given a page of its own.

## URL

/arm/ui/institution-settings/institutions (gone, see above).

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

every institution, whether ARM is on for it, and whether it is in the user's institution security: GET /arm/api/settings/institutions (noted for the Settings card; not seen for this page).

## Actions

show all, only on or only off; switch ARM on or off for one institution; change page and rows per page.

## Items

- Institution row: name, On or Off, and one Button that does the opposite. An institution outside the user's institution security has no Button; a line under its name says why.

## Open questions

1. Is this page still needed? It looks replaced by Settings, General Advising. If so, the old address should lead there and this mockup can be dropped.
2. Does switching off ask first on the live page, and what exactly do staff and students there lose? The buttons were not pressed; the dialog's text needs checking.
3. Can someone switch off the institution they are working in?

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Institutions

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Switch ARM on for each institution you run it for.

- **ui-next**: Text | as="p", secondary colour

### Show institutions

- **ui-next**: SegmentedTabs | "Active", "Inactive", "All", each with a CountBadge; starts on "All"
- **action**: shows only those institutions, at once and from page 1. An institution just switched leaves the list if it no longer fits
- **rule**: hidden when there are no institutions, while loading and after an error
- **phone**: the three share the full width

### Loading institutions

- **state**: "Loading"
- **ui-next**: SkeletonLine | grey lines in the shape of the rows

### Couldn't load institutions

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load institutions", message "Check your connection and try again.", onRetry: asks for the page's data again

### Institutions

- **ui-next**: Card
- **ui-next**: Table | columns Institution and ARM (the Switch, on the right); in name order, no sorting
- **ui-next**: Switch | checked when ARM is on; aria-label "ARM for &lt;institution>"
- **action**: turning it on saves at once: toast variant="success" "ARM is on for &lt;institution>". Turning it off opens the ConfirmDialog first; the Switch stays on until "Switch off" is pressed there. Failed: the Switch stays as it was, toast variant="destructive" "Couldn't switch ARM on for &lt;institution>. Try again."
- **rule**: the Switch is disabled for an institution outside the user's institution security; the line under its name says "Not in your institution security, so you can't switch it."
- **ui-next**: EmptyState | "No institutions"; with a filter "No institutions with ARM on" or "No institutions with ARM off"
- **phone**: below 1024px each row is a card: name on the left, the Switch on the right

### Staff and students there won't be able to use ARM until it is switched on again.

- **ui-next**: TablePaginationControl | "Rows per page" 25, 50 or 100, the range and page buttons
- **phone**: centred, on two lines when needed

### Staff and students there won't be able to use ARM until it is switched on again.

- **ui-next**: ConfirmDialog | title "Switch off ARM for &lt;institution>?", danger confirm "Switch off", cancel "Keep it on"
- **action**: "Switch off" saves and closes: toast variant="success" "ARM is off for &lt;institution>". Failed: closes, nothing changes, toast variant="destructive" "Couldn't switch ARM off for &lt;institution>. Try again."
- **phone**: 16px from the screen edges
