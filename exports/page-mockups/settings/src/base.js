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
  // unsaved: a card with data-save shows its footer when something in it changes
  SM.dirty = function (card, on) { if (!card) return; card.classList.toggle("is-dirty", on); var f = $("[data-savefoot]", card); if (f) f.hidden = !on; var n = $$(".card.is-dirty").length > 0; $$("[data-unsaved]").forEach(function (b) { b.hidden = !n; }); };
  // Cancel puts the card back as it was; Save keeps what is there now
  function snap(c) { $$("input, textarea", c).forEach(function (i) { if (i.type === "checkbox" || i.type === "radio") i.toggleAttribute("checked", i.checked); else if (i.tagName === "TEXTAREA") i.defaultValue = i.value; else i.setAttribute("value", i.value); }); c._snap = c.innerHTML; }
  SM.snap = snap;
  function closeFloat(x) { $$(".menu, .listbox, .popover").forEach(function (m) { if (m !== x && !m.closest("[data-keep]")) { m.hidden = true; var b = m.id && $('[aria-controls="' + m.id + '"]'); if (b) b.setAttribute("aria-expanded", "false"); } }); }
  SM.closeFloat = closeFloat;
  SM.set = function (k) {
    SM.state = k; document.body.setAttribute("data-state", k); closeFloat(); $$(".sheet, .dlg").forEach(function (x) { x.hidden = true; }); lock();
    $$("[data-go]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-go") === k)); });
    $$("[data-save]").forEach(function (c) { if (c._snap && (c.classList.contains("is-dirty") || c.classList.contains("is-editing"))) c.innerHTML = c._snap; c.classList.remove("is-editing"); SM.dirty(c, false); c.classList.remove("is-dirty"); if (!c._snap) snap(c); });
    $$("[data-show]").forEach(function (e) { e.hidden = e.getAttribute("data-show").split(/\s+/).indexOf(k) < 0; });
    $$("[data-hide]").forEach(function (e) { e.hidden = e.getAttribute("data-hide").split(/\s+/).indexOf(k) >= 0; });
    SM.hooks.forEach(function (f) { f(k); }); SM.icons();
    try { history.replaceState(null, "", "#state=" + k); } catch (e) {}
  };
  document.addEventListener("click", function (ev) {
    var t = ev.target, b;
    if ((b = t.closest("[data-go]"))) { SM.set(b.getAttribute("data-go")); return; }
    if ((b = t.closest("[aria-controls]")) && document.getElementById(b.getAttribute("aria-controls")) && /menu|listbox|popover/.test(document.getElementById(b.getAttribute("aria-controls")).className)) { var m = document.getElementById(b.getAttribute("aria-controls")), was = m.hidden; closeFloat(); m.hidden = !was; b.setAttribute("aria-expanded", String(was)); if (was) SM.fit(m); return; }
    if ((b = t.closest('.sw[role="switch"]')) && !b.disabled) { b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true")); SM.dirty(b.closest("[data-save]"), true); b.dispatchEvent(new CustomEvent("sw", { bubbles: true })); return; }
    if ((b = t.closest(".listbox [role=option]"))) { var lb = b.closest(".listbox"); if (!lb.hasAttribute("aria-multiselectable")) { $$("[role=option]", lb).forEach(function (o) { o.setAttribute("aria-selected", String(o === b)); }); var tr = $('[aria-controls="' + lb.id + '"] > span'); if (tr) { tr.textContent = b.getAttribute("data-label") || b.textContent.trim(); tr.classList.remove("ph"); } closeFloat(); } else b.setAttribute("aria-selected", String(b.getAttribute("aria-selected") !== "true")); SM.dirty(b.closest("[data-save]"), true); lb.dispatchEvent(new CustomEvent("pick", { bubbles: true, detail: b })); return; }
    if ((b = t.closest("[data-tab]"))) { $$("[data-tab]", b.parentNode).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); b.dispatchEvent(new CustomEvent("tab", { bubbles: true, detail: b.getAttribute("data-tab") })); }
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
  document.addEventListener("DOMContentLoaded", function () { SM.icons(); mk(); var h = (location.hash.match(/state=([\w-]+)/) || [])[1]; SM.set(h && $('[data-go="' + h + '"]') ? h : $("[data-go]").getAttribute("data-go")); });
})();
