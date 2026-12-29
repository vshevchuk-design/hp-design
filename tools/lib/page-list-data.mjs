// Data of Designs → ARM Page Inventory (docs/designs/all-pages.html).
// Sections and page names follow the ARM Page Inventory: the menu entry that leads to a page.
// Row: [page name today, kind, target, note (optional)]. The name in our design is in NAMES at the end of this file.
//   kind    p = Page, t = Tab, f = Form, r = Record
//   target  "<set>/<slug>#<state>" (sets: advisor, arm-admin, analytics, settings) or a file in docs/designs;
//           "#state" opens the page in that state, "##id" scrolls to a part of the page.
//           null = a retired page, nothing drawn
// Status is not typed by hand: files in HANDED are with the developers, everything else that is drawn is a draft.
// The builder fails when a target does not exist and lists every drawn page that is missing here.
const st = (x) => "advisor/st-" + x, sch = (x) => "advisor/sch-" + x, set = (x) => "settings/" + x, adm = (x) => "arm-admin/" + x;

export const HANDED = ["student-scheduling-v7-app", "student-scheduling-checkin-app", "schedule-app", "cx-advising-history-app", "advising-post-session-survey-app", "advising-advisors-app", "arm-global-settings-app",
  "student-message-center", "staff-message-center", "springboard", "explore-degrees", "degree-progress", "cx-dashboard", "cx-browse-classes"];

