// Generates the Assistant concept (Designs → Assistant):
//   docs/designs/assistant-student(.html|-app.html)  — the student's chat
//   docs/designs/assistant-advisor(.html|-app.html)  — the advisor's chat
//   docs/designs/assistant-blocks(.html|-app.html)   — every answer block on one page
//
// The idea: one chat instead of many pages. An answer is one sentence plus a live
// block built from the same DS components as the pages; an action is prepared in
// the block, confirmed by the person, and turns into a receipt with a way back.
// The replies are scripted (keyword routing) — there is no model behind them.
//
// Frame: the CX Sidebar + 64px topbar (cx-shell / sidebar.mjs). Behaviour and
// blocks: tools/lib/assistant-client.js, shared by all three files.
// Run: node tools/build-design-assistant.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";
import { X, icon, SHELL_CSS, CX_COLOR_PATHS } from "./lib/cx-shell.mjs";
import { ssCss } from "./lib/ss-css.mjs";
import { SIDEBAR_CSS, SIDEBAR_JS, SIDEBAR_MENU_BUTTON, sidebarHtml } from "./lib/sidebar.mjs";
import { CHECKBOX_CSS, CHOICE_COLOR_PATHS } from "./lib/choice.mjs";
import { TOAST_JS } from "./lib/toast.mjs";
import { settingsButton } from "./lib/app-shell.mjs";
import { renderRootVars } from "./lib/css-vars.mjs";
import { hoverGuard } from "./lib/hover-guard.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const load = (n) => JSON.parse(fs.readFileSync(path.join(root, `tokens/components/${n}.tokens.json`))).component;
const { tokens, resolve, R, D, T, cv, refPath, typoCss, style, dim } = X;
const { bubble } = load("bubble"), { composer } = load("composer"), { avatar } = load("avatar");
const { card, table: tb, stat, alert } = tokens;
const HUES = ["blue", "green", "magenta", "teal", "violet"];
const t = (name, color) => `color: ${cv(color)}; ${typoCss(style(name))}`;
// week-view colours = Badge colours, the Schedule page's own mapping
const KIND = { class: "green", appointment: "violet", workshop: "teal" };

const paths = [
  "text.default", "text.secondary", "text.muted", "text.primary", "icon.secondary", "icon.primary", "icon.success", "icon.danger", "icon.warning", "icon.ai",
  "surface.page", "surface.default", "surface.sunken", "surface.dim", "surface.inverse", "border.default", "border.strong", "border.focus", "border.warning", "bg.primary", "bg.warning", "bg.neutral", "bg.neutralStrong", "fill.primary", "fill.primaryTintActive",
  "tag.gray.tint.bg", "tag.gray.tint.text",
  ...Object.values(KIND).flatMap((h) => [`tag.${h}.tint.bg`, `tag.${h}.tint.text`, `tag.${h}.solid.bg`]),
  ...HUES.flatMap((h) => [`avatar.${h}.bg`, `avatar.${h}.text`]),
  ...[bubble.self.tint.bg, bubble.self.tint.text, bubble.other.bg, bubble.other.border, composer.field.borderHover, composer.rich.bg, composer.rich.border, composer.rich.borderFocus, composer.textColor, composer.placeholderColor].map((n) => refPath(n.$value)),
];

