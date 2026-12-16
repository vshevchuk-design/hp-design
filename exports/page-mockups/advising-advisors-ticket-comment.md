**Mockup ready: Advisors (student)**

The HTML mockup is attached: `advising-advisors.html`. It is also online, with a Download button: https://hp-design-brown.vercel.app/designs/advising-advisors.html

The file has a PAGE note at the top, and a note before each part. The notes say which ui-next component to use, what data fills it, what each action does and what the user sees on failure, and how it changes on phone and tablet. The dark bar at the top switches between the states. It is mockup-only, so don't build it.

**States to check first**
- **Menu open** — the Actions menu. Each item is checked on its own, per advisor (rules in the Actions menu note). Tony Reed's menu has all three items, Abigail Reed's has two.
- **After switchover** — old scheduling is off, so no menu shows "New appointment".
- **Advisor Search** — the multi-select department filter, then search by name or ID, on the same row as the tabs.
- **Many rows** — 86 advisors (9 pages) with long names, long department lists and long emails; the page buttons shorten with "…".
- **Phone (390px) and tablet (560–767px)** — cards instead of the table. The Actions button stays a labelled button: top right of the card on tablet, full width at the bottom of the card on phone. Resize the window to see them.
- **Book · from Advisors, Book · all advisors** — Scheduling → Book opened from "Schedule with this advisor": only the back link and the advisor Chip are new, the rest is Book as built.
- **New appointment, · time picked, · no open times, · time taken** — the New appointment page (old scheduling), redrawn as the new Scheduling's "Pick a time": Department, Meeting type and Meeting modes on top (descriptions as helper text instead of the blue info boxes), then the week, time-of-day tabs, day tiles and time slots, and a "Your appointment" card with How you'll meet, What would you like to accomplish? and Schedule appointment.
- **New message, New message · AI draft, Message not sent, Discard draft?** — "Send message" opens a New message window on this page: the student Message Center's New message with the recipient already chosen, plus the staff Message Center's rich editor and AI Writing Assist. Department, Subject (up to 50 characters) and Message are required.
- **Loading, Loading (Advisor Search), No advisors, No search results, Error loading, Page messages.**

**Design changes compared with the current build**
1. **SegmentedTabs on the page**, not inside a card. No counters on the tabs: a counter means something needs the student's attention, and the number of advisors doesn't.
2. **The department filter and search sit on the tabs row**, filter first (Advisor Search only). On phone the department filter and a search button share one row under the tabs; the button opens the search field over that row, with a ghost × button that clears and closes it (Message Center pattern, with × instead of the "Close" link).
3. **No count heading above the table.** The total is in the pagination ("1–10 of 49").
4. **The card holds only the table.** Pagination is under it: "Rows per page" (10 / 20 / 50) on the left, the range and page buttons on the right. Page buttons are hidden when everything fits on one page.
5. **Department filter** is a multi-select with a search box, "All departments" as the placeholder and no visible label (agreed exception, the label stays for screen readers).
6. **Advisor column**: PersonAvatar, 40px (photo, or initials on a colour picked from the name), the name, and the departments as one grey line cut with "…", with the full list in a Tooltip. On cards the departments get two lines, and tapping them shows the same Tooltip (there is no hover on touch screens).
7. **Phone and email are links** (tel: / mailto:). A missing value leaves the cell empty, never "—".
8. **Actions** is an outline button with a chevron (sm in the table, base on cards). It stays a labelled button at every width, never a ⋯ icon, because it is the main action on the page. It is hidden for an advisor with no available items.
9. **Sorting** on Advisor (by last name) and, on My Advisors, on Role. Phone cards can't be re-sorted.
10. **Empty states** are the DS compact grey pill: "No advisors assigned to you yet", "No advisors match “<text>”", and the filter variants.
11. **New appointment page redrawn** as Scheduling's "Pick a time" (see the states above): the department and meeting type descriptions become helper text under their fields, the meeting mode is picked per time in the summary card as tabs (Meeting modes stays as a filter); below 1024px the summary isn't on the page — picking a time opens it in a Sheet from the bottom, as in Scheduling, the advisor field is gone (the advisor is the page's heading), Cancel is the back button.
12. **Back to Advisors from Book** (states "Book · from Advisors", "Book · all advisors"). "Schedule with this advisor" opens Scheduling → Book filtered to the advisor, as now. The mockup draws Book but describes only what differs from it: a back link "Advisors" above the heading (like "All services" on Pick a time), there whenever Book was opened from Advisors and returning to it with the same tab, search and filter; and the advisor filter as an "Advisor: <name>" FilterChip with a remove × next to Department (replaces the "Show all advisors" link). Today there is no way back except the browser's Back.
13. **Settings button** is the app's global outline button with the Preferences menu (Institutions, About), the same as on every page.

**Open questions already answered**
- **Why are there both "New appointment" and "Schedule with this advisor"?** They open two different systems (old and new scheduling). Both can show while an institution runs them side by side. "New appointment" goes away after the switchover.
- **When is each Actions item shown?** Each is checked per advisor: messaging settings and permission for Send message, old scheduling settings and permission for New appointment, Appointments on in Scheduling Settings plus at least one bookable service for Schedule with this advisor.
- **Cards on phone and tablet?** ui-next Table has no stacked layout, so below 768px the card holds a plain list built from existing parts (PersonAvatar, Text, links, the Actions Button). No new component.
- **Which avatar?** PersonAvatar from the ui-next gallery, 40px, round — not the plain Avatar.
- **How far ahead can a student book on New appointment?** No limit: Next week is never disabled.
- **Attach file in New message?** Kept. The live New Message to an advisor has no attachments, but Message Center does, and it's the same window.
- **Can Advisor Search be turned off?** No. Both tabs are always shown to every student.

**Still open — for the developers** (the details are in the PAGE note)
1. Can an assigned advisor have no role? The mockup leaves the cell empty.
2. Data sources for My Advisors, Advisor Search, the department list, the photos and the per-advisor Actions flags.
3. Data sources for the New appointment page: meeting types (length, description), department descriptions, in-person locations and the advisor's open times. The sample ones are made up.

**Next step**
Build the page with your AI agent, following the Frontend Next Guide. The developer prompt is in section 06 of the Page Mockup Guide.
