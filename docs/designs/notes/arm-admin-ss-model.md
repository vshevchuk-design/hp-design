# Model · Student Signals Model

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Model |  |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=default)
- [Unsaved edits](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=unsaved)
- [Edit a factor](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=edit)
- [Edit, with careers](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=edit-careers)
- [Edit, errors](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=edit-errors)
- [Can't save yet](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=cant-save)
- [Replace with template](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=template)
- [Draft saved](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=draft)
- [Draft and edits](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=draft-edits)
- [Discard draft](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=discard)
- [Changed by someone else](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=stale)
- [No factor counts](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=none-on)
- [Saving](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=saving)
- [Error saving](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=error-saving)
- [First setup](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=first)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=error-loading)
- [No access](https://hp-design-brown.vercel.app/designs/arm-admin-ss-model.html#state=no-access)

## Page

ARM Admin — Student Signals Model, Model tab

## For

administrators who own the institution's scoring rules

## Purpose

Sets which factors count toward a student's score, how much each weighs, how each turns into points, and what the tiers are called.

## Looks like

the current live page (same factors, controls, order and three steps Edits, Draft, Live), drawn like the HighPoint design pages. Added from data the live page already has: the bar "What the score is made of", which stays in view while scrolling and is repeated in the factor's side panel. Operator IDs are invented.

## URL

/arm/ui/risk-scoring/admin/model. Nothing else is kept: the open factor and the unsaved edits are not in the address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data 

(paths seen on the live page while it loaded; which one fills which part was not checked, OPEN QUESTIONS 1)
- The factors that exist, with their names, descriptions, units and settings: /scoring/api/factor-catalog.
- The live version and the saved draft, with who and when: /scoring/api/models and /scoring/api/models/&lt;id>.
- Careers for "Full load": /scoring/api/careers. When scores refresh next: /scoring/api/nightly-run. The user's rights: /scoring/api/me.

## Actions

turn a factor on or off; choose its weight; edit its bands and settings; start from a template; rename tiers; change the minimum number of factors; save the draft; preview; discard edits; discard the draft; open History.

## Saving

every change on this page and in the side panel stays in the browser as an unsaved edit. Nothing is sent until "Save draft". A draft changes no student's score until it is published on Preview & Publish. Edits survive moving between the tabs of this section; they are lost on reload or when leaving it. While there are edits, the Model tab shows a small amber dot with the screen-reader text "unsaved edits".

## Items

- Factor row, for any factor: Switch; name with an InfoButton (its description from the catalog); one line with its settings, if it has any; weight 1 to 5; share of the score; Edit. Groups come from the catalog, in its order: Academic, Administrative, Engagement here.
- Share = this factor's weight divided by the weights of all factors that count, one decimal. It is recalculated for every row, group and the bar on each change.
- Settings in the side panel, by kind: a number for each career ("Full load"), a list of grades separated by commas ("Withdrawal grades"), a number of days ("Look back"). A factor without settings goes straight to its bands.
- Edit texts under "Your changes": "&lt;factor> weight 1 → 2", "&lt;factor> removed", "&lt;factor> added", "&lt;factor> bands changed", "&lt;factor> settings changed", "Tier &lt;old> renamed &lt;new>", "Minimum factors 2 → 3". The first four are listed, then "and N more".
- Tier: its range as a Badge and its name. Tones: lowest tone="success", middle amber, highest tone="danger".

## Open questions

1. Which call fills which part, and what "Save draft" sends.
2. The live page accepts bands in the wrong order (−1 up to −3) and an empty label without a word; the server has a message for gaps between bands. This mockup checks each field in the panel and stops the save. Is an empty label allowed?
3. Does "Preview" next to the edits start a preview at once, or only open the Preview & Publish tab? Drawn as opening the tab.
4. Is there a warning before unsaved edits are lost on reload or when leaving the section? The live page only says so in a sentence.
5. The tier ranges (0–39, 40–69, 70–100) can't be changed on the live page, only their names. Is that intended?
6. Is "Replace your model with this template?" also asked when there are no unsaved edits? It was only seen with edits.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Student Signals Model

- **ui-next**: TopBar | page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Overview

- **ui-next**: Tabs | the pages of Student Signals Model; underlined tabs in a white row under the TopBar, current one marked
- **action**: each tab has its own address, so it opens as a link and Back returns to the previous tab
- **phone**: the row scrolls sideways

### Your institution's scoring rules: which factors count, how much each weighs, how

- **ui-next**: Text | as="p", secondary colour: what this section is

### Loading the Student Signals model

- **state**: "Loading", while the model and the factor catalog are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the factor rows; screen-reader text "Loading the Student Signals model"

### Couldn't load the model

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the model", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the model again. When the server sends a request ID, show it small under the message: support asks for it

### You can't open the scoring rules.

- **state**: "No access": the user has no right to the scoring rules
- **ui-next**: Alert | tone="warning", title "You can't open the scoring rules", detail "Your account is missing a permission this page needs. An administrator can add it to your role."

### Factors

- **ui-next**: Card

### Factors

- **ui-next**: Text | as="h2" "Factors"

### Template

- **data**: how many factors are on, of all in the catalog

### Template

- **ui-next**: Field + SelectField | label "Template". Options: Balanced (recommended), Early-term engagement, Academic standing
- **data**: the template the model matches. After any edit it reads "Custom (based on Balanced)", an option that can't be chosen
- **action**: choosing one opens the ConfirmDialog "Replace your model with this template?"; until it is confirmed the field keeps its old value
- **phone**: full width under the heading

### Factor

- **ui-next**: none | needs a new component: one bar for the whole score, split into the factors that count. One blue; 2px gaps between factors, 8px between groups. Under each group: its name and share
- **data**: the shares (ITEMS). Hovering or focusing a part names the factor and its share. Screen readers get one sentence with every group's share; the rows below hold the same numbers
- **rule**: sticks under the TopBar while the factors scroll, so the total stays in view. No factor on: an empty grey bar and "Nothing counts yet"
- **phone**: the group names move into one line under the bar, in the order of the bar

### Factor

- **ui-next**: none | list of factors with column labels "Factor", "Weight, 1 to 5", "Share of the score"; a heading as="h3" per group with its share on the right
- **ui-next**: Switch | aria-label "Count &lt;factor>"
- **action**: counts the factor or stops counting it; an unsaved edit. Off: the weight and the share give way to "Not counted", Edit is disabled; its weight and bands are kept for when it is turned on again
- **ui-next**: InfoButton | aria-label "About &lt;factor>", opens a Popover with its description and when it is skipped
- **ui-next**: ChipSelect | one choice of 1 to 5 in a row, group label "Weight for &lt;factor>"; the chosen one white with bold text
- **action**: sets the weight; an unsaved edit; all shares change at once
- **data**: the share as a number, with a thin blue bar before it; the longest bar is the largest share
- **ui-next**: Button | variant="outline", size="sm", "Edit", accessible name "Edit &lt;factor>"
- **action**: opens the factor's side panel
- **ui-next**: InlineAlert | tone="error", "Check the bands" under the name
- **state**: after the panel was closed with an error in it
- **phone**: name with the Switch on the right; its settings line; then weight, share and Edit on one line; the thin bar is hidden

### Your changes

- **ui-next**: Card | sticks beside the factors from 1200px up
- **phone**: below 1200px this card comes first, above the factors; on a tablet its three steps stand side by side, on a phone one under another

### Your changes

- **ui-next**: Text | as="h2"

### Tiers

- **ui-next**: Stepper | three steps, top to bottom, not clickable: Edits (blue dot when there are any), Draft (blue when one is saved), Live (green)
- **data**: Edits: "None" or "N unsaved" and what changed (ITEMS). Draft: "None" or "Version N", when it was saved. Live: "Version N", a link to History, when it was published and by whom, and when scores follow it (from the nightly run setting)
- **ui-next**: Button | variant="primary", size="sm", "Save draft"; while saving it is disabled and says "Saving…"
- **action**: saves the edits as the draft. Worked: the edits become the draft, toast variant="success" "Draft saved". Failed: the Alert "Couldn't save the draft" and the edits stay
- **rule**: shown only with edits. Always active: with an error in a factor or a tier name, or no factor on, it saves nothing and shows the danger Alert that names what to fix
- **ui-next**: AnchorButton | variant="outline", size="sm", "Preview"
- **action**: a link to Preview & Publish with the unsaved edits
- **ui-next**: Button | variant="ghost", size="sm", "Discard"
- **action**: drops the unsaved edits at once, back to the draft or, without one, the live version
- **ui-next**: AnchorButton | variant="outline", size="sm", "Preview & publish"
- **state**: a draft is saved and there are no edits
- **ui-next**: Button | variant="ghost", size="sm", "Discard draft"
- **action**: opens the ConfirmDialog "Discard your saved draft?"
- **ui-next**: Alert | tone="danger" for a failed or stopped save; tone="warning", title "Someone else changed this draft", detail "Reload to see their version, then make your edits again. Your edits here will be lost.", with a "Reload" button. "Save draft" is hidden then: it would fail again
- **state**: Alert only after "Save draft" could not finish

### Tiers

- **ui-next**: Card

### Minimum factors

- **ui-next**: none | needs a new component: a scale from 0 to 100 split at 40 and 70, green, amber and red, with the numbers under it; decoration for screen readers, the fields say the same

### Minimum factors

- **ui-next**: Field + TextInput | one per tier; the visible label is the Badge with the range, the accessible name "Name of the 0 to 39 tier"
- **rule**: empty: "Enter a name." The ranges can't be changed (OPEN QUESTIONS 5)
- **action**: an unsaved edit after leaving the field. After publishing, the name shows wherever the tier does

### Minimum factors

- **ui-next**: Field + NumberField | label "Minimum factors", from 1 to the number of factors in the catalog
- **action**: an unsaved edit on each change

### Discard

- **ui-next**: Toolbar | "N unsaved edits" on the left, Discard and Save draft on the right
- **phone**: only below 1200px and only with unsaved edits: sticks to the bottom of the screen, because "Your changes" has scrolled away. The same two actions as there

### Bands

- **ui-next**: Sheet | from the right, 640px: title Text as="h2" the factor's name, its description under it, close button
- **state**: after Edit on a factor
- **action**: every field changes the page's unsaved edits when it loses focus. Done, X, Esc and a click outside all close the panel and keep the changes; nothing is saved until "Save draft"
- **phone**: full width

### Close

- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Close"

### Bands

- **ui-next**: none | the same bar as on the page, this factor's part in blue and the others light, with "Weight 4 · 13.8% of the score" above it

### Bands

- **data**: the factor's settings (ITEMS); hidden for a factor without any
- **ui-next**: Field + NumberField | one per career, label the career's name; hint under all of them "A full-time student below this many units is at level 4. Leave a career empty if it has no full load: every full-time student in it is then at level 5."
- **ui-next**: Field + TextInput | "Withdrawal grades", hint "Official grades that mean a withdrawal, separated by commas."
- **ui-next**: Field + NumberField | "Look back", unit "days", hint "Only appointments missed in this many days count."

### Add band

- **ui-next**: none | needs a new component: rows with fields. Columns: range with its unit, Points, Label, and Remove
- **data**: the factor's bands, lowest value first. Only the upper end of a range is a field; the lower end is text and follows the band before it, so there is never a gap. The first reads "Below", the last "&lt;number> and above". Shares are stored from 0 to 1 and shown as percent
- **ui-next**: NumberField | the upper end, accessible name "Upper end of band N"; and "Points for band N", 0 to 100
- **ui-next**: TextInput | "Label for band N": the words shown for this band when a student is looked up
- **rule**: checked when a field loses focus. Upper end not above the one before: "Enter a number above &lt;that number>." Points: "Enter points from 0 to 100." Label empty: "Enter a label."
- **ui-next**: IconButton | variant="ghost", size="sm", aria-label "Remove band N"
- **action**: removes the band; the next one takes over its range
- **rule**: disabled when only two bands are left, as on the live page
- **phone**: each band is a block: range on the first line, then Points, Label (now with visible labels) and Remove

### Add band

- **ui-next**: Button | variant="outline", size="sm", plus icon, "Add band"
- **action**: splits off a new last band with 0 points and the label "Highest band", and moves to its label

### Done

- **ui-next**: Button | variant="primary", "Done"

### Replace your model with this template?

- **ui-next**: ConfirmDialog | title "Replace your model with this template?", text "Factors, weights, bands and tiers are replaced with the &lt;template> template. Unsaved edits are lost. A saved draft changes only when you save again.", buttons Cancel and Replace (primary)
- **action**: Replace: the page shows the template as unsaved edits; nothing is saved

### Discard your saved draft?

- **ui-next**: ConfirmDialog | title "Discard your saved draft?", text "The saved draft is thrown away and the model goes back to live version 10. No student is affected.", buttons Cancel and "Discard draft" (danger). With unsaved edits: "The saved draft and your unsaved edits are thrown away…". Nothing published yet: "…goes back to the recommended starting point. Nothing has been published, so no student is affected."
- **action**: deletes the draft. Worked: Draft shows "None", toast "Draft discarded". Failed: toast variant="destructive" "Couldn't discard the draft. Try again."
- **rule**: when someone else saved the draft while this user was editing, it can't be discarded unseen: "Someone else saved this draft while you were editing. Discard your unsaved edits to see it first."
