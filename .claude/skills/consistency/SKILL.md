---
name: consistency
description: Check that hp-design prototypes really use the design system and look the same as each other. Measures buttons, selects, badges, tabs, inputs, switches, menus and dialogs in the browser against the DS docs pages, then compares pages with each other, and finds colours and icons that are not in the DS. Use after adding or changing a component in a prototype, before pushing or handing off a page, and when the user says "консистентність", "чи все по дс", "звір з дизайн-системою", "однаково на всіх сторінках", "consistency check".
---

# Consistency

**The rule: every element is the design system's own component, never a similar one made by hand.** A lookalike is an error even when all its sizes match. The user has had to repeat this many times, so check it first and report it first.

Where an element may come from, in this order:

1. **hp-design**: `docs/<component>.html`, `docs/icons.html` and the finished design pages. This decides how it looks.
2. **ui-next gallery**: what developers build with. This decides which component it is, its name, variants and behaviour. Its contents are in [ui-next-gallery.md](ui-next-gallery.md); the live page: https://shared-ui-ee9e2e.pages.highpoint.io/storybook/?path=/story/ui-next-gallery--gallery
3. **Neither has it**: don't draw one. Tell the user, propose the nearest existing component, and only with their OK build a new one, noted `ui-next: none | needs a new component: …`.

If the two disagree on looks, hp-design wins (user, 2026-11-19); say what differs. Prototypes also carry hand-copied CSS, so even a right component drifts. The script finds both.

## Which pages

The same active list as the `mobile-qa` skill (`ACTIVE` in `../mobile-qa/probe.js`). Pages up to and including Advisors are with the developers: don't check or edit them unless the user names one.

## 1. Measure

Rebuild what changed, then run the three static checks:

```bash
node tools/check-css-vars.mjs; node tools/check-states.mjs; node tools/check-grid.mjs
```

They cover every page. Report only findings on active pages.

Serve the repo root (`python3 -m http.server 8743 --bind 127.0.0.1`, in the background), open `http://localhost:8743/docs/designs/` in the built-in browser, keep the tab in front, and run with `javascript_tool`:

```js
window.cq = await import('/.claude/skills/consistency/probe.js?v=' + Date.now());
await cq.start({ pages: ['advisor-progress-reports-app'] }); // cq.start() checks every active page
```

Call `cq.report()` until it says `DONE`. Expected values are read from `docs/*.html` on each run, so rebuild the DS docs first if tokens changed.

## 2. Read the report

- **NOT A DS COMPONENT.** The most important part. Each line names the component it probably should be. Open the DS page for that component and replace the element, don't restyle it closer. The class list in `probe.js` (`FROM_DS`) says which prototype classes stand for a DS component; add a class there only after checking that it really is one.
- **NOT A UI-NEXT NAME / NO ui-next NOTES.** The note names a component developers don't have, or the page has no notes. Use a name from the list in `PROJECT-INSTRUCTIONS.md`.
- **Different from the design system.** On most pages: the shared kit is off, one fix in `exports/page-mockups/settings/src/base.css` (Settings and ARM Admin) plus the standalone files. On one or two pages: a local mistake, fix it there.
- **Different between pages.** The value used on fewer pages is usually the mistake, but look before deciding: a page may have a reason.
- **Colours not in the palette.** Use the nearest semantic token. Status colours count too.
- **Icons not on docs/icons.html.** First look for the DS icon with the same meaning. If there is none, the icon has to be added to the DS; tell the user.
- **NO REFERENCE / NOT CHECKED.** Not tested. Say so.

Confirm a finding on the page before reporting it. A deliberate one-off that the user approves goes into `ACCEPTED` in `probe.js` with a date and a reason, so it stops coming back.

## 3. Compare with the ui-next gallery

For each component the page uses or adds, find it in the gallery and check: does the same component exist there, does it have the variant and size we drew, does it behave the same (opens, closes, multiple choice, search inside)? Something we drew that the gallery can't do is a finding: developers will have to invent it.

Start with `ui-next-gallery.md`. To see a component itself, open the gallery with **Claude in Chrome**: the user is signed in to HighPoint there, and the built-in browser only gets the sign-in page (user, 2026-12-28). Only look. If Chrome shows the sign-in page too, ask the user to sign in; never enter credentials. If it stays closed, say that the live gallery was not checked.

## 4. Look at what a script can't see

Open the page next to its closest finished neighbour and compare:

- The same job uses the same component: status is a Badge, on/off a Switch, one of a few a segmented tab, filters behind the same control.
- The same action has the same name and place: Save and Cancel order, "Discard changes?" wording, where the main button sits.
- One main (primary) button per view; row actions are the tint "View" button.
- Loading, empty, error and "no results" look and read the same. Empty is the compact pill.
- Dates, times, names, IDs and counts are written the same way.
- Page rules from `exports/page-mockups/PROJECT-INSTRUCTIONS.md` (its local addendum wins): search without a visible label, sorted header in grey, "Rows per page" always there.

**Charts** (analytics; rules borrowed from ui-ux-pro-max, 2026-12-28):

- Real Recharts components with the DS chart colours in their fixed order, never hand-made SVG.
- Fewer than 4 points in time: a number, not a line. At most 6 lines. A donut only up to 5 parts.
- Colour is never the only difference: labels, order or a legend say it too. Units and the time step are written.
- Every chart has loading, empty and error states, a tooltip that also works from the keyboard, and the same data as a table.

## 5. Report and fix

Answer in Ukrainian, short. Group by cause, not by page: "кнопки мають відступ 16 замість 12, на всіх 60 сторінках, одна правка". For each: what is different, where, the DS value, and what you recommend.

- A home-made element: replace it with the real component on active pages.
- A local mistake on an active page: fix it if the user asked for fixes.
- A difference on most pages: **ask before changing.** It changes the look of everything, and the prototype may be right and the DS outdated.
- Never change tokens, `tools/lib` or DS docs to make a finding go away without the user's OK: that also rebuilds pages already handed off.

Edit the sources, not `docs/designs/`. Rebuild and run the script again.
