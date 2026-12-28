---
name: mobile-qa
description: Check hp-design prototypes and page mockups on phone and tablet widths. Walks every state of a page at 360/390/768/1023px and finds sideways scroll, iPhone input zoom, tap targets under 24px, tables that should be cards, cut-off text and oversized fixed bars. Use before pushing or handing off any page in docs/designs, after a layout or responsive change, and when the user says "мобайл QA", "перевір на мобілці", "перевір на телефоні", "планшет", "mobile check", "responsive check".
---

# Mobile QA

Two halves: a script that measures, then your own look at screenshots. The script can't judge how a page looks, and a look alone misses 14px inputs. Do both.

## Which pages

Only prototypes still in design (user, 2026-12-28): everything made after Advisors. Today that is Action Items, Progress Reports, the instructor form, staff Scheduling, advisor Settings, ARM Admin and the Assistant concept. The list is `ACTIVE` at the top of `probe.js` and is the default.

**Everything up to and including Advisors is already with the developers. Don't check it, and never edit it**, even if a shared component fix would reach it: say so and ask first. Go outside the list only when the user names the page. When a new prototype starts, add it to `ACTIVE`; when one is handed off, remove it.

## 1. Measure

Rebuild the page first if its source changed (`node tools/build-design-<page>.mjs`).

Serve the **repo root**, not `docs/` (fonts live in `/assets`), in the background:

```bash
python3 -m http.server 8743 --bind 127.0.0.1
```

In the built-in browser open `http://localhost:8743/docs/designs/`, then with `javascript_tool`:

```js
window.qa = await import('/.claude/skills/mobile-qa/probe.js?v=' + Date.now());
await qa.start({ pages: ['advisor-scheduling-app'] }); // qa.start() checks every active page
```

`start` returns at once. Wait a few seconds and call `qa.report()` until it says `DONE`. One page takes seconds, all active ones about 4 minutes. Keep the tab in front (`tabs_select`): in a background tab the browser slows timers and the run crawls. `qa.report({ perPage: 40 })` shows longer lists.

- `pages`: file names in `docs/designs/` without `.html`, `*` allowed. Check the pages that changed.
- Use the `-app` file. The page without `-app` is the viewer around it.
- `advisor-settings-app` and `arm-admin-app` are only lists of links. The real pages are `advisor-settings-*` and `arm-admin-*`.
- States come from the `.mk` switcher. A page without one is measured **only as it opens** ("1 state"): open its menus, dialogs and tabs yourself in step 2.
- `NOT CHECKED` and "0 controls" mean nothing was tested. Say so; never count them as clean.

## 2. Look

Set the browser to 390px wide (`resize_window`), reload, and take screenshots of the main state and of every state with a finding. Then the same at 768 and 1023 if the page has a table, a side panel or columns. Check against our rules:

- **Phone (below 768):** panels go edge to edge with hairlines between rows, not separate rounded cards.
- **Tablet and phone (below 1024):** every table is cards. Clickable cards have a chevron top right.
- Nothing clips and scrolls sideways where wrapping would do.
- Tabs, search and filters stack in reading order; the main action is easy to reach.
- Sheets and dialogs: the footer buttons are visible and the content scrolls under them.
- Long names, long emails and big numbers don't break the row.

If a page is too wide, the emulated phone widens its own viewport, so `innerWidth` can read 364 on a 360 screen. Trust the script's number.

Reset the browser with `resize_window` preset `desktop` and stop the server you started.

## 3. Judge

The script reports; you decide. Confirm each FAIL on the page before calling it a bug.

| Finding | What to do |
|---|---|
| page scrolls sideways | Always a bug. The named element is the last one sticking out, a hint and not always the cause. |
| input text under 16px | Always a bug: the DS uses 16px for Input and Search because Safari zooms the page. Select is a button and stays 14px. |
| tap target, FAIL ("crowded") | Under 24px with another target right beside it: people will hit the wrong one. Enlarge the invisible tap area (a stretched `::after`, 4px around), never the text or the visible control: the look must not change. |
| tap target, CHECK | Under 24px but with room around it. Fix it if it is a main action; a quiet text link can stay. |
| tap target on a Switch (`button.sw`, 36x20) | The DS size, so one question for the DS component, not a bug on every page. Mention it once at most. |
| rich text box under 16px, CHECK | Safari may zoom here too; ask the user to try it on the phone. |
| table below 1024px | Bug, unless it is a calendar or a comparison grid the user approved. |
| text cut off, fixed bars | Look at the screenshot; often deliberate. |

The × on a chip is a 24px ghost button; it is never a finding, people aim at the chip.

Do **not** report 32px and 40px controls as too small. That is the DS size, so 44px advice from other checklists doesn't apply.

If the DS component has the same problem, say so and ask before changing it: a DS change also reaches pages already handed off. Otherwise fix the page. Edit sources (`tokens/`, `tools/`, `exports/page-mockups/`), never the built file in `docs/designs/`. After fixing, rebuild and run the script again on that page.

## 4. Report

In Ukrainian, short, worst first. For each problem: page, state, width, what the person on the phone sees, and the fix. Then one line on what was not checked. Two reminders:

- An emulated width is not a real iPhone: the keyboard, the notch and Safari's bars still need the user's phone.
- If the user asked only for a check, don't fix anything without asking.
