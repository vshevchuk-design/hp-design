// Client script of "HighPoint inside ChatGPT and Claude" (Designs → Assistant → In ChatGPT and Claude, Live blocks).
// Read by tools/build-design-assistant-host.mjs, which fills MODE and the ICONS map (every icon passed
// to the ic helper here). Plain browser JS, one IIFE: function names must stay unique.
(function () {
  var MODE = "__MODE__", ICONS = __ICONS__, GLYPH = __GLYPH__;
  function ic(n, cls) { return ICONS[n].replace('class=""', 'class="' + (cls || "") + '"'); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function $(id) { return document.getElementById(id); }
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function q(root, sel) { return root.querySelector(sel); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var uid = 0; function nid(p) { return p + "-" + (++uid); }
  var calmQ = window.matchMedia("(prefers-reduced-motion: reduce)"); function calm() { return calmQ.matches; }
  function clock(m) { var h = Math.floor(m / 60), x = m % 60; return (h % 12 || 12) + ":" + (x < 10 ? "0" : "") + x + (h >= 12 ? " PM" : " AM"); }
  // value 0..1 over ms; always lands on 1, even when the tab is in the background
  function tween(ms, step, done) {
    var over = false, t0 = performance.now();
    function end() { if (over) return; over = true; step(1); if (done) done(); }
    if (calm() || document.hidden) { end(); return function () {}; }
    (function f() { if (over) return; var p = (performance.now() - t0) / ms; if (p >= 1) return end(); step(1 - Math.pow(1 - p, 3)); requestAnimationFrame(f); })();
    setTimeout(end, ms + 300);
    return function () { over = true; };
  }
  function countTo(node, to, fmt) { var from = parseFloat(node.dataset.v || "0"); node.dataset.v = to; if (node._stop) node._stop(); node._stop = tween(500, function (p) { var v = from + (to - from) * p; node.textContent = fmt ? fmt(v) : Math.round(v); }); }
  function onWidth(host, fn) { var w = 0; new ResizeObserver(function () { if (host.clientWidth && host.clientWidth !== w) { w = host.clientWidth; fn(w); } }).observe(host); }
  function later(node, ms, fn) { return setTimeout(function () { if (node.isConnected) fn(); }, calm() ? Math.min(ms, 50) : ms); }

  var HUES = ["blue", "green", "magenta", "teal", "violet"];
  function initials(name) { var p = name.split(" "); return p[0][0] + p[p.length - 1][0]; }
  function hueOf(name) { var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0; return HUES[h % 5]; }
  function avatar(name) { return '<span class="hx-avatar hx-avatar--' + hueOf(name) + '" aria-hidden="true">' + esc(initials(name)) + "</span>"; }
  function badge(role, text) { return '<span class="badge badge--base badge--regular badge--' + role + '">' + esc(text) + "</span>"; }
  function btn(kind, label, attrs, icon) { return '<button type="button" class="btn btn--' + kind + ' btn--base" ' + (attrs || "") + ">" + (icon || "") + "<span>" + esc(label) + "</span></button>"; }
  function btnSm(kind, label, attrs) { return '<button type="button" class="btn btn--' + kind + ' btn--sm" ' + (attrs || "") + "><span>" + esc(label) + "</span></button>"; }
  function iconBtn(name, label, attrs) { return '<button type="button" class="btn btn--ghost btn--sm btn--icon-only" aria-label="' + esc(label) + '" ' + (attrs || "") + ">" + ic(name, "btn__icon") + "</button>"; }
  function chip(label, on, attrs) { return '<button type="button" class="chip" aria-pressed="' + !!on + '" ' + (attrs || "") + ">" + esc(label) + "</button>"; }
  function chips(list, on, name) { return '<div class="hx-chips">' + list.map(function (l) { return chip(l, l === on, "data-" + name + '="' + esc(l) + '"'); }).join("") + "</div>"; }
  function press(c) { all(c.parentNode, ".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === c); }); }
  function segmented(label, items, on, name) { return '<div class="tabs--segmented" role="group" aria-label="' + esc(label) + '">' + items.map(function (i) { return '<button type="button" class="tab tab--sm' + (i[0] === on ? " tab--active" : "") + '" aria-pressed="' + (i[0] === on) + '" data-' + name + '="' + i[0] + '">' + i[1] + "</button>"; }).join("") + "</div>"; }
  function setSeg(b, name, v) { all(b, "[data-" + name + "]").forEach(function (x) { var on = x.getAttribute("data-" + name) === v; x.classList.toggle("tab--active", on); x.setAttribute("aria-pressed", on); }); }
  // DS Slider; fmt(value) is both the visible value and what a screen reader hears
  function slider(o, on) {
    var id = nid("sl"), s = el('<div class="slider"><div class="slider__head"><label class="slider__label" for="' + id + '">' + esc(o.label) + '</label><output class="slider__value"></output></div><div class="slider__control"><div class="slider__track"></div><div class="slider__fill"></div><input type="range" class="slider__input" id="' + id + '" min="' + o.min + '" max="' + o.max + '" step="1" value="' + o.value + '" /></div></div>'), i = q(s, "input");
    s.set = function (v, quiet) { i.value = v; v = +i.value; s.style.setProperty("--hi", (v - o.min) / (o.max - o.min)); q(s, "output").textContent = o.fmt(v); i.setAttribute("aria-valuetext", o.fmt(v)); if (!quiet) on(v); };
    i.addEventListener("input", function () { s.set(i.value); }); s.style.setProperty("--lo", 0); s.set(o.value, true); return s;
  }
  function block(o) {
    return el('<section class="card card--flush hx-block ' + (o.cls || "") + '" tabindex="-1" aria-label="' + esc(o.title) + '"><header class="card__header hx-block__head"><div class="hx-block__heading"><h3 class="card__title">' + esc(o.title) + "</h3>" + (o.desc ? '<p class="card__description">' + o.desc + "</p>" : "") + "</div>" + (o.aside || "") + '</header><div class="hx-block__body">' + o.body + "</div>" + (o.foot ? '<footer class="card__footer">' + o.foot + "</footer>" : "") + "</section>");
  }
  function toast(text, role) { window.showToast({ role: role || "success", text: text }); }
  function askFrom(text, key, arg) { if (MODE === "gallery") { toast("In the chat this asks: " + text, "info"); return; } closeLarge(); ask(text, key, arg); }
  function swap(from, to, next) { var turn = from.closest(".hx-turn"); from.replaceWith(to); to.classList.add("hx-in"); to.focus({ preventScroll: true }); if (turn && next) setNext(turn, next); return to; }

  // ================= sample world (Wed, Oct 14 2026) =================
  var S = { drop: false, transcript: false, sched: null, seat: {}, selected: [], sent: null };
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  var PEOPLE = [["Jordan Lee", "Psychology, AA", 2.9, "Transcript", 0], ["Priya Shah", "Business Administration, AS-T", 3.4, "Transcript", 1], ["Sam Ortiz", "Undeclared", 2.3, "", 12], ["Diego Alvarez", "Nursing, AS", 1.9, "Balance", 26], ["Hannah Nguyen", "Biology, AS-T", 3.6, "", 14], ["Omar Haddad", "Computer Science, AS", 2.6, "Balance", 22], ["Kofi Mensah", "Business, AA", 1.8, "Advising", 35], ["Zoe Bennett", "Art, AA", 3.1, "", 8], ["Isaac Mendes", "Kinesiology, AA-T", 2.2, "", 19], ["Mei Nakamura", "Mathematics, AS-T", 3.8, "", 13], ["Elena Ivanova", "English, AA", 3.2, "", 16]]
    .map(function (r) { return { name: r[0], program: r[1], gpa: r[2], hold: r[3], days: r[4], reg: false }; });
  (function () {
    var F = "Mia Chen,Liam Walsh,Aisha Karim,Noah Becker,Lucia Romero,Ethan Park,Fatima Noor,Owen Clarke,Grace Kim,Mateo Silva,Chloe Martin,Ravi Patel,Nina Petrova,Caleb Young,Sofia Marin,Tariq Aziz,Emma Lind,Hugo Laurent,Ivy Zhang,Marcus Reed,Leila Farah,Ben Foster,Yuki Tanaka,Rosa Delgado,Adam Novak,Tessa Boyd,Kwame Asante,Julia Weiss,Andre Costa,Hazel Quinn,Victor Lam".split(",");
    var P = ["Computer Science, AS", "Psychology, AA", "Biology, AS-T", "Business, AA", "Art, AA", "English, AA"];
    F.forEach(function (n, i) { PEOPLE.push({ name: n, program: P[i % 6], gpa: Math.round((2.6 + ((i * 37) % 14) / 10) * 10) / 10, hold: "", days: 1 + (i * 11) % 31, reg: true }); });
  })();
  var OPEN = PEOPLE.filter(function (s) { return !s.reg; });
  function person(n) { return PEOPLE.filter(function (s) { return s.name === n; })[0]; }
  function first(s) { return s.name.split(" ")[0]; }
  function ago(d) { return d === 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; }

  // ================= week grid: blocks glide to their new place =================
  function weekGrid(o) {
    var H = o.hour || 36, n = o.to - o.from, hours = "";
    for (var h = o.from; h < o.to; h++) hours += '<span style="top:' + (h - o.from) * H + 'px">' + (h % 12 || 12) + (h >= 12 ? " PM" : " AM") + "</span>";
    var g = el('<div class="hx-week"><div class="hx-week__days">' + DAYS.map(function (d) { return "<span>" + d + "</span>"; }).join("") + '</div><div class="hx-week__main" style="height:' + n * H + "px;--h:" + H + 'px"><div class="hx-week__hours">' + hours + '</div><div class="hx-week__track"><div class="hx-week__cells"></div><div class="hx-week__events"></div></div></div></div>');
    var layer = q(g, ".hx-week__events"), live = {};
    g.days = function (list) { all(g, ".hx-week__days span").forEach(function (s, i) { s.innerHTML = list[i]; }); };
    g.set = function (ev) {
      var seen = {};
      ev.forEach(function (e, i) {
        seen[e.id] = 1; var b = live[e.id], fresh = !b;
        if (fresh) { b = live[e.id] = el(o.pick ? '<button type="button" class="hx-ev"></button>' : '<div class="hx-ev"></div>'); if (o.pick) b.addEventListener("click", function () { all(layer, ".hx-ev").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); o.pick(b._e); }); layer.appendChild(b); }
        b._e = e; b.className = "hx-ev hx-hue--" + e.hue + (fresh ? " is-new" : "") + (e.star ? " is-star" : "") + (e.e - e.s < 60 ? " is-short" : ""); b.style.transitionDelay = i * 30 + "ms";
        b.style.left = e.d * 20 + "%"; b.style.top = (e.s / 60 - o.from) * H + "px"; b.style.height = (e.e - e.s) / 60 * H + "px";
        b.innerHTML = "<b>" + esc(e.t) + "</b>" + (e.e - e.s >= 60 ? "<span>" + clock(e.s) + "</span>" : "");
        b.setAttribute("aria-label", e.t + ", " + LONG[e.d] + " " + clock(e.s) + " to " + clock(e.e)); if (!o.pick) b.setAttribute("role", "img");
      });
      Object.keys(live).forEach(function (k) { if (!seen[k]) { var x = live[k]; delete live[k]; x.classList.add("is-gone"); setTimeout(function () { x.remove(); }, 300); } });
    };
    return g;
  }

  // ================= student: my week =================
  var HUE = { ENGL: "violet", MATH: "blue", HIST: "teal", BIOL: "green", you: "magenta" };
  function myWeek(w) {
    var e = [], C = [["ENGL 101", [0, 2], 540, 615, "Humanities Hall 214"], ["MATH 140", [0, 2], 780, 855, "Science Building 110"], ["HIST 110", [1, 3], 630, 705, "Liberal Arts 305"], ["BIOL 101", [1, 3], 840, 915, "Science Building 204"], ["BIOL 101L", [4], 540, 710, "Science Building 012"]];
    C.forEach(function (c) { c[1].forEach(function (d) { var mid = w && c[0] === "MATH 140" && d === 2; e.push({ id: c[0] + d, d: d, s: c[2], e: c[3], t: mid ? "MATH 140 midterm" : c[0], w: c[4], hue: HUE[c[0].slice(0, 4)], star: mid, note: mid ? "Covers chapters 1 to 6. It counts for 20% of your grade." : c[0] === "BIOL 101L" ? "Bring your lab notebook." : "" }); }); });
    if (!w) e.push({ id: "ava", d: 2, s: 630, e: 660, t: "Ava Robinson", w: "Student Services Building", hue: "magenta", note: "Ed Plan Review. Bring your question about MATH 140." });
    if (!w && S.seat.night) e.push({ id: "night", d: 3, s: 1080, e: 1170, t: "Transfer Night", w: "Student Union, Main Hall", hue: "magenta", note: "Check-in opens at 5:45 PM." });
    if (S.appt) { if (S.appt.w === w) e.push({ id: "appt", d: S.appt.d, s: S.appt.m, e: S.appt.m + 30, t: "Ava Robinson", w: S.appt.how, hue: "magenta", note: "Your meeting with Ava." }); }
    return e;
  }
  function weekBlock(w) {
    w = w || 0; var b = block({ title: "Your week", aside: segmented("Week", [["0", "This week"], ["1", "Next week"]], String(w), "w"), body: '<div data-grid></div><div class="hx-detail" aria-live="polite"></div>' });
    var g = weekGrid({ from: 9, to: S.seat.night ? 20 : 17, hour: S.seat.night ? 32 : 40, pick: detail }), box = q(b, ".hx-detail"); q(b, "[data-grid]").appendChild(g);
    function detail(e) { box.innerHTML = '<i class="hx-swatch hx-hue--' + e.hue + '"></i><div class="hx-text"><b>' + esc(e.t) + "</b><span>" + LONG[e.d] + ", " + clock(e.s) + " to " + clock(e.e) + ", " + esc(e.w) + "</span>" + (e.note ? "<span>" + esc(e.note) + "</span>" : "") + "</div>" + (e.star ? btnSm("secondary", "What do I need to score?", "data-g") : ""); }
    function draw() { var ev = myWeek(w); g.days(DAYS.map(function (d, i) { return d + " <b" + (!w && i === 2 ? ' class="is-today"' : "") + ">" + (12 + i + w * 7) + "</b>"; })); g.set(ev); detail(ev.filter(function (e) { return w ? e.star : S.seat.night ? e.id === "night" : e.id === "ava"; })[0]); }
    b.addEventListener("click", function (e) { var t = e.target.closest("[data-w]"); if (t) { w = +t.dataset.w; setSeg(b, "w", String(w)); draw(); } if (e.target.closest("[data-g]")) askFrom("What do I need on the midterm to keep a C?", "grade"); });
    draw(); return b;
  }

  // ================= student: the climb to graduation =================
  var TRAIL = [[0, .93], [.1, .84], [.2, .87], [.33, .68], [.43, .72], [.57, .5], [.66, .54], [.8, .3], [.87, .32], [.95, .13]];
  var BACK = [[0, .7], [.12, .55], [.24, .66], [.4, .36], [.52, .5], [.68, .22], [.82, .4], [1, .28]];
  function smooth(p) { var d = "M" + p[0].join(","); for (var i = 0; i < p.length - 1; i++) { var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(","); } return d; }
  function planTerms(per, summer, drop) {
    var left = drop ? [["MATH 140", 3], ["PSYC 210", 3], ["SOCI 101", 3], ["MUS 110", 4], ["PSYC 200", 3]] : [["PSYC 200", 3], ["PSYC 210", 3], ["SOCI 101", 3], ["MUS 110", 4]];
    var names = [["Spring 2027", "May 2027", 0], ["Summer 2027", "Aug 2027", 3], ["Fall 2027", "Dec 2027", 7], ["Spring 2028", "May 2028", 12], ["Summer 2028", "Aug 2028", 15], ["Fall 2028", "Dec 2028", 19], ["Spring 2029", "May 2029", 24]], out = [], done = {};
    for (var i = 0; left.length && i < names.length; i++) {
      var su = names[i][0].indexOf("Summer") === 0; if (su && !summer) continue;
      var cap = su ? Math.min(2, per) : per, got = left.filter(function (c) { return c[0] !== "PSYC 200" || !drop || done["MATH 140"]; }).slice(0, cap);
      left = left.filter(function (c) { return got.indexOf(c) < 0; }); got.forEach(function (c) { done[c[0]] = 1; });
      out.push({ term: names[i][0], end: names[i][1], late: names[i][2], classes: got, units: got.reduce(function (a, c) { return a + c[1]; }, 0) });
    }
    return out;
  }
  function climbBlock(a) {
    a = a || {}; var st = { per: a.per || 4, summer: !!a.summer, drop: a.drop === undefined ? S.drop : a.drop };
    var b = block({ title: "Your climb to graduation", desc: "Psychology, AA. Move the slider and the route changes.", body: '<div class="hx-climb"><svg role="img"></svg><div class="hx-climb__read"><span>You finish in</span><strong data-end></strong><span data-late></span></div></div><div class="hx-controls"><div data-s></div><div class="hx-chips">' + chip("Take summer classes", st.summer, "data-su") + chip("Drop MATH 140", st.drop, "data-dr") + '</div></div><ol class="hx-terms"></ol>', foot: btn("primary", "Build my spring schedule", "data-go") });
    var svg = q(b, "svg"), W = 0, H = 250, path = null, len = 0, pos = 0;
    q(b, "[data-s]").appendChild(slider({ label: "Classes per term", min: 1, max: 5, value: st.per, fmt: function (v) { return plural(v, "class", "classes"); } }, function (v) { st.per = v; route2(); }));
    function pts(list, l, r) { return list.map(function (p) { return [l + p[0] * (W - l - r), p[1] * H]; }); }
    // the trail is a real curve: find the point that is u of 60 units along it
    function at(u) { return path.getPointAtLength(len * clamp(u / 60, 0, 1)); }
    function draw() {
      var tr = smooth(pts(TRAIL, 16, 24)), bk = smooth(pts(BACK, 0, 0));
      svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("height", H);
      svg.innerHTML = '<path class="hx-ridge hx-ridge--back" d="' + bk + "L" + W + "," + H + "L0," + H + 'Z"/><path class="hx-ridge" d="' + tr + "L" + W + "," + H * .2 + "L" + W + "," + H + "L0," + H + "L0," + H * .94 + 'Z"/><path class="hx-trail hx-trail--ahead" d="' + tr + '"/><path class="hx-trail hx-trail--now" d="' + tr + '"/><path class="hx-trail hx-trail--done" d="' + tr + '"/><g data-camps></g><g class="hx-flag"><path class="hx-flag__pole" d="M0,0V-26"/><path class="hx-flag__cloth" d="M0,-26L18,-20L0,-13Z"/></g><g class="hx-you"><circle class="hx-you__halo" r="14"/><circle class="hx-you__dot" r="7"/></g>';
      path = q(svg, ".hx-trail--done"); len = path.getTotalLength(); var f = at(60); q(svg, ".hx-flag").setAttribute("transform", "translate(" + f.x + "," + f.y + ")");
      place(pos || 0); route2(true);
    }
    function place(p) { pos = p; var u = 34 * p, now = 34 + (st.drop ? 10 : 13) * p, y = at(u); q(svg, ".hx-trail--done").style.strokeDasharray = len * u / 60 + " " + len; q(svg, ".hx-trail--now").style.strokeDasharray = len * (p ? now : 0) / 60 + " " + len; q(svg, ".hx-you").setAttribute("transform", "translate(" + y.x + "," + y.y + ")"); }
    function route2(quiet) {
      var t = planTerms(st.per, st.summer, st.drop), u = st.drop ? 44 : 47, last = t[t.length - 1], camps = "";
      t.forEach(function (x, i) { u += x.units; if (i < t.length - 1) { var c = at(u); camps += '<g class="hx-camp" style="animation-delay:' + i * 80 + 'ms"><circle cx="' + c.x + '" cy="' + c.y + '" r="10"/><text x="' + c.x + '" y="' + (c.y + 4) + '">' + (i + 1) + "</text></g>"; } });
      q(svg, "[data-camps]").innerHTML = camps; place(pos);
      q(b, "[data-end]").textContent = last.end; q(b, "[data-late]").innerHTML = last.late ? badge("warning", plural(last.late, "month") + " later than now") : badge("success", "The earliest you can");
      q(b, ".hx-terms").innerHTML = t.map(function (x, i) { return '<li style="animation-delay:' + i * 60 + 'ms"><b>' + x.term + "</b><span>" + x.classes.map(function (c) { return c[0]; }).join(", ") + "</span><small>" + x.units + " units</small></li>"; }).join("");
      svg.setAttribute("aria-label", "34 of 60 units done, " + (st.drop ? 10 : 13) + " in progress. " + plural(t.length, "more term") + ", finishing " + last.end + ".");
    }
    b.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (c) { var k = c.hasAttribute("data-su") ? "summer" : "drop"; st[k] = !st[k]; c.setAttribute("aria-pressed", st[k]); route2(); } if (e.target.closest("[data-go]")) askFrom("Build my spring schedule", "sched"); });
    onWidth(q(b, ".hx-climb"), function (w) { var start = !W; W = w; H = w < 480 ? 220 : 260; draw(); if (start) tween(1400, place); });
    return b;
  }

  // ================= student: a schedule that rebuilds itself =================
  var SECTIONS = {
    "PSYC 210": { hue: "violet", s: [[[1, 3], 570, 645], [[0, 2], 690, 765], [null]] }, "PSYC 200": { hue: "blue", s: [[[0, 2], 630, 705], [[1, 3], 780, 855], [[0, 2], 870, 945]] },
    "SOCI 101": { hue: "teal", s: [[[1, 3], 660, 735], [[0, 2], 780, 855], [[4], 600, 765]] }, "MUS 110": { hue: "magenta", s: [[[4], 540, 750], [[0, 2], 960, 1060], [[1, 3], 960, 1060]] }
  };
  function meets(c, i) { var s = SECTIONS[c].s[i]; return s[0] ? s[0].map(function (d) { return { id: c + s[0].indexOf(d), d: d, s: s[1], e: s[2], t: c, hue: SECTIONS[c].hue }; }) : []; }
  function hit(a, b) { return a.d === b.d && a.s < b.e && b.s < a.e; }
  function solve(o) {
    var names = Object.keys(SECTIONS), out = [];
    function ok(m) { return !(o.fri && m.d === 4) && !(o.late && m.s < 600) && !(o.work && (m.d === 1 || m.d === 3) && m.e > 840) && !Object.keys(o.busy).some(function (k) { var p = k.split("-"); return hit(m, { d: +p[0], s: p[1] * 60, e: p[1] * 60 + 60 }); }); }
    (function go(i, ev, pick) {
      if (i === names.length) { var ds = {}, gap = 0; ev.forEach(function (e) { (ds[e.d] = ds[e.d] || []).push(e); }); Object.keys(ds).forEach(function (d) { var x = ds[d].sort(function (a, b) { return a.s - b.s; }); gap += x[x.length - 1].e - x[0].s; }); out.push({ ev: ev, pick: pick, days: Object.keys(ds).length, score: Object.keys(ds).length * 1000 + gap }); return; }
      SECTIONS[names[i]].s.forEach(function (_, k) { var m = meets(names[i], k); if (m.every(function (x) { return ok(x) && !ev.some(function (y) { return hit(x, y); }); })) go(i + 1, ev.concat(m), pick.concat(k)); });
    })(0, [], []);
    return out.sort(function (a, b) { return a.score - b.score; });
  }
  var WISH = { fri: "No Fridays", late: "Nothing before 10", work: "I work Tue and Thu after 2" };
  function schedBlock(a) {
    var o = S.sched = S.sched || { fri: false, late: false, work: false, busy: {} }; Object.keys(a || {}).forEach(function (k) { if (k in WISH) o[k] = a[k]; });
    var at = 0, list = [], b = block({ title: "Spring 2027, four classes", desc: "Tap any hour you can’t do. The schedule rearranges around it.", body: '<div class="hx-chips">' + Object.keys(WISH).map(function (k) { return chip(WISH[k], o[k], 'data-k="' + k + '"'); }).join("") + '</div><div class="hx-pager"><p aria-live="polite"></p><div>' + iconBtn("chevron_left", "Previous schedule", 'data-p="-1"') + iconBtn("chevron_right", "Next schedule", 'data-p="1"') + '</div></div><div data-grid></div><p class="hx-note"></p>', foot: btn("primary", "Put these in my cart", "data-go") });
    var g = weekGrid({ from: 9, to: 18, hour: 36 }), cells = q(g, ".hx-week__cells"), paint = null; q(b, "[data-grid]").appendChild(g);
    var html = ""; for (var h = 9; h < 18; h++) for (var d = 0; d < 5; d++) html += '<button type="button" tabindex="' + (h === 9 && !d ? 0 : -1) + '" data-c="' + d + "-" + h + '"></button>'; cells.innerHTML = html;
    function blocked(k) { var p = k.split("-"); return o.busy[k] || (o.fri && p[0] === "4") || (o.late && p[1] === "9") || (o.work && (p[0] === "1" || p[0] === "3") && +p[1] >= 14); }
    function draw() {
      list = solve(o); at = Math.min(at, Math.max(0, list.length - 1)); var c = list[at], p = q(b, ".hx-pager p");
      all(cells, "[data-c]").forEach(function (x) { var k = x.dataset.c.split("-"), on = !!blocked(x.dataset.c); x.classList.toggle("is-busy", on); x.setAttribute("aria-pressed", on); x.setAttribute("aria-label", LONG[k[0]] + " " + clock(k[1] * 60) + (on ? ", can’t do" : ", free")); });
      g.classList.toggle("is-stuck", !c); all(b, "[data-p]").forEach(function (x) { x.disabled = list.length < 2; }); q(b, "[data-go]").disabled = !c;
      if (c) { p.innerHTML = "<b>Schedule " + (at + 1) + " of " + list.length + "</b> " + plural(c.days, "day") + " on campus"; g.set(c.ev); q(b, ".hx-note").textContent = c.pick[0] === 2 ? "PSYC 210 is online, with no set times." : ""; }
      else { var fix = Object.keys(WISH).filter(function (k) { if (!o[k]) return false; var t = Object.assign({}, o); t[k] = false; return solve(t).length; })[0]; p.innerHTML = "<b>Nothing fits these times.</b> " + (fix ? "It works without “" + WISH[fix] + "”." : "Free up an hour you blocked."); q(b, ".hx-note").innerHTML = fix ? "" : btnSm("secondary", "Clear blocked hours", "data-clear"); }
    }
    function mark(k, on) { if (on) o.busy[k] = 1; else delete o.busy[k]; at = 0; draw(); }
    cells.addEventListener("pointerdown", function (e) { var c = e.target.closest("[data-c]"); if (c && e.pointerType === "mouse") { paint = !o.busy[c.dataset.c]; mark(c.dataset.c, paint); } });
    cells.addEventListener("pointerover", function (e) { var c = e.target.closest("[data-c]"); if (c && paint !== null && e.buttons && e.pointerType === "mouse") mark(c.dataset.c, paint); });
    window.addEventListener("pointerup", function () { setTimeout(function () { paint = null; }, 0); });
    cells.addEventListener("click", function (e) { var c = e.target.closest("[data-c]"); if (c && paint === null) mark(c.dataset.c, !o.busy[c.dataset.c]); });
    cells.addEventListener("keydown", function (e) { var m = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 5, ArrowUp: -5 }[e.key]; if (!m) return; e.preventDefault(); var x = all(cells, "button"), t = x[x.indexOf(e.target) + m]; if (t) { e.target.tabIndex = -1; t.tabIndex = 0; t.focus(); } });
    b.addEventListener("click", function (e) {
      var k = e.target.closest("[data-k]"), p = e.target.closest("[data-p]");
      if (k) { o[k.dataset.k] = !o[k.dataset.k]; k.setAttribute("aria-pressed", o[k.dataset.k]); at = 0; draw(); }
      if (p) { at = (at + +p.dataset.p + list.length) % list.length; draw(); }
      if (e.target.closest("[data-clear]")) { o.busy = {}; draw(); }
      if (e.target.closest("[data-go]")) { var c = list[at]; swap(b, passBlock({ kind: "Spring cart", title: "4 classes, 13 units", rows: [["Days", c.days + " on campus"], ["Classes", Object.keys(SECTIONS).join(", ")]], stub: ["May 2027", "graduation"], note: S.transcript ? "You can enroll once Admissions clears your transcript." : "One thing left before you can enroll: a transcript hold.", undo: ["Take them out", function () { return schedBlock(); }] }), S.transcript ? ["Show my week"] : ["What’s blocking my registration?", "Show my week"]); }
    });
    draw(); return b;
  }

  // ================= student: what score do I need =================
  function gradeBlock() {
    var st = { m: 75, f: 75 }, BANDS = [["D", 60, 70], ["C", 70, 80], ["B", 80, 90], ["A", 90, 100]];
    var b = block({ title: "MATH 140, what you need for a C", desc: "Your work so far averages 66% and counts for 45% of the grade.", body: '<div class="hx-grade"><div class="hx-dial"><svg viewBox="0 0 240 136" role="img"></svg><div class="hx-dial__read"><strong data-l></strong><span data-n></span></div></div><div class="hx-controls" data-s></div></div><p class="hx-verdict" aria-live="polite"></p>', foot: btn("secondary", "What if I drop it?", "data-d") + btn("primary", "Talk to Ava", "data-a") });
    function ang(v) { return Math.PI * (1 - (clamp(v, 50, 100) - 50) / 50); }
    function pt(v, r) { var a = ang(v); return (120 + r * Math.cos(a)).toFixed(1) + "," + (120 - r * Math.sin(a)).toFixed(1); }
    function arc(x, y) { return "M" + pt(x, 100) + "A100,100 0 0 1 " + pt(y, 100); }
    var svg = q(b, "svg"); svg.innerHTML = '<path class="hx-band hx-band--F" d="' + arc(50, 59.4) + '"/>' + BANDS.map(function (x) { return '<path class="hx-band hx-band--' + x[0] + '" d="' + arc(x[1], x[2] - (x[2] < 100 ? .6 : 0)) + '"/>'; }).join("") + '<g class="hx-needle"><path d="M120,120L112,44L120,30L128,44Z"/></g>';
    [["m", "Midterm on October 21, 20%"], ["f", "Final exam, 35%"]].forEach(function (x) { q(b, "[data-s]").appendChild(slider({ label: x[1], min: 40, max: 100, value: st[x[0]], fmt: function (v) { return v + "%"; } }, function (v) { st[x[0]] = v; draw(); })); });
    function draw() {
      var g = .45 * 66 + .2 * st.m + .35 * st.f, L = g < 60 ? "F" : BANDS.filter(function (x) { return g >= x[1]; }).pop()[0], need = Math.ceil((70 - .45 * 66 - .2 * st.m) / .35);
      q(svg, ".hx-needle").style.transform = "rotate(" + (90 - ang(g) * 180 / Math.PI) + "deg)"; all(svg, ".hx-band").forEach(function (x) { x.classList.toggle("is-on", x.classList.contains("hx-band--" + L)); });
      q(b, "[data-l]").textContent = L; countTo(q(b, "[data-n]"), g, function (v) { return v.toFixed(1) + "%"; }); svg.setAttribute("aria-label", "Course grade " + L + ", " + g.toFixed(1) + " percent");
      q(b, ".hx-verdict").innerHTML = (g >= 70 ? ic("check_circle", "hx-i is-ok") : ic("warning", "hx-i is-wait")) + "<span>" + (need > 100 ? "With " + st.m + "% on the midterm, a C is out of reach." : "With " + st.m + "% on the midterm, you need " + need + "% on the final. PSYC 200 needs that C.") + "</span>";
    }
    b.addEventListener("click", function (e) { if (e.target.closest("[data-d]")) askFrom("What happens if I drop MATH 140?", "drop"); if (e.target.closest("[data-a]")) askFrom("Book time with my advisor", "book"); });
    draw(); return b;
  }

  // ================= both: one decision, a row of dominoes =================
  function dominoBlock() {
    var me = ROLE() === "student", F = [["Units this term", "13", "10", "Below the 12 for full time"], ["Financial aid", "Full", "Reduced", "Aid is set by full-time status"], ["PSYC 200", "Spring", "Fall 2027", "It needs MATH 140 first"], ["Graduation", "May 2027", "Dec 2027", "7 months later"]], on = false, timers = [];
    var b = block({ title: "If " + (me ? "you drop" : "Jordan drops") + " MATH 140", desc: "Push the first domino and see what it touches.", aside: segmented("MATH 140", [["keep", "Keep it"], ["drop", "Drop it"]], "keep", "v"), body: '<div class="hx-dom"><div class="hx-dom__row"><button type="button" class="hx-dom__push" data-v="drop" aria-label="Drop MATH 140"><span>MATH 140</span></button>' + F.map(function () { return "<i></i>"; }).join("") + '</div><ul class="hx-dom__facts">' + F.map(function (f) { return "<li><span>" + f[0] + "</span><b>" + f[1] + "</b><small></small></li>"; }).join("") + "</ul></div>", foot: me ? btn("secondary", "What score do I need?", "data-g") + btn("primary", "Ask Ava before I decide", "data-m") : btn("primary", "Reply to Jordan", "data-m") });
    function set(v) {
      on = v; timers.forEach(clearTimeout); timers = []; setSeg(b, "v", v ? "drop" : "keep"); q(b, ".hx-dom__push").classList.toggle("is-down", v); q(b, ".hx-dom__push").setAttribute("aria-pressed", v);
      all(b, ".hx-dom__row i").forEach(function (d, i) { timers.push(setTimeout(function () { d.classList.toggle("is-down", v); var li = all(b, ".hx-dom__facts li")[i]; li.classList.toggle("is-hit", v); q(li, "b").textContent = F[i][v ? 2 : 1]; q(li, "small").textContent = v ? F[i][3] : ""; }, calm() ? 0 : v ? 180 + i * 200 : (3 - i) * 90)); });
    }
    b.addEventListener("click", function (e) { var t = e.target.closest("[data-v]"); if (t) set(t.classList.contains("hx-dom__push") ? !on : t.dataset.v === "drop"); if (e.target.closest("[data-g]")) askFrom("What do I need on the midterm to keep a C?", "grade"); if (e.target.closest("[data-m]")) askFrom(me ? "Message Ava about MATH 140" : "Reply to Jordan", "letter", me ? "ava" : "jordan"); });
    later2(b, 900, function () { if (!on) set(true); }); return b;
  }
  function later2(node, ms, fn) { setTimeout(function () { if (node.isConnected) fn(); }, ms); }

  // ================= student: events on the campus map =================
  // building: x, y, width, depth, height, name, door route to the crossing at (3.9, 4.4)
  var B = { sci: [.9, .8, 2.4, 2.1, 46, "Science Building", [[2.1, 3], [2.1, 4.4]]], lib: [5, .8, 1.9, 1.9, 34, "Liberal Arts", [[5.9, 2.8], [5.9, 4.4]]], hum: [7.7, .9, 1.7, 2, 52, "Humanities Hall", [[8.5, 3], [8.5, 4.4]]], car: [.8, 5.6, 2, 2, 40, "Career Center", [[1.8, 7.7], [1.8, 9], [3.9, 9]]], uni: [5.2, 5.8, 2.3, 2.3, 38, "Student Union", [[6.3, 8.2], [6.3, 9], [3.9, 9]]], ser: [8.1, 5.9, 1.5, 1.8, 28, "Student Services", [[8.8, 7.8], [8.8, 9], [3.9, 9]]] };
  var EVENTS = [
    { id: "night", name: "Transfer Application Night", when: "Tomorrow, 6:00 PM", full: "Thu, Oct 15, 6:00 PM", to: "uni", from: "sci", min: 6, place: "Student Union, Main Hall", seats: 29, why: "You’re free. BIOL 101 ends at 3:15 PM.", fit: ["success", "You’re free"] },
    { id: "time", name: "Time Management Essentials", when: "Tue, Oct 20, 12:00 PM", full: "Tue, Oct 20, 12:00 PM", to: "uni", from: "lib", min: 5, place: "Student Union, Room 3", seats: 4, why: "HIST 110 ends at 11:45 AM, so you’ll make it.", fit: ["success", "Fits after HIST 110"] },
    { id: "prep", name: "Interview Prep", when: "Wed, Oct 28, 1:00 PM", full: "Wed, Oct 28, 1:00 PM", to: "car", from: "hum", min: 8, place: "Career Center, Library 2nd floor", seats: 9, why: "It’s at the same time as MATH 140.", fit: ["warning", "Overlaps MATH 140"] }
  ];
  function iso(x, y, z) { return [360 + (x - y) * 33, 44 + (x + y) * 16.5 - (z || 0)]; }
  function poly(cls, p) { return '<polygon class="' + cls + '" points="' + p.map(function (a) { return iso(a[0], a[1], a[2]).map(function (v) { return v.toFixed(1); }).join(","); }).join(" ") + '"/>'; }
  function mapBlock(id) {
    var cur = EVENTS.filter(function (e) { return e.id === id; })[0] || EVENTS[0], stop = null, n = nid("ev");
    var land = poly("hx-land", [[0, 0], [10, 0], [10, 10], [0, 10]]) + poly("hx-road", [[0, 4.1], [10, 4.1], [10, 4.7], [0, 4.7]]) + poly("hx-road", [[3.6, 0], [4.2, 0], [4.2, 10], [3.6, 10]]) + poly("hx-road", [[1.4, 8.7], [9.4, 8.7], [9.4, 9.3], [1.4, 9.3]]) +
      [[.5, 3.6], [3, 3.5], [4.8, 3.5], [7.2, 3.6], [9.4, 3.5], [.5, 5], [3.1, 5.2], [4.7, 5.1], [7.7, 5.1], [9.5, 5.1], [3.1, 8.2], [7.9, 8.3], [.6, 8.3], [4.6, 9.6], [8, 9.7]].map(function (t) { var p = iso(t[0], t[1]); return '<g class="hx-tree"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="3"/><circle cx="' + p[0] + '" cy="' + (p[1] - 11) + '" r="8"/></g>'; }).join("");
    var blds = Object.keys(B).map(function (k) { var v = B[k], x = v[0], y = v[1], X = x + v[2], Y = y + v[3], h = v[4]; return '<g class="hx-bld" data-b="' + k + '">' + poly("hx-bld__l", [[x, Y], [X, Y], [X, Y, h], [x, Y, h]]) + poly("hx-bld__r", [[X, Y], [X, y], [X, y, h], [X, Y, h]]) + poly("hx-bld__t", [[x, y, h], [X, y, h], [X, Y, h], [x, Y, h]]) + "</g>"; }).join("");
    var tags = Object.keys(B).map(function (k) { var v = B[k], p = iso(v[0] + v[2] / 2, v[1] + v[3] / 2, v[4]); return '<span class="hx-tag" data-t="' + k + '" style="left:' + p[0] / 7.2 + "%;top:" + p[1] / 3.88 + '%">' + v[5] + "</span>"; }).join("");
    var b = block({ title: "Events you can walk to", desc: "Pick one and see the way from the class before it.", body: '<div class="hx-map"><svg viewBox="0 0 720 388" role="img">' + land + blds + '<path class="hx-route" pathLength="1"/><circle class="hx-walker" r="7"/></svg>' + tags + '</div><div class="hx-tiles" role="radiogroup" aria-label="Event">' + EVENTS.map(function (e) { return '<label class="choice-tile"><input class="choice-tile__input" type="radio" name="' + n + '" value="' + e.id + '"' + (e === cur ? " checked" : "") + ' /><span class="choice-tile__box"><span class="choice-tile__text"><span class="choice-tile__label">' + e.name + '</span><span class="choice-tile__description">' + e.when + "</span></span></span></label>"; }).join("") + '</div><div class="hx-detail" aria-live="polite"></div>', foot: btn("primary", "Save my seat", "data-go") });
    var svg = q(b, "svg"), r = q(b, ".hx-route"), w = q(b, ".hx-walker");
    function route3() {
      var a = B[cur.from][6], z = B[cur.to][6], mid = [3.9, 4.4], low = [3.9, 9], p = a.slice();
      if (a[a.length - 1][1] === 4.4 && z[z.length - 1][1] === 9) p = p.concat([mid, low]); else p.push(mid);
      p = p.concat(z.slice().reverse()).filter(function (x, i, l) { return !i || x[0] !== l[i - 1][0] || x[1] !== l[i - 1][1]; });
      r.setAttribute("d", "M" + p.map(function (x) { return iso(x[0], x[1]).join(","); }).join("L")); var L = r.getTotalLength(); if (stop) stop();
      stop = tween(1100, function (t) { r.style.strokeDasharray = t + " 1"; var c = r.getPointAtLength(L * t); w.setAttribute("cx", c.x); w.setAttribute("cy", c.y); });
      all(b, "[data-b]").forEach(function (g) { g.classList.toggle("is-to", g.dataset.b === cur.to); g.classList.toggle("is-from", g.dataset.b === cur.from); }); all(b, "[data-t]").forEach(function (t) { t.classList.toggle("is-on", t.dataset.t === cur.to || t.dataset.t === cur.from); t.classList.toggle("is-to", t.dataset.t === cur.to); });
      q(b, ".hx-detail").innerHTML = ic("directions_walk", "hx-i") + '<div class="hx-text"><b>' + cur.min + " min walk from " + B[cur.from][5] + "</b><span>" + cur.why + "</span><span>" + cur.place + ", " + cur.seats + " seats left</span></div>" + badge(cur.fit[0], cur.fit[1]);
      svg.setAttribute("aria-label", "Campus map with the way from " + B[cur.from][5] + " to " + B[cur.to][5]); q(b, "[data-go] span").textContent = S.seat[cur.id] ? "Seat saved" : cur.id === "prep" ? "Save it anyway" : "Save my seat"; q(b, "[data-go]").disabled = !!S.seat[cur.id];
    }
    b.addEventListener("change", function (e) { cur = EVENTS.filter(function (x) { return x.id === e.target.value; })[0]; route3(); });
    q(b, "[data-go]").addEventListener("click", function () { S.seat[cur.id] = 1; swap(b, passBlock({ kind: "Event ticket", title: cur.name, rows: [["When", cur.full], ["Where", cur.place], ["Name", "Jordan Lee"]], stub: [String(cur.min) + " min", "walk from class"], note: "It’s in your week, and you’ll get a reminder the day before.", undo: ["Give up my seat", function () { delete S.seat[cur.id]; return mapBlock(cur.id); }] }), ["Show my week", "Build my spring schedule"]); });
    requestAnimationFrame(route3); return b;
  }
  // done: a ticket instead of a success message
  function passBlock(o) {
    var b = el('<section class="hx-pass" tabindex="-1" aria-label="' + esc(o.title) + '"><div class="hx-pass__paper"><div class="hx-pass__main"><span class="hx-pass__kind">' + ic("check_circle", "hx-i") + esc(o.kind) + "</span><h3>" + esc(o.title) + "</h3><dl>" + o.rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + '</dl></div><div class="hx-pass__stub"><strong>' + esc(o.stub[0]) + "</strong><span>" + esc(o.stub[1]) + '</span></div></div><div class="hx-pass__foot"><span>' + esc(o.note) + "</span>" + (o.undo ? btnSm("ghost", o.undo[0], "data-undo") : "") + "</div></section>");
    if (o.undo) q(b, "[data-undo]").addEventListener("click", function () { swap(b, o.undo[1]()); toast("Undone", "info"); }); return b;
  }

  // ================= student: a time that works for both =================
  var FREE = [["Thu", 15, 0, 3, [540, 720, 930]], ["Fri", 16, 0, 4, [780, 870]], ["Mon", 19, 1, 0, [630, 870, 930]], ["Tue", 20, 1, 1, [540, 750]], ["Wed", 21, 1, 2, [630, 900]]];
  function ribbon(items, from, to) { return items.map(function (i) { return '<i class="hx-seg ' + (i[3] || "") + '" style="left:' + (i[0] - from) / (to - from) * 100 + "%;width:" + (i[1] - i[0]) / (to - from) * 100 + '%"' + (i[2] ? ' title="' + esc(i[2]) + '"' : "") + ">" + (i[2] ? "<span>" + esc(i[2]) + "</span>" : "") + "</i>"; }).join(""); }
  function hoursAxis() { return '<div class="hx-axis" aria-hidden="true">' + [9, 11, 13, 15, 17].map(function (h) { return '<span style="left:' + (h - 9) / 8 * 100 + '%">' + (h % 12 || 12) + (h >= 12 ? " PM" : " AM") + "</span>"; }).join("") + "</div>"; }
  function overlapBlock() {
    var st = { i: 0, m: null, how: "In person" };
    var b = block({ title: "When you and Ava are both free", desc: "30 minutes. The bright gaps work for both of you.", body: '<div class="hx-chips" data-days>' + FREE.map(function (d, i) { return chip(d[0] + " " + d[1], !i, 'data-i="' + i + '"'); }).join("") + '</div><div class="hx-two"><div class="hx-two__who">' + avatar("Jordan Lee") + "<span>You</span></div><div class=\"hx-two__line\" data-a></div><div class=\"hx-two__who\">" + avatar("Ava Robinson") + '<span>Ava</span></div><div class="hx-two__line" data-b></div><div class="hx-two__gaps"><div data-g></div></div>' + hoursAxis() + '</div><div class="hx-group"><h4>Pick a time</h4><div class="hx-chips" data-times></div></div><div class="hx-group"><h4>How</h4>' + chips(["In person", "Phone", "Video"], st.how, "how") + "</div>", foot: btn("primary", "Pick a time", "data-go disabled") });
    var go = q(b, "[data-go]");
    function draw() {
      var d = FREE[st.i], mine = myWeek(d[2]).filter(function (e) { return e.d === d[3] && e.s < 1020; }).map(function (e) { return [e.s, e.e, e.t, "is-class"]; }), ava = [], c = 540;
      d[4].concat([1020]).forEach(function (m) { if (m > c) ava.push([c, m, "", "is-busy"]); c = m + 30; });
      q(b, "[data-a]").innerHTML = ribbon(mine, 540, 1020); q(b, "[data-b]").innerHTML = ribbon(ava, 540, 1020);
      q(b, "[data-g]").innerHTML = d[4].map(function (m) { return '<button type="button" tabindex="-1" aria-hidden="true" data-m="' + m + '" class="hx-gap' + (st.m === m ? " is-on" : "") + '" style="left:' + (m - 540) / 4.8 + '%;width:6.25%"></button>'; }).join("");
      q(b, "[data-times]").innerHTML = d[4].map(function (m) { return chip(clock(m), st.m === m, 'data-m="' + m + '"'); }).join("");
      go.disabled = st.m === null; q(go, "span").textContent = st.m === null ? "Pick a time" : "Book " + d[0] + ", Oct " + d[1] + ", " + clock(st.m);
    }
    b.addEventListener("click", function (e) {
      var i = e.target.closest("[data-i]"), m = e.target.closest("[data-m]"), h = e.target.closest("[data-how]");
      if (i) { st.i = +i.dataset.i; st.m = null; press(i); draw(); } if (m) { var foc = m.classList.contains("chip"); st.m = +m.dataset.m; draw(); if (foc) q(b, '.chip[data-m="' + st.m + '"]').focus(); } if (h) { st.how = h.dataset.how; press(h); }
    });
    go.addEventListener("click", function () { var d = FREE[st.i]; S.appt = { w: d[2], d: d[3], m: st.m, how: st.how }; swap(b, passBlock({ kind: "Appointment", title: "You and Ava Robinson", rows: [["When", d[0] + ", Oct " + d[1] + ", " + clock(st.m)], ["How", st.how]], stub: ["30 min", "Academic Advising"], note: "Ava has been told, and it’s in your week.", undo: ["Cancel it", function () { S.appt = null; return overlapBlock(); }] }), ["Message Ava about MATH 140", "Show my week"]); });
    draw(); return b;
  }

  // ================= student: gates on the way to registration =================
  function gatesBlock() {
    var G = [["Registration window", "Open since October 5"], ["Account balance", "$0.00 due"], ["Advising", "Met on September 28"], ["Transcript", ""]];
    var b = block({ title: "Your way to spring registration", body: '<div class="hx-gates"><div class="hx-gates__track"><i></i></div><ol>' + G.map(function (g) { return "<li><span class=\"hx-gate\">" + ic("check", "hx-i") + "</span><b>" + g[0] + "</b><small>" + g[1] + "</small></li>"; }).join("") + '</ol></div><div data-drop></div>' }), li = all(b, "li")[3], box = q(b, "[data-drop]");
    function draw() {
      q(b, ".hx-gates__track i").style.width = "0"; later(b, 60, function () { q(b, ".hx-gates__track i").style.width = S.transcript ? "100%" : "88%"; });
      li.className = S.transcript ? "is-wait" : "is-shut"; q(li, ".hx-gate").innerHTML = S.transcript ? ic("schedule", "hx-i") : ic("lock", "hx-i"); q(li, "small").textContent = S.transcript ? "In review, up to 2 working days" : "Admissions needs your final one";
      box.innerHTML = S.transcript ? "" : '<button type="button" class="hx-drop">' + ic("cloud_upload", "hx-i") + "<b>Add your final high school transcript</b><span>PDF or photo. Goes straight to Admissions & Records.</span></button>";
    }
    box.addEventListener("click", function (e) { var d = e.target.closest(".hx-drop"); if (!d || d.classList.contains("is-scan")) return; d.classList.add("is-scan"); d.innerHTML = '<span class="hx-sheet"><i></i><i></i><i></i><i></i></span><b>Reading transcript-2025.pdf</b><span>Checking the name, school and graduation date</span>'; setTimeout(function () { S.transcript = true; draw(); toast("Transcript sent to Admissions & Records"); var t = b.closest(".hx-turn"); if (t) setNext(t, ["Build my spring schedule", "How far am I from graduating?"]); }, calm() ? 200 : 1800); });
    draw(); return b;
  }

  // ================= advisor: 42 people you can move around =================
  var VIEWS = { reg: "Registration", hold: "Holds", need: "Who needs me" };
  function fieldBlock(view) {
    view = VIEWS[view] ? view : "reg"; var sel = {}, W = 0, D = 32, groups = [], drag = null, skip = false;
    var b = block({ title: "Your 42 advisees", desc: "Each circle is a student. Tap people or a group name to select them.", cls: "hx-fieldblock", body: '<div class="hx-chips" data-views>' + Object.keys(VIEWS).map(function (k) { return chip(VIEWS[k], k === view, 'data-view="' + k + '"'); }).join("") + '</div><div class="hx-field"><div class="hx-zone" hidden></div><span class="hx-field__y" hidden>GPA</span><span class="hx-field__x" hidden>Days since you last talked</span>' + PEOPLE.map(function (s, i) { return '<button type="button" class="hx-pt hx-pt--' + (s.reg ? "ok" : s.hold ? "hold" : "open") + '" data-n="' + i + '" aria-pressed="false" aria-label="' + esc(s.name + (s.reg ? ", registered" : s.hold ? ", " + s.hold.toLowerCase() + " hold" : ", not registered") + ", GPA " + s.gpa.toFixed(1)) + '">' + initials(s.name) + "</button>"; }).join("") + '<div data-labels></div><div class="hx-lasso" hidden></div></div><ul class="hx-legend"><li><i class="hx-pt--ok"></i>Registered</li><li><i class="hx-pt--open"></i>Can register, hasn’t yet</li><li><i class="hx-pt--hold"></i>Blocked by a hold</li></ul><div class="hx-detail" aria-live="polite"></div>', foot: btn("secondary", "Clear", "data-clear disabled") + btn("primary", "Select students to message", "data-msg disabled") });
    var f = q(b, ".hx-field"), pts = all(b, ".hx-pt[data-n]"), zone = q(b, ".hx-zone"), lasso = q(b, ".hx-lasso"), where = [];
    function detail(s) { q(b, ".hx-detail").innerHTML = avatar(s.name) + '<div class="hx-text"><b>' + s.name + "</b><span>" + s.program + ", GPA " + s.gpa.toFixed(1) + ", last talked " + ago(s.days) + "</span></div>" + (s.reg ? badge("primary", "Registered") : s.hold ? badge("danger", s.hold + " hold") : badge("warning", "Not registered")); }
    function put(i, x, y) { where[i] = [x, y]; pts[i].style.transform = "translate(" + (x - D / 2).toFixed(1) + "px," + (y - D / 2).toFixed(1) + "px)"; pts[i].style.transitionDelay = (i % 14) * 18 + "ms"; }
    function layout() {
      D = W < 520 ? 28 : 32; f.style.setProperty("--d", D + "px"); var H = 0, need = view === "need"; groups = [];
      zone.hidden = !need; q(f, ".hx-field__x").hidden = q(f, ".hx-field__y").hidden = !need;
      if (need) {
        H = 340; var P = { l: 32, r: 24, t: 24, b: 44 }, x = function (d) { return P.l + d / 38 * (W - P.l - P.r); }, y = function (g) { return P.t + (4 - g) / 2.4 * (H - P.t - P.b); };
        var p = PEOPLE.map(function (s) { return [x(s.days), y(s.gpa)]; });
        for (var it = 0; it < 60; it++) for (var i = 0; i < p.length; i++) for (var j = i + 1; j < p.length; j++) { var dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], r = Math.sqrt(dx * dx + dy * dy) || 1, o = (D + 2 - r) / 2; if (o > 0) { dx = dx / r || 1; dy /= r; p[i][0] -= dx * o; p[i][1] -= dy * o; p[j][0] += dx * o; p[j][1] += dy * o; } }
        p.forEach(function (v, i) { put(i, clamp(v[0], P.l + D / 2 - 8, W - D / 2), clamp(v[1], D / 2, H - P.b + 8)); });
        var zx = x(15.5), zy = y(2.45); zone.style.cssText = "left:" + zx + "px;top:" + zy + "px;right:0;height:" + (H - P.b + 20 - zy) + "px";
        groups.push({ name: "Low GPA, long silence", who: PEOPLE.filter(function (s) { return s.gpa < 2.5 && s.days > 14; }), x: (zx + W) / 2, y: H - P.b + 6 });
      } else {
        var G = view === "reg" ? [["Registered", function (s) { return s.reg; }], ["Not registered", function (s) { return !s.reg; }]] : [["No hold", function (s) { return !s.hold; }], ["Transcript", function (s) { return s.hold === "Transcript"; }], ["Balance", function (s) { return s.hold === "Balance"; }], ["Advising", function (s) { return s.hold === "Advising"; }]];
        var step = D * .57, row = [], rows = [row], used = 0;
        G.forEach(function (g) { var who = PEOPLE.filter(g[1]), r = step * Math.sqrt(who.length + 0.5) + D / 2, w = Math.max(2 * r, 104); if (used + w > W && row.length) { row = []; rows.push(row); used = 0; } used += w; row.push({ name: g[0], who: who, r: r, w: w }); });
        rows.forEach(function (rw) { var tot = rw.reduce(function (a, g) { return a + g.w; }, 0), gap = (W - tot) / (rw.length + 1), cx = gap, R = Math.max.apply(null, rw.map(function (g) { return g.r; })); rw.forEach(function (g) { var ox = cx + g.w / 2, oy = H + 32 + R; g.x = ox; g.y = oy - g.r - 14; g.who.forEach(function (s, k) { var a = k * 2.39996, rr = step * Math.sqrt(k + 0.5); put(PEOPLE.indexOf(s), ox + rr * Math.cos(a), oy + rr * Math.sin(a)); }); cx += g.w + gap; groups.push(g); }); H += 2 * R + 48; });
      }
      f.style.height = H + "px"; q(b, "[data-labels]").innerHTML = groups.map(function (g, i) { return '<button type="button" class="hx-glabel" data-g="' + i + '" style="left:' + clamp(g.x, 60, W - 60) + "px;top:" + g.y + 'px">' + g.name + " <b>" + g.who.length + "</b></button>"; }).join("");
    }
    function picked() { return PEOPLE.filter(function (s) { return sel[s.name]; }); }
    function sync() { var p = picked(); pts.forEach(function (x, i) { x.setAttribute("aria-pressed", !!sel[PEOPLE[i].name]); }); f.classList.toggle("has-sel", !!p.length); q(b, "[data-msg]").disabled = q(b, "[data-clear]").disabled = !p.length; q(b, "[data-msg] span").textContent = p.length ? "Message " + (p.length === 1 ? first(p[0]) : plural(p.length, "student")) : "Select students to message"; if (MODE !== "gallery") setContext(p, b); }
    b.clearSelection = function () { sel = {}; sync(); };
    b.addEventListener("click", function (e) {
      if (skip) { skip = false; return; }
      var v = e.target.closest("[data-view]"), p = e.target.closest("[data-n]"), g = e.target.closest("[data-g]");
      if (v) { view = v.dataset.view; press(v); layout(); if (view === "need") detail(person("Kofi Mensah")); }
      if (p) { var s = PEOPLE[p.dataset.n]; sel[s.name] = !sel[s.name]; detail(s); sync(); }
      if (g) { var who = groups[g.dataset.g].who, on = !who.every(function (s) { return sel[s.name]; }); who.forEach(function (s) { sel[s.name] = on; }); sync(); }
      if (e.target.closest("[data-clear]")) b.clearSelection();
      if (e.target.closest("[data-msg]")) { var l = picked(); askFrom("Message " + (l.length === 1 ? l[0].name : "these " + l.length + " students"), "letter", l); }
    });
    f.addEventListener("pointerover", function (e) { var p = e.target.closest("[data-n]"); if (p && e.pointerType === "mouse" && !drag) detail(PEOPLE[p.dataset.n]); });
    // drag a box around people (mouse only; a finger scrolls the chat)
    f.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.target.closest("button")) return; var r = f.getBoundingClientRect(); drag = [e.clientX - r.left, e.clientY - r.top]; f.setPointerCapture(e.pointerId); });
    f.addEventListener("pointermove", function (e) { if (!drag) return; var r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, a = [Math.min(x, drag[0]), Math.min(y, drag[1]), Math.max(x, drag[0]), Math.max(y, drag[1])]; if (a[2] - a[0] + a[3] - a[1] < 8) return; lasso.hidden = false; lasso.style.cssText = "left:" + a[0] + "px;top:" + a[1] + "px;width:" + (a[2] - a[0]) + "px;height:" + (a[3] - a[1]) + "px"; sel = {}; where.forEach(function (p, i) { if (p[0] > a[0] && p[0] < a[2] && p[1] > a[1] && p[1] < a[3]) sel[PEOPLE[i].name] = true; }); sync(); });
    f.addEventListener("pointerup", function () { if (drag && !lasso.hidden) { skip = true; setTimeout(function () { skip = false; }, 0); } drag = null; lasso.hidden = true; });
    detail(view === "need" ? person("Kofi Mensah") : PEOPLE[0]);
    onWidth(f, function (w) { var start = !W; W = w; if (start && !calm()) { PEOPLE.forEach(function (s, i) { put(i, W / 2, 120); }); setTimeout(layout, 60); } else layout(); }); return b;
  }

  // ================= advisor: registration day by day =================
  function raceBlock() {
    var A = [5, 11, 16, 19, 22, 22, 23, 27, 29, 31], L = [4, 9, 14, 18, 22, 23, 24, 28, 31, 34], at = 9, timer = null;
    var b = block({ title: "Spring registration, day by day", desc: "42 advisees. Drag through the days since registration opened.", body: '<div class="hx-race"><div class="hx-race__big"><strong data-a></strong><span>registered</span></div><div class="hx-race__big"><strong data-l></strong><span>same day last year</span></div><div data-gap></div></div><div class="hx-seats" role="img">' + PEOPLE.map(function () { return "<i></i>"; }).join("") + '</div><ul class="hx-legend"><li><i class="is-in"></i>Registered</li><li><i class="is-was"></i>Had registered by this day last year</li></ul><div class="hx-race__time">' + btnSm("secondary", "Play", "data-play") + "<div data-s></div></div>", foot: btn("primary", "Show the 11 who haven’t", "data-w") });
    var s = slider({ label: "Day", min: 0, max: 9, value: 9, fmt: function (v) { return "October " + (5 + v); } }, function (v) { at = v; draw(); }); q(b, "[data-s]").appendChild(s);
    function draw() { countTo(q(b, "[data-a]"), A[at]); countTo(q(b, "[data-l]"), L[at]); var d = A[at] - L[at]; q(b, "[data-gap]").innerHTML = badge(d < 0 ? "warning" : "success", d < 0 ? plural(-d, "student") + " behind" : d ? plural(d, "student") + " ahead" : "Level"); all(b, ".hx-seats i").forEach(function (x, i) { x.className = i < A[at] ? "is-in" : i < L[at] ? "is-was" : ""; }); q(b, ".hx-seats").setAttribute("aria-label", A[at] + " of 42 registered by October " + (5 + at) + ", " + L[at] + " last year"); }
    function halt() { clearInterval(timer); timer = null; q(b, "[data-play] span").textContent = "Play"; }
    q(b, "[data-play]").addEventListener("click", function () { if (timer) return halt(); s.set(0); q(b, "[data-play] span").textContent = "Pause"; timer = setInterval(function () { if (!b.isConnected || at >= 9) return halt(); s.set(at + 1); }, 550); });
    q(b, ".slider__input").addEventListener("pointerdown", function () { if (timer) halt(); });
    q(b, "[data-w]").addEventListener("click", function () { askFrom("Who hasn’t registered for spring?", "field", "reg"); });
    draw(); return b;
  }

  // ================= advisor: today =================
  function dayBlock() {
    var R = [[630, "Jordan Lee", "Ed Plan Review, in person", "Wrote at 9:42 AM about dropping MATH 140."], [840, "Sam Ortiz", "Change of Major, phone", "Undeclared. Hasn’t registered for spring."], [930, "Mia Chen", "Career Counseling, video", "Registered, 3.5 GPA. Nothing urgent."]], cur = 0;
    var b = block({ title: "Wednesday, October 14", body: '<div class="hx-day"><div class="hx-day__line"><i class="hx-day__now" style="left:' + 50 / 4.8 + '%"><span>Now</span></i>' + R.map(function (r, i) { return '<button type="button" class="hx-day__pin" data-i="' + i + '" style="left:' + (r[0] - 540) / 4.8 + '%" aria-label="' + clock(r[0]) + ", " + r[1] + '">' + avatar(r[1]) + "<span>" + clock(r[0]) + "</span></button>"; }).join("") + "</div>" + hoursAxis() + '</div><div class="hx-detail" aria-live="polite"></div>', foot: btn("primary", "Prepare for Jordan", "data-go") });
    function draw() { var r = R[cur]; all(b, "[data-i]").forEach(function (x, i) { x.setAttribute("aria-pressed", i === cur); }); q(b, ".hx-detail").innerHTML = avatar(r[1]) + '<div class="hx-text"><b>' + r[1] + ", " + clock(r[0]) + "</b><span>" + r[2] + "</span><span>" + r[3] + "</span></div>"; q(b, "[data-go] span").textContent = cur ? "Message " + r[1].split(" ")[0] : "Prepare for Jordan"; }
    b.addEventListener("click", function (e) { var i = e.target.closest("[data-i]"); if (i) { cur = +i.dataset.i; draw(); } if (e.target.closest("[data-go]")) { if (cur) askFrom("Message " + R[cur][1], "letter", [person(R[cur][1])]); else askFrom("What happens if Jordan drops MATH 140?", "drop"); } });
    draw(); return b;
  }

  // ================= both: a letter, or a pile of them =================
  var TEXT = {
    ava: { Friendly: "Hi Ava,\n\nI’m thinking about dropping MATH 140. It would leave me with 10 units and push graduation to December. Can we look at other options at 10:30?\n\nThanks,\nJordan", Short: "Hi Ava, I might drop MATH 140. Can we talk about it at 10:30?\n\nJordan", Formal: "Dear Ava,\n\nI am considering withdrawing from MATH 140, which would leave me with 10 units. Could we review the effect on my aid and graduation at our 10:30 appointment?\n\nKind regards,\nJordan Lee" },
    jordan: { Friendly: "Hi Jordan,\n\nGood that you asked first. Dropping MATH 140 takes you to 10 units, which can reduce your aid, and moves graduation to December. Let’s look at tutoring before your midterm on the 21st.\n\nSee you at 10:30,\nAva", Short: "Hi Jordan, please don’t drop it yet. It affects your aid and your graduation date. Let’s talk at 10:30.\n\nAva", Formal: "Dear Jordan,\n\nWithdrawing would reduce your load to 10 units, below full-time status, and may reduce your financial aid. I suggest we review your options at 10:30 before you decide.\n\nAva Robinson" },
    group: { Friendly: "Hi {name},\n\nSpring registration is open and you haven’t picked classes yet. Popular sections fill first, so it’s a good week to do it.\n\n{hold}Want help choosing? Just reply.\n\nAva", Short: "Hi {name}, spring registration is open until November 2. {hold}Reply if you need a hand.\n\nAva", Formal: "Dear {name},\n\nPriority registration for Spring 2027 ends on November 2, and you are not registered yet.\n\n{hold}Please contact me if you need assistance.\n\nAva Robinson" },
    hi: { Friendly: "Hi {name},\n\nChecking in to see how the term is going. Is there anything I can help with?\n\nAva", Short: "Hi {name}, how is the term going? Reply if you need anything.\n\nAva", Formal: "Dear {name},\n\nI would like to check in on your progress this term. Please let me know if I can be of help.\n\nAva Robinson" }
  };
  var HOLD = { Transcript: "One thing first: send your final transcript to Admissions, so the hold comes off. ", Balance: "One thing first: you have a balance hold. Student Financials can set up a payment plan. ", Advising: "One thing first: you have an advising hold. Book a time with me and I’ll clear it. " };
  function letterBlock(who) {
    var list = who === "ava" ? [{ name: "Ava Robinson", program: "Academic Advising" }] : who === "jordan" ? [person("Jordan Lee")] : who && who.length ? who : OPEN, kind = typeof who === "string" && TEXT[who] ? who : list.every(function (s) { return s.reg; }) ? "hi" : "group", many = list.length > 1, i = 0, tone = "Friendly", own = null, timer = null;
    var b = block({ title: many ? list.length + " letters, one for each student" : "A message to " + list[0].name, desc: many ? "Flip through them. Students with a hold get an extra line." : "Nothing is sent until you press Send.", body: '<div class="hx-pile' + (many ? " is-many" : "") + '"><div class="hx-letter"><header></header><p></p></div></div>' + (many ? '<div class="hx-pager"><p></p><div>' + iconBtn("chevron_left", "Previous letter", 'data-p="-1"') + iconBtn("chevron_right", "Next letter", 'data-p="1"') + "</div></div>" : "") + '<div class="hx-editrow">' + chips(["Friendly", "Short", "Formal"], tone, "tone") + btnSm("ghost", "Edit the text", "data-edit") + '</div><label class="hx-edit" hidden><span>' + (many ? "Text for everyone. {name} and {hold} fill in for each student." : "Your text") + "</span><textarea rows=\"8\"></textarea></label>", foot: btn("primary", many ? "Send " + list.length + " letters" : "Send", "data-go", ic("send", "btn__icon")) });
    var L = q(b, ".hx-letter"), ta = q(b, "textarea");
    function text(s) { return (own === null ? TEXT[kind][tone] : own).replace(/\{name\}/g, first(s)).replace(/\{hold\}/g, s.hold ? HOLD[s.hold] : ""); }
    function draw() { var s = list[i]; q(L, "header").innerHTML = avatar(s.name) + '<span class="hx-text"><b>' + s.name + "</b><span>" + s.program + "</span></span>" + (many && s.hold ? badge("danger", s.hold + " hold") : ""); q(L, "p").textContent = text(s); if (many) q(b, ".hx-pager p").innerHTML = "<b>Letter " + (i + 1) + " of " + list.length + "</b>"; }
    function flip(d) { var old = L.cloneNode(true); old.classList.add(d > 0 ? "is-off" : "is-offback"); L.parentNode.appendChild(old); setTimeout(function () { old.remove(); }, 320); i = (i + d + list.length) % list.length; draw(); }
    ta.addEventListener("input", function () { own = ta.value; q(b, "[data-go]").disabled = !own.trim(); draw(); });
    b.addEventListener("click", function (e) {
      var p = e.target.closest("[data-p]"), t = e.target.closest("[data-tone]"), ed = e.target.closest("[data-edit]");
      if (p) flip(+p.dataset.p); if (t) { tone = t.dataset.tone; own = null; ta.value = TEXT[kind][tone]; q(b, "[data-go]").disabled = false; press(t); draw(); }
      if (ed) { var bx = q(b, ".hx-edit"); bx.hidden = !bx.hidden; q(ed, "span").textContent = bx.hidden ? "Edit the text" : "Done editing"; if (!bx.hidden) { ta.value = own === null ? TEXT[kind][tone] : own; ta.focus(); } }
      if (e.target.closest("[data-go]")) send2();
    });
    function send2() {
      if (MODE !== "gallery") clearContext(); var w = el('<section class="card hx-block hx-sending" tabindex="-1" aria-label="Sending"><div class="hx-plane">' + ic("send", "hx-i") + '</div><div class="hx-text"><b>' + (many ? "Sending " + list.length + " letters" : "Sending to " + list[0].name) + "</b><span>You have 5 seconds to change your mind.</span></div>" + btnSm("secondary", "Undo", "data-undo") + '<i class="hx-sending__bar"></i></section>');
      swap(b, w, []); timer = setTimeout(function () { if (!w.isConnected) return; if (many) { S.sent = list; swap(w, lanesBlock(list), ["How is spring registration going?", "What’s on today?"]); } else swap(w, passBlock({ kind: "Sent", title: "To " + list[0].name, rows: [["Message", text(list[0]).split("\n").filter(Boolean)[1] || text(list[0]).split("\n")[0]]], stub: ["Sent", ROLE() === "student" ? "9:40 AM" : "9:50 AM"], note: "Replies show up here and in Message Center." }), ROLE() === "student" ? ["Show my week", "How far am I from graduating?"] : ["Who hasn’t registered for spring?", "What’s on today?"]); }, 5000);
      q(w, "[data-undo]").addEventListener("click", function () { clearTimeout(timer); swap(w, b, []); toast("Nothing was sent", "info"); });
    }
    draw(); return b;
  }

  // ================= advisor: watch the letters land =================
  function lanesBlock(list) {
    list = list && list.length > 1 ? list : S.sent || OPEN; var LANES = ["Delivered", "Read", "Registered"], n = list.length, read = Math.round(n * .73), lane = {}, run = 0, W = 0, D = 36, quiet = [];
    var order = list.slice().sort(function (a, b) { return !!a.hold - !!b.hold; }), readers = order.slice(0, read), regs = readers.filter(function (s) { return !s.hold; }).slice(0, Math.max(1, Math.round(n * .36))); quiet = order.slice(read);
    var b = block({ title: "How your " + n + " letters are doing", desc: "The first two hours, played in a few seconds.", aside: btnSm("ghost", "Replay", "data-again"), body: '<div class="hx-lanes"><div class="hx-lanes__cols">' + LANES.map(function (l) { return "<div><span>" + l + "</span><strong>0</strong></div>"; }).join("") + "</div>" + list.map(function (s, i) { return '<span class="hx-runner" data-r="' + i + '" title="' + s.name + '">' + avatar(s.name) + "</span>"; }).join("") + '</div><p class="hx-verdict" aria-live="polite"></p>', foot: quiet.length ? btn("primary", quiet.length === 1 ? "Nudge " + first(quiet[0]) : "Nudge the " + quiet.length + " who haven’t read it", "data-x") : "" });
    var box = q(b, ".hx-lanes");
    function draw() { var c = [0, 0, 0], cw = W / 3, per = Math.max(1, Math.floor((cw - 16) / (D + 4))); list.forEach(function (s, i) { var l = lane[s.name] || 0, k = c[l]++; q(b, '[data-r="' + i + '"]').style.transform = "translate(" + (l * cw + 12 + (k % per) * (D + 4)) + "px," + (76 + Math.floor(k / per) * (D + 4)) + "px)"; }); box.style.height = 88 + Math.ceil(n / per) * (D + 4) + "px"; var t = [n, c[1] + c[2], c[2]]; all(b, ".hx-lanes__cols strong").forEach(function (x, i) { x.textContent = t[i]; }); }
    function play() { var my = ++run, ev = readers.map(function (s) { return [s, 1]; }), ok = 0; lane = {}; draw(); q(b, ".hx-verdict").textContent = ""; regs.forEach(function (s, i) { ev.splice(Math.min(ev.length, i * 2 + 3), 0, [s, 2]); }); ev.sort(function (a, b) { return a[0] === b[0] ? a[1] - b[1] : 0; });
      ev.forEach(function (e, i) { setTimeout(function () { if (my !== run || !b.isConnected) return; lane[e[0].name] = Math.max(lane[e[0].name] || 0, e[1]); draw(); if (++ok === ev.length) q(b, ".hx-verdict").innerHTML = ic("check_circle", "hx-i is-ok") + "<span>" + plural(regs.length, "student") + " registered after your letter.</span>"; }, calm() ? 0 : 700 + i * 380); }); }
    b.addEventListener("click", function (e) { if (e.target.closest("[data-again]")) play(); if (e.target.closest("[data-x]")) askFrom(quiet.length === 1 ? "Nudge " + quiet[0].name : "Nudge the " + quiet.length + " who haven’t read it", "letter", quiet); });
    var began = false; onWidth(box, function (w) { W = w; draw(); if (!began) { began = true; play(); } }); return b;
  }

  // ================= larger view (an app in ChatGPT or Claude can ask for the whole screen) =================
  var big = null;
  function enlarge(card) { var d = $("hx-large"), hold = document.createComment("block"); if (big) closeLarge(); card.before(hold); q(d, ".hx-large__in").appendChild(card); big = { card: card, hold: hold }; d.showModal(); }
  function closeLarge() { if (!big) return; var x = big, now = q($("hx-large"), ".hx-large__in").firstElementChild; big = null; if (now) x.hold.replaceWith(now); else x.hold.remove(); if ($("hx-large").open) $("hx-large").close(); }
  function wrapApp(node) { var a = el('<div class="hx-app"><div class="hx-app__bar">' + GLYPH + "<span>HighPoint</span>" + iconBtn("fullscreen", "Open larger", "data-large") + "</div></div>"); a.appendChild(node); q(a, "[data-large]").addEventListener("click", function () { enlarge(a.lastElementChild); }); return a; }
  $("hx-large").addEventListener("close", closeLarge); q($("hx-large"), "[data-close]").addEventListener("click", closeLarge);

  var role = "student", hostName = "ChatGPT";
  function ROLE() { return role; }

  // ================= gallery =================
  if (MODE === "gallery") {
    var MAKE = { climb: climbBlock, sched: schedBlock, grade: gradeBlock, drop: dominoBlock, map: mapBlock, book: overlapBlock, gates: gatesBlock, week: weekBlock, field: function () { return fieldBlock("need"); }, race: raceBlock, day: dayBlock, letter: function () { return letterBlock(OPEN); }, lanes: function () { return lanesBlock(OPEN); }, pass: function () { return passBlock({ kind: "Event ticket", title: "Transfer Application Night", rows: [["When", "Thu, Oct 15, 6:00 PM"], ["Where", "Student Union, Main Hall"], ["Name", "Jordan Lee"]], stub: ["6 min", "walk from class"], note: "It’s in your week, and you’ll get a reminder the day before." }); } };
    // a block starts when it's first seen, so its animation isn't spent off screen
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); e.target.appendChild(wrapApp(MAKE[e.target.dataset.block]())); e.target.style.minHeight = ""; } }); }, { rootMargin: "80px" });
    all(document, "[data-block]").forEach(function (h) { io.observe(h); }); return;
  }

  // ================= the conversation =================
  function people(t) { var hit = PEOPLE.filter(function (s) { return new RegExp("\\b" + first(s) + "\\b", "i").test(t); }); return hit; }
  // r: which words, say, b: block, calls: what the chat asked HighPoint, saw: what came back to the AI
  var STUDENT = {
    gates: { m: /block(ing|ed)?|hold|transcript|can.?t( i)? (register|enroll)/i, say: function () { return S.transcript ? "Nothing more for you to do. Your transcript is in review, and the last gate opens once it’s accepted." : "Three of four gates are open. Only your final transcript is missing, and you can add it right here."; }, b: gatesBlock, calls: [["Read", "holds, balance, registration window"]], saw: "Four statuses. Not the balance history or documents.", next: ["Build my spring schedule"] },
    grade: { m: /score|grade|midterm|final|keep a c|gpa/i, say: "Move the two exams and see where your grade lands. You need about 73% on what’s left to keep a C.", b: gradeBlock, calls: [["Read", "MATH 140 grades and weights"], ["Read", "PSYC 200 prerequisites"]], saw: "One class: average, weights, exam date.", next: ["What happens if I drop MATH 140?", "Book time with my advisor"] },
    drop: { m: /drop|withdraw/i, say: "Dropping it moves more than one thing. Your units, aid, next classes and graduation date are linked.", b: dominoBlock, calls: [["Read", "current units, degree audit"], ["Try", "the same plan without MATH 140"]], saw: "Units, class names and dates. Not aid amounts.", next: ["What do I need on the midterm to keep a C?", "Book time with my advisor"] },
    sched: { m: /build|schedule.*(spring|friday|work|morning)|spring.*(schedule|class)|no friday|i work|before 10|mornings?/i, arg: function (t) { var a = {}; if (/friday/i.test(t)) a.fri = true; if (/before 10|morning/i.test(t)) a.late = true; if (/work/i.test(t)) a.work = true; return a; }, say: function () { var n = solve(S.sched || { busy: {} }).length; return n ? "I tried every combination of your four classes. " + (n === 1 ? "One schedule works." : n + " schedules work.") + " Block any hour and the rest moves around it." : "Nothing fits all of that yet. Turn one of these off and I’ll try again."; }, b: schedBlock, calls: [["Read", "degree audit, spring sections, open seats"]], saw: "Class names, times and seats.", next: ["No Fridays, and I work Tuesday and Thursday afternoons", "How far am I from graduating?"] },
    climb: { m: /graduat|degree|how (far|close)|finish|units|classes (a|per) term|summer/i, arg: function (t) { var w = { one: 1, two: 2, three: 3, four: 4, five: 5 }, m = t.match(/\b([1-5]|one|two|three|four|five) class/i), a = {}; if (m) a.per = +m[1] || w[m[1].toLowerCase()]; if (/summer/i.test(t)) a.summer = true; if (/drop/i.test(t)) a.drop = true; return a; }, say: function (a) { var t = planTerms(a.per || 4, a.summer, a.drop); return a.per || a.summer || a.drop ? "On that plan you finish in " + t[t.length - 1].end + ", after " + plural(t.length, "more term") + ". Move the slider to compare." : "You’re past halfway: 34 of 60 units done and 13 more this term. Four classes in spring get you to the top."; }, b: climbBlock, calls: [["Read", "degree audit, this term’s classes"]], saw: "Units and class names. Not your student ID.", next: ["What if I take 2 classes a term?", "Build my spring schedule"] },
    map: { m: /event|workshop|campus|happening|seminar|transfer/i, say: "Three events are coming up, and I’ve checked them against your classes. Tomorrow’s Transfer Application Night is the best fit.", b: mapBlock, arg: function () { return "night"; }, calls: [["Read", "events, your class times"]], saw: "Event names, places, and when you’re busy.", next: ["Show my week"] },
    letter: { m: /message|write|send|email|tell ava|ask ava/i, say: "Here’s a letter to Ava. Pick a tone or change the words.", b: function () { return letterBlock("ava"); }, calls: [["Read", "your advisor’s name"], ["Prepare", "a message, not sent yet"]], saw: "Ava’s name. The text was written here in the chat.", next: ["Book time with my advisor"] },
    book: { m: /book|appointment|advisor|meet|time with/i, say: "You meet Ava today at 10:30. For another time, here’s where your days overlap.", b: overlapBlock, calls: [["Read", "Ava’s open times, your class times"]], saw: "Free and busy times only.", next: ["Message Ava about MATH 140"] },
    week: { m: /week|today|schedule|calendar|tomorrow/i, arg: function (t) { return /next/i.test(t) ? 1 : 0; }, say: function (a) { return a ? "Next week has the usual classes and one big day: the MATH 140 midterm on Wednesday at 1:00 PM." : "A regular week, with Ava today at 10:30 AM. Tap anything for details."; }, b: weekBlock, calls: [["Read", "schedule, exams, appointments"]], saw: "Titles, times and rooms.", next: ["What do I need on the midterm to keep a C?", "What’s happening on campus?"] }
  };
  var ADVISOR = {
    race: { m: /how is|going|trend|last year|progress|compare/i, say: "31 of 42 have registered. You kept pace with last year until October 9, then fell a little behind.", b: raceBlock, calls: [["Read", "registrations by day, this year and last"]], saw: "Daily totals. No names.", next: ["Who hasn’t registered for spring?"] },
    lanes: { m: /how (did|are).*(letter|message|remind)|who read|results?/i, say: "Here’s what happened after you sent them.", b: lanesBlock, calls: [["Read", "delivery, reads, registrations"]], saw: "Counts and first names.", next: ["What’s on today?"] },
    letter: { m: /message|remind|send|write|nudge|email|reply/i, arg: function (t) { if (S.selected.length) return S.selected; if (/jordan/i.test(t)) return "jordan"; var p = people(t); return p.length ? p : /hold/i.test(t) ? OPEN.filter(function (s) { return s.hold; }) : OPEN; }, say: function (a) { return a === "jordan" ? "Here’s a reply to Jordan that covers units, aid and graduation." : a.length === 1 ? "Here’s a letter to " + first(a[0]) + "." : "I wrote one letter and fitted it to each student. Flip through before you send."; }, b: letterBlock, calls: [["Read", "names and holds of these students"], ["Prepare", "messages, not sent yet"]], saw: "First names and hold types.", next: ["Who hasn’t registered for spring?"] },
    drop: { m: /prepare|jordan|drop/i, say: "Jordan wants to talk about dropping MATH 140. This is what it would set off.", b: dominoBlock, calls: [["Read", "Jordan’s message, units, degree audit"], ["Try", "the plan without MATH 140"]], saw: "Units, class names and dates. Not aid amounts.", next: ["Reply to Jordan"] },
    day: { m: /today|my day|appointment|calendar/i, say: "Three meetings. The first is Jordan at 10:30, and there’s a message to read before it.", b: dayBlock, calls: [["Read", "appointments, new messages"]], saw: "Names, times and topics.", next: ["Who needs my help most?"] },
    field: { m: /who|student|advisee|hold|help|risk|problem|struggl|regist|gpa|need/i, arg: function (t) { return /hold|block/i.test(t) ? "hold" : /help|risk|problem|struggl|need|gpa|quiet/i.test(t) ? "need" : "reg"; }, say: function (a) { return a === "need" ? "Kofi, Diego and Isaac need you first: low GPA, and you haven’t talked for over two weeks." : a === "hold" ? "5 of your 42 advisees have a hold. None of them can register until it’s cleared." : "11 of your 42 advisees haven’t registered, and 5 of those are blocked by a hold."; }, b: fieldBlock, calls: [["Read", "42 advisees: registration, holds, GPA"]], saw: "Names, GPA, holds, last contact.", next: ["Who needs my help most?", "Who has a hold?", "How is spring registration going?"] }
  };
  var START = { student: ["How far am I from graduating?", "Build my spring schedule with no Fridays", "What do I need on the midterm to keep a C?", "What happens if I drop MATH 140?", "What’s happening on campus?", "Show my schedule for next week", "Book time with my advisor", "What’s blocking my registration?"], advisor: ["Who needs my help most?", "Who hasn’t registered for spring?", "How is spring registration going?", "Remind everyone who hasn’t registered", "What happens if Jordan drops MATH 140?", "What’s on today?"] };
  var thread = $("hx-thread"), home = $("hx-home"), form = $("hx-form"), input = $("hx-input"), sendB = $("hx-send"), scroller = $("hx-scroll"), busy = 0, ctx = null;
  function setNext(turn, list) { var said = q(turn, ".hx-me").lastChild.textContent.toLowerCase(); list = list.filter(function (p) { return p.toLowerCase() !== said; }); var n = q(turn, ".hx-next"); if (!n) { n = el('<div class="hx-next"></div>'); turn.appendChild(n); } n.innerHTML = list.map(function (p) { return '<button type="button" class="hx-sug" data-ask>' + esc(p) + "</button>"; }).join(""); }
  function setContext(list, b) { S.selected = list; ctx = b; $("hx-context").hidden = !list.length; $("hx-context-text").textContent = "About " + (list.length === 1 ? list[0].name : list.length + " selected students"); }
  function clearContext() { var b = ctx; ctx = null; if (b && S.selected.length) { S.selected = []; b.clearSelection(); } S.selected = []; $("hx-context").hidden = true; }
  function pickIntent(t) { var I = role === "student" ? STUDENT : ADVISOR; for (var k in I) if (I[k].m.test(t)) return k; return null; }
  // words arrive one by one, like a model's answer; screen readers get the sentence once
  function stream(p, text, my, done) {
    if (calm() || document.hidden) { p.textContent = text; done(); return; } var w = text.split(" "), t0 = performance.now(), i; p.setAttribute("aria-hidden", "true");
    (function f() { if (my !== busy) { p.textContent = text; return; } i = Math.ceil((performance.now() - t0) / 34) || 1; p.textContent = w.slice(0, i).join(" "); if (i < w.length) setTimeout(f, 34); else { p.removeAttribute("aria-hidden"); done(); } })();
  }
  function ask(text, key, arg) {
    var my = ++busy, I = role === "student" ? STUDENT : ADVISOR; key = key || pickIntent(text); var it = I[key]; if (it && arg === undefined && it.arg) arg = it.arg(text);
    home.hidden = true; thread.hidden = false; document.body.classList.add("is-talking");
    var turn = el('<article class="hx-turn"><p class="hx-me"><span class="visually-hidden">You: </span>' + esc(text) + '</p><div class="hx-think" role="status"><i></i><span>' + (it ? "Asking HighPoint" : "Thinking") + "</span></div></article>"); thread.appendChild(turn);
    requestAnimationFrame(function () { scroller.scrollTo({ top: turn.offsetTop - 16, behavior: calm() ? "auto" : "smooth" }); });
    setTimeout(function () {
      if (!turn.isConnected) return; q(turn, ".hx-think").remove(); var p = el('<p class="hx-say"></p>');
      if (!it) { turn.appendChild(p); stream(p, "In this mockup I can answer these:", my, function () { setNext(turn, START[role]); }); return; }
      turn.appendChild(el('<details class="hx-used"><summary>Used HighPoint' + ic("expand_more", "hx-i") + "</summary><ul>" + it.calls.map(function (c) { return "<li><b>" + c[0] + "</b> " + esc(c[1]) + "</li>"; }).join("") + "</ul><p><b>What " + '<span data-hostname>' + hostName + "</span> saw:</b> " + esc(it.saw) + "</p></details>")); turn.appendChild(p);
      var b = it.b(arg), say = typeof it.say === "function" ? it.say(arg) : it.say;
      stream(p, say, my, function () { var a = wrapApp(b); a.classList.add("hx-in"); turn.appendChild(a); setNext(turn, it.next); });
    }, calm() ? 100 : 900);
  }
  // first visit: the person links their university account once
  function connectFlow() {
    reset(); home.hidden = true; thread.hidden = false; document.body.classList.add("is-talking");
    var turn = el('<article class="hx-turn"><p class="hx-me">How far am I from graduating?</p><p class="hx-say">HighPoint can answer that from your university record. Connect it once and I’ll use it when you ask.</p><section class="hx-connect" tabindex="-1" aria-label="Connect HighPoint"></section></article>'), c = q(turn, ".hx-connect"), st = 0; if (role === "advisor") q(turn, ".hx-me").textContent = "Who hasn’t registered for spring?";
    var me = role === "student" ? "Jordan Lee" : "Ava Robinson";
    function draw() {
      c.innerHTML = '<div class="hx-link"><span class="hx-link__a" data-hostinit>' + hostName[0] + '</span><i class="' + (st === 2 ? "is-on" : "") + '"></i><span class="hx-link__b">' + GLYPH + "</span></div>" + [
        "<h3>Connect HighPoint</h3><ul><li>" + ic("check", "hx-i") + "Sees only what " + me + " can already see</li><li>" + ic("check", "hx-i") + "Asks you before it sends, books or changes anything</li><li>" + ic("check", "hx-i") + "Can be disconnected at any time</li></ul>" + btn("primary", "Continue to your university", "data-n"),
        "<h3>Sign in at your university</h3><p>This page belongs to the university, not to the chat. The chat never sees your password.</p>" + '<div class="hx-person">' + avatar(me) + '<span class="hx-text"><b>' + me + "</b><span>Already signed in on this computer</span></span></div>" + btn("primary", "Allow HighPoint", "data-n"),
        "<h3>HighPoint is connected</h3><p>Now you can just ask.</p>" + btn("primary", role === "student" ? "How far am I from graduating?" : "Who hasn’t registered for spring?", "data-n")][st];
    }
    c.addEventListener("click", function (e) { if (!e.target.closest("[data-n]")) return; if (st === 2) { ask(START[role][role === "student" ? 0 : 1]); return; } st++; draw(); c.focus({ preventScroll: true }); });
    draw(); thread.appendChild(turn);
  }
  function reset() { closeLarge(); busy++; clearContext(); thread.innerHTML = ""; thread.hidden = true; home.hidden = false; document.body.classList.remove("is-talking"); scroller.scrollTop = 0; }
  function paintHome() { $("hx-hello").textContent = role === "student" ? "What do you need today, Jordan?" : "What do you need today, Ava?"; $("hx-start").innerHTML = START[role].map(function (p) { return '<button type="button" class="hx-sug" data-ask>' + esc(p) + "</button>"; }).join(""); $("hx-me").innerHTML = avatar(role === "student" ? "Jordan Lee" : "Ava Robinson") + "<span>" + (role === "student" ? "Jordan Lee" : "Ava Robinson") + "</span>"; }
  function setHost(h) { hostName = h; document.documentElement.dataset.host = h.toLowerCase(); setSeg(document, "host-pick", h); all(document, "[data-hostname]").forEach(function (x) { x.textContent = h; }); all(document, "[data-hostinit]").forEach(function (x) { x.textContent = h[0]; }); input.placeholder = h === "Claude" ? "How can I help you today?" : "Ask anything"; }
  function setRole(r) { role = r; setSeg(document, "role-pick", r); S = { drop: false, transcript: false, sched: null, seat: {}, selected: [], sent: null }; reset(); paintHome(); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-ask]"), h = e.target.closest("[data-host-pick]"), r = e.target.closest("[data-role-pick]");
    if (a) ask(a.textContent); if (h) setHost(h.dataset.hostPick); if (r && r.dataset.rolePick !== role) setRole(r.dataset.rolePick);
    if (e.target.closest("[data-new]")) { reset(); input.focus(); } if (e.target.closest("[data-connect]")) connectFlow();
  });
  $("hx-context-clear").addEventListener("click", function () { clearContext(); input.focus(); });
  function size() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 160) + "px"; sendB.disabled = !input.value.trim(); }
  input.addEventListener("input", size); input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener("submit", function (e) { e.preventDefault(); var t = input.value.trim(); if (!t) return; input.value = ""; size(); ask(t); });
  // #host=claude&role=advisor&ask=… opens the mockup in a state
  var H = new URLSearchParams(location.hash.slice(1)); setHost(H.get("host") === "claude" ? "Claude" : "ChatGPT"); setRole(H.get("role") === "advisor" ? "advisor" : "student"); size(); if (H.get("ask")) ask(H.get("ask"));
})();
