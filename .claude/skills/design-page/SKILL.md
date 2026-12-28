---
name: design-page
description: Start and run the HighPoint page design process from idea to developer handoff, one step at a time (Page Mockup Guide steps 1 to 6), and run the ux-review, consistency, composition and mobile-qa skills at the right moments. Use to begin a new page or prototype, redesign an existing or live page, or continue one in progress, and when the user says "новий дизайн", "робимо сторінку", "запусти процес дизайну", "переробимо", "наступний крок", "design page", "make a mockup".
---

# Design a page

This skill starts the design process and leads it. The rules for every mockup are in `exports/page-mockups/PROJECT-INSTRUCTIONS.md`: **read it first, whole**, its local addendum wins. Those rules are step 1 and are already set up; never ask the user to paste them.

**One step at a time.** Do the step, show the result, say in one line what the next step is, and stop. Go on when the user says so ("далі"). They may also paste a step's prompt themselves; that starts the same step.

| Step | Work | Skills to run |
|---|---|---|
| 2. Describe | Agree what the page is, build it | Redesign of a live page: `ux-review` first, on the live page. After the build: `consistency` and `composition` |
| 3. Data and actions | Complete the notes | none |
| 4. Every state | Loading, empty, errors, many rows, roles, phone | `mobile-qa`, then `ux-review` on the mockup |
| 5. Check | Full check before handoff | `consistency`, `composition`, `mobile-qa`, `ux-review`, all four |
| 6. Handoff | Ticket comment | none |

Run a skill by invoking it, on this page only (`pages: ['<page>-app']`). Fix what it finds in your own new work before showing the page. Bring to the user only what needs a decision. If a skill could not run, say so.

At the start, find out where the page is: no file in `exports/page-mockups/` means step 2; otherwise look at what its notes and states already have, and say which step it is at. Pages up to and including Advisors are with the developers: don't change them unless the user names one.

## Step 2. Describe and build

Collect the brief. Take what you can from the user's message, a screenshot, a saved page or a live link, and fill this in:

```
Page:
Used by:
They need to:
It shows:
They can:
Looks like: (closest existing page or design page)
```

**Live link:** open it with Claude in Chrome, where the user is signed in to HighPoint; only look, never save, send or submit. List everything it can do before designing: a redesign must not lose a feature silently. For a big page, split sections between subagents.

**Ask before you build** if something important is missing, all questions at once, only about things that change the screen. Where data comes from is not a question for the user; it goes to OPEN QUESTIONS.

**Pick components before drawing.** List each part of the page and the component it uses:

1. Look for it in hp-design: `docs/<component>.html`, `docs/icons.html`, and the closest finished design page.
2. Check that ui-next has it too: `.claude/skills/consistency/ui-next-gallery.md`, or the live gallery through Claude in Chrome, where the user is signed in. Take the name for the note from the list in the standing instructions.
3. In neither: stop and tell the user, with the nearest existing component as your proposal. **Never draw something similar.**

Then build `exports/page-mockups/<page>.html`: page note on top, a note before each part, real-looking sample data (no real people), state switcher. Copy looks from the rendered DS page, not from memory. Wire it into the site the way its neighbours are (`tools/build-design-*.mjs`, see `logs/status.md`).

## Step 3. Data and actions

Go part by part and complete the notes:

- `data`: what fills it. Unknown source goes to OPEN QUESTIONS.
- `action`: for every button, link and form, what is saved or sent, what the person sees after, and what happens if it fails.
- `rule`: who sees or uses it, when it is hidden or disabled, what input is required.
- Saves by itself: when, and what happens if the person submits or leaves while it saves.
- What the page knows before it loads (which record, which term), and how.

**Forms** (borrowed from ui-ux-pro-max, 2026-12-28):

- The main button stays active and shows what to fix; it is disabled only while sending.
- No error before the person has typed and left the field. The error goes away as soon as the value is right.
- A failed save keeps everything that was typed and moves focus to the first field with an error.
- Warn about unsaved changes only if something really changed.

Update DATA, ACTIONS and ITEMS in the page note to match. Ask the user only what changes the screen.

## Step 4. Every state

Add to the switcher every state the page can be in: Default, Loading, Empty, No search results, Error loading, Error saving, Many rows (50+, long names), and one per kind of user whose view differs. Each gets a `state` note saying when it happens and its real message text. Use LoadingState, EmptyState and ErrorState where they fit. Look at each one at 390px.

- "Nothing here" is up to five different states: nothing exists yet, the search found nothing, the filters hide everything (offer Clear filters), no permission, and it failed to load. Each has its own words.
- Try the extremes: one character, a very long name, a huge number, 1000+ rows, zero.

If statuses change in more than three ways, or the flow crosses several people, offer a `diagram-design` diagram for the handoff.

## Step 5. Check

**Report first, change nothing yet:**

- Parts without a note, names not in the ui-next list, settings not under KEY SETTINGS or that don't fit the component.
- Notes or messages that fit only the sample items; question types without an error text.
- Buttons, links and forms without an action note.
- Automatic saving without timing, or without an answer for leaving while it saves.
- Phone or tablet changes that are only in CSS, without a `phone` note.
- The page note and the element notes disagree, or OPEN QUESTIONS says "none" while something is open.
- Missing states. Inputs without a visible label (search and self-explaining filters are the agreed exceptions). Headings out of order.
- Open questions the user should answer.

Add the results of the four skills, remove repeats, and give one list, worst first. Then fix what the user approves and run the affected checks again.

## Step 6. Handoff

Write the ticket comment for developers as `exports/page-mockups/<page>-ticket-comment.md`, following the existing ones there: link to the page, the states that matter most, answered and open questions. The user posts it themselves. When they say it is handed over, note in `logs/status.md` that the page is with the developers.

## After every step

Rebuild, record decisions in `logs/decision-log.md` with the reason, update `logs/status.md`. Answer in Ukrainian; everything in the mockup is English.
