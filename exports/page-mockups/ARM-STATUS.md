# ARM pages: where each one stands

Source: the "ARM Page Inventory" (166 current pages; the 37 "Being retired" pages are out of scope). Updated 2026-12-28: every page now has at least a raw draft.

| Status | Pages |
|---|---|
| With the developers, don't touch | 22 |
| Drawn, waits for the user's review | 144 |
| Drawn although not in the inventory | 3 |

Where to look: site → Designs → "All Advisor pages (drafts)", Analytics, ARM Admin, Settings.

## With the developers (22)
Global Settings (1) · all pages the student sees (21): Advisors 2, History 5, Schedule 1, Scheduling 13 incl. drop-ins, workshops, check-in and the survey.

## Waits for review
| Group | Inventory pages | Where |
|---|---|---|
| Action Items (redone from the live page) | 2 | `advisor/` ai-items |
| Staff Scheduling (redone from the live pages) | 27 | `advisor/` sch-* |
| Student Lookup, the record an advisor opens, Lookup v3 | 18 | `advisor/` sl-*, st-* |
| Reports 2, User Settings 1 | 3 | `advisor/` rp-*, us-settings |
| Analytics | 10 | `analytics/` |
| Progress Reports incl. the instructor form | 5 | standalone files, pr-settings |
| Automated 8 and Manual Assignment 8 | 16 | `arm-admin/` aa-*, ma-* |
| Action Item Automation | 5 | `arm-admin/` au-* |
| Roles 3, Institution list 1, Installation 1, Setup Migration 1 | 6 | `arm-admin/` ro-*, in-*, su-* |
| Classic PeopleSoft run controls | 2 | `arm-admin/` cl-* |
| Scheduling Admin 35, Scheduling Migration 1 | 36 | `settings/`, `arm-admin/` sched-* |
| Institution Settings 8, Department Settings 6 | 14 | `settings/` |

Added because the live system has them: Degree Audit automation (au-degree-*), Student Signals tab (st-signals), staff Open Sessions (sch-open).

The older Action Items and Scheduling prototypes (`advising-action-items.html`, `advisor-scheduling.html`) stay until the user has reviewed the new ones.

## Is the page needed at all? (user or product to decide)
- `in-institutions`: looks replaced by Settings → General Advising.
- `cl-auto-assign`, `cl-rule-engine`: classic PeopleSoft pages; a schedule inside Automated Assignment and Student Lists could replace them. Their real fields could not be seen.
- `sl-v3` or `sl-search`: two versions of Student Lookup. Which one stays?
- `us-settings`: link, locations and schedules serve only the original appointment screens, which are being retired.
- Department Appointments (3 mockups in ARM Admin): their live pages are being retired.
