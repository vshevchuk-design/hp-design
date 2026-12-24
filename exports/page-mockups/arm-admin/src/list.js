// mockup-only: one list with search, sorting, rows per page, cards below 1024px (the .mcards table).
// SM.list({ el:"#rows", rows:()=>[…], cols:[{h:"Name", cell:r=>html, sort:r=>value, w:"30%", cls:""}], match:(r,q)=>bool, sort:["Name",1],
//   acts:r=>html, actsW:"120px", size:25, none:"No … match your search", empty:"No … yet", foot:"#pager" }) → { draw(), reset(), q, page, size, sort }
SM.list = function (o) {
  var $ = SM.$, esc = SM.esc, ic = SM.icon, uid = "l" + Math.random().toString(36).slice(2, 7), L = { q: "", page: 1, size: o.size || 25, sort: o.sort && o.sort.slice() };
  L.reset = function () { L.q = ""; L.page = 1; L.size = o.size || 25; L.sort = o.sort && o.sort.slice(); if (o.search) $(o.search).value = ""; L.draw(); };
  L.draw = function () {
    var el = $(o.el), ft = o.foot && $(o.foot), q = L.q.trim().toLowerCase(), all = o.rows(), rows = all.filter(function (r) { return !q || !o.match || o.match(r, q); }).slice();
    var c = L.sort && o.cols.filter(function (x) { return x.h === L.sort[0]; })[0];
    if (c && c.sort) rows.sort(function (a, b) { var x = c.sort(a), y = c.sort(b); return (typeof x === "number" ? x - y : String(x).localeCompare(String(y))) * L.sort[1]; });
    if (ft) ft.innerHTML = "";
    if (!rows.length) { el.innerHTML = '<div class="empty"><span>' + esc(all.length ? o.none : o.empty) + "</span></div>"; return; }
    var pages = Math.ceil(rows.length / L.size); L.page = Math.max(1, Math.min(L.page, pages)); var at = (L.page - 1) * L.size, show = rows.slice(at, at + L.size);
    el.innerHTML = '<div class="tablewrap mcards"><table><colgroup>' + o.cols.map(function (x) { return "<col" + (x.w ? ' style="width:' + x.w + '"' : "") + ">"; }).join("") + (o.acts ? '<col style="width:' + (o.actsW || "104px") + '">' : "") + "</colgroup><thead><tr>" +
      o.cols.map(function (x) { var on = L.sort && L.sort[0] === x.h; return "<th" + (x.right ? ' class="right"' : "") + (on ? ' aria-sort="' + (L.sort[1] > 0 ? "ascending" : "descending") + '"' : "") + ">" + (x.sort ? '<button class="sorth" type="button" data-lsort="' + esc(x.h) + '">' + esc(x.h) + ic("chevD") + "</button>" : esc(x.h)) + "</th>"; }).join("") + (o.acts ? '<th><span class="vh">Actions</span></th>' : "") + "</tr></thead><tbody>" +
      show.map(function (r) { return "<tr>" + o.cols.map(function (x, i) { return "<td" + (i && !x.top ? ' data-label="' + esc(x.h) + '"' : "") + ' class="' + (x.top ? "mc-top " : "") + (x.right ? "right num " : "") + (x.cls || "") + '">' + x.cell(r) + "</td>"; }).join("") + (o.acts ? '<td class="act mc-full">' + o.acts(r) + "</td>" : "") + "</tr>"; }).join("") + "</tbody></table></div>";
    if (!ft) return;
    var win = []; for (var i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - L.page) < 2) win.push(i); else if (win[win.length - 1] !== 0) win.push(0);
    ft.innerHTML = '<div class="foot"><span class="rpp"><span id="' + uid + 'l">Rows per page</span><span class="pos"><button class="select" type="button" aria-labelledby="' + uid + 'l" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + uid + '"><span>' + L.size + "</span>" + ic("chevD") + '</button><span class="listbox listbox--up" role="listbox" id="' + uid + '" hidden>' + [25, 50, 100].map(function (n) { return '<button class="opt" type="button" role="option" aria-selected="' + (n === L.size) + '">' + n + "</button>"; }).join("") + '</span></span></span><span class="pager"><span class="num">' + (at + 1) + "–" + (at + show.length) + " of " + rows.length + '</span><span class="pages"><button type="button" aria-label="Previous page" data-lpg="' + (L.page - 1) + '"' + (L.page < 2 ? " disabled" : "") + ">" + ic("chevL") + "</button>" + win.map(function (n) { return n ? '<button type="button" data-lpg="' + n + '"' + (n === L.page ? ' aria-current="page"' : "") + ">" + n + "</button>" : "<span>…</span>"; }).join("") + '<button type="button" aria-label="Next page" data-lpg="' + (L.page + 1) + '"' + (L.page >= pages ? " disabled" : "") + ">" + ic("chev") + "</button></span></span></div>";
  };
  document.addEventListener("click", function (e) {
    var b; if ((b = e.target.closest("[data-lsort]")) && $(o.el).contains(b)) { var h = b.getAttribute("data-lsort"); L.sort = [h, L.sort && L.sort[0] === h ? -L.sort[1] : 1]; L.page = 1; L.draw(); }
    else if ((b = e.target.closest("[data-lpg]")) && o.foot && $(o.foot).contains(b)) { L.page = +b.getAttribute("data-lpg"); L.draw(); }
  });
  document.addEventListener("pick", function (e) { if (e.target.id === uid) { L.size = +e.detail.textContent; L.page = 1; L.draw(); } });
  if (o.search) $(o.search).addEventListener("input", function () { L.q = this.value; L.page = 1; L.draw(); });
  return L;
};
// the current section tab is scrolled into view on narrow screens
document.addEventListener("DOMContentLoaded", function () { var n = SM.$(".sectabs"), c = n && SM.$("[aria-current]", n); if (c) n.scrollLeft = c.offsetLeft - (n.clientWidth - c.offsetWidth) / 2; });
