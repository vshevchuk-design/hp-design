# Post-session survey — mockup

Prototype: https://hp-design-brown.vercel.app/designs/advising-post-session-survey-app.html

## Pages it covers

| Page today | In the new design | Where today |
|---|---|---|
| Post-session survey | Scheduling › Post-session survey | Advising > Scheduling |

## Page

Post-session survey

## For

student, signed in. Only the student the appointment belongs to can answer or see it.

## Purpose

Lets a student give feedback on one past advising appointment, come back to finish it, see what they sent and change it later.

## URL

the survey email links to this page for one appointment (the live page is /scheduling/student/&lt;registrationId>/survey). Answers are not kept in the URL. The email is the only way in; to come back, the student opens the email again.

## Access

signed out → the sign-in screen (the page requires sign-in; there is no one-time link), then back to this page. A guest (Manage Guests) gets the sign-in screen too. Any registration the student can't access (someone else's, or one that doesn't exist) → the "Another account" view. The page never shows another student's appointment or answers.

## Data 

(all from the ARM scheduling engine, #42243)
- Appointment (session): advisor name, department, meeting type, date and time (shown in the student's time zone). Source: the survey request.
- Survey status: not open yet / cancelled / no-show / no survey / open / completed; "Another account" when the registration isn't accessible. Decides which view the card shows.
- Survey definition: an intake form marked as a post-session survey, attached to the Service (a Meeting Type can use a different one): title, description, questions in order. See ITEMS for the question kinds.
- Survey response: one per student per session: the answers, draft or submitted, and the date and time it was submitted or last updated.

## Actions

- Answer questions; the answers save as a draft automatically (when: see the draft note next to Submit).
- Submit the survey (see the Submit button note).
- Edit answers in the Completed view, then Save changes or Cancel (see their notes).
- Try again after Error loading (see the ErrorState note).
- Go back to My schedule (link at the top) or to another Scheduling page (TopBar, from 768px). Nothing is lost; no warning.
- The TopBar's menu and Settings buttons are the app's global header; nothing about them is specific to this page.

## Items 

(the survey's questions, any survey; the sample shows one of each kind)
- Single-choice question — RadioGroupField: question text as label, one option per radio, nothing pre-selected. Required → red * (required); empty on Submit → "Choose an answer."
- Multiple-choice question — CheckboxGroup: question text as label, one Checkbox per option, any number. Required → no built-in mark (OPEN QUESTIONS 3); none ticked on Submit → "Choose at least one answer."
- Short-text question — Field + TextInput: question text as label, no placeholder, no length limit. Required → red *; empty or spaces only on Submit → "Enter your answer."
- Long-text question — Field + TextArea: same as short text, several lines, resizable vertically.
- "Other" option (a single- or multiple-choice option flagged as having its own text): choosing it shows a Field + TextInput labelled "Please specify" under the options; required while "Other" is chosen, with no *; empty on Submit → "Enter your answer." Un-choosing it hides the field and drops its text.
- Every error shows under its question, clears as soon as the question is answered, and counts in the "required left" Badge; on Submit focus goes to the first one.
- Answer row (Completed view) — one DefinitionList row per question in order: question text, then the answer; choices joined with ", "; "Other" as "Other: &lt;text>"; an unanswered optional question shows "No answer" in grey.

## Open questions

1. Does no-show mean the student missed the appointment, or the advisor? The No-show text in the info Alert note assumes the student; if the advisor can be the no-show, that case needs its own text.
2. The URL is not designed here: the email's link decides it.
3. CheckboxGroup has no required mark. A multiple-choice question can be required in the survey editor; how should it be marked? The mockup's sample has only optional ones.
4. Parked, no answer yet: the hp-design design system has a Form component; ui-next uses a standard &lt;form>, as this mockup does. How design-system updates and missing components reach ui-next is still open.

## Confirmed by the team 

(Ian, 2026-11-16)
- The survey never closes: it opens once the session is marked Completed and stays open, so the student can change their answers. Partial answers are saved. (No Closed view.)
- Advisors can't see answers; nobody is notified on Submit.
- Cancelled and no-show sessions get their own messages, not the "not open yet" one the live page shows.
- A survey with no questions should be blocked by the form editor's publish check (separate ticket). This page has no Empty view.

## Decided 

(2026-11-16)
- Drafts save automatically; no "Save draft" button.
- The Completed view shows the answers read-only with an "Edit answers" button.
- No length limits on answers and no character counters.
- Required flags come from the survey editor; required questions are marked only with a red *.
- Only single choice, multiple choice, short text and long text questions; no file-upload or repeatable-group questions.

## States not shown

- No search results: the page has no search.
- Empty: blocked in the editor (see CONFIRMED BY THE TEAM).
- Closed: surveys never close.
- Other user types: only students use this page. Signed out and guests get the sign-in screen (not a view of this page). Anyone else = "Another account" (in the switcher).

## Notes on each part

In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.

### Scheduling

- **ui-next**: TopBar | the Scheduling app's top bar, as on every Scheduling page: title "Scheduling" (Text as="h1") | section links (middle) | Settings IconButton (right)
- **phone**: below 768px: menu IconButton | title | Settings; the section links are hidden; side padding 16px instead of 24px
- **data**: none (fixed text)
- **rule**: shown in every state

### Scheduling

- **ui-next**: IconButton | variant="secondary" size="base", icon menu, aria-label "Open navigation"
- **action**: part of the app's global header (opens the app navigation), the same on every page; nothing specific to this page
- **phone**: shown only below 768px, as everywhere in the app

### Book

- **ui-next**: none | needs a new component: links to other pages that look like SegmentedTabs (grey track, the current page on a white segment). SegmentedTabs only switches panels on one page. "My schedule" is current because the survey belongs to a past appointment
- **action**: each item goes to its page (Book, My schedule, Calendar). The draft is already saved, so nothing is lost and there is no warning; unsaved changes to a submitted survey (Editing answers) are dropped.
- **phone**: hidden below 768px, on every Scheduling sub-page that has its own back link (this one included), as in Student Scheduling

### My schedule

- **ui-next**: CountBadge | primary (blue fill), inside the "My schedule" tab
- **data**: how many things in My schedule need the student right now (an open check-in, a drop-in calling them) — the same count every Scheduling page shows. Source: same as on My schedule.
- **rule**: hidden at 0

### Preferences

- **ui-next**: IconButton | variant="outline", size="base", icon settings, aria-label "Settings" — the app's global header button, drawn the same on every page
- **ui-next**: DropdownMenu | opens under the button, right-aligned; a group label "Preferences", then two items: "Institutions", "About"
- **action**: part of the app's global header, not tied to this page: each item opens that app page (Institutions, About); nothing on this page changes
- **phone**: the same below 768px

### Back to My schedule

- **ui-next**: AnchorButton | variant="ghost" size="sm", leading arrow_back icon
- **action**: goes to My schedule (Upcoming). The draft is already saved, so nothing is lost and there is no "leave page?" dialog; unsaved changes to a submitted survey (Editing answers) are dropped.
- **rule**: shown in every state, including Loading and Error

### Post-session survey

- **ui-next**: Card | the whole survey; one card in every state; aria-label "Post-session survey" so it has a name in Loading and Error loading too, where the title isn't shown
- **phone**: below 768px the card's padding is 16px instead of 24px; the page's side padding is 16px
- **data**: one request on page load returns the appointment (with its Completed and attendance status), the survey definition and this student's response (none, draft or submitted); together they decide which view shows inside the card

### We couldn't load this survey

- **state**: Loading
- **ui-next**: SkeletonLine | used on their own (no LoadingState): title, description, meta line, then one question; the card has aria-busy="true" meanwhile
- **rule**: shown until the survey request answers; the Badge, the form and Submit are not shown meanwhile

### We couldn't load this survey

- **state**: Error loading
- **ui-next**: ErrorState | title "We couldn't load this survey", message "Check your connection and try again.", onRetry
- **action**: onRetry ("Try again") repeats the survey request; the card shows Loading meanwhile, then the view the status asks for, or this ErrorState again if it fails again
- **rule**: shown when the page-load request fails (network or server error). Not open yet, Cancelled, No-show, No survey and Another account are not errors: they come back as a survey status and have their own views.

### Post-session survey

- **ui-next**: Text | as="h2"
- **data**: survey title from the survey definition

### Share a moment of feedback about your recent session.

- **ui-next**: Text | secondary colour
- **data**: survey description from the survey definition
- **rule**: hidden if the survey has no description, and in No survey (there's no survey definition; the title falls back to "Post-session survey")

### required left

- **ui-next**: Badge | amber, appearance="tint", size="base"; text "&lt;n> required left"
- **data**: number of required questions still unanswered, plus a chosen "Other" with no text
- **phone**: below 768px the Badge moves under the title and description (left-aligned) instead of sitting on the right
- **rule**: shown only in the open survey while at least one required question is unanswered; the number updates as the student answers; hidden at 0 and in Completed and the info views (Not open yet, Cancelled, No-show, No survey, Another account). Text: "1 required left", "3 required left".

### With Dr. Maya Patel · Academic Advising

- **ui-next**: Text | composed, not a new component: a wrapping row (gap 4px × 16px) of two Text items, size 12px, secondary colour, each with a leading 16px icon in icon.secondary (person, event) — the same icon lines the History and My schedule cards use
- **data**: the appointment: advisor name · department, appointment type · date and time in the student's time zone (format "Tue, Nov 10, 2026, 2:00 PM")
- **rule**: shown in every view except Loading, Error loading and Another account (the appointment isn't this student's)

### Thanks for your feedback.

- **ui-next**: Separator
- **phone**: 16px space above and below instead of 24px

### Thanks for your feedback.

- **state**: Completed, Just submitted

### Thanks for your feedback.

- **ui-next**: Alert | tone="success", title "Thanks for your feedback.", detail "You can change your answers at any time."
- **data**: the date and time the survey was submitted or last updated (stored with the answers)
- **rule**: shown when the response is submitted: right after Submit or Save changes, and every time the student opens the link again. Text: "You submitted this survey on &lt;date, time>." or, after a change, "You updated your answers on &lt;date, time>."

### Your answers

- **ui-next**: Text | as="h3"

### Edit answers

- **ui-next**: Button | variant="secondary" size="sm", leading edit icon, label "Edit answers"
- **action**: opens the form with the submitted answers filled in (the "Editing answers" state); nothing is sent until "Save changes"
- **rule**: always shown in Completed: surveys never close
- **phone**: stays to the right of "Your answers"; if they don't fit on one line it wraps under the heading

### &lt;!-- rule: no questions, no Bad

- **ui-next**: DefinitionList | question = term, answer = description; multiple-choice answers joined with ", "
- **data**: every question in order with the student's stored answer; "Other" shows as "Other: &lt;typed text>"
- **rule**: an unanswered optional question shows "No answer" in muted text

### This survey isn't open yet.

- **state**: Not open yet, Cancelled, No-show, No survey, Another account (user type)
- **ui-next**: Alert | tone="info", title + text in one line, detail (smaller second line)
- **data**: the reason, from the session's Completed and attendance status, the Service's survey setting, and the signed-in student. Texts: Not open yet (session not marked Completed, nothing else known) → "This survey isn't open yet. It opens once your meeting is marked completed." + "Come back to this link after your advisor marks the meeting completed." Cancelled → "This survey isn't available. The appointment it belongs to was cancelled." + "Only appointments that took place get a survey." No-show → "This survey isn't available. This appointment was marked as missed." + "If you did attend, contact the advising office." (assumes the student was the no-show: OPEN QUESTIONS 1) No survey (the Service has no survey, e.g. removed after the email went out) → "This session doesn't have a feedback survey." (no second line) Another account (any registration the student can't access: someone else's, or one that doesn't exist) → "This survey isn't available to you." + "Check that you're signed in with the account the email was sent to." Cancelled and No-show need the attendance status; the live page shows the Not open yet text for both.
- **rule**: no questions, no Badge, no Submit in these views; the only way on is the back link or the TopBar

### How helpful was this session?

- **state**: Default, Draft, Validation errors, Submitting, Error saving, Editing answers, Many questions
- **ui-next**: none | not a component: a standard &lt;form> around the questions — ui-next has no custom Form (OPEN QUESTIONS 4). Questions come from the survey definition in order; the question kind decides the component (see ITEMS in the PAGE note).
- **data**: questions, options and required flags from the survey definition; answers come from the saved draft (Draft) or the submitted response (Editing answers), otherwise empty
- **action**: while the survey isn't submitted, answers save as a draft automatically: a choice saves as soon as it's picked; text saves 1 second after typing stops and when leaving the field. Submit while a draft save is still running → Submit waits for it, then sends. Leaving the page while it's running → the save finishes in the background, no warning (closing the tab in that second can lose the last change). Editing a submitted survey saves nothing until "Save changes".
- **rule**: shown when the survey is open, and while editing a submitted one. Required flags come from the survey editor; required questions get the red * (and "(required)" for screen readers), optional ones nothing. Error texts per question kind are in ITEMS. On Submit every unanswered required question shows its error, the Badge keeps the count, focus moves to the first one; an error clears as soon as its question is answered. Text answers are trimmed; spaces only count as empty.

### How helpful was this session?

- **ui-next**: RadioGroupField | single choice, required; label = question text
- **data**: question text and options from the survey definition
- **rule**: required; one option at a time; no option is pre-selected

### How well did your advisor understand your goals?

- **ui-next**: RadioGroupField | single choice, required
- **data**: question text and options from the survey definition
- **rule**: required; no option is pre-selected

### Which topics did you cover in this session?

- **ui-next**: CheckboxGroup | label = question text, one Checkbox per option; optional
- **data**: question text and options from the survey definition; "Other" is an option flagged as having its own text field
- **rule**: optional, any number of options. If a multiple-choice question is required: no built-in mark (OPEN QUESTIONS 3), error "Choose at least one answer." Ticking "Other" shows its text field under the options; unticking hides it and drops its text

### Please specify

- **ui-next**: Field + TextInput | label "Please specify", no required *
- **phone**: below 768px full width (indented 28px under the options); from 768px at most 360px wide
- **rule**: required whenever "Other" is chosen, but not marked with *. Submit with it empty (or spaces only) → error border and "Enter your answer." under it; it counts in the Badge's "required left"; the error clears as soon as the student types.

### Do you have a clear next step after this session?

- **ui-next**: RadioGroupField | single choice, required
- **data**: question text and options from the survey definition
- **rule**: required; no option is pre-selected

### What is your next step, and when do you plan to do it?

- **ui-next**: Field + TextInput | label = question text; optional (if required: required, error "Enter your answer.")
- **data**: question text from the survey definition
- **rule**: optional; no length limit; no placeholder

### What would help you most before your next appointment?

- **ui-next**: CheckboxGroup | label = question text ("(Check all that apply)" is part of it, from the survey); optional
- **data**: question text and options from the survey definition
- **rule**: optional, any number of options

### Anything you'd like your advisor to know?

- **ui-next**: Field + TextArea | label = question text; optional (if required: required, error "Enter your answer."); resizable vertically
- **data**: question text from the survey definition
- **rule**: optional; no length limit and no counter

### Your survey wasn't sent. Your answers are still here — try again.

- **state**: Error saving
- **ui-next**: InlineAlert | tone="error"; text "Your survey wasn't sent. Your answers are still here — try again."
- **rule**: shown when sending fails (network / server error); answers stay; pressing Submit (or Save changes) again hides it until the next result. Editing answers: "Your changes weren't saved. They're still here — try again."
- **phone**: wraps to as many lines as it needs

### Submit survey

- **ui-next**: Button | variant="primary" size="base" type="submit", label "Submit survey"; "Save changes" in Editing answers
- **phone**: below 768px Submit (and Cancel, while editing) take the full width, one under the other; the draft note goes under them
- **action**: Submit survey → 1. Check the required questions on this page (the form's rule). Any unanswered → each shows its error, focus goes to the first one, nothing is sent. 2. Send all answers for this student and this session; the response turns from draft into submitted. While sending: spinner + "Submitting…" on the button, every question disabled; pressing again does nothing. 3. Saved → the card switches to the Completed view with the stored answers, the toast (see its note), the page scrolls to the top. The survey reminder disappears from To Dos and from My schedule. Nobody is notified. 4. Failed (network / server) → the InlineAlert above the button (see its note); answers stay (and stay in the draft), the form unlocks, the student can press Submit again. 5. Server says it was already submitted (e.g. from another tab) → the Completed view with the stored answers, no toast. Save changes (Editing answers) → the same steps 1–4: "Saving…" on the button, then the Completed view with the new answers, the success Alert's "updated" text and the "updated" toast.
- **state**: Submitting → loading (spinner, label "Submitting…" / "Saving…"), every question disabled
- **rule**: always enabled while the form shows (validation runs on press, the button is never greyed out for missing answers); disabled only while sending

### Cancel

- **ui-next**: Button | variant="secondary" size="base", label "Cancel"
- **action**: drops the changes and goes back to the Completed view with the submitted answers; no confirm dialog
- **rule**: Editing answers only

### Your answers save automatically.

- **ui-next**: Text | grey, small (12px), aria-live="polite"
- **data**: when the draft was last saved, in the student's time zone
- **rule**: while the survey isn't submitted. Texts: nothing saved yet → "Your answers save automatically."; saving → "Saving draft…"; saved today → "Draft saved at 10:41 AM"; saved earlier → "Draft saved on Nov 11, 2026, 9:18 AM"; saving failed → "Couldn't save your draft. We'll try again when you change an answer." (Submit still sends everything). When it saves: see the form's action note. Hidden while editing a submitted survey.

### Survey submitted

- **ui-next**: toast | variant="success", title "Survey submitted" (after Submit) or "Your answers were updated" (after Save changes)
- **state**: Just submitted; disappears after 5 seconds
- **rule**: only after a successful Submit or Save changes on this page; not when the page opens on an already completed survey