const css = `
/* ============ frame: sidebar | topbar, scrolling thread, composer ============ */
html, body { height: 100%; overflow: hidden; }
.cx { height: 100dvh; min-height: 0; }
.cx__main { height: 100dvh; }
.as-new-top { display: none; }
@media (max-width: 767px) { .as-new-top { display: inline-flex; } }
.as-scroll { flex: 1; min-height: 0; overflow-y: auto; position: relative; scrollbar-width: thin; }
/* the reading column; blocks size themselves by it, not by the window */
.as-col { container-type: inline-size; width: 100%; max-width: calc(${dim(192)} + 2 * ${dim(6)}); margin: 0 auto; padding: 0 ${dim(6)}; }
@media (max-width: 767px) { .as-col { padding: 0 ${dim(4)}; } }
[hidden] { display: none !important; }

/* ============ start: what needs the person today ============ */
.as-home { display: flex; flex-direction: column; gap: ${dim(6)}; padding-block: ${dim(12)} ${dim(8)}; }
@media (max-width: 767px) { .as-home { padding-block: ${dim(6)}; } }
.as-home__title { margin: 0; ${t("title-2xl", "text.default")} }
.as-home__sub { margin: ${dim(1)} 0 0; ${t("body-base", "text.secondary")} }
.as-home__more { display: flex; flex-direction: column; gap: ${dim(3)}; }
.as-home__more h3 { margin: 0; ${t("heading-base", "text.default")} }

/* ============ turns ============ */
#as-thread { display: flex; flex-direction: column; gap: ${dim(10)}; padding-block: ${dim(6)} ${dim(10)}; }
/* the last turn is as tall as the view, so a new question can sit at the top */
.as-turn { display: flex; flex-direction: column; gap: ${dim(4)}; }
.as-turn:last-child { min-height: calc(100dvh - ${dim(60)}); }
.as-turn:not(:last-child) .as-next { display: none; }
.as-me { align-self: flex-end; max-width: 85%; margin: 0; padding: ${D(bubble.paddingY)} ${D(bubble.paddingX)}; border-radius: ${D(bubble.radius)}; background: ${R(bubble.self.tint.bg)}; color: ${R(bubble.self.tint.text)}; ${typoCss(T(bubble.text))} overflow-wrap: anywhere; }
.as-say { margin: 0; max-width: 64ch; ${t("body-md", "text.default")} text-wrap: pretty; }
.as-think { display: flex; align-items: center; gap: ${dim(2)}; ${t("body-base", "text.secondary")} }
.as-think__icon { width: ${dim(5)}; height: ${dim(5)}; color: ${cv("icon.ai")}; animation: as-pulse 1.2s ease-in-out infinite; }
@keyframes as-pulse { 50% { opacity: 0.35; } }
.as-in { animation: as-in 0.24s ease-out; }
@keyframes as-in { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .as-in, .as-think__icon { animation: none; } }
.as-source { display: flex; flex-wrap: wrap; align-items: center; gap: ${dim(1)} ${dim(4)}; margin-top: -${dim(2)}; ${t("body-sm", "text.muted")} }
.as-source a, .as-link { padding: 0; border: none; background: none; font-family: inherit; color: ${cv("text.primary")}; text-decoration: none; cursor: pointer; ${typoCss(style("body-sm"))} }
.as-source a:hover, .as-link:hover { text-decoration: underline; }
.as-source a:focus-visible, .as-link:focus-visible { outline: 2px solid ${cv("border.focus")}; outline-offset: 2px; border-radius: 2px; }
.as-link:disabled { color: ${cv("text.muted")}; cursor: default; text-decoration: none; }
.as-chips { display: flex; flex-wrap: wrap; gap: ${dim(2)}; }
.as-chips .chip { max-width: 100%; }
.as-next .chip, .as-home .chip { height: auto; min-height: ${D(tokens.chip.size.lg.height)}; padding-block: ${dim(1)}; white-space: normal; text-align: left; flex-shrink: 1; }
.as-chipnum { opacity: 0.7; font-variant-numeric: tabular-nums; }

/* ============ composer ============ */
.as-foot { flex-shrink: 0; padding-block: ${dim(3)} calc(${dim(4)} + env(safe-area-inset-bottom)); background: ${cv("surface.page")}; }
.as-composer { display: flex; flex-direction: column; gap: ${dim(2)}; padding: ${dim(2)}; background: ${R(composer.rich.bg)}; border: 1px solid ${R(composer.rich.border)}; border-radius: ${D(card.radius)}; }
.as-composer:hover { border-color: ${R(composer.field.borderHover)}; }
.as-composer:focus-within { border-color: ${R(composer.rich.borderFocus)}; }
.as-composer__row { display: flex; align-items: flex-end; gap: ${dim(2)}; }
.as-composer textarea { flex: 1; min-width: 0; min-height: ${dim(10)}; padding: ${dim(2)}; border: none; outline: none; resize: none; background: transparent; color: ${R(composer.textColor)}; font-family: inherit; ${typoCss(style("body-md"))} }
.as-composer textarea::placeholder { color: ${R(composer.placeholderColor)}; opacity: 1; }
.as-context { display: flex; align-items: center; align-self: flex-start; gap: ${dim(1)}; height: ${dim(8)}; padding-inline-start: ${dim(3)}; border-radius: ${D(card.radius)}; background: ${cv("bg.primary")}; ${t("heading-sm", "text.primary")} }

/* ============ block furniture ============ */
.as-block { width: 100%; }
.as-block:focus { outline: none; }
.as-block.card--flush > .as-block__head { flex-direction: row; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: ${dim(2)} ${dim(4)}; }
.as-block__heading { display: flex; flex-direction: column; gap: ${D(card.headerGap)}; min-width: 0; flex: 1 1 ${dim(60)}; }
.as-block__heading .card__description { max-width: 64ch; }
.as-block__body--pad { display: flex; flex-direction: column; gap: ${dim(5)}; padding: ${D(card.padding)}; }
.as-group { display: flex; flex-direction: column; gap: ${dim(2)}; min-width: 0; }
.as-group h4, .as-fieldset legend, .as-preview h4 { margin: 0; padding: 0; ${t("heading-sm", "text.default")} }
.as-fieldset { margin: 0; padding: 0; border: none; min-width: 0; }
.as-fieldset legend { margin-bottom: ${dim(2)}; }
.as-checks { display: flex; flex-wrap: wrap; gap: ${dim(3)} ${dim(6)}; }
.as-muted { color: ${cv("text.muted")}; }
.as-dl { display: grid; gap: ${dim(2)}; margin: 0; }
.as-dl > div { display: grid; grid-template-columns: ${dim(28)} minmax(0, 1fr); gap: ${dim(4)}; }
.as-dl dt { ${t("body-base", "text.secondary")} }
.as-dl dd { margin: 0; ${t("body-base", "text.default")} overflow-wrap: anywhere; }
.as-dl .badge { margin-inline-start: ${dim(1)}; }
.as-clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; white-space: pre-line; }
.alert.as-alert--warning { background: ${R(alert.role.warning.bg)}; border-color: ${R(alert.role.warning.border)}; }
.as-alert--warning .alert__icon { color: ${cv("icon.warning")}; }
/* rows: status or date | text | action */
.as-rows, .as-notes, .as-legend, .as-agenda { list-style: none; margin: 0; padding: 0; }
.as-row { min-height: ${dim(16)}; display: flex; align-items: center; gap: ${dim(3)}; padding: ${dim(3)} ${D(card.padding)}; border-bottom: 1px solid ${R(card.divider)}; }
.as-row:last-child { border-bottom: none; }
.as-row__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: ${dim("0_5")}; ${t("body-sm", "text.secondary")} }
.as-row__text b { ${t("heading-base", "text.default")} }
.as-row__badges { display: flex; flex-wrap: wrap; gap: ${dim(1)}; }
.as-row--ws { min-height: ${dim(28)}; align-items: flex-start; }
.as-row--ws .as-row__badges { margin-top: ${dim(1)}; }
.as-row__status { flex-shrink: 0; width: ${dim(6)}; height: ${dim(6)}; color: ${cv("icon.secondary")}; }
.as-row__status.is-ok { color: ${cv("icon.success")}; } .as-row__status.is-bad { color: ${cv("icon.danger")}; } .as-row__status.is-wait { color: ${cv("icon.warning")}; }
/* phone: the button drops under the text instead of squeezing it */
@container (max-width: 480px) { .as-row { flex-wrap: wrap; } .as-row > .as-row__text { flex-basis: calc(100% - ${dim(16)}); } .as-row > .btn { margin-inline-start: ${dim(9)}; } .as-row--ws > .btn { margin-inline-start: calc(${dim(12)} + ${dim(3)}); } }
.as-date { flex-shrink: 0; width: ${dim(12)}; height: ${dim(12)}; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: ${D(card.radius)}; background: ${cv("bg.neutral")}; ${typoCss(style("heading-md"))} line-height: 1.2; }
.as-date small { ${t("body-sm", "text.secondary")} line-height: 1.2; }
.as-avatar { flex-shrink: 0; width: ${D(avatar.size.sm.diameter)}; height: ${D(avatar.size.sm.diameter)}; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; ${typoCss(T(avatar.size.sm.initials))} }
${HUES.map((h) => `.as-avatar--${h} { background: ${cv(`avatar.${h}.bg`)}; color: ${cv(`avatar.${h}.text`)}; }`).join("\n")}
.as-person { display: flex; align-items: center; gap: ${dim(3)}; }
.as-people { display: flex; flex-wrap: wrap; gap: ${dim(2)} ${dim(4)}; }
.as-who { display: inline-flex; align-items: center; gap: ${dim(2)}; ${t("body-base", "text.default")} }
.as-who--more { min-height: ${dim(8)}; color: ${cv("text.secondary")}; }
/* receipt */
.as-receipt { gap: ${dim(4)}; }
.as-receipt__top { display: flex; align-items: flex-start; gap: ${dim(3)}; }
.as-receipt__icon { flex-shrink: 0; width: ${dim(6)}; height: ${dim(6)}; color: ${cv("icon.success")}; }
.as-receipt__text { display: flex; flex-direction: column; gap: ${dim(1)}; }
.as-receipt .as-dl, .as-receipt__actions { margin-inline-start: ${dim(9)}; }
@container (max-width: 480px) { .as-receipt .as-dl, .as-receipt__actions { margin-inline-start: 0; } .as-dl > div { grid-template-columns: ${dim(24)} minmax(0, 1fr); gap: ${dim(2)}; } }

/* ============ week ============ */
.as-legend { display: flex; flex-wrap: wrap; gap: ${dim(1)} ${dim(4)}; ${t("body-sm", "text.secondary")} }
.as-legend li { display: inline-flex; align-items: center; gap: ${dim("1_5")}; }
.as-legend b { color: ${cv("text.default")}; font-variant-numeric: tabular-nums; }
.as-dot { flex-shrink: 0; width: ${dim(2)}; height: ${dim(2)}; border-radius: 50%; }
.as-week { display: grid; grid-template-columns: ${dim(14)} repeat(5, minmax(0, 1fr)); padding: 0 ${dim(2)} ${dim(2)} 0; }
.as-week__day { height: ${dim(10)}; display: flex; align-items: center; justify-content: center; gap: ${dim(1)}; ${t("body-sm", "text.secondary")} }
.as-week__day b { color: ${cv("text.default")}; }
.is-today .as-week__day, .is-today .as-week__day b { color: ${cv("text.primary")}; font-weight: ${style("heading-sm").fontWeight}; }
.as-week__track { position: relative; border-inline-start: 1px solid ${cv("border.default")}; background: repeating-linear-gradient(to bottom, ${cv("border.default")} 0 1px, transparent 1px var(--h)); }
.is-today .as-week__track { background-color: ${cv("surface.page")}; }
.as-week__hours { position: relative; margin-top: ${dim(10)}; }
.as-week__hours span { position: absolute; right: ${dim(2)}; transform: translateY(-50%); white-space: nowrap; ${t("body-xs", "text.muted")} }
.as-week__hours span:first-child { transform: none; }
.as-ev { position: absolute; left: 2px; right: 2px; overflow: hidden; display: flex; flex-direction: column; padding: ${dim("0_5")} ${dim(2)}; border-radius: ${X.px(resolve("radius.xs"))}; ${typoCss(style("body-sm"))} }
.as-ev b, .as-ev span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.as-ev--short { padding-block: 0; justify-content: center; }
.as-ev--workshop b { white-space: normal; }
${Object.entries(KIND).map(([k, h]) => `.as-ev--${k} { background: ${cv(`tag.${h}.tint.bg`)}; color: ${cv(`tag.${h}.tint.text`)}; } .as-dot--${k} { background: ${cv(`tag.${h}.solid.bg`)}; }`).join("\n")}
.as-agenda { display: none; }
.as-agenda__day { padding: ${dim(3)} ${D(card.padding)} ${dim(1)}; ${t("heading-sm", "text.secondary")} }
.as-agenda__row { display: flex; align-items: baseline; gap: ${dim(3)}; padding: ${dim(2)} ${D(card.padding)}; }
.as-agenda__row:last-child { padding-bottom: ${dim(4)}; }
.as-agenda__time { flex-shrink: 0; width: ${dim(16)}; ${t("body-sm", "text.default")} white-space: nowrap; font-variant-numeric: tabular-nums; }
@container (max-width: 560px) { .as-week { display: none; } .as-agenda { display: block; } }

/* ============ degree: one hue, dark = done, light = in progress, track = left ============ */
.as-stack { display: flex; gap: 2px; height: ${dim(2)}; }
.as-stack--lg { height: ${dim(4)}; }
.as-stack i { min-width: 0; }
.as-stack i:first-child { border-radius: ${dim(1)} 0 0 ${dim(1)}; } .as-stack i:last-child { border-radius: 0 ${dim(1)} ${dim(1)} 0; }
.is-done { background: ${cv("fill.primary")}; } .is-now { background: ${cv("fill.primaryTintActive")}; } .is-left { background: ${cv("bg.neutralStrong")}; }
.as-key { flex-shrink: 0; width: ${dim(3)}; height: ${dim(3)}; border-radius: 2px; }
.as-legend--values { margin-top: -${dim(2)}; gap: ${dim(2)} ${dim(6)}; ${typoCss(style("body-base"))} }
.as-reqs { display: flex; flex-direction: column; gap: ${dim(4)}; padding-top: ${dim(5)}; border-top: 1px solid ${R(card.divider)}; }
.as-req { display: grid; grid-template-columns: ${dim(40)} minmax(0, 1fr) ${dim(36)}; align-items: center; gap: ${dim(1)} ${dim(4)}; }
.as-req__name { ${t("body-base", "text.default")} } .as-req__note { ${t("body-sm", "text.secondary")} }
@container (max-width: 560px) { .as-req { grid-template-columns: 1fr auto; } .as-req .as-stack { grid-row: 2; grid-column: 1 / -1; } }

/* ============ choosing ============ */
.as-tiles { display: grid; gap: ${dim(2)}; }
.as-section { justify-content: space-between; flex-wrap: wrap; }
.as-section .choice-tile__text { flex: 1 1 ${dim(56)}; }
.as-seats { flex: 0 1 ${dim(44)}; display: flex; flex-direction: column; gap: ${dim("1_5")}; ${t("body-sm", "text.secondary")} }
.as-seats .progress { height: ${dim(1)}; }
.as-days { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: ${dim(2)}; }
.as-days .choice-tile__box { min-height: ${dim(16)}; }

/* ============ student list ============ */
.as-list__bar { padding: ${dim(3)} ${D(card.padding)}; border-bottom: 1px solid ${R(card.divider)}; }
.as-table { width: 100%; border-collapse: collapse; ${t("body-base", "text.default")} }
.as-table th, .as-table td { padding: ${dim(2)} ${dim(3)}; text-align: left; border-bottom: 1px solid ${R(tb.row.divider)}; }
.as-table th { height: ${dim(10)}; ${t("heading-sm", "text.secondary")} white-space: nowrap; }
.as-table td { height: ${dim(14)}; white-space: nowrap; }
.as-table th:first-child, .as-table td:first-child { padding-inline-start: ${D(card.padding)}; } .as-table th:last-child, .as-table td:last-child { padding-inline-end: ${D(card.padding)}; }
.as-table .is-num { text-align: right; font-variant-numeric: tabular-nums; }
.as-table tbody tr:last-child td { border-bottom: none; }
.as-list .as-table tbody tr:hover { background: ${R(tb.row.hoverBg)}; }
.as-list .as-table tbody tr.is-selected { background: ${R(tb.row.selectedBg)}; }
.as-table--plain td { height: ${dim(9)}; padding-block: 0; }
.as-c-check { width: ${dim(10)}; }
.as-table .checkbox { display: flex; }
.as-c-name span { display: block; ${t("body-sm", "text.secondary")} }
.as-c-name .as-link { ${typoCss(style("heading-base"))} color: ${cv("text.default")}; }
.as-list__more:not(:empty) { display: flex; justify-content: center; padding: ${dim(1)}; border-top: 1px solid ${R(card.divider)}; }
/* phone: rows, not a sideways-scrolling table */
@container (max-width: 600px) {
  .as-list .as-table, .as-list .as-table tbody { display: block; }
  .as-list .as-table thead { display: none; }
  .as-list .as-table tr { display: grid; grid-template-columns: auto auto auto minmax(0, 1fr); gap: ${dim(1)} ${dim(3)}; align-items: center; padding: ${dim(3)} ${D(card.padding)}; border-bottom: 1px solid ${R(tb.row.divider)}; }
  .as-list .as-table tr:last-child { border-bottom: none; }
  .as-list .as-table td, .as-list .as-table td:first-child, .as-list .as-table td:last-child { width: auto; height: auto; padding: 0; border: none; text-align: left; }
  .as-list .as-c-check { grid-row: 1 / span 2; align-self: start; padding-top: 2px; }
  .as-list .as-c-name { grid-column: 2 / -1; white-space: normal; }
  .as-list td[data-l]::before { content: attr(data-l) " "; ${t("body-sm", "text.secondary")} }
  .as-list td[data-l="Last contact"] { display: none; }
}

/* ============ charts ============ */
.as-chart { position: relative; height: 220px; }
.as-chart svg { position: absolute; inset: 0; display: block; overflow: visible; }
.as-chart svg:focus { outline: none; } .as-chart svg:focus-visible { outline: 2px solid ${cv("border.focus")}; outline-offset: 4px; border-radius: 4px; }
.as-chart text { ${typoCss(style("body-sm"))} fill: ${cv("text.muted")}; }
.as-chart .as-end { fill: ${cv("text.default")}; }
.as-grid { stroke: ${cv("border.default")}; } .as-cross { stroke: ${cv("border.strong")}; }
.as-refline { stroke: ${cv("text.secondary")}; stroke-width: 1.5; stroke-dasharray: 6 4; }
.as-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.as-line.is-main { stroke: ${cv("fill.primary")}; } .as-line.is-ref { stroke: ${cv("border.strong")}; }
.as-pt { stroke: ${cv("surface.default")}; stroke-width: 2; } .as-pt.is-main { fill: ${cv("fill.primary")}; } .as-pt.is-ref { fill: ${cv("border.strong")}; }
.as-key.is-main { background: ${cv("fill.primary")}; } .as-key.is-ref { background: ${cv("border.strong")}; }
.as-chart__tip { position: absolute; top: 0; z-index: 1; display: flex; flex-direction: column; gap: ${dim(1)}; padding: ${dim(2)} ${dim(3)}; border: 1px solid ${cv("border.default")}; border-radius: ${D(card.radius)}; background: ${cv("surface.default")}; pointer-events: none; white-space: nowrap; ${t("body-sm", "text.secondary")} }
.as-chart__tip b { color: ${cv("text.default")}; } .as-chart__tip span { display: flex; align-items: center; gap: ${dim("1_5")}; }
.as-bars { display: flex; flex-direction: column; gap: ${dim(3)}; }
.as-bar { display: grid; grid-template-columns: ${dim(32)} minmax(0, 1fr) ${dim(6)}; align-items: center; gap: ${dim(3)}; ${t("body-base", "text.default")} }
.as-bar b { text-align: right; font-variant-numeric: tabular-nums; }
.as-bar__track i { display: block; height: ${dim(4)}; border-radius: 0 ${dim(1)} ${dim(1)} 0; background: ${cv("fill.primary")}; }

/* ============ student, message preview ============ */
.as-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: ${dim(3)}; }
.as-stats > div { display: flex; flex-direction: column; gap: ${D(stat.gap)}; }
.as-stat__value { ${t("title-xl", "text.default")} } .as-stat__label { color: ${R(stat.labelColor)}; ${typoCss(T(stat.label))} }
.as-notes { display: flex; flex-direction: column; gap: ${dim(3)}; } .as-notes li { display: flex; align-items: flex-start; gap: ${dim(3)}; }
.as-preview { padding: ${dim(3)} ${dim(4)}; border-radius: ${D(card.radius)}; border: 1px solid ${cv("border.default")}; background: ${cv("surface.page")}; }
.as-preview__bar { display: flex; align-items: center; min-height: ${dim(8)}; } .as-preview__bar h4 { flex: 1; }
.as-preview__text { margin: ${dim(1)} 0 0; white-space: pre-line; ${t("body-base", "text.default")} }

/* ============ gallery ============ */
.as-gallery { overflow: auto; height: 100%; }
.as-gallery__in { max-width: 1400px; margin: 0 auto; padding: ${dim(8)} ${dim(6)} ${dim(16)}; display: flex; flex-direction: column; gap: ${dim(12)}; }
@media (max-width: 767px) { .as-gallery__in { padding: ${dim(6)} ${dim(4)}; } }
.as-gallery h2 { margin: 0; ${t("title-xl", "text.default")} } .as-gallery h2 + p { margin: ${dim(1)} 0 ${dim(5)}; max-width: 64ch; ${t("body-base", "text.secondary")} }
.as-gallery__grid { columns: 2; column-gap: ${dim(8)}; } @media (max-width: 1099px) { .as-gallery__grid { columns: 1; } }
.as-sample { container-type: inline-size; break-inside: avoid; padding-bottom: ${dim(8)}; }
.as-sample > p { margin: 0 0 ${dim(3)}; ${t("body-sm", "text.secondary")} } .as-sample > p b { display: block; ${t("heading-base", "text.default")} }
`;

