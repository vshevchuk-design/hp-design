// mockup-only: state switching, fake saves, floating panels. Not to be built.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var SM = window.SM = { $: $, $$: $$, state: null, hooks: [], onState: function (f) { SM.hooks.push(f); } };
  SM.icon = function (n) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (SM_ICONS[n] || "") + '"/></svg>'; };
  SM.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  SM.icons = function (r) { $$("i[data-ic]", r).forEach(function (i) { i.outerHTML = SM.icon(i.getAttribute("data-ic")); }); };
  var tt; SM.toast = function (m, err) { var t = $("#toast"); t.className = "toast is-on" + (err ? " toast--error" : ""); t.innerHTML = SM.icon(err ? "err" : "ok") + "<span>" + SM.esc(m) + "</span>"; clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("is-on"); }, 3500); };
  function lock() { document.documentElement.style.overflow = $$(".sheet, .dlg").some(function (x) { return !x.hidden; }) ? "hidden" : ""; }
  var last; SM.open = function (id) { var e = document.getElementById(id); if (!e) return; last = document.activeElement; e.hidden = false; lock(); var f = $("input, select, textarea, button", $(".sheet__body, .dlg__win", e) || e); if (f) f.focus({ preventScroll: true }); };
  SM.close = function (e) { e = typeof e === "string" ? document.getElementById(e) : e; if (!e) return; e.hidden = true; lock(); if (last && last.focus) last.focus({ preventScroll: true }); };
  // keeps an opened popover or menu inside the screen
  SM.fit = function (m) { m.style.translate = ""; var r = m.getBoundingClientRect(), w = document.documentElement.clientWidth, d = r.right > w - 8 ? w - 8 - r.right : 0; if (r.left + d < 8) d = 8 - r.left; if (d) m.style.translate = d + "px 0"; };
  // phone filters (see the end of base.css): a Filters button, its Sheet and the number of filters that are set
  function mfSet(i) { // set = not the first option, not "All …", "Any …" or a placeholder
    if (i.hasAttribute("data-mf-many")) return $$(".pos", i).filter(mfSet).length;
    if (i.matches("[data-mf-p]")) return $$(".field, .crow input:checked", i).filter(function (x) { return x.matches("input") ? !x.closest(".field, .listbox, .popover:not([data-mf-p])") : mfSet(x); }).reduce(function (a, x) { return a + (x.matches("input") ? 1 : mfSet(x)); }, 0);
    if (i.hidden) return 0; if (i.hasAttribute("data-mf-on")) return $$('[aria-pressed="false"]', i).length ? 1 : 0;
    var s = $(".select", i), t = s && ($("span:not(.count):not(.vh)", s) || s), lb = $(".listbox", i), o = lb && $$("[role=option]", lb), tabs = $$("[data-tab]", i);
    if (tabs.length) return tabs[0].getAttribute("aria-selected") === "true" ? 0 : 1; var pr = $$('[aria-pressed="true"]', i).filter(function (x) { return !x.closest(".drp"); }).length; if (!lb && pr) return pr;
    if ($$('input[type="date"], input[type="text"]', i).some(function (x) { return x.value && !x.closest(".listbox, .popover:not([data-mf-p])"); })) return 1;
    if (!s || s.disabled) return 0; var base = i.closest("[data-mf-base]"); if (base && base.getAttribute("data-mf-base") === t.textContent.trim()) return 0; if (s.classList.contains("is-set")) return 1; if (t.classList.contains("ph") || /^(All|Any|Anyone)\b/.test(t.textContent.trim())) return 0;
    return o && o.length && !lb.hasAttribute("aria-multiselectable") ? (o[0].getAttribute("aria-selected") === "true" ? 0 : 1) : s.hasAttribute("data-fk") || s.hasAttribute("data-ft") ? 0 : t.textContent.trim() ? 1 : 0;
  }
  var PH = matchMedia("(max-width: 767px)");
  SM.mfCount = function () { $$("[data-mf]").forEach(function (box) { if (!box._mf) return; var n = box._mf.items.reduce(function (a, i) { return a + mfSet(i); }, 0), b = box._mf.btn; b.classList.toggle("is-set", n > 0); $(".count", b).hidden = !n; $(".count", b).textContent = n; b.setAttribute("aria-label", "Filters" + (n ? ", " + n + " set" : "")); }); };
  function move(n, to, first) { if (PH.matches) { if (n._at) return; n._at = document.createComment("phone"); n.parentNode.insertBefore(n._at, n); to.insertBefore(n, first ? to.firstChild : null); } else if (n._at) { n._at.parentNode.replaceChild(n, n._at); n._at = null; } }
  SM.mf = function (box) {
    if (!box._mf) {
      var items = $$("[data-mf-i], [data-mf-p]", box), x = box.getAttribute("data-mf-x"); if (x) items = items.concat($$(x)); if (!items.length) return;
      var w = document.createElement("div"); w.className = "mf"; w.innerHTML = '<div class="scrim" data-mfx></div><div class="mf__p" role="dialog" aria-modal="true" aria-label="Filters"><div class="mf__h"><h2>Filters</h2><button class="iconbtn" type="button" data-mfx aria-label="Close">' + SM.icon("x") + '</button></div><div class="mf__b"></div><div class="mf__f"><button class="btn" type="button" data-mfc>Clear all</button><button class="btn btn--primary" type="button" data-mfx>Show results</button></div></div>';
      items.forEach(function (i) { if (i.matches("[data-mf-p]")) { $$('[aria-controls="' + i.id + '"]').concat(i.previousElementSibling || []).forEach(function (o) { o.classList.add("mf-own"); }); return; } var s = i.getAttribute("data-mf-i"); if (s) { var l = document.createElement("span"); l.className = "mf__l"; l.setAttribute("aria-hidden", "true"); l.textContent = s; i.insertBefore(l, i.firstChild); } });
      var b = document.createElement("button"); b.type = "button"; b.className = "btn mf-btn" + (box.hasAttribute("data-mf-icon") ? " mf-btn--icon" : ""); b.setAttribute("aria-haspopup", "dialog"); b.innerHTML = SM.icon("filter") + '<span>Filters</span><span class="count" hidden></span>'; box.appendChild(b); box.appendChild(w);
      var show = function (on) { if (on) box.dispatchEvent(new CustomEvent("mfopen")); w.classList.toggle("is-open", on); document.documentElement.style.overflow = on ? "hidden" : ""; closeFloat(); if (!on) b.focus({ preventScroll: true }); };
      b.addEventListener("click", function (e) { show(true); }); box._mf = { items: items, btn: b, show: show, el: w };
      w.addEventListener("click", function (e) {
        if (e.target.closest("[data-mfx]")) { show(false); SM.mfCount(); return; }
        if (e.target.closest("[data-mfc]")) { var own = box.getAttribute("data-mf"); if (own) $$(own).forEach(function (o) { o.click(); }); items.forEach(function (i) { if (i.hasAttribute("data-mf-on")) $$('[aria-pressed="false"]', i).forEach(function (o) { o.click(); }); var tb = $("[data-tab]", i); if (tb && tb.getAttribute("aria-selected") !== "true") tb.click(); if (!own) $$(".listbox", i).forEach(function (lb) { if (lb.hasAttribute("aria-multiselectable")) $$('[aria-selected="true"]', lb).forEach(function (o) { o.click(); }); else { var o = $("[role=option]", lb); if (o && o.getAttribute("aria-selected") !== "true") o.click(); } }); }); closeFloat(); }
        setTimeout(function () { SM.mfCount(); var f = $$(".listbox, .popover:not([data-mf-p]), .calpop", w).filter(function (m) { return !m.hidden && m.offsetParent; })[0]; if (f) f.scrollIntoView({ block: "nearest" }); }, 0);
      });
    }
    var body = $(".mf__b", box._mf.el); box._mf.items.forEach(function (i) { move(i, body); });
  };
  if ($(".snavsel") && $("#about-btn")) $("#about-btn").setAttribute("data-ph-to", ".snavsel");
  function phone() { $$("[data-mf]").forEach(SM.mf); $$("[data-ph-to]").forEach(function (n) { var to = $(n.getAttribute("data-ph-to")); if (to) move(n, to, true); }); if (!PH.matches) $$(".mf.is-open").forEach(function (x) { x.classList.remove("is-open"); }); SM.mfCount(); }
  PH.addEventListener("change", phone);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $$("[data-mf]").forEach(function (x) { if (x._mf && x._mf.el.classList.contains("is-open")) x._mf.show(false); }); });
  // unsaved: a card with data-save shows its footer when something in it changes
  SM.dirty = function (card, on) { if (!card) return; card.classList.toggle("is-dirty", on); var f = $("[data-savefoot]", card); if (f) f.hidden = !on; var n = $$(".card.is-dirty").length > 0; $$("[data-unsaved]").forEach(function (b) { b.hidden = !n; }); };
  // Cancel puts the card back as it was; Save keeps what is there now
  function snap(c) { $$("input, textarea", c).forEach(function (i) { if (i.type === "checkbox" || i.type === "radio") i.toggleAttribute("checked", i.checked); else if (i.tagName === "TEXTAREA") i.defaultValue = i.value; else i.setAttribute("value", i.value); }); c._snap = c.innerHTML; }
  SM.snap = snap;
  function closeFloat(x) { $$(".menu, .listbox, .popover").forEach(function (m) { if (m !== x && !m.closest("[data-keep]")) { m.hidden = true; var b = m.id && $('[aria-controls="' + m.id + '"]'); if (b) b.setAttribute("aria-expanded", "false"); } }); }
  SM.closeFloat = closeFloat;
  SM.set = function (k) {
    SM.state = k; $$("main").forEach(function (x) { x.style.minHeight = ""; }); document.body.setAttribute("data-state", k); closeFloat(); $$(".sheet, .dlg").forEach(function (x) { x.hidden = true; }); lock();
    $$("[data-go]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-go") === k)); });
    $$("[data-save]").forEach(function (c) { if (c._snap && (c.classList.contains("is-dirty") || c.classList.contains("is-editing"))) c.innerHTML = c._snap; c.classList.remove("is-editing"); SM.dirty(c, false); c.classList.remove("is-dirty"); if (!c._snap) snap(c); });
    $$("[data-show]").forEach(function (e) { e.hidden = e.getAttribute("data-show").split(/\s+/).indexOf(k) < 0; });
    $$("[data-hide]").forEach(function (e) { e.hidden = e.getAttribute("data-hide").split(/\s+/).indexOf(k) >= 0; });
    phone(); $$(".mf.is-open").forEach(function (x) { x.classList.remove("is-open"); }); SM.hooks.forEach(function (f) { f(k); }); SM.icons(); SM.mfCount(); setTimeout(SM.mfCount, 50);
    try { history.replaceState(null, "", "#state=" + k); } catch (e) {}
  };
  document.addEventListener("click", function (ev) {
    var t = ev.target, b;
    if ((b = t.closest("[data-go]"))) { SM.set(b.getAttribute("data-go")); return; }
    if ((b = t.closest("[aria-controls]")) && document.getElementById(b.getAttribute("aria-controls")) && /menu|listbox|popover/.test(document.getElementById(b.getAttribute("aria-controls")).className)) { var m = document.getElementById(b.getAttribute("aria-controls")), was = m.hidden; closeFloat(); m.hidden = !was; b.setAttribute("aria-expanded", String(was)); if (was) SM.fit(m); return; }
    if ((b = t.closest('.sw[role="switch"]:not([data-own])')) && !b.disabled) { b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true")); SM.dirty(b.closest("[data-save]"), true); b.dispatchEvent(new CustomEvent("sw", { bubbles: true })); return; }
    if ((b = t.closest(".listbox [role=option]"))) { var lb = b.closest(".listbox"); if (!lb.hasAttribute("aria-multiselectable")) { $$("[role=option]", lb).forEach(function (o) { o.setAttribute("aria-selected", String(o === b)); }); var tr = $('[aria-controls="' + lb.id + '"] > span'); if (tr) { tr.textContent = b.getAttribute("data-label") || b.textContent.trim(); tr.classList.remove("ph"); } closeFloat(); } else b.setAttribute("aria-selected", String(b.getAttribute("aria-selected") !== "true")); SM.dirty(b.closest("[data-save]"), true); lb.dispatchEvent(new CustomEvent("pick", { bubbles: true, detail: b })); return; }
    if ((b = t.closest("[data-tab]"))) { var mn = b.closest("main"); if (mn) mn.style.minHeight = mn.offsetHeight + "px"; /* a shorter list must not pull the page up under the pointer */ $$("[data-tab]", b.parentNode).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); b.dispatchEvent(new CustomEvent("tab", { bubbles: true, detail: b.getAttribute("data-tab") })); }
    if ((b = t.closest("[data-open]"))) { closeFloat(); SM.open(b.getAttribute("data-open")); return; }
    if ((b = t.closest("[data-close]"))) { SM.close(b.closest(".sheet, .dlg")); }
    if ((b = t.closest("[data-edit]"))) { var c = b.closest(".card"), on = !c.classList.contains("is-editing"); c.classList.toggle("is-editing", on); $$("[data-view]", c).forEach(function (x) { x.hidden = on; }); $$("[data-form]", c).forEach(function (x) { x.hidden = !on; }); b.hidden = on; var sf = $("[data-savefoot]", c); if (sf) sf.hidden = !on; return; }
    if ((b = t.closest("[data-cancel], [data-dosave]"))) { var k = b.closest(".card"), save = b.hasAttribute("data-dosave"); if (save && /error-saving/.test(SM.state)) { SM.toast(b.getAttribute("data-fail") || "Couldn't save. Your changes are still here. Try again.", true); return; } $$("[data-view]", k).forEach(function (x) { x.hidden = false; }); $$("[data-form]", k).forEach(function (x) { x.hidden = true; }); var ed = $("[data-edit]", k); if (ed) ed.hidden = false; k.classList.remove("is-editing"); SM.dirty(k, false); if (save) snap(k); else if (k._snap) k.innerHTML = k._snap; k.dispatchEvent(new CustomEvent(save ? "saved" : "cancelled", { bubbles: true })); if (save) SM.toast(b.getAttribute("data-dosave") || "Saved"); }
    if ((b = t.closest("[data-toast]"))) SM.toast(b.getAttribute("data-toast"), b.hasAttribute("data-toast-error"));
    if (!t.closest(".menu, .listbox, .popover")) closeFloat(); else if (t.closest(".mi")) closeFloat();
  });
  document.addEventListener("input", function (ev) { if (!ev.target.closest("[data-nodirty]")) SM.dirty(ev.target.closest("[data-save]"), true); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { var fl = $$(".menu, .listbox, .popover").filter(function (m) { return !m.hidden && !m.closest("[data-keep]"); }); if (fl.length) { closeFloat(); return; } var o = $$(".sheet, .dlg").filter(function (x) { return !x.hidden; }).pop(); if (o) SM.close(o); } });
  function mk() { document.documentElement.style.setProperty("--mkh", $(".mk").offsetHeight + "px"); }
  window.addEventListener("resize", mk);
  document.addEventListener("DOMContentLoaded", function () { SM.icons(); mk(); var h = (location.hash.match(/state=([\w-]+)/) || [])[1], part = !h && document.getElementById(location.hash.slice(1)); SM.set(h && $('[data-go="' + h + '"]') ? h : $("[data-go]").getAttribute("data-go")); if (part) window.addEventListener("load", function () { part.scrollIntoView({ behavior: "instant" }); }); });
})();
