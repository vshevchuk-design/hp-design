// Shared sidebar nav — single source of truth for every docs/*.html build script,
// so adding/moving a page (like splitting Components into per-component pages)
// is a one-file change instead of hand-editing every generator's copy-pasted block.
//
// Two panes, switched by the DS / Designs tabs at the top:
//   DS      — the design system itself (tokens + components), the original nav.
//   Designs — the prototype explorer: an accordion per product (Message Center
//             first), each holding its interactive prototype pages under
//             docs/designs/. The pane containing the active page is the one
//             shown on load; the tabs just toggle in-page, no navigation.
// The tab styles/script are emitted inline here so this stays a one-file
// change — the per-page chrome CSS in each build script doesn't know about it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Inlined (not <img>-linked) so it needs no basePath juggling and so the
// wordmark can follow the docs chrome's own text color in dark mode — the
// source asset's #090D19 text fill is swapped for currentColor at build time;
// the blue mark + white glyph stay fixed brand colors.
const NAV_ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const LOGO_SVG = fs
  .readFileSync(path.join(NAV_ROOT, "assets/highpoint-logo.svg"), "utf8")
  .replace(/fill="#090D19"/g, 'fill="currentColor"');

export const NAV_ITEMS = {
  overview: { label: "Overview", href: "index.html" },
  logs: { label: "Logs", href: "logs.html" },
  colors: { label: "Colors", href: "colors.html" },
  "semantic-colors": { label: "Semantic colors", href: "semantic-colors.html" },
  typography: { label: "Typography", href: "typography.html" },
  layout: { label: "Layout", href: "layout.html" },
  icons: { label: "Icons", href: "icons.html" },
  button: { label: "Button", href: "button.html" },
  fab: { label: "FAB", href: "fab.html" },
  counter: { label: "Counter", href: "counter.html" },
  input: { label: "Input", href: "input.html" },
  form: { label: "Form", href: "form.html" },
  select: { label: "Select", href: "select.html" },
  search: { label: "Search", href: "search.html" },
  "combobox-field": { label: "ComboboxField", href: "select.html#combobox" },
  "infinite-combobox-field": { label: "InfiniteComboboxField", href: "select.html#infinite" },
  "multi-select-badges": { label: "MultiSelectBadges", href: "multi-select-badges.html" },
  "number-field": { label: "NumberField", href: "input.html#number" },
  "form-badge-list": { label: "FormBadgeList", href: "select.html#creatable" },
  pagination: { label: "Pagination", href: "pagination.html" },
  slider: { label: "Slider", href: "slider.html" },
  separator: { label: "Separator", href: "separator.html" },
  tabs: { label: "Tabs", href: "tabs.html" },
  sidebar: { label: "Sidebar", href: "sidebar.html" },
  collapsible: { label: "Collapsible", href: "collapsible.html" },
  accordion: { label: "Accordion", href: "accordion.html" },
  checkbox: { label: "Checkbox", href: "checkbox.html" },
  radio: { label: "Radio", href: "radio.html" },
  box: { label: "Box", href: "box.html" },
  card: { label: "Card", href: "card.html" },
  "choice-tile": { label: "ChoiceTile", href: "choice-tile.html" },
  switch: { label: "Switch", href: "switch.html" },
  grid: { label: "Grid", href: "grid.html" },
  table: { label: "Table", href: "table.html" },
  stepper: { label: "Stepper", href: "stepper.html" },
  wizard: { label: "Wizard", href: "stepper.html#wizard" },
  tooltip: { label: "Tooltip", href: "tooltip.html" },
  popover: { label: "Popover", href: "popover.html" },
  "slide-over-panel": { label: "SlideOverPanel", href: "slide-over-panel.html" },
  dialog: { label: "Dialog", href: "dialog.html" },
  "alert-dialog": { label: "AlertDialog", href: "alert-dialog.html" },
  "dropdown-menu": { label: "DropdownMenu", href: "dropdown-menu.html" },
  command: { label: "Command", href: "command.html" },
  listbox: { label: "Listbox", href: "listbox.html" },
  avatar: { label: "Avatar", href: "avatar.html" },
  "avatar-group": { label: "AvatarGroup", href: "avatar-group.html" },
  badge: { label: "Badge", href: "badge.html" },
  chip: { label: "Chip", href: "chip.html" },
  attachment: { label: "Attachment", href: "attachment.html" },
  message: { label: "Message", href: "message.html" },
  bubble: { label: "Bubble", href: "bubble.html" },
  "thread-list-item": { label: "ThreadListItem", href: "thread-list-item.html" },
  composer: { label: "Composer", href: "composer.html" },
  "empty-state": { label: "EmptyState", href: "empty-state.html" },
  toast: { label: "Toast", href: "toast.html" },
  alert: { label: "Alert", href: "alert.html" },
  skeleton: { label: "Skeleton", href: "skeleton.html" },
  spinner: { label: "Spinner", href: "spinner.html" },
  progress: { label: "Progress", href: "progress.html" },
  "status-icon": { label: "StatusIcon", href: "status-icon.html" },
  stat: { label: "Stat", href: "stat.html" },
  calendar: { label: "Calendar", href: "calendar.html" },
  "date-picker": { label: "DatePicker", href: "date-picker.html" },
  "date-range-picker": { label: "DateRangePicker", href: "date-range-picker.html" },
  "date-navigator": { label: "Date Navigator", href: "date-navigator.html" },
  "time-picker": { label: "TimePicker", href: "time-picker.html" },
};

