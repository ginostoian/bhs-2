"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { signOut } from "next-auth/react";
import {
  Archive,
  BarChart3,
  Bell,
  Bot,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Coins,
  CreditCard,
  Database,
  ExternalLink,
  FileClock,
  FilePlus2,
  FileText,
  FolderOpen,
  Inbox,
  KanbanSquare,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  Paintbrush,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  ReceiptText,
  Settings,
  TicketCheck,
  UserCog,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  CREATE_ACTIONS,
  NAV_GROUPS,
  findHub,
  isNavItemActive,
  isPathActive,
} from "../navigation";

export const ADMIN_ICONS = {
  ai: Bot,
  archive: Archive,
  attendance: Clock3,
  calendar: CalendarDays,
  contractors: Wrench,
  crm: BarChart3,
  dashboard: LayoutDashboard,
  database: Database,
  documents: FileText,
  email: Mail,
  employees: UserCog,
  files: FolderOpen,
  inbox: Inbox,
  instructions: ClipboardCheck,
  invoices: ReceiptText,
  moodboards: Paintbrush,
  notifications: Bell,
  payments: CreditCard,
  pipeline: KanbanSquare,
  pricing: Coins,
  products: Package,
  projects: Building2,
  quote: FilePlus2,
  quotes: FileClock,
  reports: BarChart3,
  settings: Settings,
  tasks: ClipboardCheck,
  tickets: TicketCheck,
  users: Users,
  workers: BriefcaseBusiness,
};

const COLLAPSE_KEY = "bhs-admin-sidebar";

function useNavCounts() {
  const [counts, setCounts] = useState({});
  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetch("/api/admin/nav-counts")
        .then((r) => (r.ok ? r.json() : {}))
        .then((data) => !cancelled && setCounts(data || {}))
        .catch(() => {});
    load();
    const id = setInterval(load, 120_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);
  return counts;
}

function Brand({ compact }) {
  return (
    <Link
      href="/admin/dashboard"
      className="flex min-w-0 items-center gap-2.5 rounded-md p-1.5 hover:bg-[#EFEBE3]"
      aria-label="Better Homes admin home"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#202925]">
        <span className="block h-2.5 w-2.5 bg-[#D8D2C6]" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold tracking-[-0.01em] text-[#202925]">
            Better Homes Studio
          </span>
          <span className="block truncate text-[11.5px] text-[#7A807B]">
            Admin workspace
          </span>
        </span>
      )}
    </Link>
  );
}

