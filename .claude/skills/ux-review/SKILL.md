---
name: ux-review
description: Review the UX of an hp-design prototype by doing the person's real tasks in it step by step, then rank the problems and say what to change in the design. Can compare with the live HighPoint page it replaces. Use before handing off a prototype, before redesigning a page, and when the user says "ux", "юікс", "пройдись як юзер", "що не так з цією сторінкою", "зроби рев'ю", "порівняй з живою", "ux review".
---

# UX review

Find what gets in people's way, prove it, and say what to change on the screen. Method adapted from `evaluate` in ghaida/intent (CC0) and Nielsen's ten heuristics, cut to how we work.

**Design scope only.** Judge what is on the screen and how it behaves. No backend, data source, API or implementation questions; ask the user something only if the answer changes the UI.

Pages up to and including Advisors are with the developers. Review one only when the user names it, and don't edit it.

## 1. Set up

1. Read the PAGE note at the top of the mockup in `exports/page-mockups/`: who it is for, its purpose, the actions. No note: take it from the page and from `logs/status.md`.
2. Read the page's entries in `logs/decision-log.md`. Never report something the user already decided as a problem. If a decision looks harmful, say so once, separately, and name the decision.
3. Write down the person and the moment: "advisor, 25 appointments today, the next student is at the door"; "student on a phone between classes".
4. Pick 3 to 5 real tasks, the most frequent first, plus one where something goes wrong. Phrase them as goals, not as clicks: "find who hasn't answered and remind them".

## 2. If there is a live page

The user gives the link. Open HighPoint pages with Claude in Chrome, where they are signed in; never enter credentials. **Only look:** open, scroll, filter, open menus and dialogs. Don't save, send, delete or submit anything on a live system, and don't copy real people's names or data into the prototype, the report or the logs.

List what the live page can do: every action, field, filter, status, message and setting. Then mark for the prototype: kept, moved, missing, new. **A missing feature is a finding**; a redesign must not lose one silently.

For a big page, split the reading between subagents by section (one lists live features, one walks the prototype) and merge the results yourself. Give each the person, the tasks and the rules above.

## 3. Walk through each task

Do it in the prototype in the browser, at 1280 and at 390 wide. Click and type; a look at a screenshot is not a walkthrough. At every step ask:

- Does the person know what to do next, and do they see the control for it?
- Do the words match how advisors, students or staff talk?
- After the click, is it clear what happened and what was saved or sent?
- If it was a mistake, can they undo it or go back without losing work?

Count the steps and note where you hesitated, went back or guessed. A control the prototype doesn't implement is not a UX problem: list it as "not checked".

Then go through the states on the dark bar: loading, empty, no results, error, unsaved, no permission, very many rows, very long names. Is there a next step in each? Is an expected state missing?

## 4. Second look

Check what the walk didn't touch: status is visible; plain words; undo and cancel; same thing same way; mistakes prevented; nothing to remember between screens; fast path for daily users (bulk actions, defaults, keyboard); nothing competing with the main thing; errors say what to do; help where it's needed. Words: an error says what failed and how to recover; a confirm button names its action, never Yes or OK; one thing has one name everywhere; no filler that sounds machine-written. Numbers: totals still add up after filtering, and a count and a rate that move in opposite directions are explained. Also: anything that pushes or tricks the person, information carried only by colour, icon buttons without a name.

## 5. Rank

| Level | Meaning |
|---|---|
| Critical | The person can't finish the task, or loses work, or does harm without knowing |
| Major | They finish, but with a wrong turn, a guess or real delay, or a live feature is missing |
| Minor | Small friction they get over |
| Polish | Nice to have |

At most 10 findings, fewer is better. No invented numbers, no score. If you didn't see it happen, call it a guess. Taste is not a finding: leave out anything you can't tie to a task or a heuristic.

## 6. Report

In Ukrainian, in the chat, unless the user wants a file. No jargon and no heuristic names without a plain explanation.

1. One sentence: can the person do their job here, and what is the biggest obstacle?
2. Findings, worst first. Each has: a headline that states the problem · where (page, state) · what the person runs into · what to change on the screen.
3. With a live page: what is missing or moved.
4. What works and must survive a redesign, 2 or 3 points.
5. What was not checked.

Then ask which ones to fix. Changes follow the DS: use its components, keep state loud and context quiet, and prefer removing something to adding something. After fixing, repeat the affected task and run `consistency`, `composition` and `mobile-qa` on the page.
