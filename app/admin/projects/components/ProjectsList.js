"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Building2, GanttChartSquare, LayoutGrid, Rows3 } from "lucide-react";
import {
  Badge,
  EmptyState,
  buttonClass,
  formatMoney,
  formatShortDate,
  relativeDays,
} from "@/components/admin/ui";
import { DataTable } from "@/components/admin/interactive";

const isLate = (p) =>
  p.projectedFinishDate && new Date(p.projectedFinishDate) < new Date();

const pctDone = (p) =>
  p.tasksCount
    ? Math.round(((p.completedTasksCount || 0) / p.tasksCount) * 100)
    : 0;

const VIEWS = [
  { id: "table", label: "Table", icon: Rows3 },
  { id: "cards", label: "Cards", icon: LayoutGrid },
  { id: "timeline", label: "Timeline", icon: GanttChartSquare },
];

function ProjectCards({ projects }) {
  if (!projects.length)
    return <EmptyState icon={Building2} title="No projects on site" />;
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map((p) => {
        const pct = pctDone(p);
        const late = isLate(p);
        const collectedPct = p.money?.contract
          ? Math.round((p.money.collected / p.money.contract) * 100)
          : 0;
        return (
          <Link
            key={p.id}
            href={`/admin/projects/${p.id}`}
            className="group flex flex-col rounded-[10px] bg-white p-4 shadow-[0_0_0_1px_#E4DED3] transition-shadow hover:shadow-[0_0_0_1px_#C9C2B5,0_6px_18px_rgba(32,41,37,0.07)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold tracking-[-0.01em]">
                  {p.name}
                </p>
                <p className="truncate text-[12.5px] text-[#7A807B]">
                  {p.user?.name || "No client"} ·{" "}
                  {p.projectManager?.name || "No manager"}
                </p>
              </div>
              {late ? (
                <Badge tone="warn">Late</Badge>
              ) : p.blockedTasks ? (
                <Badge tone="bad">{p.blockedTasks} blocked</Badge>
              ) : (
                <Badge tone="good">On track</Badge>
              )}
            </div>
            <div className="mt-4 space-y-3 text-[12.5px]">
              <div>
                <div className="flex justify-between text-[#5E6661]">
                  <span>Site tasks</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-[#EFEBE3]">
                  <div
                    className="h-full rounded-full bg-[#4D5B4B]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[#5E6661]">
                  <span>Collected</span>
                  <span className="tabular-nums">
                    {p.money?.contract
                      ? `${formatMoney(p.money.collected)} / ${formatMoney(p.money.contract)}`
                      : "No plan"}
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-[#EFEBE3]">
                  <div
                    className={`h-full rounded-full ${p.money?.overdue ? "bg-[#B42318]" : "bg-[#2F6B3F]"}`}
                    style={{ width: `${collectedPct}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#F1EDE6] pt-3 text-[12px] text-[#7A807B]">
              <span>{p.type || "Project"}</span>
              <span className={late ? "font-medium text-[#A87213]" : ""}>
                {p.projectedFinishDate
                  ? `Finish ${formatShortDate(p.projectedFinishDate)}`
                  : "No finish date"}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/** All live projects on one time axis, with today marked. */
function PortfolioTimeline({ projects }) {
  const dated = projects.filter((p) => p.startDate || p.projectedFinishDate);
  if (!dated.length)
    return (
      <EmptyState
        icon={GanttChartSquare}
        title="No dates yet"
        description="Add start and finish dates to see the portfolio timeline."
      />
    );
  const now = Date.now();
  const starts = dated.map((p) =>
    new Date(p.startDate || p.projectedFinishDate).getTime(),
  );
  const ends = dated.map((p) =>
    new Date(p.projectedFinishDate || p.startDate).getTime(),
  );
  const min = Math.min(...starts, now) - 7 * 864e5;
  const max = Math.max(...ends, now) + 14 * 864e5;
  const span = max - min;
  const pos = (t) => ((t - min) / span) * 100;
  const months = [];
  const d = new Date(min);
  d.setDate(1);
  d.setMonth(d.getMonth() + 1);
  while (d.getTime() < max) {
    months.push(new Date(d));
    d.setMonth(d.getMonth() + 1);
  }
  return (
    <div className="overflow-x-auto p-4">
      <div className="min-w-[720px]">
        <div className="relative ml-[220px] h-6 border-b border-[#EFEBE3] text-[11px] text-[#8B918C]">
          {months.map((m) => (
            <span
              key={m.toISOString()}
              className="absolute top-0 -translate-x-1/2"
              style={{ left: `${pos(m.getTime())}%` }}
            >
              {m.toLocaleDateString("en-GB", {
                month: "short",
                year: m.getMonth() === 0 ? "2-digit" : undefined,
              })}
            </span>
          ))}
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-[220px] right-0">
            {months.map((m) => (
              <span
                key={m.toISOString()}
                className="absolute inset-y-0 w-px bg-[#F4F1EA]"
                style={{ left: `${pos(m.getTime())}%` }}
              />
            ))}
            <span
              className="absolute inset-y-0 w-[2px] bg-[#A65B43]"
              style={{ left: `${pos(now)}%` }}
              title="Today"
            />
          </div>
          {dated.map((p) => {
            const s = new Date(p.startDate || p.projectedFinishDate).getTime();
            const e = new Date(p.projectedFinishDate || p.startDate).getTime();
            const pct = pctDone(p);
            const late = isLate(p);
            return (
              <Link
                key={p.id}
                href={`/admin/projects/${p.id}?tab=gantt`}
                className="group flex h-10 items-center hover:bg-[#FBFAF7]"
              >
                <span className="w-[220px] shrink-0 truncate pr-3 text-[13px]">
                  <span className="font-medium">{p.name}</span>
                  <span className="ml-1.5 text-[#8B918C]">{pct}%</span>
                </span>
                <span className="relative h-full flex-1">
                  <span
                    className={`absolute top-1/2 h-5 -translate-y-1/2 overflow-hidden rounded-[5px] ${late ? "bg-[#F8DE9F]" : "bg-[#DCE5DF]"}`}
                    style={{
                      left: `${pos(s)}%`,
                      width: `${Math.max(1, pos(e) - pos(s))}%`,
                    }}
                    title={`${p.name}: ${formatShortDate(p.startDate)} → ${formatShortDate(p.projectedFinishDate)} · ${pct}% done`}
                  >
                    <span
                      className={`block h-full ${late ? "bg-[#C68A1B]" : "bg-[#4D5B4B]"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="mt-3 flex items-center gap-4 text-[12px] text-[#5E6661]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-[#4D5B4B]" />
            Done
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-[#DCE5DF]" />
            Remaining
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-[#F8DE9F]" />
            Past finish date
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-[2px] bg-[#A65B43]" />
            Today
          </span>
        </p>
      </div>
    </div>
  );
}

export default function ProjectsList({ projects = [], pagination }) {
  const total = pagination?.total ?? projects.length;
  const [view, setView] = useState("table");
  useEffect(() => {
    const saved = localStorage.getItem("bhs-projects-view");
    if (saved) setView(saved);
  }, []);
  const changeView = (v) => {
    setView(v);
    localStorage.setItem("bhs-projects-view", v);
  };

  return (
    <section className="rounded-[10px] bg-white shadow-[0_0_0_1px_#E4DED3,0_1px_2px_rgba(32,41,37,0.04)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#EFEBE3] px-4 py-2.5">
        <p className="text-[13px] text-[#7A807B]">
          {total} live project{total === 1 ? "" : "s"}
        </p>
        <div
          className="flex rounded-md bg-[#F4F1EA] p-0.5"
          role="tablist"
          aria-label="View"
        >
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={view === v.id}
              onClick={() => changeView(v.id)}
              className={`inline-flex h-7 items-center gap-1.5 rounded-[5px] px-2.5 text-[12.5px] ${
                view === v.id
                  ? "bg-white font-medium text-[#202925] shadow-[0_0_0_1px_#E4DED3]"
                  : "text-[#7A807B] hover:text-[#202925]"
              }`}
            >
              <v.icon className="h-3.5 w-3.5" /> {v.label}
            </button>
          ))}
        </div>
      </div>
      {view === "cards" && <ProjectCards projects={projects} />}
      {view === "timeline" && <PortfolioTimeline projects={projects} />}
      {view === "table" && (
        <DataTable
          rows={projects}
          getRowKey={(p) => p.id}
          rowHref={(p) => `/admin/projects/${p.id}`}
          empty={
            <EmptyState
              icon={Building2}
              title="No projects on site"
              description="Projects appear here once they're created for a client."
            />
          }
          columns={[
            {
              header: "Project",
              key: "name",
              primary: true,
              render: (p) => (
                <div className="min-w-0">
                  <div className="truncate font-medium">{p.name}</div>
                  <div className="truncate text-xs text-[#7A807B]">
                    {[p.type, p.location].filter(Boolean).join(" · ") ||
                      "Location not set"}
                  </div>
                </div>
              ),
            },
            {
              header: "Client",
              sortValue: (p) => p.user?.name || "",
              render: (p) =>
                p.user?.id ? (
                  <Link
                    href={`/admin/users/${p.user.id}`}
                    className="hover:underline"
                  >
                    {p.user.name || p.user.email}
                  </Link>
                ) : (
                  <span className="text-[#B42318]">
                    {p.user?.name || "Unknown"}
                  </span>
                ),
            },
            {
              header: "Manager",
              sortValue: (p) => p.projectManager?.name || "",
              hideOnMobile: true,
              render: (p) =>
                p.projectManager?.name || (
                  <span className="text-[#A3A8A4]">Unassigned</span>
                ),
            },
            {
              header: "Finish",
              key: "projectedFinishDate",
              render: (p) =>
                p.projectedFinishDate ? (
                  <span className="whitespace-nowrap">
                    {formatShortDate(p.projectedFinishDate)}
                    {isLate(p) ? (
                      <Badge tone="warn" className="ml-1.5">
                        {relativeDays(p.projectedFinishDate)}
                      </Badge>
                    ) : null}
                  </span>
                ) : (
                  <Badge tone="neutral">Not set</Badge>
                ),
            },
            {
              header: "Site tasks",
              sortValue: (p) =>
                p.tasksCount ? (p.completedTasksCount || 0) / p.tasksCount : 0,
              render: (p) => {
                const pct = p.tasksCount
                  ? Math.round(
                      ((p.completedTasksCount || 0) / p.tasksCount) * 100,
                    )
                  : 0;
                return (
                  <div className="w-32">
                    <div className="flex justify-between text-xs">
                      <span>
                        {p.completedTasksCount || 0}/{p.tasksCount || 0} done
                      </span>
                      {p.blockedTasks ? (
                        <span className="font-semibold text-[#B42318]">
                          {p.blockedTasks} blocked
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#EDE9E0]">
                      <div
                        className="h-full rounded-full bg-[#4D5B4B]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              },
            },
            {
              header: "Collected",
              align: "right",
              sortValue: (p) => p.money?.collected || 0,
              render: (p) =>
                p.money?.contract ? (
                  <div className="whitespace-nowrap text-right">
                    <div className="tabular-nums">
                      {formatMoney(p.money.collected)}
                    </div>
                    <div className="text-xs text-[#7A807B]">
                      of {formatMoney(p.money.contract)}
                    </div>
                    {p.money.overdue > 0 && (
                      <div className="text-xs font-semibold text-[#B42318]">
                        {formatMoney(p.money.overdue)} overdue
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-[#A3A8A4]">No schedule</span>
                ),
            },
            {
              header: "Open",
              sortable: false,
              hideOnMobile: true,
              render: (p) => (
                <div className="flex justify-end gap-1 text-xs">
                  <Link
                    href={`/admin/projects/${p.id}?tab=tasks`}
                    className={buttonClass("ghost", "sm")}
                  >
                    Tasks
                  </Link>
                  <Link
                    href={`/admin/projects/${p.id}?tab=gantt`}
                    className={buttonClass("ghost", "sm")}
                  >
                    Schedule
                  </Link>
                </div>
              ),
            },
          ]}
        />
      )}
      {pagination?.totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 border-t border-[#EDE9E0] px-4 py-3 text-sm">
          <span className="text-[#7A807B]">
            {(pagination.page - 1) * pagination.limit + 1}–
            {Math.min(pagination.page * pagination.limit, total)} of {total}
          </span>
          <div className="flex gap-2">
            {pagination.page > 1 && (
              <Link
                href={`?page=${pagination.page - 1}`}
                className={buttonClass("secondary", "sm")}
              >
                Previous
              </Link>
            )}
            {pagination.page < pagination.totalPages && (
              <Link
                href={`?page=${pagination.page + 1}`}
                className={buttonClass("secondary", "sm")}
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
