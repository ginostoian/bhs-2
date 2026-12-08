"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Loader2, Search } from "lucide-react";
import { ALL_PAGES, CREATE_ACTIONS } from "../navigation";

// ⌘K / Ctrl+K search across clients, leads, projects, quotes, invoices,
// tickets and team, plus quick actions.

// Create actions first, then every admin page (the sidebar groups pages into
// hubs, so the palette is the fastest way to any single screen).
const QUICK_ACTIONS = [
  ...CREATE_ACTIONS.map((a) => ({
    type: "Create",
    id: a.id,
    title: `New ${a.name.toLowerCase()}`,
    subtitle: a.hint,
    href: a.href,
  })),
  ...ALL_PAGES,
];

const DEFAULT_IDS = new Set([
  "new-quote",
  "new-lead",
  "new-invoice",
  "/admin/dashboard",
  "/admin/inbox",
  "/admin/crm",
  "/admin/projects",
  "/admin/payments",
]);

const TYPE_ORDER = [
  "Create",
  "Page",
  "Client",
  "Lead",
  "Project",
  "Quote",
  "Invoice",
  "Ticket",
  "Team",
  "User",
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Global shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Debounced search
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/admin/search?q=${encodeURIComponent(q)}`,
          { signal: controller.signal },
        );
        const data = response.ok ? await response.json() : { results: [] };
        setResults(data.results || []);
        setActive(0);
      } catch (error) {
        if (error.name !== "AbortError") setResults([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const actions = !q
      ? QUICK_ACTIONS.filter((a) => DEFAULT_IDS.has(a.id))
      : QUICK_ACTIONS.filter((a) =>
          `${a.title} ${a.subtitle || ""}`.toLowerCase().includes(q),
        ).slice(0, 12);
    return [...actions, ...results].sort(
      (a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type),
    );
  }, [results, query]);

  const go = useCallback(
    (item, newTab) => {
      if (!item) return;
      setOpen(false);
      if (newTab) window.open(item.href, "_blank");
      else router.push(item.href);
    },
    [router],
  );

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(items[active], e.metaKey || e.ctrlKey);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 items-center gap-2 rounded-md bg-[#F4F1EA] px-2.5 text-[13px] text-[#7A807B] shadow-[inset_0_0_0_1px_#E4DED3] hover:text-[#202925] sm:w-64"
        aria-label="Search (Ctrl+K)"
      >
        <Search className="h-4 w-4" />
        <span className="hidden flex-1 text-left sm:inline">Search or jump to…</span>
        <kbd className="hidden rounded bg-white px-1.5 text-[10px] font-medium shadow-[0_0_0_1px_#E4DED3] sm:inline">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#202925]/40 px-3 pt-[10vh]"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="w-full max-w-xl overflow-hidden rounded-lg bg-white shadow-[0_16px_48px_rgba(32,41,37,0.25)]"
          >
            <div className="flex items-center gap-2 border-b border-[#EDE9E0] px-4">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#7A807B]" />
              ) : (
                <Search className="h-4 w-4 text-[#7A807B]" />
              )}
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search records, pages and actions…"
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-results"
                aria-activedescendant={
                  items[active] ? `cmd-${active}` : undefined
                }
                className="h-12 w-full !rounded-none !border-0 bg-transparent text-[15px] !shadow-none outline-none placeholder:text-[#A3A8A4] focus:!ring-0"
              />
              <kbd className="rounded border border-[#D8D2C6] px-1.5 text-[10px] text-[#7A807B]">
                Esc
              </kbd>
            </div>
            <ul
              id="command-results"
              role="listbox"
              ref={listRef}
              className="max-h-[60vh] overflow-y-auto py-2"
            >
              {items.length === 0 && query.trim().length >= 2 && !loading && (
                <li className="px-4 py-6 text-center text-sm text-[#7A807B]">
                  No matches for “{query}”.
                </li>
              )}
              {items.map((item, index) => {
                const showHeading =
                  index === 0 || items[index - 1].type !== item.type;
                return (
                  <li key={`${item.type}-${item.id}`} role="presentation">
                    {showHeading && (
                      <p className="px-4 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#A65B43]">
                        {item.type === "Page" ? "Go to" : item.type === "Create" ? "Create" : `${item.type}s`}
                      </p>
                    )}
                    <button
                      type="button"
                      id={`cmd-${index}`}
                      data-index={index}
                      role="option"
                      aria-selected={index === active}
                      onMouseEnter={() => setActive(index)}
                      onClick={(e) => go(item, e.metaKey || e.ctrlKey)}
                      className={`flex w-full items-center gap-3 px-4 py-2 text-left ${index === active ? "bg-[#F4F1EA]" : ""}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-[#202925]">
                          {item.title}
                        </span>
                        {item.subtitle && (
                          <span className="block truncate text-xs text-[#7A807B]">
                            {item.subtitle}
                          </span>
                        )}
                      </span>
                      {index === active && (
                        <CornerDownLeft className="h-4 w-4 shrink-0 text-[#A3A8A4]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex gap-4 border-t border-[#EDE9E0] px-4 py-2 text-[11px] text-[#A3A8A4]">
              <span>↑↓ to move</span>
              <span>↵ to open</span>
              <span>⌘↵ new tab</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
