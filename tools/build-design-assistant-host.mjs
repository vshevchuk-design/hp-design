// Generates "HighPoint inside ChatGPT and Claude" (Designs → Assistant):
//   docs/designs/assistant-host(.html|-app.html)         — the bridge: HighPoint as an app in someone else's chat
//   docs/designs/assistant-live-blocks(.html|-app.html)  — every live block on one page
//
// The frame around the conversation is a neutral drawing of a general AI chat in two skins
// (named in text, no logos, marked as a mockup). Its colours are NOT ours: they live in HOST below as
// --host-* variables, the one place on these pages with literal colours. Everything inside a HighPoint
// block uses DS tokens. Behaviour and blocks: tools/lib/assistant-host-client.js.
// Run: node tools/build-design-assistant-host.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderDesignViewer } from "./lib/design-viewer.mjs";
import { X, icon, CX_COLOR_PATHS } from "./lib/cx-shell.mjs";
import { ssCss } from "./lib/ss-css.mjs";
import { SLIDER_CSS, SLIDER_COLOR_PATHS } from "./lib/slider.mjs";
import { TOAST_JS } from "./lib/toast.mjs";
import { renderRootVars } from "./lib/css-vars.mjs";
import { hoverGuard } from "./lib/hover-guard.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { avatar } = JSON.parse(fs.readFileSync(path.join(root, "tokens/components/avatar.tokens.json"))).component;
const { tokens, resolve, R, D, T, cv, typoCss, style, dim } = X;
const { card } = tokens;
const t = (name, color) => `color: ${cv(color)}; ${typoCss(style(name))}`;
const rad = (k) => X.px(resolve(`radius.${k}`));
const AV = ["blue", "green", "magenta", "teal", "violet"];
const HUES = ["blue", "green", "violet", "teal", "magenta"];

const HOST = {
  chatgpt: { bg: "#ffffff", side: "#f9f9f9", text: "#0d0d0d", muted: "#5d5d5d", line: "#e5e5e5", bubble: "#f4f4f4", composer: "#ffffff", send: "#0d0d0d", "send-text": "#ffffff", hover: "#ececec", radius: "28px", font: "ui-sans-serif, -apple-system, system-ui, 'Segoe UI', sans-serif", say: "ui-sans-serif, -apple-system, system-ui, 'Segoe UI', sans-serif" },
  claude: { bg: "#faf9f5", side: "#f5f4ed", text: "#141413", muted: "#5e5d59", line: "#e3e1d8", bubble: "#f0eee6", composer: "#ffffff", send: "#b8532f", "send-text": "#ffffff", hover: "#ebe9df", radius: "20px", font: "ui-sans-serif, -apple-system, system-ui, 'Segoe UI', sans-serif", say: "ui-serif, Georgia, 'Times New Roman', serif" },
};

const paths = [
  "text.default", "text.secondary", "text.muted", "text.primary", "text.onFill", "text.success", "text.warning", "text.danger", "icon.default", "icon.secondary", "icon.primary", "icon.success", "icon.danger", "icon.warning",
  "surface.page", "surface.default", "surface.sunken", "surface.dim", "surface.overlay", "surface.brand", "border.default", "border.strong", "border.focus", "border.primary", "border.danger", "border.warning", "bg.primary", "bg.primaryHover", "bg.success", "bg.warning", "bg.danger", "bg.neutral", "bg.neutralStrong",
  "fill.primary", "fill.primaryHover", "fill.primaryActive", "fill.primaryTint", "fill.primaryTintHover", "fill.primaryTintActive", "fill.success", "fill.warning", "fill.danger",
  ...HUES.flatMap((h) => [`tag.${h}.tint.bg`, `tag.${h}.tint.text`, `tag.${h}.solid.bg`]), ...AV.flatMap((h) => [`avatar.${h}.bg`, `avatar.${h}.text`]),
];
const ring = `outline: 2px solid ${cv("border.focus")}; outline-offset: 2px;`;
const hatch = `repeating-linear-gradient(135deg, ${cv("bg.neutralStrong")} 0 4px, ${cv("surface.dim")} 4px 8px)`;