const client = fs.readFileSync(path.join(root, "tools/lib/assistant-client.js"), "utf8");
const names = [...new Set([...client.matchAll(/\bic\("([a-z_]+)"/g)].map((m) => m[1]))];
const ICONS = Object.fromEntries(names.map((n) => [n, icon(n, "")]));
const clientFor = (mode) => client.replace("__MODE__", mode).replace("__ICONS__", () => JSON.stringify(ICONS));

const allPaths = [...new Set([...CX_COLOR_PATHS, ...CHOICE_COLOR_PATHS, ...paths])];
const allCss = hoverGuard(`${renderRootVars([...allPaths.map((p) => [p, resolve(p)]), ["family.sans", `'${resolve("family.sans")}', sans-serif`]])}
${ssCss(X)}
${SIDEBAR_CSS}
${SHELL_CSS}
${CHECKBOX_CSS}
${css}`);

const page = (title, body, mode) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<link rel="stylesheet" href="../../assets/fonts/plus-jakarta-sans/plus-jakarta-sans.css" />
<style>
${allCss}
</style>
</head>
<body>
${body}
<script>
${TOAST_JS}
${clientFor(mode)}
${mode === "gallery" ? "" : SIDEBAR_JS}
</script>
</body>
</html>
`;

const pin = (label, q) => ({ key: `ask:${q}`, label });
const ROLES = {
  student: {
    user: { name: "Jordan Lee", initials: "JL" },
    sub: "Wednesday, October 14. Three things to know today.",
    brief: [
      ["block", "is-bad", "A hold blocks your spring registration", "Admissions needs your final transcript by November 2", "Fix it", "What’s blocking my registration?"],
      ["event_note", "", "You meet Ava Robinson at 10:30 AM", "Ed Plan Review, Student Services Building", "See my week", "What does my week look like?"],
      ["group", "", "Transfer Application Night is tomorrow", "6:00 PM, Student Union. You’re free and 29 seats are left", "See workshops", "Find a workshop I can go to"],
    ],
    starters: ["How close am I to my degree?", "Find spring classes that finish my degree", "Tell me about PSYC 210", "Book time with my advisor", "Message my advisor"],
    placeholder: "Ask, or say what you need done",
    pinned: [pin("My week", "What does my week look like?")],
    recent: [pin("Classes for spring", "Find spring classes that finish my degree"), pin("Degree progress", "How close am I to my degree?"), pin("Workshops", "Find a workshop I can go to")],
  },
  advisor: {
    user: { name: "Ava Robinson", initials: "AR" },
    sub: "Wednesday, October 14. Three things to know today.",
    brief: [
      ["message", "", "Jordan Lee wrote about dropping MATH 140", "9:42 AM. You meet at 10:30 AM", "Prepare", "Help me prepare for Jordan"],
      ["group", "", "11 advisees haven’t registered for spring", "5 of them have a hold", "Show them", "Who hasn’t registered for spring?"],
      ["event_note", "", "You have 3 appointments", "The next one starts at 10:30 AM", "See my day", "What’s on today?"],
    ],
    starters: ["How is spring registration going?", "Remind everyone who hasn’t registered", "Create an action item for Jordan", "Tell me when a midterm grade drops below C"],
    placeholder: "Ask, or say what you need done",
    pinned: [pin("My day", "What’s on today?")],
    recent: [pin("Spring registration", "How is spring registration going?"), pin("Students with a hold", "Only the ones with a hold"), pin("Midterm grade alert", "Tell me when a midterm grade drops below C")],
  },
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

const chat = (role) => {
  const r = ROLES[role];
  const nav = [
    { key: "new", label: "New chat", icon: "edit" },
    { key: "pinned", label: "Pinned", icon: "push_pin", children: r.pinned },
    { key: "recent", label: "Recent", icon: "chat_bubble", children: r.recent },
    { key: "pages", label: "All pages", icon: "grid_view" },
  ];
  return page("HighPoint Assistant", `<div class="cx has-sidebar">
  ${sidebarHtml({ nav, active: "", open: ["pinned", "recent"], user: r.user, id: "as", theme: "neutral" })}
  <div class="sidebar-scrim"></div>
  <div class="cx__main">
    <header class="cx-topbar">
      ${SIDEBAR_MENU_BUTTON("btn btn--secondary btn--base btn--icon-only")}
      <h1 class="cx-topbar__title" id="as-title">New chat</h1>
      <button class="btn btn--ghost btn--base btn--icon-only as-new-top" type="button" id="as-new" aria-label="New chat">${icon("edit", "btn__icon")}</button>
      ${settingsButton(icon)}
    </header>
    <main class="as-scroll" id="as-scroll">
      <div class="as-col">
        <div class="as-home" id="as-home">
          <div><h2 class="as-home__title">Good morning, ${r.user.name.split(" ")[0]}</h2><p class="as-home__sub">${r.sub}</p></div>
          <section class="card card--flush" aria-label="Today"><ul class="as-rows">
            ${r.brief.map(([ic, cls, title, sub, label, q]) => `<li class="as-row">${icon(ic, `as-row__status ${cls}`)}<span class="as-row__text"><b>${title}</b><span>${sub}</span></span><button class="btn btn--secondary btn--sm" type="button" data-ask="${esc(q)}">${label}</button></li>`).join("\n            ")}
          </ul></section>
          <div class="as-home__more"><h3>You can also ask</h3><div class="as-chips">${r.starters.map((q) => `<button class="chip chip--lg" type="button" data-ask>${q}</button>`).join("")}</div></div>
        </div>
        <div id="as-thread" role="log" aria-live="polite" aria-label="Conversation" hidden></div>
      </div>
    </main>
    <div class="as-foot"><div class="as-col">
      <form class="as-composer" id="as-form">
        <div class="as-context" id="as-context" hidden><span id="as-context-text"></span><button class="btn btn--ghost btn--sm btn--icon-only" type="button" id="as-context-clear" aria-label="Clear selection">${icon("close", "btn__icon")}</button></div>
        <div class="as-composer__row">
          <textarea id="as-input" rows="1" maxlength="8000" placeholder="${r.placeholder}" aria-label="Message the assistant"></textarea>
          <button class="btn btn--primary btn--base btn--icon-only" type="submit" id="as-send" aria-label="Send" disabled>${icon("arrow_upward", "btn__icon")}</button>
        </div>
      </form>
    </div></div>
  </div>
</div>`, role);
};

const GALLERY = [
  ["Show", "The answer is something to look at. The block picks the form the data needs, so nobody reads numbers out of a paragraph.", [
    ["week", "Week", "Anything with days and hours. A list on a phone."],
    ["checklist", "Checklist", "Is something in my way? Only the broken line gets a button."],
    ["degree", "Progress", "Done, in progress and left, as parts of one whole."],
    ["trend", "Trend", "How something changes, against last year. Switches to a table."],
    ["list", "Student list", "Filter, select, then act. The selection also becomes the subject of the next message."],
    ["student", "Student", "What to raise in the meeting comes before the numbers."],
    ["results", "Results", "What a sent message led to."],
  ]],
  ["Choose", "The person picks from real options. Conflicts are shown before the choice, not after it.", [
    ["workshops", "Events", "Each one is already checked against the student’s schedule."],
    ["course", "Course", "Details, sections and seats together."],
    ["book", "Time", "Only the times that work for both people."],
  ]],
  ["Do", "The assistant fills in the form. The person checks it and presses the button; nothing is sent without that.", [
    ["draft", "Message", "A draft to edit, with three tones."],
    ["group", "Group message", "One draft, with a preview of what each student gets."],
    ["action", "Action item", "Filled in from the student’s record."],
    ["rule", "Alert", "A rule in plain words, tested on the last 30 days."],
  ]],
  ["Done", "The block that did the work turns into a receipt, so the chat stays a record of what happened.", [
    ["receipt", "Receipt", "What happened, when and where, and how to take it back."],
  ]],
];
const gallery = page("Assistant answer blocks", `<main class="as-gallery"><div class="as-gallery__in">
${GALLERY.map(([h, p, items]) => `<section><h2>${h}</h2><p>${p}</p><div class="as-gallery__grid">${items.map(([k, name, note]) => `<div class="as-sample"><p><b>${name}</b>${note}</p><div data-block="${k}"></div></div>`).join("\n")}</div></section>`).join("\n")}
</div></main>`, "gallery");

const out = path.join(root, "docs/designs");
const common = "The replies are scripted: about eight tasks per role work, by button or typed in your own words, and anything else gets the list of what does. No AI model or live data is connected.";
const PAGES = [
  ["assistant-student", "Assistant, student", chat("student"), `<b>Concept.</b> One chat instead of many pages, for Jordan Lee, a student. It opens with what needs attention today. Each answer is a sentence plus a working block: register for a workshop, compare sections, book a time, send a message, all without leaving the chat. ${common}`],
  ["assistant-advisor", "Assistant, advisor", chat("advisor"), `<b>Concept.</b> The same chat for Ava Robinson, Jordan’s advisor. Try: who hasn’t registered → select a few → message them → see how the reminder did. Selected students become the subject of the next message you type. ${common}`],
  ["assistant-blocks", "Answer blocks", gallery, `<b>Concept.</b> Every kind of answer the chat can give, side by side and working. Four jobs: show, choose, do, done.`],
];
for (const [slug, title, html, sub] of PAGES) {
  fs.writeFileSync(path.join(out, `${slug}-app.html`), html);
  fs.writeFileSync(path.join(out, `${slug}.html`), renderDesignViewer({ activeKey: slug, title, heading: title, sub, versions: [{ label: "v1", note: "concept", file: `${slug}-app.html` }] }));
  console.log(`wrote docs/designs/${slug}-app.html, ${slug}.html`);
}
