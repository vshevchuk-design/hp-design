---
name: composition
description: Look at hp-design interfaces as a designer, for composition and beauty - what the eye sees first, piles of filters and buttons above the content, controls that travel or drop to a new line while the window is resized, content that jumps between states, uneven gaps and edges. Use after building or changing a page, before showing or pushing it, and when the user says "композиція", "естетика", "негарно", "купа фільтрів", "усе в купі", "їздить при ресайзі", "стрибає", "розвалюється", "composition", "layout looks off", "visual review".
---

# Composition

Is the page calm, clear and well put together, and does it stay so at every window width? `consistency` asks whether an element is the right component; `mobile-qa` whether it works on a phone; `ux-review` whether the person can do the job. This one asks how it all **sits together**.

Two halves, both needed: a script that drags the window from 1600 down to 360 and writes down what moved, then your own look. Pages: the `ACTIVE` list in `../mobile-qa/probe.js`. Pages up to and including Advisors are with the developers: skip them unless the user names one.

## 1. Measure

Many pages, or the browser pane is hidden: `PROBE_BASE=http://localhost:8743 node .claude/skills/run-probe.mjs composition 'analytics-*'` runs them in headless Chrome, several at once (also for `mobile-qa`, and `consistency --together`).

Rebuild the page. Serve the **repo root** (`python3 -m http.server 8743 --bind 127.0.0.1`, in the background), open `http://localhost:8743/docs/designs/` in the built-in browser, and with `javascript_tool`:

```js
window.cp = await import('/.claude/skills/composition/probe.js?v=' + Date.now());
await cp.start({ pages: ['advisor-progress-reports-app'] });
```

Call `cp.report()` until `DONE` (about 10 seconds a page). `cp.map('<page>')` lists the lines of controls at every width where they change. After changing the script, run it on `['/.claude/skills/composition/test.html']`: "Bad" must be caught, "Good" must stay clean.

| Finding | Meaning | Usual repair |
|---|---|---|
| controls travel while resizing | Controls change lines at a width that is not one of ours (1280, 1024, 768, 560): they simply ran out of room | See "Toolbar that holds still" |
| left alone on a line | One control fell off the row | The same |
| lines jump back and forth | The window gets narrower and the row count goes up, then down | One layout per range |
| pile of controls above the content | Over 8 controls, or over 3 lines (5 on a phone) before the first row of content | See "Too many filters" |
| content starts low | The first content is below 45% of the screen | Shorten the intro, move rare controls away |
| content jumps between states | Choosing a filter or a row pushes the table | Give the bar a fixed place, or put it over the toolbar |
| heights differ on one line | Often the 48px segmented tabs next to 40px fields: a DS matter, report it once, don't restyle | Same size step |
| left edges almost line up | A few pixels off reads as a mistake | One edge |
| several primary buttons | The eye has two targets | One primary per view |
| stretched control | A field wider than 640px | A sensible maximum |

FAIL is almost always worth fixing. LOOK needs your eyes: a full page of "one primary per card" can be right. Confirm on a screenshot before reporting.

### Toolbar that holds still

A row of controls has **one layout per range** (from 1024, 768 to 1023, below 768; a very full one may use a second line below 1280) and changes only at those widths, all at once.

- No bare `flex-wrap: wrap` on a toolbar as the plan for small windows. Wrapping is luck.
- One control absorbs the change of width, normally the search field: `flex: 1 1 0; min-width: 160px; max-width: 320px`. The others keep their size.
- If the row can't fit at the narrow end of its range, the next layout starts earlier, at the nearest of our breakpoints, or a control goes into Filters. Pages with a side menu have less room: use a container query for the content column, not the window.
- Order never changes. What was on the left stays on the left; the main button stays at its end.
- Text in controls doesn't wrap and doesn't change the control's width when a value is chosen: give selects a fixed or maximum width with "…".
- Chosen filters show as chips on their own line under the toolbar. Reserve that line, or accept one smooth push, but never let them squeeze the toolbar.

### Too many filters

Keep outside only what people use every time: usually one scope control (tabs or one select) and the search. Everything else goes behind one **Filters** button with a counter, in a Popover (a Sheet on a phone), with chips for what is on. Two or three filters used daily may stay out if the row still fits at 1024. View settings (sort, columns, density) are not filters: put them at the far end or in a menu. Export and other rare actions go into the page's menu.

## 2. Look

Screenshots of the default state at 1440, 1200, 1024, 900, 768 and 390, and of the busiest state. The widths between our breakpoints are where pages break. For each, before any detail:

1. **Squint.** Blur it in your mind: is there one clear first thing, then a second? Or an even grey field of boxes? The first thing must be what the person came for, not the filters.
2. **Weight.** Where does it tip? A heavy left with an empty right, a tiny list under a huge header, a lonely card on a wide screen.
3. **Groups.** Things that belong together stand closer to each other than to the rest. The gap inside a group is smaller than the gap between groups; about twice is a good start. The same gap everywhere means no groups.
4. **Edges.** Count the vertical lines that text and boxes start from. Three or four is calm; eight is noise.
5. **Boxes in boxes.** A border inside a card inside a panel: remove one. Space and a heading group better than another frame.
6. **Type.** At most four sizes and two weights in a view. Neighbours differ clearly or not at all.
7. **Colour.** Blue means "act here", status colours mean status. Count the coloured spots; if everything is coloured, nothing is.
8. **Density.** Dense in a table, airy around it. No half-empty row beside a crammed one. Line length of text up to about 75 characters.
9. **Rhythm.** The same kinds of blocks have the same height, padding and distance. A series of cards ends in a tidy last row.
10. **Rest.** Is there one thing you could take away with no loss? Take it away first.

Then drag the window slowly in your mind from 1440 to 768, using `cp.map`: does anything jump over something else?

## 3. Report

In Ukrainian, plain words, worst first, at most 8. Each: what the eye sees, where (page, state, width), why it bothers, and one concrete repair with real components and sizes. Show a screenshot for the worst one or two. Separate **measured** (the script saw it) from **my eye** (judgement), so the user can overrule taste quickly. Finish with what already works.

Repairs use our components and tokens only: composition is fixed by order, grouping, space and removal, never by a new decoration or a new style. A repair in the shared CSS (`settings/src/base.css`, `arm-admin/src/extra.css`) changes many pages: say how many, and look at three of them after. Fix the sources, rebuild, run the script again, then `consistency` on what you touched.

## Phone filters: two rows at most

Below 768px the tabs, search and filters together take at most two rows (user, 2026-12-28, critical). The rule and the ready parts (`data-mf`) are in `exports/page-mockups/PROJECT-INSTRUCTIONS.md`, local addendum. The probe reports "filters take N rows on a phone"; a filled-in Filters Sheet, a page heading or a scope such as Department in Settings is for you to judge.
