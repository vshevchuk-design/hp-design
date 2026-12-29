# Preview & Publish · Student Signals Model

Prototype: https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| New, or not in the list of pages | Preview & Publish |  |

## States to look at

- [No draft](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=default)
- [Unsaved edits](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=unsaved)
- [Draft with changes](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=draft)
- [Preview running](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=running)
- [Preview ready](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=ready)
- [Preview, no draft](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=ready-live)
- [Preview failed](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=preview-failed)
- [Confirm publish](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=confirm)
- [Confirm, no preview](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=confirm-blind)
- [Confirm, no scoring changes](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=confirm-same)
- [First publish](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=first)
- [Publishing](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=publishing)
- [Published, rescoring](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=published)
- [Published, rescored](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=rescored)
- [Published, scores later](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=later)
- [Publish failed](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=publish-failed)
- [No one scored yet](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=none-scored)
- [Loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/arm-admin-ss-publish.html#state=error-loading)

## Page

ARM Admin — Student Signals Model, Preview & Publish tab

## For

administrators who own the institution's scoring rules

## Purpose

Shows how the changed scoring rules would spread the students across the tiers, and makes the saved draft live.

## Looks like

the current live page (same texts, buttons and two distributions), drawn like the HighPoint design pages. Two things are arranged differently: the two distributions share one card, so they can be compared line by line; and the list of changes from the live version, which the live page shows only in the publish window, is also on the page. Sample students, IDs and preview numbers are invented.

## URL

/arm/ui/risk-scoring/admin/preview. Nothing else is kept: a preview is gone after a reload.

## Known before load

the signed-in user, the institution chosen in Preferences, and any unsaved edits made on the Model tab.

## Data 

(paths seen on the live page while it loaded; which one fills which part was not checked, OPEN QUESTIONS 1)
- The live version and the saved draft: /scoring/api/models, /scoring/api/models/&lt;id>. The factor names in the list of changes: /scoring/api/factor-catalog.
- "Live today": students per tier with a stored score: /scoring/api/tier-distribution. When scores refresh next: /scoring/api/nightly-run.
- The preview's result: from "Run preview"; the call was not seen, because no preview was run.

## Actions

run a preview; publish the draft; go back to the model.

## What is previewed

unsaved edits if there are any, otherwise the saved draft, otherwise the live version. With unsaved edits the Model tab shows a small amber dot (screen-reader text "unsaved edits"). Only a saved draft can be published. A preview scores students without saving anything.

## Items

- Change: one line in the words of the Model tab ("Open action items weight 1 → 2", "Cumulative GPA removed", "Tier Medium renamed Watch").
- Tier row, for any tier and for "Not enough data": a coloured square and the tier's own name; live today and with this model, each as a number and a share; the difference between the two shares, in percentage points, with a sign, "No change" at zero. Colours: lowest tier green, middle amber, highest red, not enough data grey; the name always stands next to the colour.
- Sample student: ID; score 0 to 100, or "–"; tier as a Badge (tone="success", amber, tone="danger", or tone="neutral" for "Not enough data"); how many factors applied, "N of M"; the largest factor with the student's own value in brackets.

## Open questions

1. Which call fills which part, and what running a preview and publishing send.
2. How many students would MOVE to another tier: the live page does not say it before publishing, neither in the preview nor in the publish window; only a finished run shows "Moved tier". The two distributions can look alike while many students swap places. Can the preview return that number? If yes, it belongs in the card's first line and in the publish window.
3. The preview may use a random part of the students ("Scored on N of M active students, chosen at random"). When does that happen, and how large is the part? The difference is therefore shown between the shares, not in students.
4. Not seen on the live page: the running, ready, failed, publishing and published states. Their texts come from the page's own code; the layout is a proposal. What a failed preview or publish leaves behind was not checked.
5. Can a preview be cancelled, and does it stop when the user leaves the tab? No Cancel button was found, so none is drawn.
6. Is the box "Recompute every student now" ticked at first? Drawn unticked.
7. Does publishing ask for a note about the change? The live version can carry one, but no field for it was found in the publish window.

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

### Loading the Student Signals model

- **state**: "Loading", while the versions and today's scores are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the two cards; screen-reader text "Loading the Student Signals model"

### Couldn't load the model

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the model", message "Nothing has changed. Check your connection and try again.", onRetry: fetches the versions and today's scores again

### Back to the model

- **ui-next**: Card

### Back to the model

- **ui-next**: Text | as="h2"
- **data**: the draft that can be published: "Draft version 11"; with unsaved edits "Unsaved changes"; without either "Nothing to publish", and right after publishing "Version N is live"

### Back to the model

- **data**: what stands in the way or what publishing does. No draft: "There are no saved changes to publish. Version 10 is live." Unsaved edits: "Save the draft before publishing: publishing puts the saved draft live." Draft: "Saved Dec 24, 2026. Not live: students are scored by version 10 until you publish." First draft: "Nothing is published yet. No student has a score until you publish."

### Back to the model

- **phone**: the buttons go under the text and share the width

### Back to the model

- **ui-next**: AnchorButton | variant="outline", "Back to the model"
- **state**: unsaved edits or no draft
- **action**: a link to the Model tab; unsaved edits are kept

### Students by tier

- **ui-next**: Button | variant="primary", "Publish version N"; while publishing disabled, "Publishing…"
- **action**: opens the publish window; nothing is published yet
- **rule**: hidden while there is nothing that can be published; the text beside says why. Disabled while a preview runs

### Students by tier

- **ui-next**: Alert | after publishing. tone="success", title "Published version N". Detail with the box ticked: "Every student is being rescored in the background. Live today updates when it finishes.", then "Every student has been rescored."; without it "Scores update from the next nightly run or recompute." (from the nightly run setting)
- **ui-next**: Alert | tone="danger", title "Couldn't publish", detail what the server says in words, or "Version 10 is still live and your draft is still saved. Try again." Known reasons: "Someone else changed this draft. Reload to see it before you publish." and "Another recompute is still running. Wait for it to finish and try again."
- **state**: after publishing worked or failed

### Students by tier

- **data**: what is different from the live version, in ITEMS' words; only with a saved draft
- **rule**: no difference in scoring: "There are no scoring changes from live version 10." First version: hidden

### Students by tier

- **ui-next**: Card

### Students by tier

- **ui-next**: Text | as="h2"

### &lt;!-- ui-next: Table | columns Tier, Live today, With this model, Diff

- **data**: what is or was previewed. Before: "Preview the live version 10 / the saved draft, version 11 / your unsaved changes to see how your students would spread across the tiers. Nothing is saved." After: "Scored on 2,000 of 7,040 active students, chosen at random. Nothing is saved."; "chosen at random" only when not all were scored

### Part of the page

- **ui-next**: Button | variant="primary" for a draft without a preview, otherwise "outline"; "Run preview", afterwards "Run preview again"; while running disabled, "Scoring students…"
- **action**: scores students by the previewed rules without saving. Worked: the second bar, the table's columns and the sample students fill in. Failed: the Alert below; an earlier preview is not shown any more
- **rule**: always available, also without a draft, as on the live page

### &lt;div cla

- **ui-next**: Alert | tone="danger", title "Couldn't finish the preview", detail "No student's score has changed. Try again."
- **state**: "Preview failed"

### Sample students

- **ui-next**: none | needs a new component: two bars of the same length, one above the other, each split into the tiers by share; 2px gaps. The label on the left names the bar and how many students it stands for
- **data**: "Live today": stored scores as advisors see them now. "With this model": the preview; before it "No preview yet", while running a grey moving bar
- **rule**: a tier with students is never thinner than 4px. Nobody scored: "No one is scored yet" in place of the bar
- **phone**: the labels go above their bars

### Sample students

- **ui-next**: Table | columns Tier, Live today, With this model, Difference in share; it is also the legend of the bars
- **rule**: before a preview the last two columns are left out
- **phone**: below 1024px each tier is a card: its name, then label and value; on a tablet the values side by side

### Sample students

- **ui-next**: Card | "Sample students"
- **state**: after a preview
- **ui-next**: Table | columns Student ID, Score, Tier, Factors applied, Largest factor; not sortable, no pagination: a handful of rows
- **data**: a few students from the preview, picked by the server, to check single scores by eye
- **phone**: below 1024px each student is a card with the tier top right

### Recompute every student now

- **ui-next**: DialogWindow | title "Publish version N?", Cancel and Publish at the bottom
- **state**: after "Publish version N"
- **action**: Cancel, Esc or a click outside closes it; nothing is published
- **phone**: 16px from the screen edges

### Recompute every student now

- **data**: what publishing does: "It replaces version 10 for every student." First version: "Students are scored for the first time from this version."

### Recompute every student now

- **ui-next**: Alert | tone="warning", title "You haven't previewed this draft", detail "Run a preview first to see how it spreads your students."
- **ui-next**: InlineAlert | tone="status", "This is the draft you last previewed."
- **rule**: one of the two, by whether this saved draft was previewed since it was last changed. The warning does not block publishing

### Recompute every student now

- **data**: the same list as on the page, titled "Changes from live version 10"; or "There are no scoring changes from live version 10."

### Recompute every student now

- **ui-next**: CheckboxRow | "Recompute every student now", description "Otherwise scores change with the next nightly run."
- **action**: read when Publish is pressed: also starts a run that rescores every student

### Cancel

- **ui-next**: Button | variant="outline", "Cancel"
- **ui-next**: Button | variant="primary", "Publish"
- **action**: closes the window and publishes the saved draft. Worked: it becomes the live version, the draft is gone, the success Alert shows. Failed: the danger Alert shows; the live version and the draft stay as they were
