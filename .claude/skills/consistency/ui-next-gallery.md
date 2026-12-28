# What is in the ui-next gallery

Read from the live gallery on 2026-12-28: https://shared-ui-ee9e2e.pages.highpoint.io/storybook/?path=/story/ui-next-gallery--gallery (sign-in needed; the user is signed in in Chrome, not in the built-in browser). It changes: for anything you rely on, open it again and update this file and its date.

The names are the gallery's own labels. For `ui-next:` notes prefer the list in `exports/page-mockups/PROJECT-INSTRUCTIONS.md`.

## Components

- Foundations: Surfaces & ink, Radius, Elevation, Focus ring, Typography, Icons
- Actions: Button (primary, secondary, tint, outline, ghost, danger; sm, base, lg), Icon button (the same variants), Split button, Fab
- Data display: Badge (role or colour; tint, solid, outline; sm, base, lg), Counter, Status icon, Status badge, Pills, Avatar, Person avatar, Avatar group, Stepper, Table, Tree table, Definition list, Html content, Text, Week schedule, Stat
- Forms: Input sizes, Floating label, Number field, Choices, Groups, Choice tile, Switch, Section label, Date range, Dates, Select multiple, Multi select badges, Combobox field
- Navigation and filters: Tabs (underline), Segmented control, Segmented tabs, Filter chips, Removable chips, Action chips, Chip sizes, Breadcrumbs
- Overlays: Dialog (sm 480, md 640, lg 800, xl 1200; md and up become a bottom panel on a phone), Alert dialog, Slide over panel (right 320, 480, 640; left; bottom on a phone), Dropdown menu, Popover, Tooltip, Command, Preferences menu
- Feedback: Alert, Toast, Banner, Spinner, Progress, Skeleton, Busy, Inline, Error log
- Layout: Sort header, Cards, Boxes, Collapsible panel, Accordions, Collapsibles, Separators, Pagination, Page wrappers
- Messaging: Composer, Thread list items, Attachments, Composer closed
- Message Center kit: DashboardWidget, TablePaginationControl, DropdownMenu, AlertDialog, ErrorPanel, LoadingIndicator, LoadingEmptyState

## Measured there

- Button and Icon button height 32 / 40 / 48, side padding 8 / 12 / 16, radius 8, label 12 / 14 / 16 semibold. The same as `docs/button.html`.
- Outline border #dadde0, secondary #e6e8eb. The same as hp-design.
- Not the same as hp-design: primary #0776db (we have #077fec), danger #c11435 (we have #de394b), font Sora (we moved to Plus Jakarta Sans). hp-design decides; don't copy these.