export const CURRENT = [
  { role: "Admin", sections: [
    { name: "Institution Settings", menu: "ARM Admin > Institution Settings", ours: "Settings", rows: [
      ["Institution list", "p", set("general##institutions")],
      ["General settings", "p", set("general")],
      ["Action item settings (types & outcomes)", "t", set("action-items")],
      ["New action item type", "f", set("action-items#add-type")],
      ["Edit action item type", "f", set("action-items#edit-type")],
      ["Edit action item outcome", "f", set("action-items#rename-outcome")],
      ["Custom tabs", "t", set("student-tabs")],
      ["LMS settings", "t", set("integrations##lms")],
      ["Cancellation reasons", "t", set("codes-and-reasons##student-cancellation")] ] },
    { name: "Department Settings", menu: "ARM Admin > Department Settings", ours: "Settings", rows: [
      ["Department list", "p", set("departments")],
      ["Department: appointment settings", "t", set("original-appointment-screens")],
      ["Department: members", "t", set("members")],
      ["Department: member settings", "r", set("members#edit")],
      ["Department: message settings", "t", set("messaging")],
      ["Department: note categories", "t", set("note-categories")] ] },
    { name: "Global Settings", menu: "ARM Admin > Global Settings", rows: [["Global settings (email, phone, SMS)", "p", "arm-global-settings-app"]] },
    { name: "Automated Assignment", menu: "ARM Admin > Automated Assignment", rows: [
      ["Mappings", "p", adm("aa-mappings")], ["Mapping detail", "r", adm("aa-mapping")], ["Mapping: advisors", "t", adm("aa-mapping#advisors")],
      ["Mapping: students", "t", adm("aa-mapping")], ["Mapping: excluded students", "t", adm("aa-mapping#exclude")],
      ["Processes", "p", adm("aa-processes")], ["Process detail", "r", adm("aa-processes#details")], ["Excluded students (all)", "p", adm("aa-exclude")] ] },
    { name: "Manual Assignment", menu: "ARM Admin > Manual Assignment", rows: [
      ["Previous assignments", "p", adm("ma-processes")], ["Alpha assignment", "f", adm("ma-alpha")], ["Balanced assignment", "f", adm("ma-balanced")], ["Committee assignment", "f", adm("ma-committee")],
      ["Manual assignment", "f", adm("ma-direct")], ["Batch assign", "f", adm("ma-batch")], ["Re-assign", "f", adm("ma-reassign")], ["Un-assign", "f", adm("ma-unassign")] ] },
    { name: "Scheduling Admin", menu: "ARM Admin > Scheduling", ours: "Settings and Scheduling Admin", rows: [
      ["Services", "p", set("services")], ["Service: meeting types", "t", set("services#service")], ["Service: topics", "t", set("services#topics-add")],
      ["Setup overview", "p", set("checklist")], ["Scheduling settings (features)", "p", set("scheduling-features")],
      ["Scheduling settings: drop-in policy", "t", set("drop-ins")], ["Scheduling settings: integrations", "t", set("integrations")],
      ["Scheduling settings: notifications", "t", set("notifications")], ["Scheduling settings: service defaults", "t", set("services##service-rules")],
      ["Scheduling settings: system status", "t", set("system-status")], ["Advisor contracts", "p", set("advisor-contracts")],
      ["Appointments (department appointments)", "p", adm("sched-appointments")], ["Availability windows", "p", set("advisor-availability")],
      ["Locations", "p", set("locations-and-hours##locations")], ["Institutional topics", "p", set("services##topics")],
      ["Service purposes", "p", set("compliance##service-purposes")], ["Activity codes", "p", set("compliance##activity-codes")],
      ["Outcome codes", "p", set("codes-and-reasons##outcome-codes")], ["Reason codes", "p", set("codes-and-reasons##reason-codes")], ["Removal reasons", "p", set("codes-and-reasons##removal")],
      ["Contact requirements", "p", set("compliance##contact-requirements")], ["Eligibility rules", "p", set("eligibility")],
      ["Excluded dates", "p", set("locations-and-hours##closures")], ["Intake forms", "p", set("services##intake-forms")],
      ["Intake form editor", "r", set("services#questions")], ["Notification templates", "p", set("notifications#edit-email")],
      ["Online meeting integration", "p", set("integrations##online-meetings")], ["Open sessions", "p", adm("sched-open-sessions")],
      ["Open session detail", "r", adm("sched-open-sessions#detail")], ["Open session attendance", "r", adm("sched-open-sessions#date-live")],
      ["Report crosswalk (CCC MIS)", "p", set("compliance##report-mapping")], ["MIS-SS configuration", "p", set("compliance##mis-ss")],
      ["MIS SS06-SS11 export", "p", adm("sched-exports")], ["Vision-aligned reporting configuration", "p", set("compliance##var")], ["VAR export", "p", adm("sched-exports#var")] ] },
    { name: "Analytics", menu: "Analytics (top level of the menu)", rows: [
      ["Analytics catalog", "p", "analytics/home"], ["Analytics settings", "p", "analytics/settings"], ["Action items dashboard", "p", "analytics/action-items"], ["Notes dashboard", "p", "analytics/notes"],
      ["Progress reports dashboard", "p", "analytics/progress-reports"], ["Scheduling activity overview", "p", "analytics/overview"], ["Scheduling appointments dashboard", "p", "analytics/appointments"],
      ["Scheduling campaigns dashboard", "p", "analytics/campaigns"], ["Scheduling drop-ins dashboard", "p", "analytics/drop-ins"], ["Scheduling workshops dashboard", "p", "analytics/workshops"] ] },
    { name: "Action Item Automation", pia: "Automation > Action Item Automation", rows: [
      ["Run controls", "p", adm("au-runs")], ["New run control", "f", adm("au-run-form")], ["Run history", "p", adm("au-history")], ["LMS event push", "p", adm("au-lms")], ["Edit run control", "f", adm("au-run-form#edit")] ] },
    { name: "Installation", pia: "Setup > Installation", rows: [["Migration scripts", "p", adm("su-installation")]] },
    { name: "Roles", pia: "Setup > Roles", rows: [["Roles", "p", adm("ro-roles")], ["Role permissions", "r", adm("ro-role")], ["Compare roles", "r", adm("ro-compare")]] },
    { name: "Setup Migration", pia: "Setup > Setup Migration", rows: [["Setup migration (export/import configuration)", "p", adm("su-migration")]] },
    { name: "Scheduling Migration", pia: "Setup > Scheduling Migration", rows: [["Scheduling migration", "p", adm("sched-migration")]] },
    { name: "Classic PeopleSoft", pia: "Automation", rows: [["Automated Assignment Process (run control)", "p", adm("cl-auto-assign")], ["Student List Rule Engine (run control)", "p", adm("cl-rule-engine")]] },
  ] },
  { role: "Advisor", sections: [
    { name: "Student Lookup", menu: "Advisor > Student Lookup", rows: [
      ["Student search", "p", "advisor/sl-search"], ["Student lists", "p", "advisor/sl-lists"], ["Student list detail", "r", "advisor/sl-list#details"],
      ["Student: overview", "r", st("overview")], ["Student: academics", "t", st("academics")], ["Student: appointments", "t", st("appointments")], ["Student: appointment detail", "r", st("appointment")],
      ["Student: reschedule appointment", "f", st("appointment#reschedule")], ["Student: notes & action items", "t", st("notes")], ["Student: note detail", "r", st("note")],
      ["Student: reassign action item", "f", st("notes#reassign")], ["Student: resolve action item", "f", st("notes#close")], ["Student: messages", "t", st("messages")], ["Student: profile", "t", st("profile")],
      ["Student: Canvas", "t", st("canvas")], ["Student: D2L", "t", st("d2l")], ["Student: custom tab", "t", st("custom")] ] },
    { name: "Student Lookup v3", pia: "Advisor > Student Lookup v3", rows: [["Student lookup v3", "p", "advisor/sl-v3"]] },
    { name: "Action Items", menu: "Advisor > Action Items", rows: [["Action items", "p", "advisor/ai-items"], ["Action item detail", "r", "advisor/ai-items#details"]] },
    { name: "Progress Reports", menu: "Advisor > Progress Reports", rows: [
      ["Progress report campaigns", "p", "advisor-progress-reports-app"], ["New progress report campaign", "f", "advisor-progress-reports-app", "Same file, use New campaign"],
      ["Progress report results", "r", "advisor-progress-reports-app", "Same file, open a campaign"], ["Progress report settings (admin)", "p", adm("pr-settings")],
      ["Instructor response form", "f", "progress-report-instructor-form-app"] ] },
    { name: "Scheduling (staff)", menu: "Advisor > Scheduling", rows: [
      ["Today", "p", sch("today")], ["My appointments", "p", sch("appointments")], ["Appointment detail", "r", sch("appointment")], ["Add appointment", "f", sch("add")], ["Calendar", "p", sch("calendar")],
      ["My availability & waitlist", "p", sch("availability")], ["Caseload", "p", sch("caseload")], ["Campaigns", "p", sch("campaigns")], ["Campaign detail", "r", sch("campaign")],
      ["Edit campaign", "f", sch("campaign-form#edit")], ["New campaign", "f", sch("campaign-form")], ["Drop-in console", "p", sch("dropins")], ["Drop-in queue (staff)", "r", sch("queue")],
      ["Drop-in kiosk", "p", sch("kiosk")], ["Realtime diagnostics", "p", sch("diagnostics")], ["Workshops", "p", sch("workshops")], ["Workshop detail", "r", sch("workshop")], ["New workshop", "f", sch("workshop-form")],
      ["Edit workshop", "f", sch("workshop-form#edit")], ["Workshop series", "r", sch("series")], ["New series", "f", sch("series-form")], ["Reschedule series", "f", sch("series-form#reschedule")],
      ["Series roster", "r", sch("roster")], ["New session", "f", sch("session-form")], ["Recurring series", "r", sch("recurring")], ["Open session QR display", "p", sch("qr")],
      ["Scheduling settings (calendar sync, out of office)", "p", sch("settings")] ] },
    { name: "User Settings", menu: "Advisor > User Settings", rows: [["User settings", "p", "advisor/us-settings"]] },
    { name: "Reports", rows: [["Action items report", "p", "advisor/rp-action-items"], ["Notes report", "p", "advisor/rp-notes"]] },
  ] },
  { role: "Student", sections: [
    { name: "Advisors", menu: "Advising > Advisors", rows: [["My advisors", "p", "advising-advisors-app"], ["Find an advisor", "p", "advising-advisors-app", "Same file, use the search"]] },
    { name: "History", menu: "Advising > History", rows: [
      ["History: summaries", "p", "cx-advising-history-app"], ["History: cancellations", "t", "cx-advising-history-app", "Same file"], ["History: no-shows", "t", "cx-advising-history-app", "Same file"],
      ["Note detail", "r", "cx-advising-history-app", "Same file, open a row"], ["Past appointment detail", "r", "cx-advising-history-app", "Same file, open a row"] ] },
    { name: "Schedule", menu: "Advising > Schedule", rows: [["Class schedule", "p", "schedule-app"]] },
    { name: "Scheduling (student)", menu: "Advising > Scheduling", rows: [
      ["Browse services", "p", "student-scheduling-v7-app"],
      ...[["Book a service", "f"], ["Booking confirmation", "r"], ["My appointments", "p"], ["Appointment detail", "r"]].map(([n, k]) => [n, k, "student-scheduling-v7-app", "Same file"]),
      ["Post-session survey", "f", "advising-post-session-survey-app"], ["Drop-in queues", "p", "student-scheduling-v7-app", "Same file"], ["Waiting in a drop-in queue", "r", "student-scheduling-v7-app", "Same file"],
      ["Check in", "p", "student-scheduling-checkin-app#signin"],
      ...[["My workshops", "p"], ["Available workshops", "p"], ["Reserve a seat", "f"], ["Calendar", "p"]].map(([n, k]) => [n, k, "student-scheduling-v7-app", "Same file"]) ] },
  ] },
];

