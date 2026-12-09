"use client";

import PageHelp from "@/components/brand/PageHelp";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { signOut } from "next-auth/react";
import {
  Archive,
  Building2,
  ChevronRight,
  CircleHelp,
  ClipboardPenLine,
  CreditCard,
  FileClock,
  FilePlus2,
  FileText,
  Image,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  Menu,
  Paintbrush,
  PanelLeftClose,
  PanelLeftOpen,
  ReceiptText,
  Settings,
  TicketCheck,
  UserRound,
  X,
} from "lucide-react";

// Same structure and finish as the admin workspace (AdminShell): light
// sidebar, white pill for the active page, slim top bar with breadcrumbs.

const ICONS = {
  account: UserRound,
  archive: Archive,
  changes: ClipboardPenLine,
  dashboard: LayoutDashboard,
  email: Mail,
  invoices: ReceiptText,
  moodboards: Paintbrush,
  payments: CreditCard,
  photos: Image,
  project: Building2,
  quote: FilePlus2,
  quotes: FileClock,
  settings: Settings,
  support: CircleHelp,
  tickets: TicketCheck,
};

const COLLAPSE_KEY = "bhs-portal-sidebar";

function isItemActive(pathname, href, exact = false) {
  if (exact || href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useNavCounts(pathname) {
  const [counts, setCounts] = useState({});
  useEffect(() => {
    let cancelled = false;
    fetch("/api/portal/nav-counts")
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => !cancelled && setCounts(data || {}))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // Refresh on navigation so a decision made on one page clears the badge
  }, [pathname]);
  return counts;
}

function Brand({ compact, onNavigate }) {
  return (
    <Link
      href="/dashboard"
      onClick={onNavigate}
      className="flex min-w-0 items-center gap-2.5 rounded-md p-1.5 hover:bg-[#EFEBE3]"
      aria-label="Better Homes client portal overview"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#202925]">
        <span className="block h-2.5 w-2.5 bg-[#D8D2C6]" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold tracking-[-0.01em] text-[#202925]">
            Better Homes
          </span>
          <span className="block truncate text-[11.5px] text-[#7A807B]">
            Client portal
          </span>
        </span>
      )}
    </Link>
  );
}

