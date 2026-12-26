// Client script of the Assistant concept (student, advisor and the block gallery).
// Read by tools/build-design-assistant.mjs, which fills the ICONS map (every icon passed to ic()
// here) and MODE. Plain browser JS, no template escaping. Everything is one IIFE:
// function names must stay unique.
(function () {
  var MODE = "__MODE__";
  var ICONS = __ICONS__;
  function ic(n, cls) { return ICONS[n].replace('class=""', 'class="' + (cls || "") + '"'); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function $(id) { return document.getElementById(id); }
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); }
  var uid = 0; function nid(p) { return p + "-" + (++uid); }
  var HUES = ["blue", "green", "magenta", "teal", "violet"];
  function avatar(name) {
    var h = 0, p = name.split(" "); for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    var hue = HUES[h % 5];
    return '<span class="as-avatar as-avatar--' + hue + '" aria-hidden="true">' + esc(p[0][0] + p[p.length - 1][0]) + "</span>";
  }
  function badge(role, text) { return '<span class="badge badge--base badge--regular badge--' + role + '">' + esc(text) + "</span>"; }
  function btn(kind, label, attrs, icon) { return '<button type="button" class="btn btn--' + kind + ' btn--base" ' + (attrs || "") + ">" + (icon || "") + "<span>" + esc(label) + "</span></button>"; }
  function btnSm(kind, label, attrs) { return '<button type="button" class="btn btn--' + kind + ' btn--sm" ' + (attrs || "") + "><span>" + esc(label) + "</span></button>"; }
  function checkbox(label, attrs, srOnly) {
    return '<label class="checkbox"><input type="checkbox" class="checkbox__input" ' + (attrs || "") + ' /><span class="checkbox__box">' + ic("check", "checkbox__icon checkbox__icon--check") + ic("remove", "checkbox__icon checkbox__icon--remove") + '</span><span class="checkbox__label' + (srOnly ? " visually-hidden" : "") + '">' + esc(label) + "</span></label>";
  }
  function field(label, value, area, rows) {
    var id = nid("f");
    return '<div class="text-field' + (area ? " text-field--area" : "") + '"><div class="text-field__stack"><label class="text-field__label" for="' + id + '">' + esc(label) + "</label>" +
      (area ? '<textarea class="text-field__control" id="' + id + '" rows="' + (rows || 5) + '" placeholder="' + esc(label) + '">' + esc(value) + "</textarea>" : '<input class="text-field__control" id="' + id + '" placeholder="' + esc(label) + '" value="' + esc(value) + '" />') + "</div></div>";
  }
  function dl(rows) { return '<dl class="as-dl">' + rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>"; }
  // one answer block: a flush Card
  function block(o) {
    return el('<section class="card card--flush as-block ' + (o.cls || "") + '" aria-label="' + esc(o.title) + '">' +
      '<header class="card__header as-block__head"><div class="as-block__heading"><h3 class="card__title">' + esc(o.title) + "</h3>" + (o.desc ? '<p class="card__description">' + o.desc + "</p>" : "") + "</div>" + (o.aside || "") + "</header>" +
      '<div class="as-block__body' + (o.pad === false ? "" : " as-block__body--pad") + '">' + (o.body || "") + "</div>" + (o.foot ? '<footer class="card__footer">' + o.foot + "</footer>" : "") + "</section>");
  }
  // a finished action: what happened, the facts, and the way back
  function receipt(o) {
    var r = el('<section class="card as-block as-receipt" tabindex="-1" aria-label="' + esc(o.title) + '"><div class="as-receipt__top">' + ic("check_circle", "as-receipt__icon") + '<div class="as-receipt__text"><h3 class="card__title">' + esc(o.title) + "</h3>" + (o.desc ? '<p class="card__description">' + esc(o.desc) + "</p>" : "") + "</div></div>" + (o.rows ? dl(o.rows) : "") + (o.actions ? '<div class="as-receipt__actions"></div>' : "") + "</section>");
    (o.actions || []).forEach(function (a) { var b = el(btnSm("secondary", a[0])); b.addEventListener("click", function () { a[1](r, b); }); r.querySelector(".as-receipt__actions").appendChild(b); });
    return r;
  }
  function swap(from, to, next) {
    var turn = from.closest(".as-turn"); from.replaceWith(to); to.classList.add("as-in");
    if (to.hasAttribute("tabindex")) to.focus({ preventScroll: true });
    if (turn && next) setNext(turn, next);
    if (turn) keepInView(to);
  }
  function toast(text, role, action) { window.showToast({ role: role || "success", text: text, action: action }); }
  // a prompt from inside a block: asks in the chat; in the gallery there's no chat
  function askFrom(text, key, arg) { if (MODE === "gallery") { toast("In the chat this asks: " + text, "info"); return; } ask(text, key, arg); }

  // ================= sample world (Wed, Oct 14 2026) =================
  var S = { transcript: false, cart: false, ws: {}, appt: null, selected: [], rule: false };
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  function clock(m) { var h = Math.floor(m / 60), x = m % 60; return (h % 12 || 12) + ":" + (x < 10 ? "0" : "") + x + (h >= 12 ? " PM" : " AM"); }
  function weekEvents() {
    var e = [], c = "class";
    [[0, 540, 615, "ENGL 101", "Humanities Hall 214"], [2, 540, 615, "ENGL 101", "Humanities Hall 214"], [0, 780, 855, "MATH 140", "Science Building 110"], [2, 780, 855, "MATH 140", "Science Building 110"], [1, 630, 705, "HIST 110", "Liberal Arts 305"], [3, 630, 705, "HIST 110", "Liberal Arts 305"], [1, 840, 915, "BIOL 101", "Science Building 204"], [3, 840, 915, "BIOL 101", "Science Building 204"], [4, 540, 710, "BIOL 101L", "Science Building 012"]]
      .forEach(function (x) { e.push({ d: x[0], s: x[1], e: x[2], t: x[3], w: x[4], k: c }); });
    e.push({ d: 2, s: 630, e: 660, t: "Ed Plan Review", w: "Ava Robinson, Student Services Building", k: "appointment" });
    if (S.ws.w6) e.push({ d: 3, s: 1080, e: 1200, t: "Transfer Application Night", w: "Student Union, Main Hall", k: "workshop" });
    if (S.appt && S.appt.d < 5) e.push({ d: S.appt.d, s: S.appt.m, e: S.appt.m + 30, t: "Meeting with Ava", w: S.appt.how, k: "appointment" });
    return e.sort(function (a, b) { return a.d - b.d || a.s - b.s; });
  }
  var WORKSHOPS = [
    { id: "w6", mon: "Oct", day: 15, name: "Transfer Application Night", when: "Thu, Oct 15, 6:00 to 8:00 PM", place: "Student Union, Main Hall", seats: 29, host: "George Amalor, Counseling", about: "University representatives walk through this year’s transfer applications and personal insight questions, then answer yours.", fit: "You’re free" },
    { id: "w7", mon: "Oct", day: 20, name: "Time Management Essentials", when: "Tue, Oct 20, 12:00 to 12:45 PM", place: "Student Union, Room 3", seats: 0 },
    { id: "w3", mon: "Oct", day: 21, name: "Interview Prep", when: "Wed, Oct 21, 1:00 to 2:30 PM", place: "Career Center, Library 2nd floor", seats: 6, host: "Eric Lynch, Career and Talent Development", about: "Mock interviews in small groups, with feedback on how you came across.", clash: "MATH 140 midterm" },
    { id: "w3b", mon: "Oct", day: 28, name: "Interview Prep", when: "Wed, Oct 28, 1:00 to 2:30 PM", place: "Career Center, Library 2nd floor", seats: 9, host: "Eric Lynch, Career and Talent Development", about: "Mock interviews in small groups, with feedback on how you came across.", clash: "MATH 140" }
  ];
  var COURSES = {
    "PSYC 210": { title: "Developmental Psychology", units: 3, counts: "Psychology major", about: "How people change from infancy to late adulthood: cognition, language, attachment, identity and aging. Includes one observation project.", pre: "PSYC 101", sections: [["1001", "Tue and Thu, 9:30 to 10:45 AM", "Elena Ruiz", "Liberal Arts 210", 12, 35], ["1002", "Mon and Wed, 1:00 to 2:15 PM", "Jonathan Rehm", "Liberal Arts 118", 0, 35, 4], ["1003", "Online, no set times", "Priya Natarajan", "Online", 5, 40]] },
    "PSYC 200": { title: "Research Methods", units: 3, counts: "Psychology major", about: "Designing studies, collecting data and reading published research. Builds on introductory statistics.", pre: "PSYC 101 and MATH 140", preNote: "MATH 140 in progress", sections: [["1001", "Mon and Wed, 10:30 to 11:45 AM", "Marcus Webb", "Science Building 204", 9, 30]] },
    "SOCI 101": { title: "Introduction to Sociology", units: 3, counts: "Electives", about: "Social groups, institutions and inequality, with examples from local communities.", pre: "", sections: [["1001", "Tue and Thu, 11:00 AM to 12:15 PM", "Elena Ruiz", "Humanities Hall 214", 21, 45]] },
    "MUS 110": { title: "Music Appreciation", units: 4, counts: "Electives", about: "Listening and writing about music from the 1600s to today. No reading of notation needed.", pre: "", sections: [["1001", "Fri, 9:00 AM to 12:30 PM", "Staff", "Performing Arts 102", 14, 40]] }
  };
  // id, name, program, units earned, GPA, hold, last contact
  var STUDENTS = [
    ["Jordan Lee", "Psychology, AA", 34, 2.9, "Transcript", "Today"], ["Priya Shah", "Business Administration, AS-T", 41, 3.4, "Transcript", "Yesterday"],
    ["Sam Ortiz", "Undeclared", 18, 2.3, "", "Oct 2"], ["Diego Alvarez", "Nursing, AS", 22, 1.9, "Balance", "Sep 18"], ["Hannah Nguyen", "Biology, AS-T", 47, 3.6, "", "Sep 30"],
    ["Omar Haddad", "Computer Science, AS", 29, 2.6, "Balance", "Sep 22"], ["Kofi Mensah", "Business, AA", 12, 1.8, "Advising", "Sep 9"], ["Zoe Bennett", "Art, AA", 15, 3.1, "", "Oct 6"],
    ["Isaac Mendes", "Kinesiology, AA-T", 38, 2.2, "", "Sep 25"], ["Mei Nakamura", "Mathematics, AS-T", 52, 3.8, "", "Oct 1"], ["Elena Ivanova", "English, AA", 44, 3.2, "", "Sep 28"]
  ].map(function (r) { return { name: r[0], program: r[1], units: r[2], gpa: r[3], hold: r[4], last: r[5] }; });
  STUDENTS.push({ name: "Mia Chen", program: "Computer Science, AS", units: 30, gpa: 3.5, hold: "", last: "Oct 8", registered: true });
  var OPEN = STUDENTS.filter(function (s) { return !s.registered; });

  // ================= blocks: student =================
  var KIND = { "class": "Class", appointment: "Appointment", workshop: "Workshop" };
  function weekBlock() {
    var ev = weekEvents(), last = Math.max.apply(null, ev.map(function (e) { return e.e; })), from = 9, to = Math.ceil(last / 60), H = to > 17 ? 40 : 48;
    var hours = ""; for (var h = from; h < to; h++) hours += '<span style="top:' + (h - from) * H + 'px">' + (h % 12 || 12) + (h >= 12 ? " PM" : " AM") + "</span>";
    var cols = DAYS.map(function (d, i) {
      return '<div class="as-week__col' + (i === 2 ? " is-today" : "") + '"><div class="as-week__day">' + d + " <b>" + (12 + i) + '</b></div><div class="as-week__track" style="height:' + (to - from) * H + 'px">' +
        ev.filter(function (e) { return e.d === i; }).map(function (e) { return '<div class="as-ev as-ev--' + e.k + (e.e - e.s < 60 ? " as-ev--short" : "") + '" style="top:' + (e.s - from * 60) / 60 * H + "px;height:" + (e.e - e.s) / 60 * H + 'px" title="' + esc(e.t + ", " + clock(e.s) + " to " + clock(e.e) + ", " + e.w) + '"><b>' + esc(e.t) + "</b>" + (e.e - e.s >= 60 ? "<span>" + clock(e.s) + "</span>" : "") + "</div>"; }).join("") + "</div></div>";
    }).join("");
    var list = DAYS.map(function (d, i) {
      var rows = ev.filter(function (e) { return e.d === i; }); if (!rows.length || i < 2) return "";
      return '<li class="as-agenda__day">' + (i === 2 ? "Today" : d + ", Oct " + (12 + i)) + "</li>" + rows.map(function (e) { return '<li class="as-agenda__row"><span class="as-agenda__time">' + clock(e.s) + '</span><i class="as-dot as-dot--' + e.k + '"></i><span class="as-row__text"><b>' + esc(e.t) + "</b><span>" + esc(e.w) + "</span></span></li>"; }).join("");
    }).join("");
    var kinds = ["class", "appointment", "workshop"].filter(function (k) { return ev.some(function (e) { return e.k === k; }); });
    return block({ title: "October 12 to 16", cls: "as-weekblock", pad: false, aside: '<ul class="as-legend">' + kinds.map(function (k) { return '<li><i class="as-dot as-dot--' + k + '"></i>' + KIND[k] + "</li>"; }).join("") + "</ul>",
      body: '<div class="as-week" style="--h:' + H + 'px"><div class="as-week__hours">' + hours + "</div>" + cols + '</div><ul class="as-agenda">' + list + "</ul>" });
  }
  function checklistBlock() {
    var rows = [["Registration window", "Open since October 5. Priority registration ends November 2.", 1], ["Account balance", "$0.00 due", 1], ["Advising requirement", "Met with an advisor on September 28", 1]];
    var b = block({ title: "Spring 2027 registration", pad: false, body: '<ul class="as-rows">' + rows.map(function (r) { return '<li class="as-row">' + ic("check_circle", "as-row__status is-ok") + '<span class="as-row__text"><b>' + r[0] + "</b><span>" + r[1] + "</span></span></li>"; }).join("") + '<li class="as-row" data-hold></li></ul>' });
    function draw() {
      var li = b.querySelector("[data-hold]");
      li.innerHTML = S.transcript
        ? ic("schedule", "as-row__status is-wait") + '<span class="as-row__text"><b>Final high school transcript</b><span>transcript-2025.pdf received. Admissions reviews it within 2 working days.</span></span>' + badge("warning", "In review")
        : ic("error", "as-row__status is-bad") + '<span class="as-row__text"><b>Final high school transcript</b><span>Admissions &amp; Records placed this hold on September 14.</span></span>' + btnSm("primary", "Upload transcript", "data-up");
      var u = li.querySelector("[data-up]");
      if (u) u.addEventListener("click", function () { S.transcript = true; draw(); toast("Transcript sent to Admissions & Records"); var t = b.closest(".as-turn"); if (t) setNext(t, ["Find spring classes that finish my degree", "What does my week look like?"]); });
    }
    draw(); return b;
  }
  function workshopsBlock() {
    var b = block({ title: "Workshops in the next two weeks", pad: false, body: '<ul class="as-rows">' + WORKSHOPS.map(function (w) {
      var state = S.ws[w.id] ? badge("success", "Registered") : !w.seats ? badge("neutral", "Full") : w.clash ? badge("warning", "Overlaps " + w.clash) : badge("success", w.fit);
      return '<li class="as-row as-row--ws"><span class="as-date" aria-hidden="true"><small>' + w.mon + "</small>" + w.day + '</span><span class="as-row__text"><b>' + esc(w.name) + "</b><span>" + esc(w.when) + "</span><span>" + esc(w.place) + (w.seats ? ", " + w.seats + " seats left" : "") + '</span><span class="as-row__badges">' + state + "</span></span>" + (S.ws[w.id] || !w.seats ? "" : btnSm(w.clash ? "secondary" : "primary", "Register", 'data-ws="' + w.id + '" aria-label="Register for ' + esc(w.name) + ", " + esc(w.when) + '"')) + "</li>";
    }).join("") + "</ul>" });
    b.addEventListener("click", function (e) { var t = e.target.closest("[data-ws]"); if (t) swap(b, wsConfirm(WORKSHOPS.filter(function (w) { return w.id === t.dataset.ws; })[0])); });
    return b;
  }
  function wsConfirm(w) {
    var b = block({ title: "Register for " + w.name, desc: esc(w.about), body: (w.clash ? '<div class="alert as-alert--warning">' + ic("warning", "alert__icon") + '<div class="alert__stack"><p class="alert__message">This is at the same time as your ' + esc(w.clash) + ".</p></div></div>" : "") + dl([["When", esc(w.when)], ["Where", esc(w.place)], ["Led by", esc(w.host)], ["Seats left", w.seats]]) + checkbox("Remind me the day before", "checked data-remind"), foot: btn("secondary", "Back", "data-back") + btn("primary", w.clash ? "Register anyway" : "Register", "data-go") });
    b.setAttribute("tabindex", "-1");
    b.querySelector("[data-back]").addEventListener("click", function () { swap(b, workshopsBlock()); });
    b.querySelector("[data-go]").addEventListener("click", function () {
      var remind = b.querySelector("[data-remind]").checked; S.ws[w.id] = true;
      swap(b, receipt({ title: "You’re registered for " + w.name, desc: remind ? "We’ll remind you the day before." : "", rows: [["When", esc(w.when)], ["Where", esc(w.place)]], actions: [["Cancel registration", function (r) { delete S.ws[w.id]; swap(r, workshopsBlock()); toast("Registration cancelled", "info"); }]] }), ["Show it in my week", "Find another workshop"]);
    });
    return b;
  }
  function degreeBlock() {
    var G = [["General education", 14, 10, 0], ["Psychology major", 9, 3, 6], ["Electives", 11, 0, 7]];
    function bar(d, p, n, big) { return '<div class="as-stack' + (big ? " as-stack--lg" : "") + '" role="img" aria-label="' + d + " units done, " + p + " in progress, " + n + ' left">' + [["done", d], ["now", p], ["left", n]].map(function (x) { return x[1] ? '<i class="is-' + x[0] + '" style="flex:' + x[1] + '" title="' + x[1] + " units " + { done: "done", now: "in progress", left: "left" }[x[0]] + '"></i>' : ""; }).join("") + "</div>"; }
    return block({ title: "Psychology, Associate of Arts", desc: "60 units to graduate", body:
      bar(34, 13, 13, true) + '<ul class="as-legend as-legend--values"><li><i class="as-key is-done"></i><b>34</b> done</li><li><i class="as-key is-now"></i><b>13</b> in progress</li><li><i class="as-key is-left"></i><b>13</b> left</li></ul>' +
      '<div class="as-reqs">' + G.map(function (g) { return '<div class="as-req"><span class="as-req__name">' + g[0] + "</span>" + bar(g[1], g[2], g[3]) + '<span class="as-req__note">' + (g[3] ? g[3] + " units left" : "Done after this term") + "</span></div>"; }).join("") + "</div>" });
  }
  function planBlock() {
    var b = block({ title: "Your last 13 units", desc: "Spring 2027. None of these meet at the same time.", pad: false, body: '<ul class="as-rows">' + Object.keys(COURSES).map(function (c) { var x = COURSES[c]; return '<li class="as-row"><span class="as-row__text"><b>' + c + " " + esc(x.title) + "</b><span>" + esc(x.sections[0][1]) + "</span><span>" + x.units + " units, counts toward " + esc(x.counts) + "</span></span>" + btnSm("ghost", "Details", 'data-c="' + c + '" aria-label="Details of ' + c + '"') + "</li>"; }).join("") + "</ul>", foot: btn("primary", "Add all four to cart", "data-all") });
    b.addEventListener("click", function (e) {
      var d = e.target.closest("[data-c]"); if (d) askFrom("Tell me about " + d.dataset.c, "course", d.dataset.c);
      if (e.target.closest("[data-all]")) { S.cart = true; swap(b, cartReceipt("Four classes are in your spring cart", [["Classes", Object.keys(COURSES).join(", ")], ["Units", "13"]], planBlock), cartNext()); }
    });
    return b;
  }
  function cartNext() { return S.transcript ? ["What does my week look like?", "How close am I to my degree?"] : ["What’s blocking my registration?", "How close am I to my degree?"]; }
  function cartReceipt(title, rows, back) { return receipt({ title: title, desc: S.transcript ? "You can enroll once Admissions clears your transcript." : "You can’t enroll yet: a transcript hold is on your account.", rows: rows, actions: [["Remove from cart", function (r) { S.cart = false; swap(r, back()); toast("Removed from your cart", "info"); }]] }); }
  function courseBlock(code) {
    code = COURSES[code] ? code : "PSYC 210"; var x = COURSES[code], n = nid("sec");
    var b = block({ title: code + " " + x.title, desc: esc(x.about), body:
      dl([["Units", x.units], ["Counts toward", esc(x.counts)], ["Prerequisite", x.pre ? esc(x.pre) + " " + badge(x.preNote ? "warning" : "success", x.preNote || "Met") : "None"]]) +
      '<fieldset class="as-fieldset"><legend>Spring 2027 sections</legend><div class="as-tiles">' + x.sections.map(function (s, i) {
        return '<label class="choice-tile"><input class="choice-tile__input" type="radio" name="' + n + '" value="' + i + '"' + (i ? "" : " checked") + ' /><span class="choice-tile__box as-section"><span class="choice-tile__text"><span class="choice-tile__label">' + esc(s[1]) + '</span><span class="choice-tile__description">' + esc(s[2] + (s[3] !== "Online" ? ", " + s[3] : "")) + "</span></span>" +
          '<span class="as-seats"><span>' + (s[4] ? s[4] + " of " + s[5] + " seats left" : "Full, " + s[6] + " on the wait list") + '</span><span class="progress" aria-hidden="true"><span class="progress__bar" style="width:' + (s[5] - s[4]) / s[5] * 100 + '%"></span></span></span></span></label>';
      }).join("") + "</div></fieldset>", foot: btn("primary", "Add to cart", "data-add") });
    var go = b.querySelector("[data-add]"); function sel() { return x.sections[+b.querySelector("input:checked").value]; }
    b.addEventListener("change", function () { go.firstChild.textContent = sel()[4] ? "Add to cart" : "Add to cart and join wait list"; });
    go.addEventListener("click", function () { var s = sel(); S.cart = true; swap(b, cartReceipt(code + " is in your spring cart", [["Section", s[0] + (s[4] ? "" : ", wait list position " + (s[6] + 1))], ["Meets", esc(s[1])], ["Instructor", esc(s[2])]], function () { return courseBlock(code); }), cartNext()); });
    return b;
  }
  var SLOTS = [["Thu", 15, 3, [540, 720, 930]], ["Fri", 16, 4, [780, 870]], ["Mon", 19, 5, [630, 870, 930]], ["Tue", 20, 6, [540, 750]], ["Wed", 21, 7, [630, 900]]];
  function bookBlock() {
    var st = { i: 0, m: null, how: "In person" }, n = nid("day");
    var b = block({ title: "Meet with Ava Robinson", desc: "30 minutes, Academic Advising. Times that overlap your classes are left out.", body:
      '<fieldset class="as-fieldset"><legend>Day</legend><div class="as-days">' + SLOTS.map(function (d, i) { return '<label class="choice-tile ss-day"><input class="choice-tile__input" type="radio" name="' + n + '" value="' + i + '"' + (i ? "" : " checked") + ' /><span class="choice-tile__box"><span class="ss-day__dow">' + d[0] + '</span><span class="ss-day__num">' + d[1] + "</span></span></label>"; }).join("") + "</div></fieldset>" +
      '<div class="as-group"><h4>Time</h4><div class="as-chips" data-times></div></div><div class="as-group"><h4>How</h4><div class="as-chips" data-how>' + ["In person", "Phone"].map(function (h, i) { return '<button type="button" class="chip chip--lg" aria-pressed="' + !i + '">' + h + "</button>"; }).join("") + "</div></div>", foot: btn("primary", "Pick a time", "data-go disabled") });
    var go = b.querySelector("[data-go]");
    function lab() { var d = SLOTS[st.i]; return d[0] + ", Oct " + d[1] + ", " + clock(st.m); }
    function times() { b.querySelector("[data-times]").innerHTML = SLOTS[st.i][3].map(function (m) { return '<button type="button" class="chip chip--lg" data-m="' + m + '" aria-pressed="' + (st.m === m) + '">' + clock(m) + "</button>"; }).join(""); go.disabled = st.m === null; go.firstChild.textContent = st.m === null ? "Pick a time" : "Book " + lab(); }
    b.addEventListener("change", function (e) { st.i = +e.target.value; st.m = null; times(); });
    b.addEventListener("click", function (e) {
      var t = e.target.closest("[data-m]"); if (t) { st.m = +t.dataset.m; press(t); go.disabled = false; go.firstChild.textContent = "Book " + lab(); }
      var h = e.target.closest("[data-how] .chip"); if (h) { st.how = h.textContent; press(h); }
    });
    go.addEventListener("click", function () {
      S.appt = { d: SLOTS[st.i][2], m: st.m, how: st.how };
      swap(b, receipt({ title: "Booked with Ava Robinson", desc: "Ava gets a notification, and it’s on your schedule.", rows: [["When", lab()], ["How", st.how === "Phone" ? "Phone, Ava calls (555) 555-1234" : "Student Services Building, Advising Center"]], actions: [["Cancel appointment", function (r) { S.appt = null; swap(r, bookBlock()); toast("Appointment cancelled", "info"); }]] }), ["Send Ava a note before we meet", "What does my week look like?"]);
    });
    times(); return b;
  }
  function press(chip) { all(chip.parentNode, ".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === chip); }); }

  // ================= blocks: both =================
  var DRAFTS = {
    student: { to: "Ava Robinson", role: "Academic Advising", subject: "Question about dropping MATH 140", v: {
      Original: "Hi Ava,\n\nI’m thinking about dropping MATH 140. That would leave me with 10 units this term. Would it affect my financial aid or push back my graduation?\n\nI can talk about it at 10:30 today.\n\nThanks,\nJordan",
      Shorter: "Hi Ava, I’m thinking about dropping MATH 140, which leaves me with 10 units. Would that affect my aid or graduation? Happy to talk at 10:30.\n\nJordan",
      "More formal": "Dear Ava,\n\nI am considering withdrawing from MATH 140, which would reduce my load to 10 units this term. Could you advise how this would affect my financial aid and expected graduation date?\n\nI would be glad to discuss it at our 10:30 appointment.\n\nKind regards,\nJordan Lee" } },
    advisor: { to: "Jordan Lee", role: "Psychology, AA", subject: "Re: Question about dropping MATH 140", v: {
      Original: "Hi Jordan,\n\nDropping MATH 140 would take you to 10 units, which is below full time (12) and can reduce your aid. PSYC 200 also needs it next term.\n\nBefore you decide, let’s look at tutoring and your midterm on the 21st. We’ll go through it at 10:30.\n\nAva",
      Shorter: "Hi Jordan, dropping would take you below full time (12 units), which can reduce your aid. Let’s talk it through at 10:30 before you decide.\n\nAva",
      "More formal": "Dear Jordan,\n\nWithdrawing from MATH 140 would reduce your load to 10 units, below the 12 required for full-time status, and may reduce your financial aid. It is also a prerequisite for PSYC 200.\n\nI suggest we review your options at our 10:30 appointment before you decide.\n\nAva Robinson" } }
  };
  function draftBlock(who) {
    var d = DRAFTS[who];
    var b = block({ title: "Message to " + d.to, desc: "A draft. Nothing is sent until you press Send.", body: '<div class="as-person">' + avatar(d.to) + '<span class="as-row__text"><b>' + d.to + "</b><span>" + d.role + "</span></span></div>" + field("Subject", d.subject) + field("Message", d.v.Original, true, 9) +
      '<div class="as-group"><h4>Tone</h4><div class="as-chips">' + Object.keys(d.v).map(function (k, i) { return '<button type="button" class="chip" data-v="' + k + '" aria-pressed="' + !i + '">' + k + "</button>"; }).join("") + "</div></div>", foot: btn("primary", "Send", "data-go", ic("send", "btn__icon")) });
    var ta = b.querySelector("textarea"), go = b.querySelector("[data-go]");
    b.addEventListener("click", function (e) { var c = e.target.closest("[data-v]"); if (c) { ta.value = d.v[c.dataset.v]; press(c); go.disabled = false; } });
    ta.addEventListener("input", function () { go.disabled = !ta.value.trim(); });
    go.addEventListener("click", function () {
      var text = ta.value, subj = b.querySelector("input").value;
      swap(b, receipt({ title: "Sent to " + d.to, desc: "Replies show up here and in Message Center.", rows: [["Subject", esc(subj)], ["Message", '<span class="as-clamp">' + esc(text) + "</span>"]] }), who === "student" ? ["Book time with my advisor", "What does my week look like?"] : ["Create an action item for Jordan", "Who hasn’t registered for spring?"]);
    });
    return b;
  }

  // ================= blocks: advisor =================
  function dayBlock() {
    var R = [["10:30 AM", "Jordan Lee", "Ed Plan Review, in person", "Wrote to you at 9:42 AM"], ["2:00 PM", "Sam Ortiz", "Change of Major, phone", ""], ["3:30 PM", "Mia Chen", "Career Counseling, video", ""]];
    var b = block({ title: "Wednesday, October 14", pad: false, body: '<ul class="as-rows">' + R.map(function (r) { return '<li class="as-row"><span class="as-agenda__time">' + r[0] + "</span>" + avatar(r[1]) + '<span class="as-row__text"><b>' + r[1] + "</b><span>" + r[2] + "</span>" + (r[3] ? "<span>" + r[3] + "</span>" : "") + "</span>" + btnSm("secondary", "Prepare", 'data-s="' + r[1] + '" aria-label="Prepare for ' + r[1] + '"') + "</li>"; }).join("") + "</ul>" });
    b.addEventListener("click", function (e) { var t = e.target.closest("[data-s]"); if (t) askFrom("Help me prepare for " + t.dataset.s, "student", t.dataset.s); });
    return b;
  }
  var FILTERS = { all: ["Everyone", function () { return true; }], hold: ["With a hold", function (s) { return !!s.hold; }], gpa: ["GPA under 2.0", function (s) { return s.gpa < 2; }] };
  function listBlock(start) {
    var f = start || "all", more = false, sel = {};
    var b = block({ title: "Not registered for Spring 2027", cls: "as-list", pad: false, body: '<div class="as-list__bar as-chips">' + Object.keys(FILTERS).map(function (k) { return '<button type="button" class="chip" data-f="' + k + '">' + FILTERS[k][0] + ' <span class="as-chipnum">' + OPEN.filter(FILTERS[k][1]).length + "</span></button>"; }).join("") + '</div><table class="as-table"><thead><tr><th scope="col" class="as-c-check">' + checkbox("Select all shown", "data-all", true) + '</th><th scope="col">Student</th><th scope="col" class="is-num">GPA</th><th scope="col" class="is-num">Units</th><th scope="col">Hold</th><th scope="col">Last contact</th></tr></thead><tbody></tbody></table><div class="as-list__more"></div>', foot: btn("primary", "Message", "data-msg") });
    var tb = b.querySelector("tbody"), allBox = b.querySelector("[data-all]"), msg = b.querySelector("[data-msg]"), moreBox = b.querySelector(".as-list__more");
    function rows() { return OPEN.filter(FILTERS[f][1]); }
    function picked() { return rows().filter(function (s) { return sel[s.name]; }); }
    function counts() {
      var r = rows(), p = picked(); allBox.checked = r.length > 0 && p.length === r.length; allBox.indeterminate = p.length > 0 && p.length < r.length;
      msg.firstChild.textContent = p.length ? "Message " + plural(p.length, "student") : r.length === 1 ? "Message 1 student" : "Message all " + r.length;
      if (MODE !== "gallery") setContext(p.map(function (s) { return s.name; }), b);
    }
    function draw() {
      var r = rows(), shown = more ? r : r.slice(0, 5);
      all(b, "[data-f]").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.f === f); });
      tb.innerHTML = shown.map(function (s) { return "<tr" + (sel[s.name] ? ' class="is-selected"' : "") + '><td class="as-c-check">' + checkbox("Select " + s.name, 'data-n="' + s.name + '"' + (sel[s.name] ? " checked" : ""), true) + '</td><td class="as-c-name"><button type="button" class="as-link" data-s="' + s.name + '">' + s.name + "</button><span>" + s.program + '</span></td><td class="is-num" data-l="GPA">' + s.gpa.toFixed(1) + '</td><td class="is-num" data-l="Units">' + s.units + '</td><td data-l="Hold">' + (s.hold ? badge("danger", s.hold) : '<span class="as-muted">None</span>') + '</td><td data-l="Last contact">' + s.last + "</td></tr>"; }).join("");
      moreBox.innerHTML = r.length > 5 ? btnSm("ghost", more ? "Show fewer" : "Show all " + r.length, "data-more") : "";
      counts();
    }
    b.addEventListener("click", function (e) {
      var c = e.target.closest("[data-f]"), s = e.target.closest("[data-s]");
      if (c) { f = c.dataset.f; draw(); }
      if (e.target.closest("[data-more]")) { more = !more; draw(); moreBox.querySelector("button").focus(); }
      if (s) askFrom("Show me " + s.dataset.s, "student", s.dataset.s);
      if (e.target.closest("[data-msg]")) { var p = picked(); if (!p.length) p = rows(); askFrom("Message " + (p.length === 1 ? p[0].name : "these " + p.length + " students") + " about spring registration", "group", p); }
    });
    b.addEventListener("change", function (e) {
      if (e.target === allBox) { rows().forEach(function (s) { sel[s.name] = allBox.checked; }); all(tb, "[data-n]").forEach(function (i) { i.checked = allBox.checked; i.closest("tr").classList.toggle("is-selected", i.checked); }); }
      else if (e.target.dataset.n) { sel[e.target.dataset.n] = e.target.checked; e.target.closest("tr").classList.toggle("is-selected", e.target.checked); }
      counts();
    });
    b.clearSelection = function () { sel = {}; draw(); };
    draw(); return b;
  }
  // ---- line chart (measured width, crosshair + tooltip, arrow keys) ----
  function lineChart(host, o) {
    var H = 220, P = { t: 16, r: o.right || 88, b: 28, l: 32 }, W = 0, at = null;
    host.classList.add("as-chart"); host.innerHTML = '<div class="as-chart__tip" hidden></div>'; var tip = host.firstChild, svg = null;
    function x(i) { return P.l + (W - P.l - P.r) * i / (o.labels.length - 1); }
    function y(v) { return P.t + (H - P.t - P.b) * (1 - (v - o.min) / (o.max - o.min)); }
    function draw() {
      W = host.clientWidth; if (!W) return; if (svg) svg.remove();
      var step = (W - P.l - P.r) / (o.labels.length - 1) < 40 ? Math.ceil(o.labels.length / 4) : 1, s = "";
      o.ticks.forEach(function (t) { s += '<line class="as-grid" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(t) + '" y2="' + y(t) + '"/><text class="as-axis" x="' + (P.l - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end">' + (o.fmt ? o.fmt(t) : t) + "</text>"; });
      if (o.ref) s += '<line class="as-refline" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(o.ref[0]) + '" y2="' + y(o.ref[0]) + '"/><text class="as-axis" x="' + (W - P.r + 8) + '" y="' + (y(o.ref[0]) + 4) + '">' + o.ref[1] + "</text>";
      o.labels.forEach(function (l, i) { if (i % step === 0) s += '<text class="as-axis" x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="' + (o.labels.length < 5 && i === 0 ? "start" : "middle") + '">' + l + "</text>"; });
      var ends = o.series.map(function (r) { return y(r.data[r.data.length - 1]); }), gap = ends.length === 2 ? 18 - Math.abs(ends[0] - ends[1]) : 0;
      if (gap > 0) { var up = ends[0] <= ends[1] ? 0 : 1; ends[up] -= gap / 2; ends[1 - up] += gap / 2; }
      o.series.forEach(function (r, k) { var n = r.data.length - 1; s += '<path class="as-line ' + r.cls + '" d="M' + r.data.map(function (v, i) { return x(i) + "," + y(v); }).join("L") + '"/><circle class="as-pt ' + r.cls + '" cx="' + x(n) + '" cy="' + y(r.data[n]) + '" r="4"/><text class="as-end" x="' + (x(n) + 10) + '" y="' + (ends[k] + 4) + '">' + (r.end || r.name) + "</text>"; });
      s += '<line class="as-cross" y1="' + P.t + '" y2="' + (H - P.b) + '" visibility="hidden"/>';
      svg = el('<svg width="' + W + '" height="' + H + '" tabindex="0" role="img" aria-label="' + esc(o.label) + '">' + s + "</svg>");
      svg.addEventListener("pointermove", function (e) { show(Math.round((e.clientX - svg.getBoundingClientRect().left - P.l) / (W - P.l - P.r) * (o.labels.length - 1))); });
      svg.addEventListener("pointerleave", hide); svg.addEventListener("blur", hide);
      svg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); show(at === null ? o.labels.length - 1 : at + (e.key === "ArrowRight" ? 1 : -1)); } });
      host.appendChild(svg);
    }
    function show(i) { i = Math.max(0, Math.min(o.labels.length - 1, i)); at = i; var c = svg.querySelector(".as-cross"); c.setAttribute("x1", x(i)); c.setAttribute("x2", x(i)); c.setAttribute("visibility", "visible"); tip.innerHTML = "<b>" + o.labels[i] + "</b>" + o.series.map(function (r) { return '<span><i class="as-key ' + r.cls + '"></i>' + r.name + " <b>" + (o.fmt ? o.fmt(r.data[i]) : r.data[i]) + "</b></span>"; }).join(""); tip.hidden = false; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(i) + (x(i) > W / 2 ? -tip.offsetWidth - 12 : 12))) + "px"; }
    function hide() { at = null; tip.hidden = true; var c = svg.querySelector(".as-cross"); c.setAttribute("visibility", "hidden"); }
    new ResizeObserver(function () { if (host.clientWidth !== W) draw(); }).observe(host);
  }
  function trendBlock() {
    var L = ["Oct 5", "Oct 6", "Oct 7", "Oct 8", "Oct 9", "Oct 10", "Oct 11", "Oct 12", "Oct 13", "Oct 14"], A = [5, 11, 16, 19, 22, 22, 23, 27, 29, 31], B = [4, 9, 14, 18, 22, 23, 24, 28, 31, 34];
    var b = block({ title: "Advisees registered for spring", desc: "Running total since registration opened, out of 42", aside: '<div class="tabs--segmented" role="group" aria-label="Show as"><button type="button" class="tab tab--sm tab--active" aria-pressed="true" data-t="chart">Chart</button><button type="button" class="tab tab--sm" aria-pressed="false" data-t="table">Table</button></div>', body:
      '<div data-chart></div><table class="as-table as-table--plain" hidden><thead><tr><th scope="col">Date</th><th scope="col" class="is-num">This year</th><th scope="col" class="is-num">Last year</th></tr></thead><tbody>' + L.map(function (l, i) { return "<tr><td>" + l + '</td><td class="is-num">' + A[i] + '</td><td class="is-num">' + B[i] + "</td></tr>"; }).join("") + "</tbody></table>", foot: btn("secondary", "Show the 11 not registered", "data-l") });
    lineChart(b.querySelector("[data-chart]"), { labels: L, min: 0, max: 42, ticks: [0, 14, 28, 42], label: "Registered advisees by day. This year 31 by October 14, last year 34.", series: [{ name: "Last year", cls: "is-ref", data: B, end: "34 last year" }, { name: "This year", cls: "is-main", data: A, end: "31 this year" }] });
    b.addEventListener("click", function (e) {
      var t = e.target.closest("[data-t]");
      if (t) { all(b, "[data-t]").forEach(function (x) { x.classList.toggle("tab--active", x === t); x.setAttribute("aria-pressed", x === t); }); b.querySelector("[data-chart]").hidden = t.dataset.t !== "chart"; b.querySelector("table").hidden = t.dataset.t !== "table"; }
      if (e.target.closest("[data-l]")) askFrom("Who hasn’t registered for spring?", "list");
    });
    return b;
  }
  function studentBlock(name) {
    var s = STUDENTS.filter(function (x) { return x.name === name; })[0] || STUDENTS[0], j = s.name === "Jordan Lee", first = s.name.split(" ")[0];
    var notes = j ? [["message", "Asked about dropping MATH 140", "Message, today 9:42 AM. It would leave 10 units, below the 12 needed for full time."], ["event_note", "MATH 140 midterm is next Wednesday", "October 21, 1:00 PM"], ["block", "Transcript hold blocks registration", "Admissions & Records, since September 14"]]
      : [].concat(s.hold ? [["block", s.hold + " hold blocks registration", "Registration is open, priority ends November 2"]] : [], s.gpa < 2 ? [["warning", "GPA is under 2.0", "At risk of academic probation this term"]] : [], s.registered ? [["check_circle", "Registered for Spring 2027", "Nothing is blocking " + first]] : s.hold ? [] : [["event_note", "Can register now", "No holds, but nothing in the cart yet"]]);
    var b = block({ title: s.name, desc: esc(s.program), aside: '<div class="as-row__badges">' + (s.hold ? badge("danger", s.hold + " hold") : "") + (s.registered ? badge("success", "Registered") : badge("warning", "Not registered")) + "</div>", body:
      '<div class="as-stats">' + [["GPA", s.gpa.toFixed(1)], ["Units earned", s.units + " of 60"], ["Last contact", s.last]].map(function (x) { return '<div><span class="as-stat__value">' + x[1] + '</span><span class="as-stat__label">' + x[0] + "</span></div>"; }).join("") + "</div>" +
      '<div class="as-group"><h4>Worth raising</h4><ul class="as-notes">' + notes.map(function (n) { return "<li>" + NOTE_ICON[n[0]] + '<span class="as-row__text"><b>' + esc(n[1]) + "</b><span>" + esc(n[2]) + "</span></span></li>"; }).join("") + "</ul></div>" + (j ? '<div class="as-group"><h4>GPA by term</h4><div data-chart></div></div>' : ""), foot: btn("secondary", "Add action item", "data-a") + btn("primary", j ? "Reply to Jordan" : "Message " + first, "data-m") });
    if (j) lineChart(b.querySelector("[data-chart]"), { labels: ["Fall 2025", "Spring 2026", "Summer 2026"], min: 1, max: 4, ticks: [1, 2, 3, 4], right: 104, fmt: function (v) { return v.toFixed(1); }, ref: [2, "2.0 minimum"], label: "GPA by term: 3.1, 2.8, 2.7", series: [{ name: "Term GPA", cls: "is-main", data: [3.1, 2.8, 2.7], end: "2.7" }] });
    b.querySelector("[data-a]").addEventListener("click", function () { askFrom("Create an action item for " + first, "action", s.name); });
    b.querySelector("[data-m]").addEventListener("click", function () { if (j) askFrom("Draft a reply to Jordan", "reply"); else askFrom("Message " + s.name, "group", [s]); });
    return b;
  }
  var NOTE_ICON = { message: ic("message", "as-row__status"), event_note: ic("event_note", "as-row__status"), block: ic("block", "as-row__status is-bad"), warning: ic("warning", "as-row__status is-wait"), check_circle: ic("check_circle", "as-row__status is-ok") };
  function groupBlock(list) {
    list = list && list.length ? list : OPEN; var one = list.length === 1, held = list.filter(function (s) { return s.hold; }).length, i = 0;
    var HOLD = { Transcript: "You have a transcript hold. Send your final high school transcript to Admissions & Records to clear it.", Balance: "You have a balance hold. Student Financials can set up a payment plan.", Advising: "You have an advising hold. Book a time with me and I’ll clear it." };
    var b = block({ title: one ? "Message to " + list[0].name : "Message to " + list.length + " students", desc: "Each student gets their own message and replies only to you.", body:
      '<div class="as-people">' + list.slice(0, 4).map(function (s) { return '<span class="as-who">' + avatar(s.name) + s.name + "</span>"; }).join("") + (list.length > 4 ? '<span class="as-who as-who--more">and ' + (list.length - 4) + " more</span>" : "") + "</div>" +
      field("Subject", "Register for spring by November 2") + field("Message", "Hi {First name},\n\nSpring registration is open and you haven’t picked classes yet. Priority registration ends November 2, and popular sections fill first.\n\nReply here if you’d like help choosing.\n\nAva", true, 8) +
      (held ? checkbox(one ? "Add a line about clearing the hold" : "Add a line about clearing their hold (" + plural(held, "student") + ")", "checked data-h") : "") +
      '<div class="as-group"><h4>Send as</h4><div class="as-checks">' + checkbox("Message Center", "checked disabled") + checkbox("Email", "checked data-ch") + checkbox("Text", "data-ch") + "</div></div>" +
      '<div class="as-preview"><div class="as-preview__bar"><h4 data-pt aria-live="polite"></h4>' + (one ? "" : '<button type="button" class="btn btn--ghost btn--sm btn--icon-only" data-p="-1" aria-label="Previous student">' + ic("chevron_left", "btn__icon") + '</button><button type="button" class="btn btn--ghost btn--sm btn--icon-only" data-p="1" aria-label="Next student">' + ic("chevron_right", "btn__icon") + "</button>") + '</div><p class="as-preview__text"></p></div>', foot: btn("primary", one ? "Send" : "Send to " + list.length + " students", "data-go", ic("send", "btn__icon")) });
    var ta = b.querySelector("textarea"), hb = b.querySelector("[data-h]");
    function prev() { var s = list[i], t = ta.value.replace(/\{First name\}/g, s.name.split(" ")[0]); if (hb && hb.checked && s.hold) { var cut = t.lastIndexOf("\n\n"); t = cut > 0 ? t.slice(0, cut) + "\n\n" + HOLD[s.hold] + t.slice(cut) : t + "\n\n" + HOLD[s.hold]; } b.querySelector("[data-pt]").textContent = "What " + s.name.split(" ")[0] + " gets"; b.querySelector(".as-preview__text").textContent = t; }
    ta.addEventListener("input", function () { b.querySelector("[data-go]").disabled = !ta.value.trim(); prev(); }); if (hb) hb.addEventListener("change", prev);
    b.addEventListener("click", function (e) { var p = e.target.closest("[data-p]"); if (p) { i = (i + +p.dataset.p + list.length) % list.length; prev(); } });
    b.querySelector("[data-go]").addEventListener("click", function () {
      var ch = ["Message Center"]; all(b, "[data-ch]").forEach(function (c) { if (c.checked) ch.push(c.parentNode.textContent.trim().toLowerCase()); });
      S.sent = list; clearContext();
      var r = receipt({ title: one ? "Sent to " + list[0].name : "Sent to " + list.length + " students", desc: "Replies come to your Message Center.", rows: [["Sent as", ch.join(", ")], ["Subject", esc(b.querySelector("input").value)]], actions: [["Undo send", function (x) { swap(x, b, []); toast("Nothing was sent", "info"); }]] });
      swap(b, r, one ? ["Create an action item for " + list[0].name.split(" ")[0]] : ["How did the reminder do?", "Tell me when a midterm grade drops below C"]);
      setTimeout(function () { var u = r.querySelector(".as-receipt__actions"); if (u) u.remove(); }, 10000);
    });
    prev(); return b;
  }
  function resultsBlock() {
    var n = (S.sent || OPEN).length, read = Math.round(n * 0.73), reg = Math.round(n * 0.36), un = (S.sent || OPEN).slice(-Math.max(1, n - read));
    var who = un.length === 1 ? un[0].name + ", who hasn’t read it" : "the " + un.length + " who haven’t read it";
    var b = block({ title: "Register for spring by November 2", desc: "Results two hours after sending", body: '<div class="as-bars">' + [["Delivered", n], ["Read", read], ["Registered since", reg]].map(function (r) { return '<div class="as-bar"><span class="as-bar__name">' + r[0] + '</span><span class="as-bar__track"><i style="width:' + r[1] / n * 100 + '%"></i></span><b>' + r[1] + "</b></div>"; }).join("") + "</div>", foot: btn("secondary", "Follow up with " + who, "data-x") });
    b.querySelector("[data-x]").addEventListener("click", function () { askFrom("Follow up with " + who, "group", un); });
    return b;
  }
  function actionBlock(name) {
    name = name || "Jordan Lee"; var first = name.split(" ")[0], s = STUDENTS.filter(function (x) { return x.name === name; })[0] || STUDENTS[0], due = "Mon, Oct 19";
    var t = name === "Jordan Lee" ? ["Decide on MATH 140 with a tutor’s advice", "Meet a math tutor before the midterm on October 21, then tell me whether you still want to drop."] : s.hold ? ["Clear your " + s.hold.toLowerCase() + " hold", "The hold stops you from registering for spring. Reply here if you get stuck."] : ["Pick your spring classes", "Add classes to your cart and send me the list to review."];
    var b = block({ title: "New action item for " + name, body: field("What needs doing", t[0]) + field("Details", t[1], true, 3) + '<div class="as-group"><h4>Due</h4><div class="as-chips">' + ["Fri, Oct 16", "Mon, Oct 19", "Mon, Nov 2"].map(function (d) { return '<button type="button" class="chip" data-d aria-pressed="' + (d === due) + '">' + d + "</button>"; }).join("") + "</div></div>" + checkbox("Notify " + first, "checked data-n"), foot: btn("primary", "Create action item", "data-go") });
    b.addEventListener("click", function (e) { var d = e.target.closest("[data-d]"); if (d) { due = d.textContent; press(d); } });
    b.querySelector("[data-go]").addEventListener("click", function () { var told = b.querySelector("[data-n]").checked; swap(b, receipt({ title: "Action item created", desc: told ? first + " has been notified." : first + " hasn’t been notified.", rows: [["Item", esc(b.querySelector("input").value)], ["Assigned to", name], ["Due", due]], actions: [["Delete", function (r) { swap(r, actionBlock(name)); toast("Action item deleted", "info"); }]] }), ["What’s on today?", "Who hasn’t registered for spring?"]); });
    return b;
  }
  function ruleBlock() {
    var Q = { when: ["A midterm grade is below C", "Someone misses 3 classes in a row", "A new hold is placed"], who: ["All 42 advisees", "The 11 not registered"], how: ["In this chat", "Email", "Text"] }, v = { when: 0, who: 0, how: 0 }, HIT = [[3, 2], [2, 1], [5, 5]];
    var b = block({ title: "New alert", body: [["when", "When"], ["who", "Watch"], ["how", "Tell me by"]].map(function (g) { return '<div class="as-group"><h4>' + g[1] + '</h4><div class="as-chips" data-g="' + g[0] + '">' + Q[g[0]].map(function (o, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + !i + '">' + o + "</button>"; }).join("") + "</div></div>"; }).join("") + '<div class="alert">' + ic("info", "alert__icon") + '<div class="alert__stack"><p class="alert__message" data-hit aria-live="polite"></p></div></div>', foot: btn("primary", "Turn on alert", "data-go") });
    function hit() { b.querySelector("[data-hit]").textContent = "In the last 30 days this would have flagged " + plural(HIT[v.when][v.who], "student") + "."; }
    b.addEventListener("click", function (e) { var c = e.target.closest("[data-i]"); if (c) { v[c.parentNode.dataset.g] = +c.dataset.i; press(c); hit(); } });
    b.querySelector("[data-go]").addEventListener("click", function () { swap(b, receipt({ title: "Alert is on", rows: [["When", Q.when[v.when]], ["Watching", Q.who[v.who]], ["Tells you by", v.how ? Q.how[v.how] : "This chat"]], actions: [["Turn off", function (r) { swap(r, ruleBlock()); toast("Alert turned off", "info"); }]] }), ["What’s on today?", "How is spring registration going?"]); });
    hit(); return b;
  }

  // ================= gallery =================
  if (MODE === "gallery") {
    var G = { week: weekBlock, checklist: checklistBlock, degree: degreeBlock, trend: trendBlock, list: listBlock, student: function () { return studentBlock("Jordan Lee"); }, results: resultsBlock, workshops: workshopsBlock, course: function () { return courseBlock("PSYC 210"); }, book: bookBlock, draft: function () { return draftBlock("student"); }, group: function () { return groupBlock(); }, action: function () { return actionBlock(); }, rule: ruleBlock,
      receipt: function () { return receipt({ title: "You’re registered for Transfer Application Night", desc: "We’ll remind you the day before.", rows: [["When", "Thu, Oct 15, 6:00 to 8:00 PM"], ["Where", "Student Union, Main Hall"]], actions: [["Cancel registration", function () { toast("In the chat this brings the workshop list back", "info"); }]] }); } };
    all(document, "[data-block]").forEach(function (h) { h.appendChild(G[h.dataset.block]()); });
    return;
  }

  // ================= the conversation =================
  var ST = MODE === "student";
  // key: { match, steps (what it looks at), say, block, src: [text, link label, href], next }
  var INTENTS = ST ? {
    week: { m: /week|schedule|today|calendar/i, steps: ["Schedule", "Exams"], say: function () { return S.ws.w6 ? "Here’s your week with Transfer Application Night on Thursday evening." : "You have five classes and one appointment this week. Thursday and Friday evenings are free. Your MATH 140 midterm is next Wednesday, October 21, at 1:00 PM."; }, b: weekBlock, link: ["Open Schedule", "schedule-app.html"], next: ["Find a workshop I can go to", "Book time with my advisor"] },
    blocked: { m: /hold|block|balance|owe|enroll|regist.*(why|can)|can.?t regist/i, steps: ["Holds", "Account balance", "Registration window"], say: function () { return S.transcript ? "Nothing more for you to do. Your transcript is being reviewed, and the hold comes off once it’s accepted." : "One thing: Admissions still needs your final high school transcript. Everything else is ready."; }, b: checklistBlock, next: ["Find spring classes that finish my degree", "How close am I to my degree?"] },
    workshops: { m: /workshop|event|seminar/i, steps: ["Workshops", "Your schedule"], say: "Four sessions are coming up. Transfer Application Night tomorrow is the one that fits your schedule.", b: workshopsBlock, link: ["Open Scheduling", "student-scheduling-v7-app.html"], next: ["What does my week look like?", "Book time with my advisor"] },
    course: { m: /psyc|soci|mus ?110|tell me about|course detail|about (the )?(class|course)/i, steps: ["Course catalog", "Your degree audit"], say: function (a) { var x = COURSES[a] || COURSES["PSYC 210"]; return x.title + " is " + x.units + " units and counts toward " + (x.counts === "Electives" ? "your electives" : "your major") + "." + (x.sections[1] ? " Two of its three spring sections have seats." : ""); }, b: courseBlock, link: ["Open Browse Classes", "cx-browse-classes-v2-app.html"], next: ["Find spring classes that finish my degree", "How close am I to my degree?"] },
    plan: { m: /find.*class|classes that|spring class|what should i take|cart/i, steps: ["Your degree audit", "Spring 2027 classes"], say: "These four classes cover everything you have left, so you could finish in spring.", b: planBlock, link: ["Open Browse Classes", "cx-browse-classes-v2-app.html"], next: ["Tell me about PSYC 210", "What’s blocking my registration?"] },
    degree: { m: /degree|graduat|how close|progress|units/i, steps: ["Your degree audit", "This term’s classes"], say: "You’re 13 units from finishing once this term is done. That’s one full-time term.", b: degreeBlock, next: ["Find spring classes that finish my degree", "Book time with my advisor"] },
    book: { m: /book|appointment|meet(ing)? with|time with/i, steps: ["Ava’s availability", "Your schedule"], say: "You already meet Ava today at 10:30 AM. If you need another time, here’s when you’re both free.", b: bookBlock, link: ["Open Scheduling", "student-scheduling-v7-app.html"], next: ["Message my advisor", "What does my week look like?"] },
    message: { m: /message|write|send|note|email|drop/i, steps: ["Your advisor", "This term’s units"], say: "Here’s a draft to Ava about MATH 140. Change anything you like.", b: function () { return draftBlock("student"); }, link: ["Open Message Center", "student-message-center-app.html"], next: ["Book time with my advisor"] }
  } : {
    results: { m: /how did|result|reminder do|delivered|who read/i, steps: ["Message Center", "Registrations"], say: function () { var n = (S.sent || OPEN).length; return Math.round(n * 0.36) + " of " + n + " students registered after your reminder."; }, b: resultsBlock, link: ["Open Message Center", "staff-message-center-v2-app.html"], next: ["How is spring registration going?", "What’s on today?"] },
    rule: { m: /tell me when|alert|notify me|let me know|watch/i, steps: ["Midterm grades"], say: "I can watch for that. Check the details and turn it on.", b: ruleBlock, next: ["Who hasn’t registered for spring?", "What’s on today?"] },
    action: { m: /action item|task|to-?do/i, steps: ["Student record"], say: "I’ve filled this in from the student’s record. Change anything before you create it.", b: actionBlock, arg: findStudent, link: ["Open Action Items", "advising-action-items-app.html"], next: ["What’s on today?"] },
    reply: { m: /reply|respond|answer jordan/i, steps: ["Jordan’s message", "Units and aid rules"], say: "Here’s a draft. It covers units, financial aid and the class that needs MATH 140 next.", b: function () { return draftBlock("advisor"); }, link: ["Open Message Center", "staff-message-center-v2-app.html"], next: ["Create an action item for Jordan"] },
    group: { m: /message|remind|send|email|text|write/i, steps: ["Selected students", "Holds"], say: function (a) { return a && a.length === 1 ? "Here’s a draft for " + a[0].name.split(" ")[0] + ". Nothing goes out until you send it." : "Here’s one draft that adjusts to each student. Use the arrows to see what different people get."; }, b: groupBlock, link: ["Open Message Center", "staff-message-center-v2-app.html"], arg: function (t) { if (S.selected.length) return OPEN.filter(function (s) { return S.selected.indexOf(s.name) > -1; }); var n = findStudent(t); return n ? STUDENTS.filter(function (s) { return s.name === n; }) : /hold/i.test(t) ? OPEN.filter(FILTERS.hold[1]) : OPEN; }, next: ["Who hasn’t registered for spring?"] },
    day: { m: /today|my day|appointment|calendar|schedule/i, steps: ["Appointments", "Messages"], say: "Three appointments. Jordan Lee is first at 10:30 AM and wrote to you this morning about dropping MATH 140.", b: dayBlock, link: ["Open Scheduling", "advisor-scheduling-app.html"], next: ["Help me prepare for Jordan", "Who hasn’t registered for spring?"] },
    trend: { m: /how is|going|trend|chart|compare|last year|progress/i, steps: ["Registrations", "Last year’s registrations"], say: "31 of your 42 advisees have registered. That’s 3 fewer than on this day last year; the gap opened this week.", b: trendBlock, next: ["Who hasn’t registered for spring?", "Tell me when a midterm grade drops below C"], pin: "Spring registration" },
    list: { m: /who|not registered|hasn.?t|haven.?t|list|students|hold|gpa|advisees/i, steps: ["Your 42 advisees", "Registrations", "Holds"], say: function (a) { return a === "hold" ? "5 of the 11 can’t register until a hold is cleared." : a === "gpa" ? "2 of the 11 have a GPA under 2.0. Both also have a hold." : "11 of your 42 advisees haven’t registered. 5 of them have a hold, so they can’t register yet."; }, b: listBlock, arg: function (t) { return /hold/i.test(t) ? "hold" : /gpa|2\.0/i.test(t) ? "gpa" : "all"; }, next: ["Only the ones with a hold", "How is spring registration going?"], pin: "Not registered" },
    student: { m: /prepare|show me|open|tell me about/i, steps: ["Student record", "Messages", "Notes"], say: function (n) { return n === "Jordan Lee" || !n ? "The main topic is MATH 140: dropping it would take Jordan below full time." : "Here’s where " + n.split(" ")[0] + " stands."; }, b: studentBlock, arg: findStudent, next: ["Draft a reply to Jordan", "Create an action item for Jordan"] }
  };
  function findStudent(t) { var hit = STUDENTS.filter(function (s) { return t.toLowerCase().indexOf(s.name.split(" ")[0].toLowerCase()) > -1; })[0]; return hit ? hit.name : ""; }
  function route(t) {
    if (ST && /what.s blocking|hold/i.test(t)) return "blocked";
    if (!ST && /only|with a hold|under 2/i.test(t) && !/message|send|remind/i.test(t)) return "list";
    if (!ST && findStudent(t) && !/message|reply|send|write|action|remind|task/i.test(t)) return "student";
    for (var k in INTENTS) if (INTENTS[k].m.test(t)) return k; return null;
  }

  var thread = $("as-thread"), home = $("as-home"), form = $("as-form"), input = $("as-input"), send = $("as-send"), scroller = $("as-scroll"), busy = 0, ctxBlock = null;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  function setNext(turn, list) { var n = turn.querySelector(".as-next"); if (!n) { n = el('<div class="as-next as-chips"></div>'); turn.appendChild(n); } n.innerHTML = list.map(function (p) { return '<button type="button" class="chip chip--lg" data-ask>' + esc(p) + "</button>"; }).join(""); }
  function keepInView(node) { var r = node.getBoundingClientRect(), v = scroller.getBoundingClientRect(); if (r.top < v.top || r.top > v.bottom - 120) scroller.scrollBy({ top: r.top - v.top - 24, behavior: calm.matches ? "auto" : "smooth" }); }
  function setContext(names, b) { S.selected = names; ctxBlock = b; var c = $("as-context"); c.hidden = !names.length; $("as-context-text").textContent = "About " + (names.length === 1 ? names[0] : names.length + " selected students"); }
  function clearContext() { var b = ctxBlock; if (b && b.isConnected && S.selected.length) b.clearSelection(); S.selected = []; var c = $("as-context"); c.hidden = true; }
  function ask(text, key, arg) {
    var my = ++busy; key = key || route(text); var it = INTENTS[key];
    if (it && arg === undefined && it.arg) arg = it.arg(text);
    if (ST && key === "course" && arg === undefined) { var c = text.toUpperCase().match(/(PSYC|SOCI|MUS) ?\d{3}/); arg = c ? c[0].replace(/([A-Z]+) ?(\d+)/, "$1 $2") : "PSYC 210"; }
    home.hidden = true; thread.hidden = false;
    if (!thread.children.length) $("as-title").textContent = text;
    var turn = el('<article class="as-turn"><p class="as-me"><span class="visually-hidden">You: </span>' + esc(text) + '</p><div class="as-think" role="status">' + ic("auto_awesome", "as-think__icon") + "<span></span></div></article>");
    thread.appendChild(turn); requestAnimationFrame(function () { scroller.scrollTo({ top: turn.offsetTop - 24, behavior: calm.matches ? "auto" : "smooth" }); });
    var steps = it ? it.steps : ["what I can do"], i = 0, lab = turn.querySelector(".as-think span");
    (function step() {
      if (i < steps.length) { lab.textContent = "Checking " + steps[i].charAt(0).toLowerCase() + steps[i].slice(1); i++; setTimeout(step, calm.matches ? 150 : 420); return; }
      turn.querySelector(".as-think").remove();
      if (!it) {
        turn.appendChild(el('<p class="as-say">' + (/what (can|do) you|help/i.test(text) ? "I can look things up and get things done. Try one of these:" : "This prototype can’t answer that yet. These work:") + "</p>")); setNext(turn, ALL); return;
      }
      turn.appendChild(el('<p class="as-say">' + esc(typeof it.say === "function" ? it.say(arg) : it.say) + "</p>"));
      var b = it.b(arg); b.classList.add("as-in"); turn.appendChild(b);
      turn.appendChild(el('<div class="as-source"><span>From ' + esc(steps.map(function (s, n) { return n ? s.charAt(0).toLowerCase() + s.slice(1) : s.replace(/^Your /, "your "); }).join(", ")) + ", " + NOW + "</span>" + (it.link ? '<a href="' + it.link[1] + '" target="_blank">' + it.link[0] + "</a>" : "") + (it.pin ? '<button type="button" class="as-link" data-pin="' + esc(it.pin) + '" data-key="' + key + '" data-q="' + esc(text) + '">Pin</button>' : "") + "</div>"));
      setNext(turn, it.next);
    })();
  }
  var NOW = ST ? "9:40 AM" : "9:50 AM";
  var ALL = ST ? ["What does my week look like?", "What’s blocking my registration?", "Find a workshop I can go to", "How close am I to my degree?", "Find spring classes that finish my degree", "Tell me about PSYC 210", "Book time with my advisor", "Message my advisor"]
    : ["What’s on today?", "Help me prepare for Jordan", "Who hasn’t registered for spring?", "How is spring registration going?", "Remind everyone who hasn’t registered", "Create an action item for Jordan", "Tell me when a midterm grade drops below C"];
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-ask]"); if (a) { ask(a.dataset.ask || a.textContent); return; }
    var p = e.target.closest("[data-pin]"); if (p) { p.textContent = "Pinned"; p.disabled = true; addPin(p.dataset.pin, p.dataset.q); toast("Pinned to the sidebar"); }
  });
  function addPin(label, q) { var ul = document.getElementById("as-g-pinned"); if (all(ul, "[data-nav]").some(function (a) { return a.dataset.nav === "ask:" + q; })) return; ul.appendChild(el('<li><a class="sidebar__item sidebar__item--child" href="#" data-nav="ask:' + esc(q) + '"><span class="sidebar__label">' + esc(label) + "</span></a></li>")); }
  function reset() { busy++; thread.innerHTML = ""; thread.hidden = true; home.hidden = false; clearContext(); $("as-title").textContent = "New chat"; scroller.scrollTop = 0; }
  document.querySelector(".sidebar").addEventListener("click", function (e) {
    var a = e.target.closest("[data-nav]"); if (!a) { if (e.target.closest(".sidebar__account")) toast("Profile and sign out live here", "info"); if (e.target.closest(".sidebar__logo")) e.preventDefault(); return; }
    e.preventDefault(); var k = a.dataset.nav;
    if (k === "new") { reset(); input.focus(); } else if (k === "pages") window.open("cx-dashboard-app.html", "_blank"); else if (k.indexOf("ask:") === 0) { reset(); ask(k.slice(4)); }
  });
  $("as-new").addEventListener("click", function () { reset(); input.focus(); });
  $("as-context-clear").addEventListener("click", function () { clearContext(); input.focus(); });
  function size() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 160) + "px"; send.disabled = !input.value.trim(); }
  input.addEventListener("input", size);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener("submit", function (e) { e.preventDefault(); var t = input.value.trim(); if (!t) return; input.value = ""; size(); ask(t); });
  document.querySelector(".settings-btn").addEventListener("click", function () { toast("Preferences open here, as on every page", "info"); });
  size();
  // #ask=… opens the prototype on one answer (for sharing a link to a state)
  if (location.hash.indexOf("#ask=") === 0) ask(decodeURIComponent(location.hash.slice(5)));
})();
