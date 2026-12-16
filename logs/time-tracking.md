# Time tracking — what to log, per day

One entry per working day, newest at the top. Hours are reconstructed from the Claude session timestamps (active time; a gap longer than 30 minutes counts as a break) and checked against the git commits of that day. Times are local (Kyiv, UTC+2).

How to add a day: ask Claude "скіки годин ми сьогодні працювали" — it adds the entry here.

---

## 2026-12-16 (Wed) — ≈ 4 h 05 min

| Block | Time (local) | Active | Feature |
|---|---|---|---|
| 1 | 15:59 – 18:08 | 2 h 10 min | Advisors (student) mockup + font comparison |
| — | 18:08 – 19:33 | break | |
| 2 | 19:33 – 19:59 | 25 min | Progress Reports (advisor) + DS font |
| — | 19:59 – 20:56 | break | |
| 3 | 20:56 – 22:27 | 1 h 30 min | Progress Reports, all advisor prototypes |

**What to log (by feature):**

- **Advisors (student) — page mockup for developers: ≈ 2 h**
  - Phone and tablet: Actions button on cards, full-width tabs, search button beside the department filter, contact lines.
  - Guide steps 3–5: notes, all states, pre-handoff check, open questions answered; PersonAvatar from the ui-next gallery.
  - New message window (compose + AI Writing Assist), New appointment page (old scheduling), Scheduling → Book from Advisors.
  - Ticket comment for developers.
- **Design system — font: ≈ 20 min**
  - Font comparison page (Plus Jakarta Sans, Manrope, Inter, Sora).
  - DS font switched from Sora to Plus Jakarta Sans everywhere (token, self-hosted font, all pages).
- **Progress Reports (advisor) — prototype: ≈ 1 h 35 min**
  - "What the statuses mean" (link + Popover), "N new or updated reports".
  - Phone: status Select + search button, full-width lists, Admin and square + in the top bar, centred pagination.
  - Campaign cards: one summary line with chevron on tablet and phone; View button on desktop.
  - Campaigns page through guide steps 3–5: developer notes, page note, 9 states; open questions answered (new-reports count per advisor, turning reports off blocks advisors only).
- **All advisor prototypes — one standard: ≈ 10 min**
  - Tables become cards below 1024px (Advisors, Action Items, Progress Reports, Scheduling); chevron on clickable cards; Scheduling's 7 tables got cards.

Tried and reverted the same day (no extra time to log): tabs at 40px, amber Cancelled status.