// Products → prototype pages shown in the Designs pane. Keys are the
// activeKey a designs page passes to renderNav (e.g. "student-message-center").
export const DESIGN_PRODUCTS = {
  index: {
    label: "Start here",
    items: { "all-pages": { label: "ARM Page Inventory", href: "designs/all-pages.html" } },
  },
  assistant: {
    label: "Assistant (concept)",
    items: {
      "assistant-host": { label: "In ChatGPT and Claude", href: "designs/assistant-host.html" },
      "assistant-live-blocks": { label: "Live blocks", href: "designs/assistant-live-blocks.html" },
      "assistant-student": { label: "Student chat", href: "designs/assistant-student.html" },
      "assistant-advisor": { label: "Advisor chat", href: "designs/assistant-advisor.html" },
      "assistant-blocks": { label: "Answer blocks", href: "designs/assistant-blocks.html" },
    },
  },
  "message-center": {
    label: "Message Center",
    items: {
      "student-message-center": { label: "Student Message Center", href: "designs/student-message-center.html" },
      "staff-message-center": { label: "Staff Message Center", href: "designs/staff-message-center.html" },
    },
  },
  springboard: {
    label: "Student Portal",
    items: {
      springboard: { label: "Springboard", href: "designs/springboard.html" },
      "explore-degrees": { label: "Explore Degrees", href: "designs/explore-degrees.html" },
    },
  },
  academics: {
    label: "Academics",
    items: {
      "degree-progress": { label: "Degree Progress", href: "designs/degree-progress.html" },
    },
  },
  cx: {
    label: "CX",
    items: {
      "cx-dashboard": { label: "Dashboard", href: "designs/cx-dashboard.html" },
      "cx-browse-classes": { label: "Browse Classes", href: "designs/cx-browse-classes.html" },
    },
  },
  advising: {
    label: "Advising",
    items: {
      "student-scheduling": { label: "Student Scheduling", href: "designs/student-scheduling.html" },
      "student-scheduling-checkin": { label: "Student Check-in (QR)", href: "designs/student-scheduling-checkin.html" },
      schedule: { label: "Schedule", href: "designs/schedule.html" },
      "cx-advising-history": { label: "History", href: "designs/cx-advising-history.html" },
      "advising-post-session-survey": { label: "Post-session Survey", href: "designs/advising-post-session-survey.html" },
      "advising-advisors": { label: "Advisors", href: "designs/advising-advisors.html" },
    },
  },
  advisor: {
    label: "Advisor",
    items: {
      "advising-action-items": { label: "Action Items", href: "designs/advising-action-items.html" },
      "advisor-progress-reports": { label: "Progress Reports", href: "designs/advisor-progress-reports.html" },
      "progress-report-instructor-form": { label: "Progress Report Form (instructor)", href: "designs/progress-report-instructor-form.html" },
      "advisor-scheduling": { label: "Scheduling (staff)", href: "designs/advisor-scheduling.html" },
      "advisor-pages": { label: "All Advisor pages (drafts)", href: "designs/advisor-pages.html" },
      "advisor-settings": { label: "Settings", href: "designs/advisor-settings.html" },
    },
  },
  analytics: {
    label: "Analytics",
    items: { analytics: { label: "Analytics (drafts)", href: "designs/analytics.html" } },
  },
  "release-emails": {
    label: "Release Emails",
    items: {
      "release-email-schedule-builder": { label: "Schedule Builder 26.3.0", href: "designs/release-email-schedule-builder.html" },
      "release-email-degree-audit-wizard": { label: "Degree Audit Wizard 1.3.7", href: "designs/release-email-degree-audit-wizard.html" },
      "release-email-campus-experience": { label: "Campus Experience 26.2.1", href: "designs/release-email-campus-experience.html" },
    },
  },
  "arm-admin": {
    label: "ARM Admin",
    items: {
      "arm-admin-pages": { label: "ARM Admin pages", href: "designs/arm-admin-pages.html" },
      "arm-global-settings": { label: "Global Settings", href: "designs/arm-global-settings.html" },
    },
  },
};

