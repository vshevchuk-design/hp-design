// mockup-only: the one invented student of the st-* pages. Every page takes its facts from SM.student, so the tabs agree.
// WHAT IS HERE (S = SM.student)
//   S.today "2026-11-16" (Monday; the day every st-* page is "opened") · S.me {name, initials} = the signed-in advisor
//   S.id S.name S.first S.formal S.pronouns S.initials S.email S.emails[] S.phones[] S.addresses[] S.names[] S.bio[] S.emergency[]
//   S.career "UGRD" (current) · S.careers.UGRD / .EXTD = { label, term, level, gpa, units, inProgress, openItems, plans[], advisors[] }
//   S.advisors[] {name, initials, tone, email, role, depts[]} · S.holds[] service indicators · S.lists[] student lists · S.campaigns[]
//   S.classes[] this term's schedule {code, section, nbr, title, units, wait, meets:[{days, time, room, who, dates}]}
//   S.grades[] {term, gpa, rows:[{code, section, nbr, title, grade, basis, points, repeat, units}]} newest term first
//   S.groups[] S.honors[] · S.items[] open and closed action items · S.appointments[] {id, date, time, type, service, mode, place, advisor, status, reason}
//   S.notes[] {date, category, subject, by, visible} · S.threads[] {subject, last, date, status, unread} · S.depts[] department names
// HELPERS: S.date("2026-11-16") → "Nov 16, 2026" · S.setCareer("EXTD") → event "career" on document · S.head() redraws the header
// HEADER: student-head.html draws who / key facts / actions. A page must NOT repeat term, level, GPA, units or the count of open action items.
//   Its buttons are outline, so a page may still have one primary button. It adds the Back button to the TopBar itself: no "back" needed in @@meta.
//   Its menu links to: st-messages.html#state=new · st-notes.html#state=add-note · st-notes.html#state=add-item · sch-add.html
//   Page states "loading-record" (header skeleton) and "not-found" (no header, no tabs) are handled here.
(function () {
  var $ = SM.$, $$ = SM.$$, esc = SM.esc, M = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  var PT = { A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, D: 1 };
  function g(code, section, nbr, title, grade, units, repeat, basis) { return { code: code, section: section, nbr: nbr, title: title, grade: grade, basis: basis || "Graded", points: PT[grade] === undefined ? null : PT[grade], repeat: repeat || "", units: units }; }
  function term(t, rows) { var p = 0, u = 0; rows.forEach(function (r) { if (r.points !== null) { p += r.points * r.units; u += r.units; } }); return { term: t, gpa: u ? (p / u).toFixed(3) : "", rows: rows }; }
  var FALL = "Aug 31 – Dec 11", dana = { name: "Dana Whitfield", initials: "DW", tone: "av-blue", email: "dwhitfield@youruniversity.example", role: "Advisor", depts: ["Academic Advising", "Transfer Center"] },
    marcus = { name: "Marcus Bell", initials: "MB", tone: "av-teal", email: "mbell@youruniversity.example", role: "Faculty advisor", depts: ["Biology"] };
  var S = SM.student = {
    today: "2026-11-16", me: { name: "Dana Whitfield", initials: "DW" },
    id: "20418836", name: "Elena Marsh", first: "Elena", formal: "Marsh, Elena Ruth", pronouns: "She/her", initials: "EM", email: "emarsh@youruniversity.example",
    names: [["Preferred", "Elena Marsh"], ["Primary", "Elena Ruth Marsh"], ["Former", "Elena Ruth Castell"], ["Pronouns", "She/her"]],
    bio: [["Date of birth", null], ["Birth country", "United States"], ["Gender", "Female"], ["Marital status", "Single"]],
    emails: [["Campus", "emarsh@youruniversity.example"], ["Personal", "elena.marsh@mail.example"]],
    phones: [["Mobile", "(555) 010-0142"], ["Dormitory", "(555) 010-0187"]],
    addresses: [["Home", ["418 Alder Street", "Fairview, CA 90000"]], ["Mailing", ["Harbor Hall, Room 214", "Your University", "Fairview, CA 90001"]]],
    emergency: [{ name: "Ruth Marsh", primary: true, rel: "Parent", phones: [["Primary phone", "(555) 010-0119"]] }, { name: "Theo Marsh", rel: "Sibling", phones: [["Primary phone", "(555) 010-0163"]] }],
    career: "UGRD",
    careers: {
      UGRD: { label: "Undergraduate", term: "Fall 2026", level: "Junior", gpa: "2.746", units: 60, inProgress: 14, openItems: 3, advisors: [dana, marcus],
        plans: [{ plan: "Biology BS", sub: "Ecology and conservation", program: "Science Undergraduate", status: "Active in program", admit: "Fall 2024", grad: "Spring 2028" }, { plan: "Chemistry minor", sub: "", program: "Science Undergraduate", status: "Active in program", admit: "Fall 2025", grad: "Spring 2028" }] },
      EXTD: { label: "Extended Education", term: "Summer 2026", level: "Not set", gpa: "4.000", units: 3, inProgress: 0, openItems: 3, advisors: [],
        plans: [{ plan: "Field Methods certificate", sub: "", program: "Extended Education Certificates", status: "Completed", admit: "Summer 2026", grad: "Summer 2026" }] }
    },
    advisors: [dana, marcus],
    depts: ["Academic Advising", "Biology", "Counseling", "Financial Aid", "Office of the Registrar", "Transfer Center", "Tutoring Center"],
    holds: [{ name: "Advising hold", neg: true, reason: "Meet with an advisor before spring registration", dept: "Academic Advising", term: "Fall 2026", start: "2026-10-26" }, { name: "Priority registration", neg: false, reason: "Honors student", dept: "Office of the Registrar", term: "Fall 2026", start: "2026-08-24" }],
    lists: ["Biology juniors", "Fall 2026 midterm follow-up", "Honors students"],
    campaigns: [{ name: "Spring 2027 registration advising", dept: "Academic Advising", status: "Not booked yet", start: "2026-11-02", end: "2026-12-04" }],
    classes: [
      { code: "BIOL 310", section: "101", nbr: "4127", title: "Ecology", units: 4, wait: 0, meets: [{ days: "Mon, Wed, Fri", time: "9:00 – 9:50 AM", room: "Science Hall 204", who: "Marcus Bell", dates: FALL }] },
      { code: "BIOL 310", section: "101A", nbr: "4128", title: "Ecology, lab", units: 0, wait: 0, meets: [{ days: "Tue", time: "1:00 – 3:50 PM", room: "Science Hall 118", who: "Priya Raman", dates: FALL }] },
      { code: "COMM 110", section: "3", nbr: "2210", title: "Public Speaking", units: 3, wait: 0, meets: [{ days: "Online", time: "", room: "", who: "Owen Tate", dates: FALL }] },
      { code: "ENGL 240", section: "2", nbr: "3051", title: "Writing for the Sciences", units: 3, wait: 0, meets: [{ days: "Tue, Thu", time: "10:30 – 11:45 AM", room: "Alder Hall 310", who: "Ines Moreau", dates: "Aug 31 – Oct 16" }, { days: "Tue, Thu", time: "10:30 – 11:45 AM", room: "Library 12", who: "Ines Moreau", dates: "Oct 19 – Dec 11" }] },
      { code: "PHYS 152", section: "1", nbr: "3388", title: "General Physics II", units: 4, wait: 0, meets: [{ days: "Mon, Wed, Fri", time: "11:00 – 11:50 AM", room: "Science Hall 101", who: "Karim Haddad", dates: FALL }] },
      { code: "BIOL 330", section: "1", nbr: "4140", title: "Microbiology", units: 4, wait: 3, meets: [{ days: "Tue, Thu", time: "9:00 – 10:15 AM", room: "Science Hall 220", who: "Priya Raman", dates: FALL }] }
    ],
    grades: [
      term("Fall 2026", [g("BIOL 310", "101", "4127", "Ecology", "", 4), g("BIOL 310", "101A", "4128", "Ecology, lab", "", 0, "", "Not graded"), g("COMM 110", "3", "2210", "Public Speaking", "", 3), g("ENGL 240", "2", "3051", "Writing for the Sciences", "", 3), g("PHYS 152", "1", "3388", "General Physics II", "", 4)]),
      term("Spring 2026", [g("ART 105", "2", "1874", "Drawing I", "A", 3), g("BIOL 240", "1", "4096", "Cell Biology", "B", 4), g("CHEM 232", "1", "2719", "Organic Chemistry II", "C-", 4), g("PHYS 151", "1", "3380", "General Physics I", "C+", 4)]),
      term("Fall 2025", [g("BIOL 220", "1", "4033", "Genetics", "B-", 4), g("CHEM 231", "2", "2703", "Organic Chemistry I", "C", 4), g("PE 110", "5", "1240", "Swimming", "P", 1, "", "Pass / no pass"), g("PSYC 101", "4", "3602", "Introduction to Psychology", "A", 3), g("STAT 210", "1", "3511", "Statistics for the Life Sciences", "B", 3)]),
      term("Summer 2025", [g("SPAN 101", "1", "1052", "Elementary Spanish", "B", 4)]),
      term("Spring 2025", [g("BIOL 102", "1", "4011", "Principles of Biology II", "B-", 4), g("CHEM 112", "3", "2688", "General Chemistry II", "C", 4), g("HIST 120", "2", "3207", "World History", "A-", 3), g("MATH 141", "2", "3305", "Calculus I", "C+", 4, "Repeated, counts")]),
      term("Fall 2024", [g("BIOL 101", "2", "4002", "Principles of Biology I", "B", 4), g("CHEM 111", "1", "2671", "General Chemistry I", "C+", 4), g("ENGL 101", "7", "3011", "College Writing", "B+", 3), g("MATH 141", "1", "3301", "Calculus I", "D", 4, "Repeated, not counted")])
    ],
    groups: [{ code: "HONR", name: "Honors Student", active: true, date: "2024-08-26" }, { code: "ATHL", name: "Athlete", active: false, date: "2025-10-02" }],
    honors: [{ name: "Dean's List", desc: "Summer 2025", by: "College of Science", date: "2025-09-12" }, { name: "Alder Book Award", desc: "Best first-year lab report", by: "Biology", date: "2025-05-02" }],
    items: [{ type: "Submit official transcripts", dept: "Office of the Registrar", due: "2026-11-13", status: "Overdue", by: "Dana Whitfield", created: "2026-10-26" }, { type: "Meet with your advisor", dept: "Academic Advising", due: "2026-11-20", status: "Open", by: "Dana Whitfield", created: "2026-10-26" }, { type: "Visit the Tutoring Center", dept: "Tutoring Center", due: "2026-12-04", status: "Open", by: "Marcus Bell", created: "2026-11-09" }, { type: "Review your degree plan", dept: "Academic Advising", due: "2026-09-25", status: "Completed", by: "Dana Whitfield", created: "2026-09-08" }],
    appointments: [{ id: 5120, date: "2026-11-19", time: "10:00 – 10:30 AM", type: "Registration planning", service: "Academic advising", mode: "In person", place: "Alder Hall 120", advisor: "Dana Whitfield", status: "Upcoming" }, { id: 5033, date: "2026-10-26", time: "2:00 – 2:30 PM", type: "Midterm check-in", service: "Academic advising", mode: "Video call", place: "Zoom", advisor: "Dana Whitfield", status: "Completed" }, { id: 4961, date: "2026-10-08", time: "3:00 – 3:30 PM", type: "Midterm check-in", service: "Academic advising", mode: "In person", place: "Alder Hall 120", advisor: "Dana Whitfield", status: "No show" }, { id: 4710, date: "2026-09-08", time: "11:00 – 11:30 AM", type: "Degree planning", service: "Academic advising", mode: "In person", place: "Alder Hall 120", advisor: "Dana Whitfield", status: "Completed" }, { id: 4388, date: "2026-04-14", time: "1:30 – 2:00 PM", type: "Research opportunities", service: "Faculty advising", mode: "Phone", place: "", advisor: "Marcus Bell", status: "Cancelled", reason: "Schedule conflict" }],
    notes: [{ date: "2026-11-09", category: "Academic progress", subject: "Physics midterm and tutoring", by: "Marcus Bell", visible: true }, { date: "2026-10-26", category: "Advising session", subject: "Midterm check-in", by: "Dana Whitfield", visible: true }, { date: "2026-09-08", category: "Degree planning", subject: "Ecology track and chemistry minor", by: "Dana Whitfield", visible: false }],
    threads: [{ subject: "Spring registration and your hold", last: "Thursday at 10:00 works for me, thank you!", date: "2026-11-13", status: "Open", unread: true }, { subject: "Physics tutoring hours", last: "The Tutoring Center has a place on Tuesdays.", date: "2026-11-10", status: "Open", unread: false }, { subject: "Transcript from your summer course", last: "Please send the official copy to the Registrar.", date: "2026-10-27", status: "Closed", unread: false }]
  };
  S.date = function (d) { var p = d.split("-"); return M[p[1] - 1] + " " + +p[2] + ", " + p[0]; };
  S.setCareer = function (c) { S.career = c; S.head(); document.dispatchEvent(new CustomEvent("career", { detail: c })); };

  /* ---- the header (student-head.html) ---- */
  var H = $("#sthead"); if (!H) return;
  var bar = $(".topbar"), end = $(".topbar__end"), back = $("#st-back"), find = $("#st-find");
  if (bar.querySelector(":scope > a.iconbtn--outline")) back.remove(); else bar.insertBefore(back, bar.firstChild);
  end.insertBefore(find, end.firstChild);
  S.head = function () {
    var c = S.careers[S.career], neg = S.holds.filter(function (h) { return h.neg; }).length;
    $("#st-avatar").textContent = S.initials; $("#st-name").textContent = S.name; $("#st-pron").textContent = S.pronouns; $("#st-id").textContent = S.id;
    var h = $("#st-hold"); h.hidden = !neg; h.innerHTML = SM.icon("warn") + (neg === 1 ? "1 hold" : neg + " holds");
    $("#st-career-v").textContent = c.label; $$("#st-career .opt").forEach(function (o) { o.setAttribute("aria-selected", String(o.getAttribute("data-c") === S.career)); });
    $("#st-term").textContent = c.term; $("#st-level").textContent = c.level; $("#st-gpa").textContent = c.gpa; $("#st-units").textContent = c.units; $("#st-prog").textContent = c.inProgress; $("#st-items").textContent = c.openItems;
    $("#st-sum").textContent = (c.level === "Not set" ? c.label : c.level) + " · GPA " + c.gpa + " · " + c.units + " units";
  };
  $("#st-career").innerHTML = Object.keys(S.careers).map(function (k) { return '<button class="opt" type="button" role="option" data-c="' + k + '" data-label="' + S.careers[k].label + '" aria-selected="false">' + S.careers[k].label + '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="' + SM_ICONS.check + '"/></svg></button>'; }).join("");
  $("#st-career").addEventListener("pick", function (e) { S.setCareer(e.detail.getAttribute("data-c")); });
  $("#st-more").addEventListener("click", function () { var o = this.getAttribute("aria-expanded") !== "true"; this.setAttribute("aria-expanded", String(o)); H.classList.toggle("is-open", o); });
  $("#st-copy").addEventListener("click", function () { SM.toast("Student ID copied"); });
  // a link to a state of the page that is already open: switch the state, don't reload
  document.addEventListener("click", function (e) { var a = e.target.closest("#sthead a[href*='#state=']"); if (!a) return; var p = a.getAttribute("href").split("#state="); if (location.pathname.split("/").pop() === p[0] && $('[data-go="' + p[1] + '"]')) { e.preventDefault(); SM.set(p[1]); } });

  /* quick search in the TopBar */
  var PH = { "ID/Email": "ID or email address", Name: "First or last name", Phone: "Phone number" };
  $$(".st-kind").forEach(function (l) { l.addEventListener("pick", function (e) { var k = e.detail.textContent.trim(), i = $("input", l.closest(".stfind")); i.placeholder = PH[k]; i.setAttribute("aria-label", "Find a student by " + k.replace("/", " or ").toLowerCase()); }); });
  $$(".stfind").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); var i = $("input", f); if (!i.value.trim()) { i.focus(); return; } location.href = "sl-search.html"; }); });

  /* Add to student list */
  var ALL = ["Biology juniors", "Fall 2026 midterm follow-up", "Honors students", "Spring 2027 outreach", "Transfer pathway", "Undeclared second years"], mode = "old";
  function err(id, m) { var f = $("#" + id), p = $(".err", f), b = $(".tf, .select", f); b.classList.toggle("is-invalid", !!m); p.hidden = !m; p.innerHTML = m ? SM.icon("err") + "<span>" + m + "</span>" : ""; }
  function pick(id, v, ph) { var s = $("#" + id + " .select > span"); s.textContent = v || ph; s.classList.toggle("ph", !v); $$("#" + id + " .opt").forEach(function (o) { o.setAttribute("aria-selected", String(o.textContent === v)); }); }
  function val(id) { var s = $("#" + id + " .select > span"); return s.classList.contains("ph") ? "" : s.textContent; }
  function clear() { ["al-list", "al-name", "al-desc", "al-vis"].forEach(function (x) { err(x, ""); }); $("#al-alert").hidden = true; }
  function show(m) { mode = m; clear(); $$("#al-seg [data-tab]").forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-tab") === m)); }); $("#al-old").hidden = m !== "old"; $("#al-new").hidden = m === "old"; $("#al-go").textContent = m === "old" ? "Add to list" : "Create list and add"; }
  S.addToList = function (m) { $("#al-list .listbox").innerHTML = ALL.filter(function (x) { return S.lists.indexOf(x) < 0; }).map(function (x) { return '<button class="opt" type="button" role="option" aria-selected="false">' + esc(x) + "</button>"; }).join(""); pick("al-list", "", "Choose a list"); pick("al-owner", S.me.name); pick("al-vis", "", "Choose who can see it"); $("#al-name input").value = ""; $("#al-desc input").value = ""; $("#al-who").textContent = S.name + " · " + S.id; show(m || "old"); SM.open("st-addlist"); };
  $("#st-addbtn").addEventListener("click", function () { SM.closeFloat(); S.addToList(); });
  $("#al-seg").addEventListener("tab", function (e) { show(e.detail); });
  $("#al-go").addEventListener("click", function () {
    clear(); var ok, n = $("#al-name input").value.trim();
    if (mode === "old") { ok = val("al-list"); err("al-list", ok ? "" : "Choose a list."); n = ok; }
    else { var d = $("#al-desc input").value.trim(), v = val("al-vis"); err("al-name", n ? "" : "Enter a name."); err("al-desc", d ? "" : "Enter a description."); err("al-vis", v ? "" : "Choose who can see the list."); ok = n && d && v; }
    if (!ok) { var b = $("#st-addlist .is-invalid"); ($("input", b) || b).focus(); return; }
    if (/error-saving/.test(SM.state)) { $("#al-alert").hidden = false; return; }
    S.lists = S.lists.concat(n).sort(); SM.close("st-addlist"); SM.toast("Added to " + n); document.dispatchEvent(new CustomEvent("lists"));
  });
  S.head();
  var LISTS = S.lists;
  SM.onState(function (k) { S.lists = LISTS.slice(); H.hidden = k === "not-found"; H.classList.toggle("is-loading", k === "loading-record"); H.setAttribute("aria-busy", String(k === "loading-record")); H.classList.remove("is-open"); $("#st-more").setAttribute("aria-expanded", "false"); });
})();