const css = `
[hidden] { display: none !important; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* ============ the host chat (not ours): --host-* only ============ */
${Object.entries(HOST).map(([k, v]) => `:root[data-host="${k}"] { ${Object.entries(v).map(([n, x]) => `--host-${n}: ${x};`).join(" ")} }`).join("\n")}
html:has(.hx-shell), .hx-shell-body { height: 100%; overflow: hidden; }
.hx-shell-body { display: flex; flex-direction: column; height: 100dvh; background: var(--host-bg); color: var(--host-text); font-family: var(--host-font); }
.hx-demo { flex-shrink: 0; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: ${dim(2)} ${dim(4)}; padding: ${dim(2)} ${dim(4)}; background: ${cv("surface.default")}; border-bottom: 1px solid ${cv("border.default")}; font-family: ${cv("family.sans")}; ${t("body-sm", "text.secondary")} }
.hx-demo > span { margin-inline-end: auto; }
.hx-shell { flex: 1; min-height: 0; display: flex; }
.hx-side { width: ${dim(64)}; flex-shrink: 0; display: flex; flex-direction: column; gap: ${dim(1)}; padding: ${dim(3)}; background: var(--host-side); border-inline-end: 1px solid var(--host-line); font-size: 14px; line-height: 20px; }
.hx-side b { padding: ${dim(2)} ${dim(3)}; font-size: 16px; line-height: 24px; font-weight: 600; }
.hx-side small { padding: ${dim(4)} ${dim(3)} ${dim(1)}; font-size: 12px; line-height: 16px; color: var(--host-muted); }
.hx-side button, .hx-side p { display: flex; align-items: center; gap: ${dim(3)}; min-height: ${dim(9)}; margin: 0; padding: ${dim(2)} ${dim(3)}; border: none; border-radius: ${rad("md")}; background: none; color: inherit; font: inherit; text-align: left; }
.hx-side button { cursor: pointer; } .hx-side button:hover { background: var(--host-hover); }
.hx-side p { color: var(--host-muted); }
.hx-side svg { width: ${dim(5)}; height: ${dim(5)}; flex-shrink: 0; }
.hx-side__me { margin-top: auto; display: flex; align-items: center; gap: ${dim(3)}; padding: ${dim(2)} ${dim(3)}; }
.hx-side button:focus-visible, .hx-sug:focus-visible, .hx-used summary:focus-visible, .hx-send:focus-visible, .hx-tool:focus-visible { ${ring} }
.hx-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.hx-scroll { flex: 1; min-height: 0; overflow-y: auto; position: relative; scrollbar-width: thin; }
.hx-col { width: 100%; max-width: ${X.px({ value: 784, unit: "px" })}; margin: 0 auto; padding: 0 ${dim(4)}; }
.hx-home { min-height: 100%; display: flex; flex-direction: column; justify-content: center; gap: ${dim(8)}; padding-block: ${dim(10)} ${dim(6)}; }
.hx-home h1 { margin: 0; font-family: var(--host-say); font-size: 28px; line-height: 36px; font-weight: 400; text-align: center; text-wrap: balance; }
.hx-sugs { display: flex; flex-wrap: wrap; justify-content: center; gap: ${dim(2)}; }
.hx-sug { min-height: ${dim(10)}; padding: ${dim(2)} ${dim(4)}; border: 1px solid var(--host-line); border-radius: ${dim(5)}; background: transparent; color: var(--host-text); font: 14px/20px var(--host-font); text-align: left; cursor: pointer; }
.hx-sug:hover { background: var(--host-hover); }
#hx-thread { display: flex; flex-direction: column; gap: ${dim(10)}; padding-block: ${dim(6)} ${dim(8)}; }
.hx-turn { display: flex; flex-direction: column; gap: ${dim(4)}; }
.hx-turn:last-child { min-height: calc(100dvh - ${dim(64)}); }
.hx-turn:not(:last-child) .hx-next { display: none; }
.hx-me { align-self: flex-end; max-width: 80%; margin: 0; padding: ${dim(2)} ${dim(4)}; border-radius: ${dim(5)}; background: var(--host-bubble); font-size: 16px; line-height: 24px; overflow-wrap: anywhere; }
.hx-say { margin: 0; max-width: 64ch; min-height: ${dim(7)}; font: 16px/28px var(--host-say); text-wrap: pretty; }
.hx-think { display: flex; align-items: center; gap: ${dim(3)}; min-height: ${dim(6)}; font-size: 14px; line-height: 20px; color: var(--host-muted); }
.hx-think i { width: ${dim(3)}; height: ${dim(3)}; border-radius: 50%; background: var(--host-text); animation: hx-breathe 1s ease-in-out infinite; }
@keyframes hx-breathe { 50% { transform: scale(0.6); opacity: 0.4; } }
.hx-used { align-self: flex-start; max-width: 100%; font-size: 14px; line-height: 20px; color: var(--host-muted); }
.hx-used summary { display: inline-flex; align-items: center; gap: ${dim(1)}; min-height: ${dim(6)}; cursor: pointer; list-style: none; border-radius: ${rad("xs")}; } .hx-used summary::-webkit-details-marker { display: none; }
.hx-used summary:hover { color: var(--host-text); } .hx-used summary svg { width: ${dim(5)}; height: ${dim(5)}; transition: transform 0.16s; } .hx-used[open] summary svg { transform: rotate(180deg); }
.hx-used ul { list-style: none; margin: ${dim(2)} 0; padding: 0; } .hx-used p { margin: 0; } .hx-used b { font-weight: 600; color: var(--host-text); }
.hx-next { display: flex; flex-wrap: wrap; gap: ${dim(2)}; }
.hx-foot { flex-shrink: 0; padding-block: ${dim(2)} calc(${dim(4)} + env(safe-area-inset-bottom)); }
.hx-composer { display: flex; flex-direction: column; gap: ${dim(2)}; padding: ${dim(3)}; background: var(--host-composer); border: 1px solid var(--host-line); border-radius: var(--host-radius); }
.hx-composer:focus-within { border-color: var(--host-muted); }
.hx-composer textarea { width: 100%; min-height: ${dim(8)}; padding: ${dim(1)} ${dim(2)}; border: none; outline: none; resize: none; background: transparent; color: var(--host-text); font: 16px/24px var(--host-font); }
.hx-composer textarea::placeholder { color: var(--host-muted); opacity: 1; }
.hx-composer__row { display: flex; align-items: center; gap: ${dim(2)}; }
.hx-tool { display: inline-flex; align-items: center; gap: ${dim(2)}; min-height: ${dim(9)}; padding: 0 ${dim(3)}; border: 1px solid var(--host-line); border-radius: 999px; background: transparent; color: var(--host-text); font: 14px/20px var(--host-font); cursor: pointer; } .hx-tool:hover { background: var(--host-hover); }
.hx-send { margin-inline-start: auto; width: ${dim(9)}; height: ${dim(9)}; display: inline-flex; align-items: center; justify-content: center; border: none; border-radius: 50%; background: var(--host-send); color: var(--host-send-text); cursor: pointer; } .hx-send svg { width: ${dim(5)}; height: ${dim(5)}; } .hx-send:disabled { opacity: 0.32; cursor: default; }
.hx-ctx { align-self: flex-start; display: flex; align-items: center; gap: ${dim(1)}; padding-inline-start: ${dim(3)}; border-radius: 999px; background: ${cv("bg.primary")}; ${t("heading-sm", "text.primary")} }
@media (max-width: 899px) { .hx-side { display: none; } }
@media (max-width: 767px) { .hx-demo > span { display: none; } .hx-demo { justify-content: space-between; } .hx-home { justify-content: flex-start; padding-block: ${dim(8)}; gap: ${dim(6)}; } .hx-home h1 { font-size: 24px; line-height: 32px; } .hx-sugs { flex-direction: column; } }

/* ============ HighPoint inside the chat: DS tokens from here on ============ */
.hx-glyph { width: ${dim(5)}; height: ${dim(5)}; flex-shrink: 0; border-radius: ${rad("xs")}; }
.hx-app { container-type: inline-size; width: 100%; font-family: ${cv("family.sans")}; color: ${cv("text.default")}; }
.hx-app__bar { display: flex; align-items: center; gap: ${dim(2)}; min-height: ${dim(8)}; margin-bottom: ${dim(1)}; font-family: ${cv("family.sans")}; ${t("heading-sm", "text.default")} } .hx-app__bar .btn { margin-inline-start: auto; }
.hx-block, .hx-pass { width: 100%; outline: none; }
.hx-in { animation: hx-in 0.32s ease-out; } @keyframes hx-in { from { opacity: 0; transform: translateY(12px); } }
.hx-block.card--flush > .hx-block__head { flex-direction: row; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: ${dim(3)}; border-bottom: none; padding-bottom: 0; }
.hx-block__heading { flex: 1 1 ${dim(60)}; min-width: 0; display: flex; flex-direction: column; gap: ${dim(1)}; }
.hx-block__body { display: flex; flex-direction: column; gap: ${dim(4)}; padding: ${D(card.padding)}; min-width: 0; }
.hx-chips { display: flex; flex-wrap: wrap; gap: ${dim(2)}; }
.hx-group { display: flex; flex-direction: column; gap: ${dim(2)}; } .hx-group h4 { margin: 0; ${t("heading-sm", "text.default")} }
.hx-controls { display: flex; flex-direction: column; gap: ${dim(4)}; }
.hx-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: ${dim("0_5")}; ${t("body-sm", "text.secondary")} } .hx-text b { ${t("heading-base", "text.default")} }
.hx-detail { min-height: ${dim(20)}; display: flex; align-items: center; flex-wrap: wrap; gap: ${dim(3)}; padding: ${dim(3)}; border-radius: ${rad("md")}; background: ${cv("surface.dim")}; } .hx-detail .hx-text { flex-basis: ${dim(48)}; }
.hx-swatch { align-self: stretch; width: ${dim(1)}; border-radius: ${rad("xs")}; }
.hx-i { width: ${dim(6)}; height: ${dim(6)}; flex-shrink: 0; color: ${cv("icon.secondary")}; } .hx-i.is-ok { color: ${cv("icon.success")}; } .hx-i.is-wait { color: ${cv("icon.warning")}; }
.hx-verdict { display: flex; align-items: center; gap: ${dim(2)}; min-height: ${dim(6)}; margin: 0; ${t("body-base", "text.default")} }
.hx-note { margin: 0; ${t("body-sm", "text.secondary")} } .hx-note:empty { display: none; }
.hx-avatar { flex-shrink: 0; width: ${D(avatar.size.sm.diameter)}; height: ${D(avatar.size.sm.diameter)}; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; ${typoCss(T(avatar.size.sm.initials))} }
${AV.map((h) => `.hx-avatar--${h} { background: ${cv(`avatar.${h}.bg`)}; color: ${cv(`avatar.${h}.text`)}; }`).join("\n")}
${HUES.map((h) => `.hx-hue--${h} { background: ${cv(`tag.${h}.tint.bg`)}; color: ${cv(`tag.${h}.tint.text`)}; --edge: ${cv(`tag.${h}.solid.bg`)}; }`).join("\n")}
.hx-swatch { background: var(--edge); }
.hx-legend { list-style: none; display: flex; flex-wrap: wrap; gap: ${dim(1)} ${dim(4)}; margin: 0; padding: 0; ${t("body-sm", "text.secondary")} } .hx-legend li { display: inline-flex; align-items: center; gap: ${dim(2)}; } .hx-legend i { width: ${dim(3)}; height: ${dim(3)}; border-radius: 50%; }
.hx-pager { display: flex; align-items: center; justify-content: space-between; gap: ${dim(3)}; min-height: ${dim(8)}; } .hx-pager p { margin: 0; ${t("body-base", "text.secondary")} } .hx-pager p b { color: ${cv("text.default")}; } .hx-pager > div { display: flex; }

/* climb */
.hx-climb { position: relative; margin: calc(-1 * ${dim(2)}) calc(-1 * ${D(card.padding)}) 0; overflow: hidden; } .hx-climb svg { display: block; width: 100%; }
.hx-ridge { fill: ${cv("fill.primaryTint")}; } .hx-ridge--back { fill: ${cv("bg.primaryHover")}; }
.hx-trail { fill: none; stroke-width: 4; stroke-linecap: round; } .hx-trail--ahead { stroke: ${cv("fill.primary")}; stroke-dasharray: 0 10; } .hx-trail--now { stroke: ${cv("border.primary")}; } .hx-trail--done { stroke: ${cv("fill.primary")}; }
.hx-camp { animation: hx-pop 0.32s ease-out backwards; } .hx-camp circle { fill: ${cv("surface.default")}; stroke: ${cv("fill.primary")}; stroke-width: 2; } .hx-camp text { font: 600 12px/1 ${cv("family.sans")}; fill: ${cv("text.primary")}; text-anchor: middle; }
@keyframes hx-pop { from { opacity: 0; } }
.hx-flag__pole { stroke: ${cv("text.default")}; stroke-width: 2; } .hx-flag__cloth { fill: ${cv("fill.danger")}; animation: hx-wave 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: left center; } @keyframes hx-wave { 50% { transform: scaleX(0.8) skewY(6deg); } }
.hx-you__dot { fill: ${cv("fill.primary")}; stroke: ${cv("surface.default")}; stroke-width: 3; } .hx-you__halo { fill: ${cv("fill.primary")}; opacity: 0.24; animation: hx-halo 2s ease-out infinite; } @keyframes hx-halo { from { transform: scale(0.5); opacity: 0.5; } to { transform: scale(1.5); opacity: 0; } }
.hx-climb__read { position: absolute; top: ${dim(2)}; left: ${D(card.padding)}; display: flex; flex-direction: column; align-items: flex-start; gap: ${dim(1)}; ${t("body-sm", "text.secondary")} } .hx-climb__read strong { ${t("title-2xl", "text.default")} }
.hx-terms { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(${dim(36)}, 1fr)); gap: ${dim(2)}; margin: 0; padding: 0; counter-reset: term; }
.hx-terms li { display: flex; flex-direction: column; gap: ${dim("0_5")}; padding: ${dim(3)}; border-radius: ${rad("md")}; background: ${cv("surface.dim")}; animation: hx-in 0.28s ease-out backwards; ${t("body-sm", "text.secondary")} } .hx-terms b { ${t("heading-base", "text.default")} } .hx-terms small { font-size: inherit; }

/* week grid */
.hx-week { user-select: none; } .hx-week__days { display: grid; grid-template-columns: repeat(5, 1fr); margin-inline-start: ${dim(12)}; height: ${dim(8)}; text-align: center; ${t("body-sm", "text.secondary")} } .hx-week__days b { color: ${cv("text.default")}; } .hx-week__days .is-today { display: inline-block; min-width: ${dim(5)}; border-radius: 999px; background: ${cv("fill.primary")}; color: ${cv("text.onFill")}; }
.hx-week__main { position: relative; } .hx-week__hours span { position: absolute; left: 0; width: ${dim(11)}; text-align: right; transform: translateY(-50%); white-space: nowrap; ${t("body-xs", "text.muted")} } .hx-week__hours span:first-child { transform: none; }
.hx-week__track { position: absolute; inset: 0 0 0 ${dim(12)}; border: 1px solid ${cv("border.default")}; border-inline-end: none; border-radius: ${rad("xs")}; background: linear-gradient(to right, transparent calc(100% - 1px), ${cv("border.default")} 0) 0 0 / 20% 100%, repeating-linear-gradient(to bottom, ${cv("border.default")} 0 1px, transparent 1px var(--h)); }
.hx-week__cells { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(5, 1fr); grid-auto-rows: 1fr; } .hx-week__cells:empty { display: none; }
.hx-week__cells button { margin: 1px; padding: 0; border: none; border-radius: ${rad("xs")}; background: transparent; cursor: pointer; } .hx-week__cells button:hover { background: ${cv("bg.neutral")}; } .hx-week__cells button.is-busy, .hx-week__cells button.is-busy:hover { background: ${hatch}; } .hx-week__cells button:focus-visible { ${ring} outline-offset: -2px; }
.hx-week__events { position: absolute; inset: 0; pointer-events: none; }
.hx-ev { position: absolute; width: 20%; display: flex; flex-direction: column; overflow: hidden; margin: 0; padding: ${dim(1)} ${dim("1_5")}; border: 2px solid ${cv("surface.default")}; border-inline-start: none; border-radius: ${rad("sm")}; text-align: left; font-family: inherit; box-shadow: inset 4px 0 0 var(--edge); padding-inline-start: ${dim(2)}; ${typoCss(style("body-xs"))} transition: left 0.42s cubic-bezier(.3,.9,.3,1), top 0.42s cubic-bezier(.3,.9,.3,1), height 0.42s, opacity 0.24s; }
.hx-ev b, .hx-ev span { overflow: hidden; text-overflow: ellipsis; } .hx-ev span { white-space: nowrap; }
button.hx-ev { pointer-events: auto; cursor: pointer; } button.hx-ev:hover { filter: saturate(1.4); } button.hx-ev:focus-visible { ${ring} z-index: 1; } button.hx-ev[aria-pressed="true"] { border-color: var(--edge); }
.hx-ev.is-new { animation: hx-drop 0.42s ease-out; } .hx-ev.is-gone { opacity: 0; } .is-stuck .hx-ev { opacity: 0.32; } @keyframes hx-drop { from { opacity: 0; transform: translateY(-16px); } }
.hx-ev.is-short { padding-block: 0; justify-content: center; } .hx-ev.is-short b { white-space: nowrap; line-height: 1; }
.hx-ev.is-star { background: ${cv("fill.primary")}; color: ${cv("text.onFill")}; }

@container (max-width: 480px) { .hx-ev:not(.is-short) { padding-block: ${dim("0_5")}; } .hx-ev span { display: none; } }

/* grade */
.hx-grade { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: ${dim(6)}; } @container (max-width: 520px) { .hx-grade { grid-template-columns: 1fr; } }
.hx-dial { position: relative; max-width: ${dim(72)}; width: 100%; margin: 0 auto; } .hx-dial svg { display: block; width: 100%; overflow: visible; }
.hx-band { fill: none; stroke-width: 16; opacity: 0.32; transition: opacity 0.24s, stroke-width 0.24s; } .hx-band.is-on { opacity: 1; stroke-width: 24; } .hx-band--F { stroke: ${cv("fill.danger")}; } .hx-band--D { stroke: ${cv("fill.warning")}; } .hx-band--C { stroke: ${cv("fill.primaryTintActive")}; } .hx-band--B { stroke: ${cv("fill.primary")}; } .hx-band--A { stroke: ${cv("fill.success")}; } .hx-band--C.is-on { stroke: ${cv("fill.primary")}; }
.hx-needle { transform-origin: 120px 120px; transition: transform 0.4s cubic-bezier(.3,1.4,.5,1); } .hx-needle path { fill: ${cv("text.default")}; }
.hx-dial__read { display: flex; align-items: baseline; justify-content: center; gap: ${dim(2)}; ${t("body-base", "text.secondary")} } .hx-dial__read strong { ${t("title-2xl", "text.default")} }

/* dominoes */
.hx-dom { display: flex; flex-direction: column; gap: ${dim(3)}; } .hx-dom__row { height: ${dim(32)}; display: grid; grid-template-columns: repeat(5, 1fr); align-items: end; padding: 0 ${dim(4)}; border-bottom: 4px solid ${cv("bg.neutralStrong")}; overflow: hidden; }
.hx-dom__row i, .hx-dom__push { justify-self: start; width: ${dim(6)}; height: ${dim(24)}; border-radius: ${rad("xs")}; background: ${cv("fill.primary")}; transform-origin: right bottom; transition: transform 0.36s cubic-bezier(.5,0,.9,.6), background-color 0.2s; }
.hx-dom__push { width: ${dim(8)}; padding: 0; border: none; background: ${cv("text.default")}; color: ${cv("surface.default")}; font-family: inherit; ${typoCss(style("heading-sm"))} cursor: pointer; } .hx-dom__push span { display: block; writing-mode: vertical-rl; margin: 0 auto; white-space: nowrap; transform: rotate(180deg); } .hx-dom__push:hover { transform: rotate(4deg); } .hx-dom__push:focus-visible { ${ring} }
.hx-dom__row .is-down, .hx-dom__push.is-down:hover { transform: rotate(68deg); } .hx-dom__row i.is-down { background: ${cv("fill.warning")}; } .hx-dom__row i:last-child.is-down { transform: rotate(90deg); }
.hx-dom__facts { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: ${dim(2)}; margin: 0; padding: 0; } .hx-dom__facts li { display: flex; flex-direction: column; gap: ${dim("0_5")}; min-height: ${dim(24)}; padding: ${dim(3)}; border-radius: ${rad("md")}; background: ${cv("surface.dim")}; transition: background-color 0.24s; ${t("body-sm", "text.secondary")} } .hx-dom__facts b { ${t("heading-lg", "text.default")} } .hx-dom__facts small { font-size: inherit; } .hx-dom__facts .is-hit { background: ${cv("bg.warning")}; } .is-hit, .is-hit small { color: ${cv("text.default")}; }
@container (max-width: 560px) { .hx-dom__facts { grid-template-columns: 1fr 1fr; } }

/* campus map */
.hx-map { position: relative; } .hx-map svg { display: block; width: 100%; }
.hx-land { fill: ${cv("bg.success")}; } .hx-road { fill: ${cv("surface.default")}; } .hx-tree ellipse { fill: ${cv("text.success")}; opacity: 0.24; } .hx-tree circle { fill: ${cv("fill.success")}; }
.hx-bld polygon { transition: fill 0.24s; } .hx-bld__t { fill: ${cv("surface.dim")}; } .hx-bld__l { fill: ${cv("bg.neutralStrong")}; } .hx-bld__r { fill: ${cv("border.strong")}; }
.is-from .hx-bld__t { fill: ${cv("fill.primaryTint")}; } .is-from .hx-bld__l { fill: ${cv("fill.primaryTintHover")}; } .is-from .hx-bld__r { fill: ${cv("fill.primaryTintActive")}; }
.is-to .hx-bld__t { fill: ${cv("fill.primary")}; } .is-to .hx-bld__l { fill: ${cv("fill.primaryHover")}; } .is-to .hx-bld__r { fill: ${cv("fill.primaryActive")}; }
.hx-route { fill: none; stroke: ${cv("fill.danger")}; stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; } .hx-walker { fill: ${cv("fill.danger")}; stroke: ${cv("surface.default")}; stroke-width: 3; }
.hx-tag { position: absolute; transform: translate(-50%, -100%); padding: ${dim("0_5")} ${dim(2)}; border-radius: ${rad("xs")}; background: ${cv("surface.default")}; white-space: nowrap; pointer-events: none; ${t("body-xs", "text.secondary")} } .hx-tag.is-on { color: ${cv("text.default")}; font-weight: ${style("heading-sm").fontWeight}; } .hx-tag.is-to { background: ${cv("text.default")}; color: ${cv("surface.default")}; }
@container (max-width: 560px) { .hx-tag:not(.is-on) { display: none; } .hx-map { margin-inline: calc(-1 * ${dim(3)}); } }
.hx-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: ${dim(2)}; } .hx-tiles .choice-tile__box { height: 100%; } @container (max-width: 560px) { .hx-tiles { grid-template-columns: 1fr; } }

/* ticket */
.hx-pass { display: flex; flex-direction: column; gap: ${dim(2)}; font-family: ${cv("family.sans")}; } .hx-pass__paper { display: grid; grid-template-columns: 1fr ${dim(40)}; filter: drop-shadow(0 0 1px ${cv("border.strong")}) drop-shadow(0 2px 6px ${cv("border.default")}); animation: hx-print 0.6s cubic-bezier(.2,.9,.3,1); } @keyframes hx-print { from { clip-path: inset(0 100% 0 0); transform: translateX(-24px); } to { clip-path: inset(-8px); } }
.hx-pass__main, .hx-pass__stub { --n: ${dim(3)}; padding: ${dim(5)}; } .hx-pass__main { background: radial-gradient(circle at 100% 0, transparent var(--n), ${cv("surface.default")} calc(var(--n) + 0.5px)) top / 100% 51% no-repeat, radial-gradient(circle at 100% 100%, transparent var(--n), ${cv("surface.default")} calc(var(--n) + 0.5px)) bottom / 100% 50% no-repeat; border-radius: ${rad("lg")} 0 0 ${rad("lg")}; }
.hx-pass__stub { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; background: radial-gradient(circle at 0 0, transparent var(--n), ${cv("fill.primary")} calc(var(--n) + 0.5px)) top / 100% 51% no-repeat, radial-gradient(circle at 0 100%, transparent var(--n), ${cv("fill.primary")} calc(var(--n) + 0.5px)) bottom / 100% 50% no-repeat; border-radius: 0 ${rad("lg")} ${rad("lg")} 0; ${t("body-sm", "text.onFill")} } .hx-pass__stub strong { ${t("title-xl", "text.onFill")} }
.hx-pass__kind { display: inline-flex; align-items: center; gap: ${dim(1)}; ${t("heading-sm", "text.success")} } .hx-pass__kind .hx-i { width: ${dim(5)}; height: ${dim(5)}; color: ${cv("icon.success")}; } .hx-pass h3 { margin: ${dim(2)} 0 ${dim(4)}; ${t("title-xl", "text.default")} } .hx-pass dl { display: flex; flex-wrap: wrap; gap: ${dim(3)} ${dim(6)}; margin: 0; } .hx-pass dt { ${t("body-sm", "text.secondary")} } .hx-pass dd { margin: 0; ${t("heading-base", "text.default")} }
.hx-pass__foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: ${dim(2)}; min-height: ${dim(8)}; ${t("body-sm", "text.secondary")} }
@container (max-width: 480px) { .hx-pass__paper { grid-template-columns: 1fr ${dim(24)}; } .hx-pass__main, .hx-pass__stub { padding: ${dim(4)}; } .hx-pass__stub { padding-inline: ${dim(3)}; } .hx-pass__stub strong { ${typoCss(style("heading-md"))} } }

/* two people's day */
.hx-two { position: relative; display: grid; grid-template-columns: ${dim(20)} 1fr; gap: ${dim(3)} 0; align-items: center; } .hx-two__who { display: flex; align-items: center; gap: ${dim(2)}; ${t("body-sm", "text.default")} } .hx-two__line { position: relative; height: ${dim(12)}; border-radius: ${rad("sm")}; background: ${cv("surface.dim")}; overflow: hidden; } .hx-two .hx-axis { grid-column: 2; }
.hx-seg { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; padding: 0 ${dim(2)}; overflow: hidden; font-style: normal; white-space: nowrap; border-inline: 1px solid ${cv("surface.default")}; animation: hx-in 0.28s ease-out; ${typoCss(style("body-xs"))} } .hx-seg.is-class { background: ${cv("bg.neutralStrong")}; color: ${cv("text.default")}; } .hx-seg.is-busy { background: ${hatch}; } .hx-seg span { overflow: hidden; text-overflow: ellipsis; }
.hx-two__gaps { position: absolute; inset: calc(-1 * ${dim(1)}) 0 ${dim(6)} ${dim(20)}; pointer-events: none; } .hx-gap { position: absolute; top: 0; bottom: 0; min-width: ${dim(4)}; padding: 0; pointer-events: auto; border: 2px solid ${cv("fill.success")}; border-radius: ${rad("sm")}; background: ${cv("bg.success")}; cursor: pointer; animation: hx-glow 1.8s ease-in-out infinite; } .hx-gap:hover { border-width: 4px; } .hx-gap.is-on, .hx-gap.is-on:hover { background: ${cv("fill.primary")}; border-color: ${cv("fill.primary")}; animation: none; } @keyframes hx-glow { 50% { box-shadow: 0 0 0 4px ${cv("bg.success")}; } }
@container (max-width: 480px) { .hx-two { grid-template-columns: ${dim(8)} 1fr; column-gap: ${dim(2)}; } .hx-two__who span:last-child { display: none; } .hx-two__gaps { left: ${dim(10)}; } }
.hx-axis { position: relative; height: ${dim(4)}; ${t("body-xs", "text.muted")} } .hx-axis span { position: absolute; transform: translateX(-50%); white-space: nowrap; } .hx-axis span:first-child { transform: none; } .hx-axis span:last-child { transform: translateX(-100%); }

/* gates */
.hx-gates { position: relative; padding-top: ${dim(2)}; } .hx-gates__track { position: absolute; top: ${dim(7)}; left: 12.5%; right: 12.5%; height: ${dim(1)}; margin-top: -2px; background: ${cv("bg.neutralStrong")}; } .hx-gates__track i { display: block; height: 100%; background: ${cv("fill.success")}; transition: width 1s ease-out; }
.hx-gates ol { position: relative; list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: ${dim(2)}; margin: 0; padding: 0; text-align: center; } .hx-gates li { display: flex; flex-direction: column; align-items: center; gap: ${dim(1)}; ${t("body-sm", "text.secondary")} } .hx-gates li b { ${t("heading-sm", "text.default")} } .hx-gates small { font-size: inherit; text-wrap: balance; }
.hx-gate { width: ${dim(10)}; height: ${dim(10)}; margin-bottom: ${dim(1)}; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: ${cv("fill.success")}; transition: background-color 0.32s; } .hx-gate .hx-i { color: ${cv("text.onFill")}; } .is-shut .hx-gate { background: ${cv("fill.danger")}; animation: hx-knock 2.4s ease-in-out infinite; } .is-wait .hx-gate { background: ${cv("fill.warning")}; } @keyframes hx-knock { 0%, 88%, 100% { transform: none; } 91%, 97% { transform: rotate(-8deg); } 94% { transform: rotate(8deg); } }
.hx-drop { width: 100%; min-height: ${dim(32)}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${dim(1)}; padding: ${dim(4)}; border: 2px dashed ${cv("border.primary")}; border-radius: ${rad("md")}; background: ${cv("bg.primaryHover")}; font-family: inherit; cursor: pointer; ${t("body-sm", "text.secondary")} } .hx-drop b { ${t("heading-base", "text.default")} } .hx-drop .hx-i { color: ${cv("icon.primary")}; } .hx-drop:hover { background: ${cv("bg.primary")}; } .hx-drop:focus-visible { ${ring} } .hx-drop.is-scan { cursor: default; }
.hx-sheet { position: relative; width: ${dim(9)}; height: ${dim(12)}; display: flex; flex-direction: column; justify-content: center; gap: ${dim(1)}; padding: ${dim(1)}; border-radius: ${rad("xs")}; background: ${cv("surface.default")}; overflow: hidden; } .hx-sheet i { height: 2px; background: ${cv("border.strong")}; } .hx-sheet::after { content: ""; position: absolute; inset: 0 0 auto; height: ${dim(3)}; background: ${cv("fill.primary")}; opacity: 0.4; animation: hx-scan 0.9s ease-in-out infinite alternate; } @keyframes hx-scan { to { transform: translateY(${dim(9)}); } }

/* 42 people */
.hx-field { position: relative; height: 340px; touch-action: pan-y; transition: height 0.4s; user-select: none; }
.hx-pt { position: absolute; left: 0; top: 0; width: var(--d); height: var(--d); padding: 0; border: 2px solid ${cv("surface.default")}; border-radius: 50%; font-family: inherit; cursor: pointer; transition: transform 0.6s cubic-bezier(.3,1.2,.4,1), opacity 0.2s, outline-color 0.12s; ${typoCss(style("body-xs"))} } .hx-pt[aria-pressed="true"] { border-color: ${cv("text.default")}; z-index: 2; } .has-sel .hx-pt[aria-pressed="false"] { opacity: 0.4; } .hx-pt:hover { border-color: ${cv("border.strong")}; z-index: 3; } .hx-pt:focus-visible { ${ring} outline-offset: 0; z-index: 3; }
.hx-pt--ok { background: ${cv("fill.primaryTintActive")}; color: ${cv("text.default")}; } .hx-pt--open { background: ${cv("fill.warning")}; color: ${cv("text.onFill")}; } .hx-pt--hold { background: ${cv("fill.danger")}; color: ${cv("text.onFill")}; }
.hx-glabel { position: absolute; transform: translate(-50%, -50%); min-height: ${dim(6)}; padding: 0 ${dim(2)}; border: none; border-radius: ${rad("xs")}; background: transparent; white-space: nowrap; font-family: inherit; cursor: pointer; z-index: 1; animation: hx-pop 0.6s; ${t("body-sm", "text.secondary")} } .hx-glabel b { color: ${cv("text.default")}; } .hx-glabel:hover { background: ${cv("bg.neutral")}; color: ${cv("text.default")}; } .hx-glabel:focus-visible { ${ring} }
.hx-zone { position: absolute; border-radius: ${rad("md")}; background: ${cv("bg.danger")}; } .hx-lasso { position: absolute; z-index: 4; border: 1px solid ${cv("fill.primary")}; background: ${cv("fill.primary")}; opacity: 0.16; pointer-events: none; }
.hx-field__y, .hx-field__x { position: absolute; ${t("body-xs", "text.muted")} } .hx-field__y { left: 0; top: 0; } .hx-field__x { left: 0; bottom: 0; }

/* registration race */
.hx-race { display: flex; align-items: flex-end; flex-wrap: wrap; gap: ${dim(3)} ${dim(8)}; } .hx-race__big { display: flex; flex-direction: column; ${t("body-sm", "text.secondary")} } .hx-race__big strong { font-variant-numeric: tabular-nums; ${t("title-2xl", "text.default")} } .hx-race__big + .hx-race__big strong { color: ${cv("text.muted")}; }
.hx-seats { display: grid; grid-template-columns: repeat(14, 1fr); gap: ${dim(2)}; } .hx-seats i { aspect-ratio: 1; border-radius: 50%; background: ${cv("bg.neutral")}; transition: background-color 0.2s, transform 0.28s cubic-bezier(.3,1.6,.5,1); transform: scale(0.72); } .hx-seats .is-in { background: ${cv("fill.primary")}; transform: none; } .hx-seats .is-was { background: ${cv("surface.default")}; box-shadow: inset 0 0 0 2px ${cv("border.strong")}; transform: none; } .hx-legend .is-in { background: ${cv("fill.primary")}; } .hx-legend .is-was { box-shadow: inset 0 0 0 2px ${cv("border.strong")}; } @container (max-width: 480px) { .hx-seats { grid-template-columns: repeat(7, 1fr); } }
.hx-race__time { display: flex; align-items: flex-end; gap: ${dim(4)}; } .hx-race__time > div { flex: 1; }

/* today */
.hx-day { padding: 0 ${dim(6)}; } .hx-day__line { position: relative; height: ${dim(20)}; } .hx-day__line::before { content: ""; position: absolute; left: 0; right: 0; bottom: ${dim(3)}; height: ${dim(1)}; border-radius: 999px; background: ${cv("bg.neutralStrong")}; }
.hx-day__pin { position: absolute; bottom: ${dim(2)}; transform: translateX(-50%); display: flex; flex-direction: column-reverse; align-items: center; gap: ${dim(1)}; padding: ${dim(1)}; border: none; border-radius: ${rad("md")}; background: transparent; font-family: inherit; white-space: nowrap; cursor: pointer; transition: transform 0.2s; ${t("body-sm", "text.default")} } .hx-day__pin .hx-avatar { box-shadow: 0 0 0 2px ${cv("surface.default")}; } .hx-day__pin:hover { transform: translate(-50%, -4px); } .hx-day__pin[aria-pressed="true"] { font-weight: ${style("heading-sm").fontWeight}; } .hx-day__pin[aria-pressed="true"] .hx-avatar { box-shadow: 0 0 0 2px ${cv("surface.default")}, 0 0 0 4px ${cv("fill.primary")}; } .hx-day__pin:focus-visible { ${ring} }
.hx-day__now { position: absolute; bottom: ${dim(1)}; width: 2px; height: ${dim(5)}; background: ${cv("fill.danger")}; font-style: normal; } .hx-day__now span { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); ${t("body-xs", "text.danger")} }

/* letters */
.hx-pile { position: relative; padding: 0 ${dim(4)}; } .hx-pile.is-many { padding-bottom: ${dim(4)}; } .hx-pile.is-many::before, .hx-pile.is-many::after { content: ""; position: absolute; inset: ${dim(4)} ${dim(6)} ${dim(2)}; border: 1px solid ${cv("border.default")}; border-radius: ${rad("md")}; background: ${cv("surface.default")}; transform: rotate(-1.2deg); } .hx-pile.is-many::after { transform: rotate(1deg); }
.hx-letter { position: relative; z-index: 1; min-height: ${dim(60)}; padding: ${dim(4)} ${dim(5)}; border: 1px solid ${cv("border.default")}; border-radius: ${rad("md")}; background: ${cv("surface.default")}; box-shadow: 0 4px 16px ${cv("bg.neutral")}; } .hx-letter header { display: flex; align-items: center; gap: ${dim(3)}; padding-bottom: ${dim(3)}; border-bottom: 1px solid ${cv("border.default")}; } .hx-letter p { margin: ${dim(3)} 0 0; white-space: pre-line; ${t("body-base", "text.default")} }
.hx-letter.is-off, .hx-letter.is-offback { position: absolute; inset: 0 ${dim(4)} ${dim(4)}; z-index: 2; pointer-events: none; animation: hx-fly 0.32s ease-in forwards; } .hx-letter.is-offback { animation-name: hx-flyback; } @keyframes hx-fly { to { transform: translate(-64px, -24px) rotate(-8deg); opacity: 0; } } @keyframes hx-flyback { to { transform: translate(64px, -24px) rotate(8deg); opacity: 0; } }
.hx-pile { overflow: hidden; overflow: clip; overflow-clip-margin: ${dim(3)}; }
.hx-editrow { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: ${dim(2)}; } .hx-edit { display: flex; flex-direction: column; gap: ${dim(2)}; ${t("body-sm", "text.secondary")} } .hx-edit textarea { width: 100%; padding: ${dim(3)}; border: 1px solid ${cv("border.strong")}; border-radius: ${rad("md")}; background: ${cv("surface.default")}; font-family: inherit; resize: vertical; font-size: 16px; line-height: 24px; color: ${cv("text.default")}; } .hx-edit textarea:focus-visible { ${ring} outline-offset: 0; }
.hx-sending { position: relative; flex-direction: row; align-items: center; gap: ${dim(4)}; overflow: hidden; } .hx-plane { animation: hx-plane 1.2s ease-in-out infinite alternate; } .hx-plane .hx-i { color: ${cv("icon.primary")}; } @keyframes hx-plane { to { transform: translate(6px, -4px) rotate(-8deg); } }
.hx-sending__bar { position: absolute; left: 0; bottom: 0; width: 100%; height: ${dim(1)}; background: ${cv("fill.primary")}; transform-origin: left; animation: hx-count 5s linear forwards; } @keyframes hx-count { to { transform: scaleX(0); } }

/* letters landing */
.hx-lanes { position: relative; } .hx-lanes__cols { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(3, 1fr); } .hx-lanes__cols > div { padding: ${dim(2)} ${dim(3)}; background: ${cv("surface.dim")}; border-inline-end: 2px solid ${cv("surface.default")}; display: flex; flex-direction: column; ${t("body-sm", "text.secondary")} } .hx-lanes__cols > div:first-child { border-radius: ${rad("md")} 0 0 ${rad("md")}; } .hx-lanes__cols > div:last-child { border: none; border-radius: 0 ${rad("md")} ${rad("md")} 0; background: ${cv("bg.success")}; } .hx-lanes__cols strong { ${t("title-xl", "text.default")} }
.hx-runner { position: absolute; left: 0; top: 0; transition: transform 0.6s cubic-bezier(.3,1.2,.4,1); } .hx-runner .hx-avatar { box-shadow: 0 0 0 2px ${cv("surface.default")}; }

/* connect */
.hx-connect { max-width: ${dim(96)}; display: flex; flex-direction: column; gap: ${dim(4)}; padding: ${dim(6)}; border: 1px solid ${cv("border.default")}; border-radius: ${rad("lg")}; background: ${cv("surface.default")}; font-family: ${cv("family.sans")}; outline: none; ${t("body-base", "text.secondary")} } .hx-connect h3 { margin: 0; ${t("title-xl", "text.default")} } .hx-connect p { margin: 0; } .hx-connect ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: ${dim(2)}; } .hx-connect li { display: flex; gap: ${dim(2)}; } .hx-connect li .hx-i { width: ${dim(5)}; height: ${dim(5)}; color: ${cv("icon.success")}; }
.hx-link { display: flex; align-items: center; gap: ${dim(2)}; } .hx-link > span { width: ${dim(12)}; height: ${dim(12)}; display: flex; align-items: center; justify-content: center; border-radius: ${rad("md")}; background: ${cv("bg.neutral")}; ${t("heading-lg", "text.default")} } .hx-link .hx-glyph { width: ${dim(12)}; height: ${dim(12)}; border-radius: ${rad("md")}; } .hx-link i { width: ${dim(12)}; height: 2px; background: repeating-linear-gradient(to right, ${cv("border.strong")} 0 4px, transparent 4px 8px); } .hx-link i.is-on { background: ${cv("fill.success")}; }
.hx-person { display: flex; align-items: center; gap: ${dim(3)}; padding: ${dim(3)}; border-radius: ${rad("md")}; background: ${cv("surface.dim")}; }

/* larger view */
.hx-large { width: min(${X.px({ value: 1120, unit: "px" })}, 100vw - ${dim(8)}); max-height: calc(100dvh - ${dim(8)}); padding: ${dim(4)}; border: none; border-radius: ${rad("lg")}; background: ${cv("surface.page")}; overflow-y: auto; } .hx-large::backdrop { background: ${cv("surface.overlay")}; } .hx-large__bar { display: flex; align-items: center; gap: ${dim(2)}; margin-bottom: ${dim(3)}; ${t("heading-sm", "text.default")} } .hx-large__bar .btn { margin-inline-start: auto; } .hx-large__in { container-type: inline-size; }
@media (max-width: 767px) { .hx-large { width: 100vw; max-width: none; height: 100lvh; max-height: none; margin: 0; border-radius: 0; padding-bottom: calc(100lvh - 100dvh + ${dim(4)}); } }

/* gallery */
.hx-gallery { max-width: 1400px; margin: 0 auto; padding: ${dim(8)} ${dim(6)} ${dim(16)}; display: flex; flex-direction: column; gap: ${dim(12)}; } @media (max-width: 767px) { .hx-gallery { padding: ${dim(6)} ${dim(4)}; } }
.hx-gallery h2 { margin: 0 0 ${dim(5)}; ${t("title-xl", "text.default")} } .hx-gallery__grid { display: grid; grid-template-columns: 1fr 1fr; align-items: start; gap: ${dim(10)} ${dim(8)}; } @media (max-width: 1099px) { .hx-gallery__grid { grid-template-columns: minmax(0, 1fr); } } .hx-sample { min-width: 0; } .hx-sample > p { margin: 0 0 ${dim(3)}; ${t("body-sm", "text.secondary")} } .hx-sample > p b { display: block; ${t("heading-base", "text.default")} } [data-block] { min-height: ${dim(96)}; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
`;

