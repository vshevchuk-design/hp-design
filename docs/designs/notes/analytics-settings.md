# Analytics settings · Analytics

Prototype: https://hp-design-brown.vercel.app/designs/analytics-settings.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Analytics settings | Analytics settings | Analytics (top level of the menu) |

## States to look at

- [Default](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=default)
- [Unsaved](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=unsaved)
- [Preview, checking](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=preview-loading)
- [Preview](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=preview)
- [Preview, nothing to delete](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=preview-none)
- [Preview failed](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=preview-error)
- [Field errors](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=errors)
- [Confirm deletion](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=confirm)
- [View only](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=read-only)
- [Changed by someone else](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=conflict)
- [Loading](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=loading)
- [Error loading](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=error-loading)
- [Error saving](https://hp-design-brown.vercel.app/designs/analytics-settings.html#state=error-saving)

## Page

Analytics settings

## For

administrators with the "Manage Analytics settings" permission; people who can only view them see the same page without buttons

## Purpose

Sets how many students a department needs before it is compared with others, and how long the history of reminders is kept.

## Looks like

the live page (same two settings, one Save), drawn like the HighPoint Settings mockups. The live headings "Small-Group Privacy Floor" and "Fact Retention" are said in plain words.

## Changed on purpose

- "Leave it empty to keep everything" is now a choice between two options, so nobody has to know what an empty field means. What is saved is the same: no number, or a number of days.
- Save asks once more when it would start deleting history (OPEN QUESTIONS 1).
- Save is always active and says what is wrong; the live Save stays disabled without a reason.

## URL

/arm/ui/analytics/settings. Nothing else is kept in the address.

## Known before load

the signed-in user and the institution chosen in Preferences.

## Data

- Both values, their version, and whether this person may change them: /armx/analytics/api/settings (seen on the live page).
- Preview: how many reminder records are older than the chosen number of days, the cut-off date and the oldest record. Its address was not checked.

## Actions

change either setting; preview what would be deleted; save both together; cancel the changes.

## Seen

the page itself was seen live. The preview result, the errors, the view-only text and "changed by someone else" were not triggered; they are drawn from the app's own texts.

## Open questions

1. The confirmation before saving a shorter history is new: the live page only advises to preview first. Keep it?
2. When the deletion runs after saving ("Saving the window schedules the removal"), and whether it can still be stopped by choosing "Keep everything" before that.
3. How few departments are "too few" for a comparison to be shown at all. The live text doesn't say.

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Analytics settings

- **ui-next**: TopBar | back button, page title Text as="h1", then the global Settings button on the right
- **phone**: side padding 16px; a long title is cut with "…"

### Analytics settings

- **ui-next**: AnchorButton | variant="outline", size="base", back arrow only, aria-label "Back to Analytics"
- **action**: a link to Analytics

### Institutions

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings and preferences" — the app's global header button, with DropdownMenu "Preferences": Institutions, About

### Loading settings

- **state**: "Loading", while the settings are being fetched
- **ui-next**: SkeletonLine | grey lines in the shape of the two cards; no spinner

### Couldn't load the analytics settings

- **state**: "Error loading"
- **ui-next**: ErrorState | title "Couldn't load the analytics settings", message "Nothing has changed. Check your connection and try again.", onRetry: fetches them again

### You can view these settings, not change them.

- **state**: "View only", for people without the permission
- **ui-next**: Alert | tone="info", title "You can view these settings, not change them", detail "Changing them needs the “Manage Analytics settings” permission."
- **rule**: every field is disabled, Preview, Cancel and Save are not shown

### Your changes were not saved.

- **state**: "Changed by someone else", when another administrator saved while this person was editing
- **ui-next**: Alert | tone="warning", title "Your changes were not saved", detail as shown
- **rule**: the fields now show the values the other administrator saved; the message goes away with the next change

### Comparing small groups

- **ui-next**: Card

### Minimum students

- **ui-next**: Field + NumberField | label "Minimum students", required, unit "students" after the number, hint under the field
- **data**: the saved minimum; 10 when nobody has changed it
- **rule**: a whole number from 1 to 1000; error under the field: "Enter a whole number from 1 to 1000." It goes away when the number is right
- **phone**: the field takes the full width

### A higher number compares fewer departments. If too few are left, the comparison 

- **ui-next**: Text | three short facts as a bulleted list, small grey text

### Reminder history

- **ui-next**: Card

### How long to keep it

- **ui-next**: RadioGroupField | label "How long to keep it", two choices
- **data**: "Keep everything" when no number of days is saved, which is how every institution starts
- **action**: choosing "Delete old records" shows the days field and Preview; choosing "Keep everything" hides them and drops the number

### Days to keep

- **state**: "Delete old records" is chosen
- **ui-next**: Field + NumberField | label "Days to keep", required, unit "days"
- **rule**: a whole number from 30 to 3650; error: "Enter a whole number from 30 to 3650."

### Preview what would be deleted

- **ui-next**: Button | variant="outline", "Preview what would be deleted"; while it works it is disabled and says "Checking…"
- **action**: counts the records older than the number of days in the field. Nothing is saved or deleted. A wrong number shows the field's error instead
- **rule**: not shown to people who can only view. Changing the number removes the last result
- **phone**: full width

### Unsaved changes

- **ui-next**: Alert | tone="info"; title "&lt;n> reminder records would be deleted", detail "Everything before &lt;date>. The oldest is from &lt;date>. Nothing is deleted until you save." With none: title "Nothing would be deleted", detail "There are no reminder records from before &lt;date>."
- **ui-next**: Alert | tone="danger", title "Couldn't check what would be deleted", detail "Try again." (State "Preview failed")

### Unsaved changes

- **ui-next**: none | needs a new component: page save row, amber "Unsaved changes" Badge, Cancel, Save; the same row as on the Settings cards, here for both cards because they are saved together
- **rule**: the Badge and Cancel only once something has changed. Leaving with unsaved changes asks first: ConfirmDialog "Leave without saving?", buttons "Keep editing" and "Leave"
- **phone**: Cancel and Save share the full width, the Badge above them

### Cancel

- **ui-next**: Button | variant="outline"
- **action**: puts both settings back as last saved

### Save analytics settings

- **ui-next**: Button | variant="primary"; while saving it is disabled and says "Saving…"
- **action**: checks both numbers; if one is wrong, shows the error and moves to it. If old records would be deleted that are kept today, opens the ConfirmDialog. Otherwise saves both. Worked: toast variant="success" "Analytics settings saved". Failed: toast variant="destructive" "Couldn't save. Your changes are still here. Try again." Saved by someone else meanwhile: State "Changed by someone else"

### Cancel

- **ui-next**: ConfirmDialog | title "Delete reminder history older than &lt;n> days?", detail as shown, buttons "Cancel" and "Save and delete" (variant="danger")
- **state**: after Save, when a number of days is set for the first time or is lower than the saved one
- **action**: "Save and delete" saves both settings and schedules the deletion; Cancel, Esc or a click outside goes back to the page with the changes kept