function NavItem({ item, collapsed, count, onNavigate }) {
  const pathname = usePathname();
  const active = isItemActive(pathname, item.href, item.exact);
  const Icon = ICONS[item.icon] || FileText;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={collapsed ? item.name : undefined}
      aria-current={active ? "page" : undefined}
      className={`group relative flex h-8 items-center rounded-md text-[13px] transition-colors duration-100 ${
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
          className="min-w-[20px] rounded-full bg-[#FBEFE9] px-1.5 text-center text-[11px] font-medium tabular-nums text-[#8C4A35]"
          aria-label={`${count} need${count === 1 ? "s" : ""} your attention`}
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
      {collapsed && count > 0 && (
        <span
          className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-[#A65B43]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

function Sidebar({
  navGroups,
  collapsed,
  mobile,
  onNavigate,
  onToggle,
  user,
  counts,
  projectSelector,
  profileImage,
}) {
  const compact = collapsed && !mobile;
  // Request a quote is shown as a call to action, not a nav row
  const groups = navGroups.map((g) => ({
    ...g,
    items: g.items.filter((i) => !i.emphasis),
  }));
  const cta = navGroups.flatMap((g) => g.items).find((i) => i.emphasis);

  return (
    <aside
      className={`flex h-full flex-col border-r border-[#E4DED3] bg-[#FAF8F4] ${
        mobile ? "w-[280px]" : compact ? "w-[64px]" : "w-[236px]"
      } transition-[width] duration-200`}
    >
      <div
        className={`flex h-14 shrink-0 items-center ${compact ? "justify-center px-2" : "px-2.5"}`}
      >
        <Brand compact={compact} onNavigate={onNavigate} />
      </div>

      {!compact && projectSelector && (
        <div className="px-2.5 pb-3">{projectSelector}</div>
      )}

      <nav
        className={`flex-1 space-y-4 overflow-y-auto pb-4 pt-1 ${compact ? "px-2" : "px-2.5"}`}
        aria-label="Client portal navigation"
      >
        {groups.map((group, i) => (
          <div key={group.name || i} className="space-y-px">
            {group.name && !compact && (
              <p className="px-2.5 pb-1 pt-1 text-[11px] font-medium text-[#8B918C]">
                {group.name}
              </p>
            )}
            {group.name && compact && (
              <div className="mx-2 mb-2 border-t border-[#E4DED3]" />
            )}
            {group.items.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                collapsed={compact}
                count={item.badgeKey ? counts[item.badgeKey] : 0}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      {cta && (
        <div className={`shrink-0 ${compact ? "px-2 pb-2" : "px-2.5 pb-2.5"}`}>
          <Link
            href={cta.href}
            onClick={onNavigate}
            title={compact ? cta.name : undefined}
            className={`flex h-8 items-center rounded-md bg-[#4D5B4B] text-[13px] font-medium text-white hover:bg-[#3F4B3E] hover:text-white ${
              compact ? "justify-center" : "gap-2.5 px-2.5"
            }`}
          >
            <FilePlus2
              className="h-[15px] w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {!compact && <span className="truncate">{cta.name}</span>}
          </Link>
        </div>
      )}

      <div className="shrink-0 border-t border-[#E4DED3] p-2.5">
        <div
          className={`flex items-center ${compact ? "flex-col gap-2" : "gap-2.5 px-1.5"}`}
        >
          <span className="shrink-0" title={user?.email}>
            {profileImage}
          </span>
          {!compact && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-[#202925]">
                {user?.name || "My account"}
              </p>
              <p className="truncate text-[11.5px] text-[#7A807B]">
                {user?.email}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/auth/signin" })}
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
          >
            {compact ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
            {!compact && <span>Collapse</span>}
          </button>
        )}
      </div>
    </aside>
  );
}

function Crumbs({ navGroups, pathname }) {
  const { group, item } = useMemo(() => {
    let best = null;
    for (const g of navGroups)
      for (const i of g.items)
        if (
          isItemActive(pathname, i.href, i.exact) &&
          (!best || i.href.length > best.item.href.length)
        )
          best = { group: g, item: i };
    return best || { group: null, item: null };
  }, [navGroups, pathname]);
  const isDetail = item && pathname !== item.href;
  const detailName = pathname.endsWith("/new") ? "New" : "Details";
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex min-w-0 items-center gap-1.5 text-[13px]"
    >
      {group?.name && (
        <>
          <span className="hidden truncate text-[#7A807B] sm:inline">
            {group.name}
          </span>
          <ChevronRight
            className="hidden h-3.5 w-3.5 shrink-0 text-[#C2BCB0] sm:inline"
            aria-hidden="true"
          />
        </>
      )}
      {isDetail ? (
        <>
          <Link
            href={item.href}
            className="truncate text-[#7A807B] hover:text-[#202925]"
          >
            {item.name}
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 shrink-0 text-[#C2BCB0]"
            aria-hidden="true"
          />
          <span className="truncate font-medium text-[#202925]">
            {detailName}
          </span>
        </>
      ) : (
        <span className="truncate font-medium text-[#202925]">
          {item?.name || "Client portal"}
        </span>
      )}
    </nav>
  );
}

export default function ClientPortalShell({
  children,
  navGroups,
  user,
  projectSelector,
  notificationBell,
  profileImage,
  fontClass = "",
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const counts = useNavCounts(pathname);

  useEffect(() => {
    setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);
  useEffect(() => setMobileOpen(false), [pathname]);

  // Portalled dialogs render outside this tree: put the portal scope on
  // <html> too so they pick up the same tokens and font.
  useEffect(() => {
    const root = document.documentElement;
    const classes = ["portal-ui", ...fontClass.split(" ").filter(Boolean)];
    root.classList.add(...classes);
    return () => root.classList.remove(...classes);
  }, [fontClass]);

  const toggle = () =>
    setCollapsed((c) => {
      localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      return !c;
    });

  const sidebarProps = {
    navGroups,
    user,
    counts,
    projectSelector,
    profileImage,
  };

  return (
    <div className="client-portal portal-ui min-h-screen bg-[#F7F5F0] font-geist text-[14px] text-[#202925] antialiased">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <Sidebar {...sidebarProps} collapsed={collapsed} onToggle={toggle} />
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
            <Sidebar
              {...sidebarProps}
              mobile
              onNavigate={() => setMobileOpen(false)}
            />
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

      <div
        className={`min-h-screen transition-[padding] duration-200 ${collapsed ? "lg:pl-[64px]" : "lg:pl-[236px]"}`}
      >
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[#E4DED3] bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-ml-1 flex h-8 w-8 items-center justify-center rounded-md text-[#4A524D] hover:bg-[#F4F1EA] lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Crumbs navGroups={navGroups} pathname={pathname} />
          <div className="ml-auto flex items-center gap-1.5">
            {notificationBell}
            <Link
              href="/dashboard/tickets/new"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#202925] px-3 text-[13px] font-medium text-white hover:bg-[#303B33] hover:text-white"
            >
              <LifeBuoy className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Get help</span>
            </Link>
          </div>
        </header>

        <main className="client-portal-content animate-admin-in mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
          <PageHelp />
        </main>
      </div>
    </div>
  );
}
