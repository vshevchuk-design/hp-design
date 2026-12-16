# Time tracking — what to log, per day

One entry per working day, newest at the top. Hours are reconstructed from the Claude session timestamps (active time; a gap longer than 30 minutes counts as a break) and checked against the git commits of that day. Times are local (Kyiv, UTC+2).

How to add a day: ask Claude "скіки годин ми сьогодні працювали" — it adds the entry here.

---

## 2026-12-16 (Wed) — ≈ 5 h 50 min

| Block | Time (local) | Active | Feature |
|---|---|---|---|
| 1 | 15:59 – 18:08 | 2 h 10 min | Advisors (student) mockup + font comparison |
| — | 18:08 – 19:33 | break | |
| 2 | 19:33 – 19:59 | 25 min | Progress Reports (advisor) + DS font |
| — | 19:59 – 20:56 | break | |
| 3 | 20:56 – 00:11 (Dec 17) | 3 h 15 min | Progress Reports, all advisor prototypes, time tracking |

**What to log (by feature):**

- **Advisors (student) — page mockup for developers: ≈ 2 h**
  - Phone and tablet: Actions button on cards, full-width tabs, search button beside the department filter, contact lines.
  - Guide steps 3–5: notes, all states, pre-handoff check, open questions answered; PersonAvatar from the ui-next gallery.
  - New message window (compose + AI Writing Assist), New appointment page (old scheduling), Scheduling → Book from Advisors.
  - Ticket comment for developers.
- **Design system — font: ≈ 20 min**
  - Font comparison page (Plus Jakarta Sans, Manrope, Inter, Sora).
  - DS font switched from Sora to Plus Jakarta Sans everywhere (token, self-hosted font, all pages).
- **Progress Reports (advisor) — prototype: ≈ 3 h 05 min**
  - "What the statuses mean" (link + Popover), "N new or updated reports".
  - Phone: status Select + search button, full-width lists, Admin and square + in the top bar, centred pagination.
  - Campaign cards: one summary line with chevron on tablet and phone; View button on desktop.
  - Campaigns page through guide steps 3–5: developer notes, page note, 9 states; open questions answered (new-reports count per advisor, turning reports off blocks advisors only).
  - Campaigns table: dates and long names wrap instead of being cut.
  - New campaign wizard:
    - Step 1: concerns as read-only pills; response window with Custom days; Send right away / on a date with a calendar (DatePicker) and a no-scheduling variant; email preview in a Dialog.
    - Step 2: filters row fixed; a section's students in a Popover (eye button); "See which" lists the sections that can't be included; "Couldn't load courses" error.
    - Step 2: courses start collapsed; Audience list grows with the page below 1024.
    - Step 3: error when a section dropped out before Send; the message is edited inside one email frame (no duplicate preview), note that every instructor gets the same email.
    - Buttons: under the content on desktop, sticky bar below 1024px (full-width pair on a phone, one row on a tablet); Cancel / Back as ghost; Step N of 3. Tried them under the stepper and reverted.
- **All advisor prototypes — matching DS components: ≈ 15 min**
  - Grey icons in outline/ghost buttons, Select chevron 20px like DS Select, 16px text in fields (no iOS Safari zoom).
- **All advisor prototypes — one standard: ≈ 10 min**
  - Tables become cards below 1024px (Advisors, Action Items, Progress Reports, Scheduling); chevron on clickable cards; Scheduling's 7 tables got cards.

Tried and reverted the same day (no extra time to log): tabs at 40px, amber Cancelled status.

---

## 2026-12-15 (Tue) — ≈ 5 min

- Advisors (student) mockup: final notes pass and the ticket comment (one commit, 15:43).

---

## Week of 2026-12-07 – 12-13 — ≈ 1 h 30 min

### 2026-12-09 (Wed) — ≈ 1 h 30 min

| Block | Time (local) | Active | Feature |
|---|---|---|---|
| 1 | 13:24 – 14:50 | 1 h 25 min | Five new advisor prototypes |
| 2 | 15:41 – 15:46 | 5 min | Audit fixes |

**What to log:** Advisor prototypes (first versions): ≈ 1 h 30 min
- Action Items (advisor): task-list table, status tabs, scope select, search; moved to its own Advisor nav group.
- Progress Reports (advisor): campaign list, 3-step New campaign wizard, Results, admin Settings.
- Progress Report form (instructor): roster with concern chips per student.
- Scheduling (staff): Today, Appointments, Add appointment, Campaigns, Drop-ins, Workshops, Calendar, Availability, Caseload.
- Audit of all advisor prototypes: Preferences menu, Selects, pagination, sort headers.
