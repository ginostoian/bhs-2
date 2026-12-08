// Admin information architecture: one source for the sidebar, the section
// tabs shown above related pages, the command palette and breadcrumbs.
//
// The sidebar stays short (about 20 entries). Pages that belong together are
// grouped into a "hub": the hub has one sidebar entry and every page in it
// shows the same tab strip, so no existing page is hidden or lost.

/** Hubs: a sidebar entry whose pages share a tab strip. */
export const HUBS = {
  inbox: {
    name: "Leads inbox",
    tabs: [
      { name: "All enquiries", href: "/admin/inbox", exact: true },
      { name: "Contact form", href: "/admin/contact-submissions" },
      { name: "Bathroom", href: "/admin/bathroom-renovations" },
      { name: "Kitchen", href: "/admin/kitchen-renovations" },
      { name: "General", href: "/admin/general-renovations" },
      { name: "Renovation calculator", href: "/admin/renovation-calculator-leads" },
      { name: "Extension calculator", href: "/admin/extension-calculator-leads" },
      { name: "Kitchen calculator", href: "/admin/kitchen-calculator-leads" },
      { name: "Form review", href: "/admin/form-review" },
    ],
  },
  crm: {
    name: "Pipeline",
    tabs: [
      { name: "Board", href: "/admin/crm", exact: true },
      { name: "Follow-ups", href: "/admin/crm/tasks" },
      { name: "Sales reports", href: "/admin/crm/reports" },
    ],
  },
  quotes: {
    name: "Quotes",
    tabs: [
      { name: "Overview", href: "/admin/quoting", exact: true },
      { name: "All quotes", href: "/admin/quoting/history" },
      { name: "New quote", href: "/admin/quoting/create" },
    ],
  },
  pricing: {
    name: "Pricing library",
    tabs: [
      { name: "Overview", href: "/admin/pricing", exact: true },
      { name: "Rate cards", href: "/admin/quoting/rates" },
      { name: "Services", href: "/admin/quoting/template-services" },
      { name: "Quote templates", href: "/admin/quoting/templates" },
      { name: "Renovation calc", href: "/admin/renovation-calculator-rates" },
      { name: "Extension calc", href: "/admin/extension-calculator-rates" },
      { name: "Loft calc", href: "/admin/loft-calculator-rates" },
      { name: "Kitchen calc", href: "/admin/kitchen-calculator-rates" },
      { name: "Bathroom calc", href: "/admin/bathroom-calculator-rates" },
    ],
  },
  projects: {
    name: "Projects",
    tabs: [
      { name: "Active", href: "/admin/projects" },
      { name: "Finished", href: "/admin/finished-projects" },
      { name: "Moodboards", href: "/admin/moodboards" },
    ],
  },
  finance: {
    name: "Finance",
    tabs: [
      { name: "Payments", href: "/admin/payments" },
      { name: "Invoices", href: "/admin/invoicing" },
    ],
  },
  team: {
    name: "Team",
    tabs: [
      { name: "Employees", href: "/admin/employees" },
      { name: "Workers", href: "/admin/workers" },
      { name: "Workforce plan", href: "/admin/workforce" },
      { name: "Attendance", href: "/admin/attendance" },
      { name: "Attendance reports", href: "/admin/reports/attendance" },
      { name: "Task updates", href: "/admin/task-status-updates" },
    ],
  },
  directory: {
    name: "Directory",
    tabs: [
      { name: "Products", href: "/admin/products" },
      { name: "Contractors", href: "/admin/contractors" },
      { name: "Partners", href: "/admin/partners" },
    ],
  },
  documents: {
    name: "Documents",
    tabs: [
      { name: "Files", href: "/admin/files" },
      { name: "Add document", href: "/admin/add-document" },
      { name: "Instructions", href: "/admin/instructions" },
      { name: "Message templates", href: "/admin/template-messages" },
    ],
  },
  system: {
    name: "System",
    tabs: [
      { name: "Overview", href: "/admin/system", exact: true },
      { name: "Notification rules", href: "/admin/notification-management" },
      { name: "Send notification", href: "/admin/notifications" },
      { name: "Email automation", href: "/admin/email-automation" },
      { name: "Email analytics", href: "/admin/email-analytics" },
      { name: "AI agents", href: "/admin/ai-agents" },
      { name: "Email testing", href: "/admin/email-testing" },
      { name: "Test notifications", href: "/admin/test-notifications" },
    ],
  },
};

