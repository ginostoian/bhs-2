"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Inbox, Mail, Phone, Plus, Search, X } from "lucide-react";
import { Badge, EmptyState, Panel, cx, relativeDays } from "@/components/admin/ui";

const SOURCE_TONE = {
  contact: "info",
  bathroom: "olive",
  kitchen: "clay",
  general: "neutral",
  "renovation-calc": "warn",
  "extension-calc": "warn",
  "kitchen-calc": "warn",
};

const initials = (name) =>
  (name || "?")
    .split(/[\s@.]/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const timeLabel = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  const hours = (Date.now() - d.getTime()) / 36e5;
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))}m ago`;
  if (hours < 24) return `${Math.round(hours)}h ago`;
  return relativeDays(d);
};

export default function InboxClient({ items, sources }) {
  const [source, setSource] = useState("all");
  const [onlyNew, setOnlyNew] = useState(false);
  const [query, setQuery] = useState("");

  const sourceMap = useMemo(() => Object.fromEntries(sources.map((s) => [s.key, s])), [sources]);

  const counts = useMemo(() => {
    const c = { all: items.length, new: items.filter((i) => i.isNew).length };
    for (const i of items) c[i.source] = (c[i.source] || 0) + 1;
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (source === "all" || i.source === source) &&
        (!onlyNew || i.isNew) &&
        (!q || `${i.name} ${i.email} ${i.phone} ${i.summary}`.toLowerCase().includes(q)),
    );
  }, [items, source, onlyNew, query]);

  const today = items.filter((i) => i.createdAt && Date.now() - new Date(i.createdAt) < 864e5).length;
  const week = items.filter((i) => i.createdAt && Date.now() - new Date(i.createdAt) < 7 * 864e5).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Waiting for a reply", counts.new, "bg-[#A65B43]"],
          ["Last 24 hours", today, "bg-[#4D5B4B]"],
          ["Last 7 days", week, "bg-[#4D5B4B]"],
          ["Sources", sources.filter((s) => counts[s.key]).length, "bg-[#D8D2C6]"],
        ].map(([label, value, dot]) => (
          <div key={label} className="rounded-[10px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#E4DED3]">
            <p className="flex items-center gap-1.5 text-[12.5px] text-[#5E6661]">
              <span className={cx("h-1.5 w-1.5 rounded-full", dot)} />
              {label}
            </p>
            <p className="mt-2 text-[24px] font-semibold tabular-nums leading-none tracking-[-0.02em]">{value}</p>
          </div>
        ))}
      </div>

      <Panel padded={false}>
        <div className="flex flex-col gap-3 border-b border-[#EFEBE3] px-4 py-3 lg:flex-row lg:items-center">
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-2 h-4 w-4 text-[#A3A8A4]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, phone…"
              className="h-8 w-full rounded-md border border-[#E0DAD0] pl-8 pr-8 text-[13px]"
              aria-label="Search enquiries"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-2 top-2 text-[#A3A8A4]" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="scrollbar-hide flex gap-1.5 overflow-x-auto">
            {[{ key: "all", label: "All" }, ...sources].map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSource(s.key)}
                className={cx(
                  "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] transition-colors",
                  source === s.key
                    ? "bg-[#202925] text-white"
                    : "bg-[#F4F1EA] text-[#4A524D] hover:bg-[#EDE9E0]",
                )}
              >
                {s.label}
                <span className={cx("tabular-nums", source === s.key ? "text-white/70" : "text-[#8B918C]")}>
                  {counts[s.key] || 0}
                </span>
              </button>
            ))}
          </div>
          <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[13px] lg:ml-auto">
            <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="h-4 w-4 rounded accent-[#202925]" />
            Needs reply only
          </label>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Inbox} title="Inbox zero" description="No enquiries match these filters." />
        ) : (
          <ul className="divide-y divide-[#F1EDE6]">
            {filtered.map((item) => {
              const src = sourceMap[item.source];
              const pipelineHref = item.leadId
                ? `/admin/crm?lead=${item.leadId}`
                : `/admin/crm?new=1&name=${encodeURIComponent(item.name)}&email=${encodeURIComponent(item.email)}&phone=${encodeURIComponent(item.phone)}`;
              return (
                <li key={`${item.source}-${item.id}`} className="group flex items-start gap-3 px-4 py-3 hover:bg-[#FBFAF7]">
                  <div className="relative mt-0.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE9E0] text-[11px] font-semibold text-[#4A524D]">
                      {initials(item.name)}
                    </span>
                    {item.isNew && (
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#A65B43] ring-2 ring-white" title="Needs reply" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={cx("truncate text-[13.5px]", item.isNew ? "font-semibold" : "font-medium")}>{item.name || "Unknown"}</span>
                      <Badge tone={SOURCE_TONE[item.source]}>{src?.label}</Badge>
                      {item.budget && <span className="text-[12px] text-[#7A807B]">Budget {item.budget}</span>}
                      <span className="ml-auto shrink-0 text-[12px] tabular-nums text-[#8B918C]">{timeLabel(item.createdAt)}</span>
                    </div>
                    {item.summary && <p className="mt-0.5 line-clamp-2 text-[13px] text-[#5E6661]">{item.summary}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {item.phone && (
                        <a href={`tel:${item.phone}`} className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12.5px] text-[#4A524D] shadow-[inset_0_0_0_1px_#E4DED3] hover:bg-[#F4F1EA]">
                          <Phone className="h-3.5 w-3.5" /> {item.phone}
                        </a>
                      )}
                      {item.email && (
                        <a href={`mailto:${item.email}`} className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12.5px] text-[#4A524D] shadow-[inset_0_0_0_1px_#E4DED3] hover:bg-[#F4F1EA]">
                          <Mail className="h-3.5 w-3.5" /> Email
                        </a>
                      )}
                      <Link href={pipelineHref} className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12.5px] text-[#4A524D] shadow-[inset_0_0_0_1px_#E4DED3] hover:bg-[#F4F1EA]">
                        {item.leadId ? <ArrowUpRight className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        {item.leadId ? "Open lead" : "Add to pipeline"}
                      </Link>
                      <Link href={src?.href || "#"} className="ml-auto inline-flex h-7 items-center gap-1 rounded-md px-2 text-[12.5px] text-[#7A807B] hover:text-[#202925]">
                        Full submission <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}
