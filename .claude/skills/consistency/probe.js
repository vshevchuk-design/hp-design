// Consistency check for hp-design prototypes: every known control is measured in
// the browser and compared with the same control on the design system's own docs
// page, then the pages are compared with each other. Nothing is hardcoded here:
// the expected values are read from docs/*.html on every run.
//
//   const qa = await import('/.claude/skills/consistency/probe.js')
//   await qa.start()   // the ACTIVE list, or { pages: ['advisor-scheduling-app'] }
//   qa.report()        // call again until it says DONE
import { ACTIVE, DIR, listPages, still } from '../mobile-qa/probe.js';

// Differences the user has approved. Format: 'kind|property'. Add a date and a reason.
export const ACCEPTED = new Set([
  'Button outline|iconColor', // grey icon.secondary, the DS page has icon.default (user, 2026-12-16)
]);

const SIZES = { 32: 'sm', 40: 'base', 48: 'lg' };
const btnVariant = (e) => ['primary', 'secondary', 'danger', 'ghost', 'tint'].find((v) => e.classList.contains('btn--' + v)) || 'outline';
const outlined = (e) => parseFloat(e.ownerDocument.defaultView.getComputedStyle(e).borderTopWidth) > 0;
const role = (e) => ({ 'b-neutral': 'neutral', 'badge--neutral': 'neutral', 'b-success': 'success', 'badge--success': 'success', 'b-amber': 'warning', 'badge--amber': 'warning', 'b-danger': 'danger', 'badge--danger': 'danger' })[[...e.classList].find((c) => /^(b-|badge--)/.test(c))] || (e.classList.length === 1 ? 'primary' : null);