const client = fs.readFileSync(path.join(root, "tools/lib/assistant-host-client.js"), "utf8");
const names = [...new Set([...client.matchAll(/\bic\("([a-z_]+)"/g), ...client.matchAll(/iconBtn\("([a-z_]+)"/g)].map((m) => m[1]))];
const ICONS = Object.fromEntries(names.map((n) => [n, icon(n, "")]));
// the square mark only, cut from the logo file the Sidebar uses
const logoFile = "assets/highpoint-logo.svg";
const logo = fs.readFileSync(path.join(root, logoFile), "utf8");
const GLYPH = `<svg class="hx-glyph" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" fill="${cv("surface.brand")}"/>${[...logo.matchAll(/<path[^>]*fill="white"\/>/g)].map((m) => m[0].replace('fill="white"', `fill="${cv("text.onFill")}"`)).join("")}</svg>`;
const clientFor = (mode) => client.replace("__MODE__", mode).replace("__ICONS__", () => JSON.stringify(ICONS)).replace("__GLYPH__", () => JSON.stringify(GLYPH));

const allPaths = [...new Set([...CX_COLOR_PATHS, ...SLIDER_COLOR_PATHS, ...paths])];
const allCss = hoverGuard(`${renderRootVars([...allPaths.map((p) => [p, resolve(p)]), ["family.sans", `'${resolve("family.sans")}', sans-serif`]])}
${ssCss(X)}
${SLIDER_CSS}
${css}`);
const large = `<dialog class="hx-large" id="hx-large" aria-label="HighPoint, larger view"><div class="hx-large__bar">${GLYPH}<span>HighPoint</span><button type="button" class="btn btn--ghost btn--sm btn--icon-only" data-close aria-label="Back to the chat">${icon("close", "btn__icon")}</button></div><div class="hx-large__in"></div></dialog>`;
const page = (title, bodyAttr, body, mode) => `<!doctype html>
<html lang="en" data-host="chatgpt">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<link rel="stylesheet" href="../../assets/fonts/plus-jakarta-sans/plus-jakarta-sans.css" />
<style>
${allCss}
</style>
</head>
<body${bodyAttr}>
${body}
${large}
<script>
${TOAST_JS}
${clientFor(mode)}
</script>
</body>
</html>
`;
const seg = (label, name, items) => `<div class="tabs--segmented" role="group" aria-label="${label}">${items.map(([k, l]) => `<button type="button" class="tab tab--sm" data-${name}="${k}">${l}</button>`).join("")}</div>`;
const host = page("HighPoint in ChatGPT and Claude, mockup", ' class="hx-shell-body"', `<div class="hx-demo"><span>Concept mockup, not a real integration</span>${seg("Chat app", "host-pick", [["ChatGPT", "ChatGPT"], ["Claude", "Claude"]])}${seg("Person", "role-pick", [["student", "Student"], ["advisor", "Advisor"]])}</div>
<div class="hx-shell">
  <aside class="hx-side" aria-label="Chats">
    <b data-hostname>ChatGPT</b>
    <button type="button" data-new>${icon("edit", "")}New chat</button>
    <small>Connected apps</small>
    <button type="button" data-connect>${GLYPH}HighPoint</button>
    <small>Recent</small>
    <p>Outline for my history essay</p><p>Easy dinners for the week</p>
    <div class="hx-side__me" id="hx-me"></div>
  </aside>
  <div class="hx-main">
    <main class="hx-scroll" id="hx-scroll"><div class="hx-col">
      <div class="hx-home" id="hx-home"><h1 id="hx-hello"></h1><div class="hx-sugs" id="hx-start"></div></div>
      <div id="hx-thread" role="log" aria-live="polite" aria-label="Conversation" hidden></div>
    </div></main>
    <div class="hx-foot"><div class="hx-col"><form class="hx-composer" id="hx-form">
      <div class="hx-ctx" id="hx-context" hidden><span id="hx-context-text"></span><button class="btn btn--ghost btn--sm btn--icon-only" type="button" id="hx-context-clear" aria-label="Clear selection">${icon("close", "btn__icon")}</button></div>
      <textarea id="hx-input" rows="1" maxlength="4000" aria-label="Message"></textarea>
      <div class="hx-composer__row"><button type="button" class="hx-tool" data-connect aria-label="HighPoint, see how it connects">${GLYPH}HighPoint</button><button type="submit" class="hx-send" id="hx-send" aria-label="Send" disabled>${icon("arrow_upward", "")}</button></div>
    </form></div></div>
  </div>
</div>`, "chat");

const GALLERY = [
  ["For students", [["climb", "The climb", "How far is graduation? The route changes with the pace."], ["sched", "Schedule that rebuilds itself", "Block an hour and every class finds a new place."], ["grade", "What score do I need", "Two exams, one dial."], ["drop", "Dominoes", "What one decision sets off."], ["map", "Campus map", "Events, with the walk from the class before."], ["book", "Two days side by side", "The gaps both people share."], ["gates", "Gates", "What is in the way, and the fix in the same place."], ["week", "Week", "This week turns into the next one."], ["pass", "Ticket", "What a finished action looks like."]]],
  ["For advisors", [["field", "42 people", "Regroup them, drag a box around a few, write to them."], ["race", "Registration, day by day", "Drag through time, against last year."], ["letter", "Letters", "One text, fitted to each student."], ["lanes", "Letters landing", "Who got it, who read it, who registered."], ["day", "Today", "Meetings on a line, with what to know before each."]]],
];
const gallery = page("HighPoint live blocks", "", `<main class="hx-gallery">
${GALLERY.map(([h, items]) => `<section><h2>${h}</h2><div class="hx-gallery__grid">${items.map(([k, name, note]) => `<div class="hx-sample"><p><b>${name}</b>${note}</p><div data-block="${k}"></div></div>`).join("\n")}</div></section>`).join("\n")}
</main>`, "gallery");

const out = path.join(root, "docs/designs");
const PAGES = [
  ["assistant-host", "HighPoint in ChatGPT and Claude", host, `<b>Concept.</b> HighPoint as an app inside a chat people already use. Switch the chat app and the person at the top. Type your own words or pick a question; press “Used HighPoint” in an answer to see what was asked and what the AI saw. The HighPoint button by the message box shows how it connects the first time. Replies are scripted, with sample data. This is a drawing of the idea, not a real integration, and neither company is involved.`],
  ["assistant-live-blocks", "Live blocks", gallery, `<b>Concept.</b> The answers from that chat on one page, all working. Each one lets the person try something and see what changes, instead of reading a table.`],
];
for (const [slug, title, html, sub] of PAGES) {
  fs.writeFileSync(path.join(out, `${slug}-app.html`), html);
  fs.writeFileSync(path.join(out, `${slug}.html`), renderDesignViewer({ activeKey: slug, title, heading: title, sub, versions: [{ label: "v1", note: "concept", file: `${slug}-app.html` }] }));
  console.log(`wrote docs/designs/${slug}-app.html, ${slug}.html`);
}