/** Sidebar. `hub` links an entry to its tab strip so it stays active on every tab. */
export const NAV_GROUPS = [
  {
    name: "",
    items: [
      { name: "Overview", href: "/admin/dashboard", icon: "dashboard" },
      { name: "Leads inbox", href: "/admin/inbox", icon: "inbox", hub: "inbox", badgeKey: "inbox" },
      { name: "Calendar", href: "/admin/calendar", icon: "calendar" },
    ],
  },
  {
    name: "Sales",
    items: [
      { name: "Pipeline", href: "/admin/crm", icon: "pipeline", hub: "crm" },
      { name: "Quotes", href: "/admin/quoting", icon: "quotes", hub: "quotes" },
      { name: "Clients", href: "/admin/users", icon: "users" },
    ],
  },
  {
    name: "Delivery",
    items: [
      { name: "Projects", href: "/admin/projects", icon: "projects", hub: "projects" },
      { name: "Tickets", href: "/admin/tickets", icon: "tickets", badgeKey: "tickets" },
    ],
  },
  {
    name: "Money",
    items: [
      { name: "Finance", href: "/admin/payments", icon: "payments", hub: "finance", badgeKey: "overdue" },
      { name: "Reports", href: "/admin/reports", icon: "reports", exact: true },
    ],
  },
  {
    name: "Resources",
    items: [
      { name: "Team", href: "/admin/employees", icon: "employees", hub: "team" },
      { name: "Pricing library", href: "/admin/pricing", icon: "pricing", hub: "pricing" },
      { name: "Directory", href: "/admin/products", icon: "products", hub: "directory" },
      { name: "Documents", href: "/admin/files", icon: "files", hub: "documents" },
    ],
  },
  {
    name: "Workspace",
    items: [{ name: "System", href: "/admin/system", icon: "settings", hub: "system" }],
  },
];

/** "New …" menu in the top bar and the command palette. */
export const CREATE_ACTIONS = [
  { id: "new-quote", name: "Quote", hint: "Open the quote builder", href: "/admin/quoting/create", icon: "quote", shortcut: "Q" },
  { id: "new-lead", name: "Lead", hint: "Add an enquiry to the pipeline", href: "/admin/crm?new=1", icon: "pipeline", shortcut: "L" },
  { id: "new-invoice", name: "Invoice", hint: "Bill a client", href: "/admin/invoicing/create", icon: "invoices", shortcut: "I" },
  { id: "new-client", name: "Client", hint: "Create a client account", href: "/admin/users?new=1", icon: "users", shortcut: "C" },
  { id: "new-moodboard", name: "Moodboard", hint: "Start a design board", href: "/admin/moodboards?new=1", icon: "moodboards" },
  { id: "new-document", name: "Document", hint: "Upload to a client", href: "/admin/add-document", icon: "files" },
];

export function isPathActive(pathname, href, exact = false) {
  const base = href.split("?")[0];
  if (exact) return pathname === base;
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** The hub (if any) the current page belongs to, picking the most specific tab. */
export function findHub(pathname) {
  let best = null;
  for (const [key, hub] of Object.entries(HUBS)) {
    for (const tab of hub.tabs) {
      if (isPathActive(pathname, tab.href, tab.exact)) {
        const len = tab.href.length;
        if (!best || len > best.len) best = { key, hub, tab, len };
      }
    }
  }
  return best;
}

/** Whether a sidebar entry should be highlighted. */
export function isNavItemActive(pathname, item) {
  if (item.hub) {
    const match = findHub(pathname);
    if (match?.key === item.hub) return true;
  }
  return isPathActive(pathname, item.href, item.exact);
}

/** Every page, flattened, for the command palette ("Go to …"). */
export const ALL_PAGES = (() => {
  const seen = new Set();
  const pages = [];
  const add = (name, href, section) => {
    if (seen.has(href)) return;
    seen.add(href);
    pages.push({ type: "Page", id: href, title: name, subtitle: section, href });
  };
  for (const group of NAV_GROUPS) {
    for (const item of group.items) {
      if (item.hub) {
        for (const tab of HUBS[item.hub].tabs) add(tab.name, tab.href, HUBS[item.hub].name);
      } else add(item.name, item.href, group.name || "Workspace");
    }
  }
  return pages;
})();
