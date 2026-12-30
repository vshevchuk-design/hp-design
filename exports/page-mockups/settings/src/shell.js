// Settings shell: menu groups, Page guide, search. SM_PAGE = this page, SM_FIND = the search index (built from the pages by build-advisor-settings.mjs)
(function () {
  var $ = SM.$, $$ = SM.$$, esc = SM.esc, H = $("#help"), hb = $("#help-btn");
  var start = location.hash, mem = { get: function (k) { try { return sessionStorage.getItem("sm-" + k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem("sm-" + k, v); } catch (e) {} } };
  // menu groups: closed ones stay closed from page to page; the group of the open page starts open
  var shut = (mem.get("shut") || "").split("|").filter(Boolean);
  function group(b, on) { b.setAttribute("aria-expanded", String(on)); document.getElementById(b.getAttribute("aria-controls")).hidden = !on; }
  $$("button.snav__h").forEach(function (b) { var n = b.getAttribute("data-g"), cur = b.classList.contains("has-cur"); if (cur) shut = shut.filter(function (x) { return x !== n; }); else if (shut.indexOf(n) >= 0) group(b, false);
    b.addEventListener("click", function () { var on = b.getAttribute("aria-expanded") !== "true"; group(b, on); shut = shut.filter(function (x) { return x !== n; }); if (!on) shut.push(n); mem.set("shut", shut.join("|")); }); });
  // Page guide
  function help(on, quiet) { H.hidden = !on; hb.setAttribute("aria-expanded", String(on)); document.documentElement.style.overflow = on ? "hidden" : ""; if (!quiet) (on ? $("[data-help-x].iconbtn", H) : hb).focus({ preventScroll: true }); }
  hb.addEventListener("click", function () { help(true); }); H.addEventListener("click", function (e) { if (e.target.closest("[data-help-x]")) help(false); });
  // "Show" and search results: find the setting on the page, scroll to it, outline it for a moment
  var seen = function (e) { return e.getClientRects().length > 0 && !e.closest(".sheet, .dlg, .menu, .listbox"); }, tf;
  function find(at) {
    var p = at.split("|"), card = p[0] && document.getElementById(p[0]), label = (p[1] || "").toLowerCase(), hit = null;
    if (label) [card, $("main")].some(function (r) { if (!r || (r === card && !seen(card))) return false; var a = $$("b, label, .lbl, h2, h3, h4, dt, button, a, .t1, legend", r).filter(function (e) { return !e.closest(".jump, .ptitle") && seen(e) && e.textContent.trim().toLowerCase().indexOf(label) === 0; }); hit = a.filter(function (e) { return e.textContent.trim().toLowerCase() === label && !/^H\d$/.test(e.tagName); })[0] || a[0]; return hit; });
    if (hit && !hit.matches(".btn")) hit = hit.closest(".srow, .field") || (hit.matches("h2") && hit.closest(".card")) || hit; if (!hit) hit = card && seen(card) ? card : null; if (!hit) return false;
    $$(".is-found").forEach(function (x) { x.classList.remove("is-found"); }); clearTimeout(tf); hit.classList.add("is-found"); hit.scrollIntoView({ block: hit.offsetHeight > 400 ? "start" : "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); tf = setTimeout(function () { hit.classList.remove("is-found"); }, 2400); return true;
  }
  SM.find = find;
  function openHelp(what) { help(true, true); var d = $$(".help__acc details", H)[+what.slice(1)]; if (/^g\d/.test(what) && d) { d.open = true; d.scrollIntoView({ block: "nearest" }); $("summary", d).focus({ preventScroll: true }); } else { var t = $$("dt", H).filter(function (x) { return x.textContent === what; })[0]; if (t) t.scrollIntoView({ block: "center" }); } }
  function hash(h) { var m = h.match(/^#(find|help)=(.*)$/); if (!m) return false; var v = decodeURIComponent(m[2]); if (m[1] === "find") find(v); else openHelp(v); return true; }
  H.addEventListener("click", function (e) { var a = e.target.closest("[data-at]"); if (!a) return; help(false, true); find(a.getAttribute("data-at")); });
  window.addEventListener("load", function () { hash(start); });
  // search
  var W = $("#find"), I = $("#find-q"), L = $("#find-l"), Q = $("#find-c"), N = $("[data-n]", W), rows = [], at = 0, T = [];
  var SECT = {}, TYPES = { setting: "Setting", section: "Section", list: "List", guide: "Guide", term: "Term" }, STOP = /^(a|an|and|the|of|for|to|in|on|at|is|are|do|does|i|my|me|how|what|when|where|can|with|settings?|please|change|stop)$/;
  SM_FIND.items.forEach(function (x) { x.x = (x.t + " " + x.p + " " + (x.d || "") + " " + (x.k || "")).toLowerCase(); x.p.split(" / ").forEach(function (s) { SECT[s.toLowerCase()] = s; }); });
  var stem = function (w) { return w.length > 3 ? w.replace(/(ing|lation|s)$/, "") : w; };
  // a word, a "phrase", in:page, is:on|off|changed, type:kind; a group name beside other words also narrows
  function parse(q) {
    var out = [], raw = q.match(/(\w+:)?"[^"]*"?|\S+/g) || [], words = [];
    raw.forEach(function (r) {
      var m = r.match(/^(in|is|type):(.*)$/i), v = (m ? m[2] : r).replace(/"/g, "").toLowerCase(); if (!v) return;
      if (m) { var k = m[1].toLowerCase(), s; if (k === "in") { s = Object.keys(SECT).filter(function (x) { return x.indexOf(v) === 0; })[0]; out.push({ r: r, l: "In " + (s ? SECT[s] : v), f: function (x) { return s && x.p.toLowerCase().split(" / ").concat(x.t.toLowerCase()).indexOf(s) >= 0; } }); } else if (k === "is") out.push({ r: r, l: "Value: " + v, f: function (x) { return v === "changed" ? x.c : (x.v || "").toLowerCase() === v; } }); else out.push({ r: r, l: "Type: " + v, f: function (x) { return x.y.indexOf(v.replace(/s$/, "")) === 0; } }); return; }
      if (r[0] === '"') { out.push({ r: r, l: r, w: v, f: function (x) { return x.x.indexOf(v) >= 0; } }); return; }
      words.push({ r: r, v: v.replace(/[^\w-]/g, "") });
    });
    var real = words.filter(function (w) { return !STOP.test(w.v); }); if (!real.length) real = words; if (/global settings/i.test(q)) real = words;
    real.forEach(function (w) { if (!w.v) return; var g = real.length > 1 && SM_FIND.groups.filter(function (x) { return x.toLowerCase() === w.v; })[0], s = stem(w.v); out.push(g ? { r: w.r, l: "In " + g, f: function (x) { return x.p.indexOf(g) === 0; } } : { r: w.r, l: w.v, w: s, f: function (x) { return x.x.search(new RegExp("\\b" + s)) >= 0; } }); });
    return out;
  }
  function mark(t, ps) { var ws = ps.map(function (p) { return p.w; }).filter(Boolean).map(function (w) { return w.replace(/[^\w ]/g, "\\$&"); }); if (!ws.length) return esc(t); return t.split(new RegExp("((?:" + ws.join("|") + ")\\w*)", "i")).map(function (s, i) { return i % 2 ? "<mark>" + esc(s) + "</mark>" : esc(s); }).join(""); }
  function badge(v) { return v ? '<span class="badge ' + (v === "On" ? "b-success" : v === "Off" ? "b-neutral" : "") + '">' + esc(v) + "</span>" : ""; }
  function pick(i, scroll) { at = i; $$(".cmd__i", L).forEach(function (e, j) { e.classList.toggle("is-on", j === i); e.setAttribute("aria-selected", String(j === i)); if (j === i && scroll) e.scrollIntoView({ block: "nearest" }); }); if (rows.length) I.setAttribute("aria-activedescendant", "find-" + i); else I.removeAttribute("aria-activedescendant"); }
  function draw() {
    var q = I.value.trim(); T = parse(q); Q.hidden = !T.length; rows = [];
    if (!T.length) {
      rows = SM_FIND.examples; N.textContent = "";
      L.innerHTML = '<p class="cmd__lead" role="presentation">Search every setting, list and guide you can open. Try one of these:</p><div class="cmd__ex" role="presentation">' + rows.map(function (x, i) { return '<div class="cmd__i" role="option" id="find-' + i + '" data-i="' + i + '"><b>' + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>";
    } else {
      Q.innerHTML = "<span>Searching for</span>" + T.map(function (p, i) { return '<span class="chip">' + esc(p.l) + '<button type="button" data-drop="' + i + '" aria-label="Remove ' + esc(p.l) + '">' + SM.icon("x") + "</button></span>"; }).join("");
      var score = function (x) { return T.reduce(function (a, p) { return a + (p.w ? (x.t.toLowerCase().indexOf(p.w) === 0 ? 4 : x.t.toLowerCase().indexOf(p.w) > 0 ? 3 : 0) : 0); }, 0) + (x.y === "section" ? 1 : 0); };
      var hits = SM_FIND.items.filter(function (x) { return T.every(function (p) { return p.f(x); }); }).map(function (x, i) { return [score(x), i, x]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }), h = "";
      [["Settings", /setting|section/], ["Lists", /list/], ["Guides", /guide/], ["Terms", /term/]].forEach(function (g) { var a = hits.filter(function (x) { return g[1].test(x.y); }); if (!a.length) return; h += '<div class="cmd__g" role="presentation">' + g[0] + "</div>"; a.forEach(function (x) { var i = rows.push(x) - 1; h += '<div class="cmd__i" role="option" id="find-' + i + '" data-i="' + i + '"><b>' + mark(x.t, T) + "</b>" + badge(x.v) + "<span>" + esc((x.y === "guide" || x.y === "term" || x.y === "section" ? TYPES[x.y] + " · " : "") + x.p) + "</span>" + (x.d ? "<span>" + mark(x.d, T) + "</span>" : "") + "</div>"; }); });
      L.innerHTML = h || '<div class="cmd__none" role="presentation"><b>No settings match “' + esc(q) + "”</b><p>Fewer words usually help. Page names and words like texting, cutoff or reminders work well.</p></div>"; N.textContent = rows.length + (rows.length === 1 ? " result" : " results");
    }
    L.scrollTop = 0; pick(0);
  }
  function run(i) { var x = rows[i]; if (!x) return; if (!T.length) { I.value = x[0]; draw(); I.focus(); return; } var h = x.h.indexOf("#") < 0 ? "" : x.h.slice(x.h.indexOf("#")); if (x.s === SM_PAGE) { SM.close(W); if (!hash(h)) window.scrollTo(0, 0); } else location.href = x.h; }
  function open() { if (!W.hidden) return; if (!H.hidden) help(false, true); SM.closeFloat(); I.value = ""; draw(); SM.open("find"); }
  $("#find-btn").addEventListener("click", open); I.addEventListener("input", draw);
  I.addEventListener("keydown", function (e) { var n = rows.length; if (!n) return; if (e.key === "ArrowDown") { e.preventDefault(); pick((at + 1) % n, true); } else if (e.key === "ArrowUp") { e.preventDefault(); pick((at + n - 1) % n, true); } else if (e.key === "Enter") { e.preventDefault(); run(at); } });
  L.addEventListener("pointermove", function (e) { var r = e.target.closest(".cmd__i"); if (r && +r.getAttribute("data-i") !== at) pick(+r.getAttribute("data-i")); });
  L.addEventListener("click", function (e) { var r = e.target.closest(".cmd__i"); if (r) run(+r.getAttribute("data-i")); });
  Q.addEventListener("click", function (e) { var b = e.target.closest("[data-drop]"); if (!b) return; e.stopPropagation(); var i = +b.getAttribute("data-drop"); I.value = T.filter(function (p, j) { return j !== i; }).map(function (p) { return p.r; }).join(" "); draw(); I.focus(); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); return; }
    if (e.key === "/" && !e.target.closest("input, textarea, [contenteditable]") && !$$(".sheet, .dlg").some(function (x) { return !x.hidden; })) { e.preventDefault(); open(); return; }
    if (e.key === "Escape" && !H.hidden && W.hidden) help(false);
  });
  if (!/Mac|iP(hone|ad)/.test(navigator.platform)) $$("[data-mod]").forEach(function (k) { k.textContent = "Ctrl K"; });
})();
/* phone: search over a list is a button right of the tabs (or the status select); styles in shell.css */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".search"), function (s) {
    var box = s.closest("[data-mf]") || s.closest(".toolbar") || s.closest(".scard__tools"), I = s.querySelector("input"); if (!box || !box.querySelector(".seg, .stsel")) return;
    var name = I.getAttribute("aria-label") || (s.querySelector(".vh") || {}).textContent || I.placeholder, b = document.createElement("button");
    b.type = "button"; b.className = "iconbtn iconbtn--outline sf__b"; b.innerHTML = SM.icon("search") + SM.icon("x"); b.lastElementChild.classList.add("sf__x");
    function sync() { var on = box.classList.contains("is-find") || !!I.value; b.setAttribute("aria-expanded", String(on)); b.setAttribute("aria-label", on ? "Clear and close search" : name); b.disabled = I.disabled; }
    b.addEventListener("click", function () {
      if (box.classList.contains("is-find") || I.value) { if (I.value) { I.value = ""; I.dispatchEvent(new Event("input", { bubbles: true })); } box.classList.remove("is-find"); } else { box.classList.add("is-find"); I.focus(); }
      sync();
    });
    I.addEventListener("input", function () { if (I.value) box.classList.add("is-find"); sync(); }); document.addEventListener("click", function () { setTimeout(sync, 0); }); window.addEventListener("hashchange", function () { setTimeout(sync, 0); });
    box.classList.add("sf"); box.appendChild(b); sync();
    // search looks through every row: typing moves the status to All (or Everyone), clearing the field brings it back, unless another one was chosen meanwhile
    var all = Array.prototype.filter.call(box.querySelectorAll(".seg .tab, .stsel [role=option]"), function (x) { return /^(All|Everyone)\b/.test(x.textContent.trim()); })[0], back = null, own = false; if (!all) return;
    var group = all.parentNode, on = function (x) { return x && x.getAttribute("aria-selected") === "true"; }, go = function (x) { own = true; x.click(); own = false; };
    I.addEventListener("input", function () {
      if (I.value.trim()) { if (back === null) { back = Array.prototype.filter.call(group.children, on)[0] || false; if (back && back !== all) go(all); } }
      else { var x = back; back = null; if (x && x !== all && on(all)) go(x); }
    });
    group.addEventListener("click", function () { if (!own && back !== null) back = false; });
  });
})();
/* the line under "Settings" opens only when it is cut */
(function () {
  var b = document.getElementById("sub-btn"), p = document.getElementById("sub-pop");
  function fit() { b.disabled = b.scrollWidth <= b.clientWidth; if (b.disabled) { p.hidden = true; b.setAttribute("aria-expanded", "false"); } }
  window.addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit); fit();
})();
/* below 1024px: the page title opens the side menu: a dropdown under the title */
(function () {
  var n = document.getElementById("snav"), b = document.getElementById("nav-btn"), s = document.querySelector(".snav__scrim"), rest = document.querySelectorAll(".topbar, .smain"), wide = matchMedia("(min-width: 1024px)");
  function show(on, quiet) {
    if (on) { var r = b.getBoundingClientRect(); n.style.setProperty("--nav-y", Math.round(r.bottom + 8) + "px"); n.style.setProperty("--nav-x", Math.round(r.left) + "px"); }
    n.classList.toggle("is-open", on); s.hidden = !on; b.setAttribute("aria-expanded", String(on)); document.documentElement.style.overflow = on ? "hidden" : ""; Array.prototype.forEach.call(rest, function (r) { r.inert = on; });
    if (on) { var c = n.querySelector('[aria-current="page"]'); if (c) n.scrollTop += c.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientHeight / 2; if (c) c.focus({ preventScroll: true }); } else { if (!quiet) b.focus({ preventScroll: true }); }
  }
  b.addEventListener("click", function () { show(!n.classList.contains("is-open")); });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-nav-x]")) show(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && n.classList.contains("is-open")) show(false); });
  wide.addEventListener("change", function () { if (n.classList.contains("is-open")) show(false, true); });
  function plain() { b.disabled = wide.matches; } wide.addEventListener("change", plain); plain();
  // phone: the explaining line of a form moves from its fixed bar to the top of the form
  var ph = matchMedia("(max-width: 767px)"), leads = Array.prototype.map.call(document.querySelectorAll(".sheet__head .sheet__lead"), function (p) { return { p: p, home: p.parentNode, body: p.closest(".sheet").querySelector(".sheet__body") }; });
  function place() { leads.forEach(function (x) { if (!x.body) return; if (ph.matches) x.body.insertBefore(x.p, x.body.firstChild); else x.home.appendChild(x.p); }); }
  ph.addEventListener("change", place); place();
})();