function NavItem({ item, collapsed, count, onNavigate }) {
  const pathname = usePathname();
  const active = isNavItemActive(pathname, item);
  const Icon = ADMIN_ICONS[item.icon] || FileText;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={collapsed ? item.name : undefined}
      aria-current={active ? "page" : undefined}
      className={`group flex h-8 items-center rounded-md text-[13px] transition-colors duration-100 ${
        collapsed ? "justify-center px-0" : "gap-2.5 px-2.5"
      } ${
        active
          ? "bg-white font-medium text-[#202925] shadow-[0_0_0_1px_#E4DED3,0_1px_2px_rgba(32,41,37,0.06)]"
          : "text-[#4A524D] hover:bg-[#EFEBE3] hover:text-[#202925]"
      }`}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className={`h-[15px] w-4 shrink-0 ${active ? "text-[#4D5B4B]" : "text-[#7A807B] group-hover:text-[#4A524D]"}`}
      />
      {!collapsed && <span className="flex-1 truncate">{item.name}</span>}
      {!collapsed && count > 0 && (
        <span
          className={`min-w-[20px] rounded-full px-1.5 text-center text-[11px] font-medium tabular-nums ${
            item.badgeKey === "overdue" ? "bg-[#FDF0EE] text-[#B42318]" : "bg-[#EDE9E0] text-[#4A524D]"
          }`}
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
      {collapsed && count > 0 && (
        <span className="absolute ml-5 -mt-4 h-1.5 w-1.5 rounded-full bg-[#A65B43]" />
      )}
    </Link>
  );
}

function Sidebar({ collapsed, mobile, onNavigate, onToggle, user, counts }) {
  const compact = collapsed && !mobile;
  const initials = (user?.name || user?.email || "A")
    .split(/[\s@.]/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside
      className={`flex h-full flex-col border-r border-[#E4DED3] bg-[#FAF8F4] ${
        mobile ? "w-[280px]" : compact ? "w-[64px]" : "w-[236px]"
      } transition-[width] duration-200`}
    >
      <div className={`flex h-14 shrink-0 items-center ${compact ? "justify-center px-2" : "px-2.5"}`}>
        <Brand compact={compact} />
      </div>

      <nav
        className={`flex-1 space-y-4 overflow-y-auto pb-4 pt-1 ${compact ? "px-2" : "px-2.5"}`}
        aria-label="Admin navigation"
      >
        {NAV_GROUPS.map((group, i) => (
          <div key={group.name || i} className="space-y-px">
            {group.name && !compact && (
              <p className="px-2.5 pb-1 pt-1 text-[11px] font-medium text-[#8B918C]">{group.name}</p>
            )}
            {group.name && compact && <div className="mx-2 mb-2 border-t border-[#E4DED3]" />}
            {group.items.map((item) => (
              <div key={item.href} className="relative">
                <NavItem
                  item={item}
                  collapsed={compact}
                  count={item.badgeKey ? counts[item.badgeKey] : 0}
                  onNavigate={onNavigate}
                />
              </div>
            ))}
          </div>
        ))}

        {!compact && (
          <div className="space-y-px">
            <p className="px-2.5 pb-1 pt-1 text-[11px] font-medium text-[#8B918C]">Portals</p>
            {[
              { name: "Client portal", href: "/dashboard" },
              { name: "Public website", href: "/" },
            ].map((p) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-[#4A524D] hover:bg-[#EFEBE3] hover:text-[#202925]"
              >
                <ExternalLink className="h-[14px] w-4 text-[#A9A79F]" strokeWidth={1.75} />
                <span className="flex-1">{p.name}</span>
              </a>
            ))}
          </div>
        )}
      </nav>

      <div className="shrink-0 border-t border-[#E4DED3] p-2.5">
        <div className={`flex items-center ${compact ? "flex-col gap-2" : "gap-2.5 px-1.5"}`}>
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCE5DF] text-[11px] font-semibold text-[#303B33]"
            title={user?.email}
          >
            {initials}
          </div>
          {!compact && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-[#202925]">{user?.name || "Admin"}</p>
              <p className="truncate text-[11.5px] text-[#7A807B]">{user?.email}</p>
            </div>
          )}
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#7A807B] hover:bg-[#EFEBE3] hover:text-[#202925]"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="h-[15px] w-[15px]" />
          </button>
        </div>
        {!mobile && (
          <button
            type="button"
            onClick={onToggle}
            className={`mt-1.5 flex h-8 w-full items-center rounded-md text-[12.5px] text-[#7A807B] hover:bg-[#EFEBE3] hover:text-[#202925] ${
              compact ? "justify-center" : "gap-2.5 px-2.5"
            }`}
            aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
            title="Toggle sidebar ([)"
          >
            {compact ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            {!compact && <span>Collapse</span>}
          </button>
        )}
      </div>
    </aside>
  );
}

/** "+ New" menu. Keyboard: press N anywhere outside a field. */
function CreateMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#202925] px-3 text-[13px] font-medium text-white hover:bg-[#303B33]"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">New</span>
        <kbd className="ml-1 hidden rounded bg-white/15 px-1 text-[10px] font-medium sm:inline">N</kbd>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-1.5 w-64 overflow-hidden rounded-lg bg-white p-1 shadow-[0_0_0_1px_#E4DED3,0_12px_32px_rgba(32,41,37,0.14)]"
        >
          {CREATE_ACTIONS.map((a) => {
            const Icon = ADMIN_ICONS[a.icon] || Plus;
            return (
              <Link
                key={a.id}
                href={a.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-md px-2.5 py-2 hover:bg-[#F4F1EA]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F4F1EA] text-[#4D5B4B]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium text-[#202925]">{a.name}</span>
                  <span className="block truncate text-[11.5px] text-[#7A807B]">{a.hint}</span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SectionTabs({ match }) {
  const pathname = usePathname();
  const scroller = useRef(null);
  useEffect(() => {
    scroller.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);
  if (!match) return null;
  return (
    <div className="sticky top-14 z-10 border-b border-[#E4DED3] bg-white/90 backdrop-blur">
      <div
        ref={scroller}
        className="scrollbar-hide mx-auto flex max-w-[1680px] gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8"
        role="tablist"
        aria-label={`${match.hub.name} sections`}
      >
        {match.hub.tabs.map((tab) => {
          const active = match.tab.href === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              role="tab"
              aria-selected={active}
              aria-current={active ? "page" : undefined}
              className={`relative flex h-10 shrink-0 items-center whitespace-nowrap px-2.5 text-[13px] transition-colors ${
                active ? "font-medium text-[#202925]" : "text-[#7A807B] hover:text-[#202925]"
              }`}
            >
              {tab.name}
              {active && <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#202925]" />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Crumbs({ match, pathname }) {
  const pageName = useMemo(() => {
    if (match) return match.tab.name;
    for (const g of NAV_GROUPS) for (const i of g.items) if (isPathActive(pathname, i.href, i.exact)) return i.name;
    return "Admin";
  }, [match, pathname]);
  const section = match?.hub.name;
  const isDetail = match ? pathname !== match.tab.href.split("?")[0] : false;
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[13px]">
      {section && section !== pageName && (
        <>
          <span className="hidden truncate text-[#7A807B] sm:inline">{section}</span>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[#C2BCB0] sm:inline" />
        </>
      )}
      {isDetail ? (
        <>
          <Link href={match.tab.href} className="truncate text-[#7A807B] hover:text-[#202925]">
            {pageName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#C2BCB0]" />
          <span className="truncate font-medium text-[#202925]">Details</span>
        </>
      ) : (
        <span className="truncate font-medium text-[#202925]">{pageName}</span>
      )}
    </nav>
  );
}

export default function AdminShell({ user, children, search, actions, fontClass = "" }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const counts = useNavCounts();
  const match = useMemo(() => findHub(pathname), [pathname]);

  useEffect(() => {
    setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);
  useEffect(() => setMobileOpen(false), [pathname]);

  // Portalled dialogs render outside this tree: put the admin scope on <html>
  // too so they pick up the same tokens and font.
  useEffect(() => {
    const root = document.documentElement;
    const classes = ["admin-ui", ...fontClass.split(" ").filter(Boolean)];
    root.classList.add(...classes);
    return () => root.classList.remove(...classes);
  }, [fontClass]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || e.target?.isContentEditable) return;
      if (e.key === "[" && !e.metaKey && !e.ctrlKey) {
        setCollapsed((c) => {
          localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
          return !c;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = () =>
    setCollapsed((c) => {
      localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      return !c;
    });

  return (
    <div className="admin-ui min-h-screen bg-[#F7F5F0] font-geist text-[14px] text-[#202925] antialiased">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <Sidebar collapsed={collapsed} onToggle={toggle} user={user} counts={counts} />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#202925]/40 backdrop-blur-[2px]"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative h-full w-[280px] shadow-2xl">
            <Sidebar mobile user={user} counts={counts} onNavigate={() => setMobileOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-2 top-3 flex h-8 w-8 items-center justify-center rounded-md text-[#4A524D] hover:bg-[#EFEBE3]"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className={`min-h-screen transition-[padding] duration-200 ${collapsed ? "lg:pl-[64px]" : "lg:pl-[236px]"}`}>
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[#E4DED3] bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-ml-1 flex h-8 w-8 items-center justify-center rounded-md text-[#4A524D] hover:bg-[#F4F1EA] lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Crumbs match={match} pathname={pathname} />
          <div className="ml-auto flex items-center gap-2">
            {search}
            <CreateMenu />
            {actions}
          </div>
        </header>

        {/* Hub tabs on list pages; detail pages get breadcrumbs and their own tabs */}
        <SectionTabs match={match && pathname === match.tab.href.split("?")[0] ? match : null} />

        <main className="mx-auto w-full max-w-[1680px] px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