const NAV_CHROME = `<style>
  .nav-logo { color: var(--text-primary); margin: 2px 0 16px 8px; }
  .nav-logo svg { display: block; }
  .nav-pane .brand { margin: 12px 0 10px 8px; }
  .nav-tabs { display: flex; gap: 3px; margin: 0 0 4px; padding: 3px; background: var(--bg-card); border: 0.5px solid var(--border); border-radius: 9px; }
  .nav-tab { flex: 1; border: none; background: transparent; padding: 6px 0; border-radius: 6px; font-size: 12px; font-weight: 600; color: var(--text-secondary); cursor: pointer; font-family: inherit; }
  .nav-tab:hover { background: var(--bg-card-hover); color: var(--text-primary); }
  .nav-tab.active { background: var(--accent-bg); color: var(--accent); }
  .nav-pane { display: none; }
  .nav-pane.active { display: block; }
  .nav-acc { margin: 0; }
  .nav-acc summary { list-style: none; display: flex; align-items: center; justify-content: space-between; cursor: pointer; font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin: 16px 8px 6px; user-select: none; }
  .nav-acc summary::-webkit-details-marker { display: none; }
  .nav-acc summary::after { content: ""; width: 5px; height: 5px; border-right: 1.5px solid var(--text-muted); border-bottom: 1.5px solid var(--text-muted); transform: rotate(-45deg); transition: transform 0.12s; }
  .nav-acc[open] summary::after { transform: rotate(45deg); }
  .nav-menu { display: none; }
  /* phone: the menu folds into one line at the top, the page takes the full width */
  @media (max-width: 767px) {
    .shell { display: block; }
    nav.side { position: static; width: auto; height: auto; padding: 12px 16px; border-right: 0; border-bottom: 0.5px solid var(--border); }
    .nav-logo { margin: 0; display: inline-block; vertical-align: middle; }
    .nav-menu { display: block; float: right; height: 40px; margin-top: -6px; padding: 0 16px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg-card); color: var(--text-primary); font-family: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
    nav.side:not(.is-open) > :not(.nav-logo, .nav-menu, style) { display: none; }
    nav.side.is-open .nav-tabs { margin-top: 16px; clear: both; }
    nav.side.is-open .navlink { padding-top: 10px; padding-bottom: 10px; font-size: 15px; }
    .shell > main { padding: 24px 16px 32px; min-width: 0; }
  }
</style>`;