// Old screens that Scheduling replaces. "by" links to the page that takes over; only Department Appointments was drawn.
export const RETIRED = [
  { role: "Admin", sections: [
    { name: "Department Appointments", menu: "ARM Admin > Department Appointments", by: ["Scheduling Admin: Appointments", adm("sched-appointments")], rows: [
      ["Department calendar", "p", adm("dept-calendar")], ["Department appointment list", "t", adm("dept-appointments")], ["Department appointment detail", "r", adm("dept-appointment#view-upcoming")], ["New department appointment", "f", adm("dept-appointment#new")] ] },
    { name: "Analytics", menu: "Analytics (top level of the menu)", by: ["the Scheduling dashboards", "analytics/overview"], rows: [["Appointments dashboard", "p", null], ["Appointment campaigns dashboard", "p", null], ["Drop-ins dashboard", "p", null]] },
  ] },
  { role: "Advisor", sections: [
    { name: "Appointments", menu: "Advisor > Appointments", by: ["Scheduling (staff): My appointments", sch("appointments")], rows: [["Appointment calendar", "p", null], ["Appointment list", "t", null], ["Appointment detail", "r", null], ["Edit appointment", "f", null], ["New appointment", "f", null]] },
    { name: "Appointment Campaigns", menu: "Advisor > Appointment Campaigns", by: ["Scheduling (staff): Campaigns", sch("campaigns")], rows: [["Campaign list", "p", null], ["Campaign details", "r", null], ["Campaign appointments", "t", null], ["New campaign", "f", null]] },
    { name: "Drop-Ins (staff)", menu: "Advisor > Drop-Ins", by: ["Scheduling (staff): Drop-in console", sch("dropins")], rows: [["Drop-in queues", "p", null], ["New drop-in queue", "f", null], ["Queue settings", "r", null], ["Queue sessions", "r", null], ["Queue session detail", "r", null], ["Drop-in detail", "r", null], ["Add a drop-in (staff)", "f", null], ["Queue schedule", "p", null], ["Removal reasons", "p", null]] },
    { name: "Reports", by: ["Scheduling appointments dashboard", "analytics/appointments"], rows: [["Appointments report: charts", "p", null], ["Appointments report: list", "p", null]] },
  ] },
  { role: "Student", sections: [
    { name: "Advisors", menu: "Advising > Advisors", by: ["Scheduling (student)", "student-scheduling-v7-app"], rows: [["Book with an advisor", "f", null]] },
    { name: "Appointments", menu: "Advising > Appointments", by: ["Scheduling (student)", "student-scheduling-v7-app"], rows: [["Upcoming appointments", "p", null], ["Past appointments", "t", null], ["Appointment detail", "r", null], ["Reschedule appointment", "f", null], ["New appointment", "f", null], ["New appointment (several advisors)", "f", null], ["Campaign invitation booking", "f", null]] },
    { name: "Drop-Ins", menu: "Advising > Drop-Ins", by: ["Scheduling (student)", "student-scheduling-v7-app"], rows: [["Join a drop-in queue", "p", null], ["Enter a drop-in queue", "f", null]] },
  ] },
];

