// Turns the notes a prototype carries in its HTML comments into a Markdown file for developers
// (docs/designs/notes/<page>.md, linked from Designs → ARM Page Inventory). Nothing is written by hand here:
// change the note in the prototype and rebuild.
const LIVE = "https://hp-design-brown.vercel.app/designs/";
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]*>/g, "\n").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&[a-z]+;|&#\d+;/g, " ");
const first = (h) => { const t = text(h).split("\n").map((x) => x.trim()).find((x) => /[A-Za-z]{2}/.test(x)); if (t) return t.slice(0, 80); const a = h.match(/aria-label="([^"]+)"/); return a ? a[1].slice(0, 80) : ""; };
const safe = (s) => s.replace(/</g, "&lt;");
const cap = (s) => s === "URL" ? s : s.charAt(0) + s.slice(1).toLowerCase();

function pageNote(raw) {
  return raw.replace(/\t/g, "  ").trim().split("\n").map((l) => {
    const m = l.match(/^([A-Z][A-Z -]{2,})(\s*\([^)]*\))?:\s*(.*)$/);
    return m ? `\n## ${cap(m[1])}\n\n${safe([m[2] && m[2].trim(), m[3]].filter(Boolean).join(" "))}` : safe(l.replace(/^ {2}(?=\S)/, ""));
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function pageNotes({ file, html, rows, title }) {
  const embedded = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const all = [...embedded.matchAll(/<!--([\s\S]*?)-->/g)];
  const heads = all.filter((m) => /^\s*PAGE:/.test(m[1]));
  const states = [...new Map([...embedded.matchAll(/<button[^>]*data-go="([^"]+)"[^>]*>([^<]+)/g)].filter((m) => m.index < (embedded.search(/<main|<h1/) >>> 0)).map((m) => [m[1], m[2].trim()])).entries()];
  const groups = []; let run = [];
  all.forEach((m, i) => {
    const body = m[1].trim().replace(/\s*\n\s*/g, " ");
    if (heads.includes(m) || !/^(ui-next|data|rule|action|state|phone|tablet|desktop|a11y|note|open question)\b/i.test(body)) return;
    run.push(body);
    const end = m.index + m[0].length, next = all[i + 1], gap = embedded.slice(end, next ? next.index : end + 1500);
    if (next && !gap.trim()) return;
    groups.push({ name: first(gap) || first(embedded.slice(end, end + 1500).replace(/<!--[\s\S]*?-->/g, "")), notes: run }); run = [];
  });
  const out = [`# ${title}`, "", `Prototype: ${LIVE}${file}.html`, "", "## Pages it covers", "", "| Page today | In the new design | Where today |", "|---|---|---|",
    ...rows.map((r) => `| ${[r.old, r.now, r.menu].map((x) => (x || "").replace(/\|/g, "/")).join(" | ")} |`), ""];
  if (states.length) out.push("## States to look at", "", ...states.map(([k, l]) => `- [${l}](${LIVE}${file}.html#state=${k})`), "");
  heads.forEach((m) => out.push(pageNote(m[1]), ""));
  if (groups.length) {
    out.push("## Notes on each part", "", "In the order of the page. The title of a group is the first text of the part it describes. `ui-next` names the component to use.", "");
    for (const g of groups) out.push(`### ${safe(g.name) || "Part of the page"}`, "", ...g.notes.map((n) => { const k = n.match(/^([\w-]+(?: question)?):\s*/); return k ? `- **${k[1]}**: ${safe(n.slice(k[0].length))}` : `- ${safe(n)}`; }), "");
  }
  if (!heads.length && !groups.length) out.push("## Notes", "", "This prototype has no written notes. Open it to see the layout, the states and the behaviour.", "");
  return { md: out.join("\n").replace(/\n{3,}/g, "\n\n"), notes: heads.length + groups.length };
}