const NAV_SCRIPT = `<script>
  document.querySelector(".nav-menu").addEventListener("click", (e) => {
    const open = e.currentTarget.closest("nav").classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", open);
    e.currentTarget.textContent = open ? "Close" : "Menu";
  });
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".nav-pane").forEach((p) => p.classList.toggle("active", p.dataset.pane === tab.dataset.pane));
    });
  });
</script>`;

export function renderNav(activeKey, { basePath = "" } = {}) {
  const link = (key) => {
    const item = NAV_ITEMS[key];
    return `<a class="navlink${key === activeKey ? " active" : ""}" href="${basePath}${item.href}">${item.label}</a>`;
  };
  const designsActive = Object.values(DESIGN_PRODUCTS).some((p) => Object.keys(p.items).includes(activeKey));
  const designsPane = Object.entries(DESIGN_PRODUCTS)
    .map(
      ([, product]) => `<details class="nav-acc" open>
      <summary>${product.label}</summary>
      ${Object.entries(product.items)
        .map(([key, item]) => `<a class="navlink${key === activeKey ? " active" : ""}" href="${basePath}${item.href}">${item.label}</a>`)
        .join("\n      ")}
    </details>`
    )
    .join("\n    ");
  return `${NAV_CHROME}
    <div class="nav-logo">${LOGO_SVG}</div>
    <button class="nav-menu" type="button" aria-expanded="false">Menu</button>
    <div class="nav-tabs" role="tablist">
      <button class="nav-tab${designsActive ? "" : " active"}" data-pane="ds" type="button">DS</button>
      <button class="nav-tab${designsActive ? " active" : ""}" data-pane="designs" type="button">Designs</button>
    </div>
    <div class="nav-pane nav-pane--ds${designsActive ? "" : " active"}" data-pane="ds">
    <p class="brand">Design System</p>
    ${link("overview")}
    ${link("logs")}
    <p class="nav-category">Tokens</p>
    ${link("colors")}
    ${link("semantic-colors")}
    ${link("typography")}
    ${link("layout")}
    ${link("icons")}
    <p class="nav-category">Components</p>
    ${link("button")}
    ${link("fab")}
    ${link("counter")}
    ${link("input")}
    ${link("number-field")}
    ${link("form")}
    ${link("select")}
    ${link("combobox-field")}
    ${link("infinite-combobox-field")}
    ${link("multi-select-badges")}
    ${link("form-badge-list")}
    ${link("calendar")}
    ${link("date-picker")}
    ${link("date-range-picker")}
    ${link("date-navigator")}
    ${link("time-picker")}
    ${link("search")}
    ${link("pagination")}
    ${link("slider")}
    ${link("separator")}
    ${link("tabs")}
    ${link("sidebar")}
    ${link("accordion")}
    ${link("collapsible")}
    ${link("status-icon")}
    ${link("checkbox")}
    ${link("radio")}
    ${link("box")}
    ${link("card")}
    ${link("choice-tile")}
    ${link("stat")}
    ${link("switch")}
    ${link("grid")}
    ${link("table")}
    ${link("stepper")}
    ${link("wizard")}
    ${link("tooltip")}
    ${link("popover")}
    ${link("slide-over-panel")}
    ${link("dialog")}
    ${link("alert-dialog")}
    ${link("dropdown-menu")}
    ${link("listbox")}
    ${link("command")}
    ${link("avatar")}
    ${link("avatar-group")}
    ${link("badge")}
    ${link("chip")}
    ${link("attachment")}
    ${link("message")}
    ${link("bubble")}
    ${link("thread-list-item")}
    ${link("composer")}
    ${link("empty-state")}
    ${link("toast")}
    ${link("alert")}
    ${link("skeleton")}
    ${link("spinner")}
    ${link("progress")}
    </div>
    <div class="nav-pane nav-pane--designs${designsActive ? " active" : ""}" data-pane="designs">
    <p class="brand">Design Prototypes</p>
    ${designsPane}
    </div>
    ${NAV_SCRIPT}`;
}