// What each page is called in our design, and where it is: section title > page name in the list above > name in the design.
// Names are the ones written on the prototypes. The builder fails when a drawn page has no name here.
export const NAMES = {
  "Institution Settings": {
    "Institution list": "Settings › General Advising › Institutions", "General settings": "Settings › General Advising",
    "Action item settings (types & outcomes)": "Settings › Action Items", "New action item type": "Settings › Action Items › Add type",
    "Edit action item type": "Settings › Action Items › Edit type", "Edit action item outcome": "Settings › Action Items › Rename outcome",
    "Custom tabs": "Settings › Custom Student Tabs", "LMS settings": "Settings › Integrations › Learning management system",
    "Cancellation reasons": "Settings › Codes and Reasons › Student and Staff cancellation reasons" },
  "Department Settings": {
    "Department list": "Settings › Departments", "Department: appointment settings": "Settings › Original Appointment Screens", "Department: members": "Settings › Members",
    "Department: member settings": "Settings › Members › Edit member", "Department: message settings": "Settings › Messaging", "Department: note categories": "Settings › Note Categories" },
  "Global Settings": { "Global settings (email, phone, SMS)": "Global Settings" },
  "Automated Assignment": {
    "Mappings": "Automated Assignment › Mappings", "Mapping detail": "Automated Assignment › Mappings › the mapping", "Mapping: advisors": "Automated Assignment › the mapping › Advisors",
    "Mapping: students": "Automated Assignment › the mapping › Students", "Mapping: excluded students": "Automated Assignment › the mapping › Exclude",
    "Processes": "Automated Assignment › Processes", "Process detail": "Automated Assignment › Process details", "Excluded students (all)": "Automated Assignment › Exclude" },
  "Manual Assignment": {
    "Previous assignments": "Manual Assignment › Assignment processes", "Alpha assignment": "Alpha Assign", "Balanced assignment": "Balanced Assign", "Committee assignment": "Committee Assign",
    "Manual assignment": "Direct Assign", "Batch assign": "Batch Assign", "Re-assign": "Reassign", "Un-assign": "Unassign" },
  "Scheduling Admin": {
    "Services": "Settings › Services", "Service: meeting types": "Settings › Services › the service › Settings", "Service: topics": "Settings › Services › the service › Topics",
    "Setup overview": "Settings › Setup Checklist", "Scheduling settings (features)": "Settings › Scheduling Features", "Scheduling settings: drop-in policy": "Settings › Drop-Ins",
    "Scheduling settings: integrations": "Settings › Integrations", "Scheduling settings: notifications": "Settings › Notifications", "Scheduling settings: service defaults": "Settings › Services › Service rules",
    "Scheduling settings: system status": "Settings › System Status", "Advisor contracts": "Settings › Advisor Contracts", "Appointments (department appointments)": "Scheduling Admin › Appointments",
    "Availability windows": "Settings › Advisor Availability", "Locations": "Settings › Locations and Closures › Locations", "Institutional topics": "Settings › Services › Appointment topics",
    "Service purposes": "Settings › Compliance › Service purposes", "Activity codes": "Settings › Compliance › Activity codes", "Outcome codes": "Settings › Codes and Reasons › Outcome codes",
    "Reason codes": "Settings › Codes and Reasons › Reason codes", "Removal reasons": "Settings › Codes and Reasons › Removal reasons", "Contact requirements": "Settings › Compliance › Contact requirements",
    "Eligibility rules": "Settings › Eligibility", "Excluded dates": "Settings › Locations and Closures › Closure dates", "Intake forms": "Settings › Services › Intake forms",
    "Intake form editor": "Settings › Services › Intake forms › Edit questions", "Notification templates": "Settings › Notifications › Message wording", "Online meeting integration": "Settings › Integrations › Online meetings",
    "Open sessions": "Scheduling Admin › Open Sessions", "Open session detail": "Scheduling Admin › Open Sessions › the session", "Open session attendance": "Scheduling Admin › Open Sessions › the session › a date",
    "Report crosswalk (CCC MIS)": "Settings › Compliance › Report mapping", "MIS-SS configuration": "Settings › Compliance › MIS-SS", "MIS SS06-SS11 export": "Scheduling Admin › Exports › MIS-SS",
    "Vision-aligned reporting configuration": "Settings › Compliance › VAR", "VAR export": "Scheduling Admin › Exports › VAR" },
  "Analytics": {
    "Analytics catalog": "Analytics", "Analytics settings": "Analytics settings", "Action items dashboard": "Analytics › Action items", "Notes dashboard": "Analytics › Notes",
    "Progress reports dashboard": "Analytics › Progress reports", "Scheduling activity overview": "Analytics › Scheduling activity", "Scheduling appointments dashboard": "Analytics › Scheduling appointments",
    "Scheduling campaigns dashboard": "Analytics › Scheduling campaigns", "Scheduling drop-ins dashboard": "Analytics › Scheduling drop-ins", "Scheduling workshops dashboard": "Analytics › Scheduling workshops" },
  "Action Item Automation": {
    "Run controls": "Action Item Automation › Run Controls", "New run control": "Action Item Automation › New run control", "Run history": "Action Item Automation › Run History",
    "LMS event push": "Action Item Automation › LMS Event Push", "Edit run control": "Action Item Automation › Edit run control" },
  "Installation": { "Migration scripts": "Installation" },
  "Roles": { "Roles": "Roles", "Role permissions": "Roles › the role", "Compare roles": "Roles › Compare roles" },
  "Setup Migration": { "Setup migration (export/import configuration)": "Setup Migration" },
  "Scheduling Migration": { "Scheduling migration": "Scheduling Migration" },
  "Classic PeopleSoft": { "Automated Assignment Process (run control)": "Automated Assignment Process", "Student List Rule Engine (run control)": "Student List Rule Engine" },
  "Student Lookup": {
    "Student search": "Student Lookup › Search", "Student lists": "Student Lookup › Student Lists", "Student list detail": "Student Lookup › Student Lists › the list",
    "Student: overview": "Student › Overview", "Student: academics": "Student › Academics", "Student: appointments": "Student › Appointments", "Student: appointment detail": "Student › Appointments › Appointment",
    "Student: reschedule appointment": "Student › Appointment › Reschedule appointment", "Student: notes & action items": "Student › Notes & Action Items", "Student: note detail": "Student › Notes & Action Items › the note",
    "Student: reassign action item": "Student › Notes & Action Items › Reassign action item", "Student: resolve action item": "Student › Notes & Action Items › Close action item", "Student: messages": "Student › Messages",
    "Student: profile": "Student › Profile", "Student: Canvas": "Student › Canvas", "Student: D2L": "Student › D2L", "Student: custom tab": "Student › Advisor Notes (Historical)" },
  "Student Lookup v3": { "Student lookup v3": "Student Lookup v3" },
  "Action Items": { "Action items": "Action Items", "Action item detail": "Action Items › the action item" },
  "Progress Reports": {
    "Progress report campaigns": "Progress Reports", "New progress report campaign": "Progress Reports › New campaign", "Progress report results": "Progress Reports › the campaign",
    "Progress report settings (admin)": "Progress report settings", "Instructor response form": "Progress report (instructor's form)" },
  "Scheduling (staff)": {
    "Today": "Scheduling › Today", "My appointments": "Scheduling › Appointments", "Appointment detail": "Scheduling › Appointments › Appointment", "Add appointment": "Scheduling › Add appointment",
    "Calendar": "Scheduling › Calendar", "My availability & waitlist": "Scheduling › My Availability", "Caseload": "Scheduling › Caseload", "Campaigns": "Scheduling › Campaigns",
    "Campaign detail": "Scheduling › Campaigns › the campaign", "Edit campaign": "Scheduling › Campaigns › Edit campaign", "New campaign": "Scheduling › Campaigns › New campaign", "Drop-in console": "Scheduling › Drop-Ins",
    "Drop-in queue (staff)": "Scheduling › Drop-Ins › the queue", "Drop-in kiosk": "Drop-in kiosk (full screen, no menu)", "Realtime diagnostics": "Scheduling › Drop-Ins › Realtime diagnostics", "Workshops": "Scheduling › Workshops",
    "Workshop detail": "Scheduling › Workshops › the workshop", "New workshop": "Scheduling › Workshops › New workshop", "Edit workshop": "Scheduling › Workshops › Edit workshop", "Workshop series": "Scheduling › Workshops › the series",
    "New series": "Scheduling › Workshops › New series", "Reschedule series": "Scheduling › Workshops › Reschedule series", "Series roster": "Scheduling › Workshops › Roster", "New session": "Scheduling › Workshops › Add session",
    "Recurring series": "Scheduling › Appointments › the recurring series", "Open session QR display": "Open session QR code (full screen, no menu)",
    "Scheduling settings (calendar sync, out of office)": "Scheduling › My settings" },
  "User Settings": { "User settings": "User settings" },
  "Reports": { "Action items report": "Reports › Action Items", "Notes report": "Reports › Notes" },
  "Advisors": { "My advisors": "Advisors › My Advisors", "Find an advisor": "Advisors › search" },
  "History": { "History: summaries": "History › Summaries", "History: cancellations": "History › Cancellations", "History: no-shows": "History › No Shows", "Note detail": "History › the note", "Past appointment detail": "History › the appointment" },
  "Schedule": { "Class schedule": "Schedule" },
  "Scheduling (student)": {
    "Browse services": "Scheduling › Book", "Book a service": "Scheduling › Book › the service", "Booking confirmation": "Scheduling › Book › You're booked", "My appointments": "Scheduling › My schedule",
    "Appointment detail": "Scheduling › My schedule › the appointment", "Post-session survey": "Scheduling › Post-session survey", "Drop-in queues": "Scheduling › Book › Drop-ins", "Waiting in a drop-in queue": "Scheduling › the queue, You're in line",
    "Check in": "Check in", "My workshops": "Scheduling › My schedule › Workshops", "Available workshops": "Scheduling › Book › Workshops", "Reserve a seat": "Scheduling › Book › the workshop", "Calendar": "Scheduling › Calendar" },
  "Department Appointments": { "Department calendar": "Department Appointments › Calendar", "Department appointment list": "Department Appointments › Appointments", "Department appointment detail": "Department Appointments › Appointment", "New department appointment": "Department Appointments › Add appointment" },
};