// find: selector in prototypes. ref(e, height): which docs specimen it should equal
const KINDS = [
  { name: 'Button', find: '.btn', props: 'pad radius font weight color bg border icon iconColor', ref: (e, h) => SIZES[h] && ['button', `.btn--${btnVariant(e)}.btn--${SIZES[h]}`], tag: (e, h) => `${btnVariant(e)} ${SIZES[h]}` },
  { name: 'IconButton', find: '.iconbtn', props: 'radius border icon iconColor', ref: (e, h) => SIZES[h] && ['button', `.btn--${outlined(e) ? 'outline' : 'ghost'}.btn--${SIZES[h]}`], tag: (e, h) => `${outlined(e) ? 'outline' : 'ghost'} ${SIZES[h]}` },
  { name: 'Select', find: '.select', props: 'pad radius font bg border icon iconColor', ref: (e, h) => SIZES[h] && ['select', h === 40 ? '.select:not(.select--sm):not(.select--lg):not(.select--chips)' : `.select--${SIZES[h]}`, '.select__value'], tag: (e, h) => SIZES[h] },
  { name: 'Search', find: '.search', props: 'pad radius bg border icon iconColor', ref: (e, h) => SIZES[h] && ['search', `.search--${SIZES[h]}`], tag: (e, h) => SIZES[h] },
  { name: 'Input', find: '.tf:has(input)', props: 'radius bg border', ref: () => ['input', '.text-field:not(.text-field--sm):not(.text-field--lg)'], tag: () => 'base' },
  { name: 'Switch', find: '.sw', props: 'height width radius bg', ref: (e) => ['switch', e.classList.contains('is-on') || e.getAttribute('aria-checked') === 'true' ? '.switch__input:checked:not(:disabled) + .switch__track' : '.switch__input:not(:checked):not(:disabled) + .switch__track'], tag: (e) => (e.classList.contains('is-on') || e.getAttribute('aria-checked') === 'true' ? 'on' : 'off') },
  { name: 'Badge', find: '.badge', props: 'height pad radius font weight color bg', ref: (e) => role(e) && ['badge', `.badge--base.badge--tint.badge--role-${role(e)}`], tag: role },
  { name: 'Filter chip', find: '.fchip', props: 'height pad radius font weight', ref: () => ['chip', '.chip--base.chip--toggle'], tag: () => 'base' },
  { name: 'Segmented tab', find: '.seg .tab, .seg > button', props: 'pad radius font weight color bg', ref: (e, h) => SIZES[h] && ['tabs', `.tab--segmented.tab--${SIZES[h]}${e.getAttribute('aria-selected') === 'true' ? '.tab--active' : ':not(.tab--active)'}`, '.tab__label'], tag: (e, h) => `${SIZES[h]}${e.getAttribute('aria-selected') === 'true' ? ' active' : ''}` },
  { name: 'Underline tab', find: '.utab', props: 'height pad font weight color', ref: (e) => ['tabs', `.tab--underline.tab--base${e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-current') ? '.tab--active' : ':not(.tab--active)'}`, '.tab__label'], tag: (e) => (e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-current') ? 'active' : 'rest') },
  { name: 'Table header', find: 'thead th', props: 'font weight color', ref: () => ['table', '.table__th'], tag: () => '' },
  { name: 'Menu item', find: '.mi:not(.mi--danger)', props: 'pad radius font weight color', ref: () => ['dropdown-menu', '.dropdown-menu__item'], tag: () => '' },
  { name: 'Listbox option', find: '.listbox .opt:not([aria-selected=true])', props: 'pad radius font color', ref: () => ['listbox', '.listbox__option:not([aria-selected=true])'], tag: () => '' },
  { name: 'Dialog', find: '.dlg__win', props: 'radius bg', ref: () => ['dialog', '.dialog'], tag: () => '' },
];

// Parts the DS has no single specimen for: compare the pages with each other instead
const SHARED = [
  ['Top bar height', '.topbar', (e) => Math.round(e.getBoundingClientRect().height) + 'px'],
  ['Top bar side padding', '.topbar', (e, s) => s.paddingLeft],
  ['Page title size', '.topbar h1, .topbar__t b', (e, s) => `${s.fontSize}/${s.fontWeight}`],
  ['Card radius', '.card', (e, s) => s.borderTopLeftRadius],
  ['Card border', '.card', (e, s) => hex(s.borderTopColor)],
  ['Table cell side padding', 'tbody td:first-child', (e, s) => s.paddingLeft],
  ['Dialog padding', '.dlg__win', (e, s) => s.paddingLeft],
  ['Dialog title size', '.dlg__win h2', (e, s) => `${s.fontSize}/${s.fontWeight}`],
  ['Side panel title size', '.sheet__head h2', (e, s) => `${s.fontSize}/${s.fontWeight}`],
  ['Empty state', '.empty > span', (e, s) => `${hex(s.backgroundColor)} ${s.fontSize} radius ${s.borderTopLeftRadius}`],
];

// Every control must BE a DS component. These are the prototype classes that stand
// for one; a control outside this list is home-made, however similar it looks.
const FROM_DS = [...KINDS.map((k) => k.find), '.search *', '.tf *', '.chip', '.chip button', '.linkbtn', '.rowbtn', '.sorth', '.thb', '.cbx *', '.sw *', '.crow input', '.pages button', '.toast button', '.stepin *', '.infobtn', '.swbtn', '.opt', '.mi',
  // the DS's own class names, used as they are in the assistant pages
  '[class*="checkbox__"]', '[class*="choice-tile__"]', '[class*="text-field__"]', '.tab', '[class*="sidebar__"]', '.as-composer__row *'].join(',');
// What a home-made control most likely should have been
const SHOULD_BE = [
  ['select', 'Select (native list used)'], ['input[type=date],input[type=time]', 'Date picker / Time picker (native used)'],
  ['.segsm *, .modes *, .mode', 'Tabs, segmented'], ['.checkl, .check, .toggle', 'Checkbox'], ['.choice, .tile', 'Choice tile'],
  ['.mcal__g *, .cal__day, .cal__nav, .dayb', 'Calendar / Date picker'], ['.dp__trigger', 'Date picker'], ['.timeb', 'Time picker or Chip'],
  ['.back, .backl, .backlink', 'Button, link'], ['.stp', 'Stepper'], ['.fsec__h', 'Collapsible / Accordion'], ['.settings-btn, [class*=close]', 'Button, icon only'],
  ['textarea', 'Input, text area'], ['.pick *', 'Chip, removable'], ['.topsearch', 'Search'],
  ['.acc__h', 'Accordion'], ['.fold, .job__h', 'Collapsible'], ['.sort, .sortb', 'Table, sort header'],
];

let run = null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function hex(c) {
  const m = c.match(/[\d.]+/g);
  if (!m || m[3] === '0') return 'none';
  return '#' + m.slice(0, 3).map((x) => Math.round(+x).toString(16).padStart(2, '0')).join('') + (m[3] ? '@' + m[3] : '');
}
const near = (a, b) => {
  if (a === b) return true;
  if ([a, b].sort().join() === '#ffffff,none') return true; // transparent on a white card looks the same
  if (!/^#\w{6}$/.test(a) || !/^#\w{6}$/.test(b)) return false;
  return [1, 3, 5].every((i) => Math.abs(parseInt(a.substr(i, 2), 16) - parseInt(b.substr(i, 2), 16)) <= 3);
};

function textElement(e) {
  const walk = e.ownerDocument.createTreeWalker(e, 4);
  while (walk.nextNode()) if (walk.currentNode.nodeValue.trim()) return walk.currentNode.parentElement;
  return e;
}

function read(e, textSel) {
  const win = e.ownerDocument.defaultView;
  const s = win.getComputedStyle(e);
  const text = win.getComputedStyle((textSel && e.querySelector(textSel)) || textElement(e));
  const svg = e.querySelector('svg');
  const g = svg && win.getComputedStyle(svg);
  const paints = svg ? [...svg.querySelectorAll('path')].map((p) => hex(win.getComputedStyle(p).fill)).filter((c) => c !== 'none') : [];
  const r = e.getBoundingClientRect();
  const line = parseFloat(s.borderTopWidth) ? hex(s.borderTopColor) : 'none';
  return {
    height: Math.round(r.height) + 'px', width: Math.round(r.width) + 'px', pad: s.paddingLeft,
    radius: parseFloat(s.borderTopLeftRadius) >= r.height / 2 && r.height ? 'round' : s.borderTopLeftRadius,
    font: text.fontSize, weight: text.fontWeight, color: hex(text.color), bg: hex(s.backgroundColor), border: line,
    icon: g ? g.width : null, iconColor: paints[0] || null,
  };
}

async function open(src) {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;left:0;top:0;border:0;width:1280px;height:900px';
  f.src = src;
  const ok = new Promise((yes, no) => { f.onload = yes; setTimeout(() => no(new Error('did not load in 20s')), 20000); });
  document.body.append(f);
  await ok;
  await sleep(300);
  still(f.contentDocument);
  return f;
}

// The first resting specimen on the docs page is the reference
const refs = new Map();
const docs = new Map();
async function reference([page, sel, textSel], needIcon) {
  const key = `${page}|${sel}|${needIcon}`;
  if (refs.has(key)) return refs.get(key);
  if (!docs.has(page)) docs.set(page, open(`/docs/${page}.html`));
  const doc = (await docs.get(page)).contentDocument;
  const rest = [...doc.querySelectorAll(sel)].filter((e) => !/hover|active-demo|focus|disabled|pressed/.test(e.className.replace('tab--active', '')) && !e.matches(':disabled,[aria-disabled=true],[aria-expanded=true]'));
  const el = (needIcon && rest.find((e) => e.querySelector('svg'))) || rest[0];
  const value = el ? read(el, textSel) : null;
  refs.set(key, value);
  return value;
}

async function checkPage(name, me) {
  let frame;
  try {
    const html = await (await fetch(`${DIR}${name}.html`)).text();
    const used = [...html.matchAll(/ui-next:\s*([A-Z][A-Za-z]+|none|toast)\b/g)].map((m) => m[1]);
    if (!used.length) me.noNotes.add(name);
    for (const n of used) if (n !== 'none' && !me.names.has(n) && !me.gallery.includes(n.toLowerCase())) addTo(me.badNames, n, n, '', name, name);
    frame = await open(`${DIR}${name}.html`);
    if (frame.contentDocument.querySelector('iframe')) throw new Error('viewer page: check its -app file instead');
    const count = frame.contentDocument.querySelectorAll('.mk button').length;
    const seen = new Set();
    let controls = 0;
    for (let i = 0; i < Math.max(count, 1); i++) {
      let state = 'as opened';
      if (count) {
        const b = frame.contentDocument.querySelectorAll('.mk button')[i];
        if (!b) continue;
        state = b.textContent.trim();
        b.click();
        await sleep(100);
      }
      const doc = frame.contentDocument;
      const win = frame.contentWindow;
      still(doc);
      const visible = (e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('.mk') && e.getBoundingClientRect().height > 1;
      for (const k of KINDS) {
        for (const e of doc.querySelectorAll(k.find)) {
          if (!visible(e) || e.matches(':disabled,[aria-disabled=true],[aria-expanded=true],:has(input:disabled),:has(input[readonly]),.is-invalid,:focus,:focus-within')) continue;
          const h = Math.round(e.getBoundingClientRect().height);
          const mine = read(e);
          const tag = k.tag(e, h);
          const sign = k.name + tag + h + JSON.stringify(mine);
          if (seen.has(sign)) continue; // identical control already compared on this page
          seen.add(sign);
          controls++;
          const where = k.ref(e, h);
          const example = `${name} · ${state} · "${(e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 24)}"`;
          if (!where) {
            if (SIZES[h] === undefined && k.name !== 'Badge') addTo(me.drift, `${k.name}|height`, `${h}px`, '32 / 40 / 48px', name, example);
            continue;
          }
          const want = await reference(where, !!mine.icon);
          if (!want) { me.noRef.add(`${k.name} ${tag}: ${where[1]} not on docs/${where[0]}.html`); continue; }
          for (const p of k.props.split(' ')) {
            const a = mine[p];
            const b = want[p];
            if (/pad|font|weight|^color/.test(p) && !e.innerText.trim()) continue; // icon-only: square, no label
            if (a == null || b == null || near(a, b) || ACCEPTED.has(`${k.name}|${p}`) || ACCEPTED.has(`${k.name} ${String(tag).split(' ')[0]}|${p}`)) continue;
            addTo(me.drift, `${k.name}${tag ? ' ' + tag : ''}|${p}`, a, b, name, example);
          }
        }
      }
      for (const e of doc.querySelectorAll('button,select,input:not([type=hidden]),textarea,[role=button],[role=tab],[role=switch],[role=checkbox],[role=radio],[onclick]')) {
        if (!visible(e) || e.matches(FROM_DS)) continue;
        const cls = [...e.classList][0] ? `.${[...e.classList][0]}` : `${e.tagName.toLowerCase()} in .${[...(e.parentElement.classList)][0] || e.parentElement.tagName.toLowerCase()}`;
        const hint = SHOULD_BE.find(([s]) => e.matches(s));
        addTo(me.homemade, cls, cls, hint ? hint[1] : 'no obvious match, look', name, `${name} · ${state} · "${(e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 24)}"`);
      }
      for (const [title, sel, fn] of SHARED) {
        for (const e of doc.querySelectorAll(sel)) {
          if (!visible(e)) continue;
          const v = fn(e, win.getComputedStyle(e));
          const row = me.shared.get(title) || new Map();
          if (!row.has(v)) row.set(v, new Set());
          row.get(v).add(name);
          me.shared.set(title, row);
        }
      }
      for (const e of doc.body.querySelectorAll('*')) {
        if (e.closest('.mk') || !e.checkVisibility()) continue;
        const s = win.getComputedStyle(e);
        const used = [s.color, s.backgroundColor, parseFloat(s.borderTopWidth) ? s.borderTopColor : 'rgba(0,0,0,0)'];
        for (const c of used) {
          const x = hex(c);
          if (/^#\w{6}$/.test(x) && !me.palette.some((p) => near(p, x))) addTo(me.colors, x, x, '', name, `${name} · ${state} · ${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).split(' ')[0]}`);
        }
        if (e.tagName === 'path' && !e.closest('[class*="recharts"]')) { // charts draw paths too
          const d = e.getAttribute('d');
          if (d && d.length > 20 && !me.icons.includes(d)) addTo(me.shapes, d.slice(0, 28), 'icon', '', name, `${name} · ${state} · ${e.closest('[class]')?.parentElement?.className || ''}`);
        }
      }
    }
    me.pages.push(`${name} (${Math.max(count, 1)} states, ${controls} different controls)`);
  } catch (err) {
    me.failed.push(`${name}: ${err.message}`);
  } finally {
    frame?.remove();
    me.done++;
  }
}

function addTo(map, key, got, want, page, example) {
  const id = `${key}|${got}`;
  const f = map.get(id) || { key, got, want, pages: new Set(), example };
  f.pages.add(page);
  map.set(id, f);
}

export async function start({ pages = ACTIVE } = {}) {
  const { names, unmatched } = await listPages(pages);
  const tokens = await (await fetch('/tokens/primitives/color.tokens.json')).text();
  const iconsPage = await (await fetch('/docs/icons.html')).text();
  const me = {
    total: names.length, done: 0, pages: [], failed: [], unmatched, ended: null, started: Date.now(),
    drift: new Map(), shared: new Map(), colors: new Map(), shapes: new Map(), noRef: new Set(),
    palette: [...new Set((tokens.match(/#[0-9a-fA-F]{6}\b/g) || []).map((x) => x.toLowerCase())), '#ffffff', '#000000'], icons: iconsPage,
  };
  // component names allowed in ui-next notes: the list in the standing instructions
  const rules = await (await fetch('/exports/page-mockups/PROJECT-INSTRUCTIONS.md')).text();
  me.names = new Set(rules.split('UI-NEXT COMPONENTS')[1].split('KEY SETTINGS')[0].match(/\b(?:[A-Z][A-Za-z]+|toast)\b/g));
  me.gallery = (await (await fetch('/.claude/skills/consistency/ui-next-gallery.md')).text()).split('## Measured')[0].toLowerCase().split(/[,;:()\n]/).map((x) => x.replace(/[^a-z]/g, ''));
  me.homemade = new Map();
  me.badNames = new Map();
  me.noNotes = new Set();
  run = me;
  const queue = [...names];
  Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await checkPage(queue.shift(), me); })).then(async () => {
    for (const f of docs.values()) (await f).remove();
    docs.clear();
    me.ended = Date.now();
  });
  return `started: ${names.length} page(s)${unmatched.length ? `; NO MATCH: ${unmatched.join(', ')}` : ''}`;
}

const some = (set, n = 3) => [...set].slice(0, n).join(', ') + (set.size > n ? ` +${set.size - n}` : '');

export function report() {
  if (!run) return 'nothing started';
  if (!run.ended) return `RUNNING ${run.done}/${run.total}`;
  const out = [`DONE ${run.total} page(s), ${Math.round((run.ended - run.started) / 1000)}s`];
  for (const f of [...run.failed, ...run.unmatched]) out.push(`NOT CHECKED ${f}`);
  for (const f of run.noRef) out.push(`NO REFERENCE ${f}`);
  const made = [...run.homemade.values()].sort((a, b) => b.pages.size - a.pages.size);
  out.push(`\nNOT A DS COMPONENT (${made.length}): home-made controls, however close they look`);
  for (const f of made) out.push(`  ${f.got} → ${f.want} — ${f.pages.size} page(s), e.g. ${f.example}`);
  if (run.badNames.size) out.push('\nNOT A UI-NEXT NAME in the notes');
  for (const f of run.badNames.values()) out.push(`  ${f.got} — ${some(f.pages)}`);
  if (run.noNotes.size) out.push(`\nNO ui-next NOTES: ${some(run.noNotes, 9)}`);
  const drift = [...run.drift.values()].sort((a, b) => b.pages.size - a.pages.size);
  out.push(`\nDIFFERENT FROM THE DESIGN SYSTEM (${drift.length})`);
  for (const f of drift) out.push(`  ${f.key.replace('|', ' ')}: ${f.got}, DS ${f.want} — ${f.pages.size} page(s), e.g. ${f.example}`);
  out.push('\nDIFFERENT BETWEEN PAGES');
  for (const [title, row] of run.shared) {
    if (row.size < 2) continue;
    out.push(`  ${title}: ${[...row].sort((a, b) => b[1].size - a[1].size).map(([v, p]) => `${v} on ${p.size} (${some(p, 2)})`).join(' | ')}`);
  }
  const colors = [...run.colors.values()].sort((a, b) => b.pages.size - a.pages.size);
  out.push(`\nCOLOURS NOT IN THE PALETTE (${colors.length})`);
  for (const f of colors.slice(0, 25)) out.push(`  ${f.got} — ${f.pages.size} page(s), e.g. ${f.example}`);
  const shapes = [...run.shapes.values()].sort((a, b) => b.pages.size - a.pages.size);
  out.push(`\nICONS NOT ON docs/icons.html (${shapes.length})`);
  for (const f of shapes.slice(0, 25)) out.push(`  ${f.key}… — ${f.pages.size} page(s), e.g. ${f.example}`);
  out.push(`\nCHECKED: ${run.pages.sort().join('; ')}`);
  return out.join('\n');
}
