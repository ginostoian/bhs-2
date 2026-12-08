"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  buildGanttLayout,
  daysBetween,
  formatGanttDate,
  utcDay,
} from "@/libs/ganttTimeline.mjs";

// One timeline for the admin and the client portal. Built from site tasks:
// real dates where they exist, otherwise sequenced automatically ("estimated").
// The client variant never shows workers, and uses client-friendly labels.

const STATUS = {
  Done: { admin: "Done", client: "Complete", fill: "#A3B09F", border: "#A3B09F" },
  "In Progress": { admin: "In progress", client: "In progress", fill: "#4D5B4B", border: "#4D5B4B" },
  Scheduled: { admin: "Scheduled", client: "Planned", fill: "#E4DED3", border: "#B8B0A2" },
  Blocked: { admin: "Blocked", client: "On hold", fill: "#B42318", border: "#B42318" },
};
const statusOf = (task) => STATUS[task.status] || STATUS.Scheduled;
const ESTIMATED_FILL =
  "repeating-linear-gradient(135deg, #F4F1EA 0 4px, #DDD6CA 4px 6px)";

const range = (start, end) =>
  daysBetween(start, end) === 0
    ? formatGanttDate(start)
    : `${formatGanttDate(start)} – ${formatGanttDate(end)}`;

const longDate = (date) =>
  formatGanttDate(date, { day: "numeric", month: "long", year: "numeric" });

function Summary({ layout, today, surface }) {
  const tasks = layout.scheduled;
  if (!tasks.length) return null;
  const now = tasks.filter(
    (t) => t.status !== "Done" && (t.status === "In Progress" || (t.start <= today && t.end >= today)),
  );
  const next = tasks
    .filter((t) => t.status !== "Done" && t.start > today)
    .sort((a, b) => a.start - b.start)
    .slice(0, 3);
  const finish = new Date(Math.max(...tasks.map((t) => t.end.getTime())));
  const done = tasks.filter((t) => t.status === "Done").length;
  const anyEstimated = tasks.some((t) => t.estimated && t.status !== "Done");

  const card = `bg-white px-4 py-3.5 ${surface}`;
  const label = "text-[11px] font-semibold uppercase tracking-[0.1em] text-[#89918E]";
  return (
    <div className="mb-5 grid gap-3 md:grid-cols-3">
      <div className={card}>
        <p className={label}>On site now</p>
        {now.length ? (
          <ul className="mt-2 space-y-1">
            {now.slice(0, 3).map((t) => (
              <li key={t.id} className="flex items-center gap-2 text-sm text-[#202925]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#4D5B4B]" aria-hidden="true" />
                <span className="truncate">{t.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-[#5E6661]">Nothing on site today</p>
        )}
      </div>
      <div className={card}>
        <p className={label}>Coming up</p>
        {next.length ? (
          <ul className="mt-2 space-y-1">
            {next.map((t) => (
              <li key={t.id} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate text-[#202925]">{t.name}</span>
                <span className="shrink-0 tabular-nums text-[#7A807B]">{formatGanttDate(t.start)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-[#5E6661]">No upcoming work scheduled</p>
        )}
      </div>
      <div className={card}>
        <p className={label}>{anyEstimated ? "Estimated finish" : "Planned finish"}</p>
        <p className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-[#202925]">{longDate(finish)}</p>
        <p className="mt-0.5 text-[12.5px] text-[#7A807B]">
          {done} of {tasks.length} stages complete
        </p>
      </div>
    </div>
  );
}

export default function ProjectTimeline({
  tasks = [],
  sections = [],
  milestones = [],
  projectStart,
  variant = "admin",
  showSummary = variant === "client",
  // Worker names are internal; the public share link keeps them as before
  showWorkers = variant !== "client",
  intro,
}) {
  const isClient = variant === "client";
  const [zoom, setZoom] = useState("week");
  const [autoSchedule, setAutoSchedule] = useState(true);
  const layout = useMemo(
    () => buildGanttLayout({ tasks, sections, milestones, zoom, projectStart, autoSchedule }),
    [tasks, sections, milestones, zoom, projectStart, autoSchedule],
  );
  const today = utcDay(new Date());
  const step = zoom === "day" ? 1 : 7;
  const labelWidth = isClient ? 220 : 248;
  // Portal panels are square and bordered; admin cards are rounded rings
  const surface = isClient ? "border border-[#D8D2C6]" : "rounded-[10px] shadow-[0_0_0_1px_#E4DED3]";
  const todayOffset =
    layout.start && today >= layout.start && today <= layout.end
      ? daysBetween(layout.start, today) * layout.dayWidth + layout.dayWidth / 2
      : null;

  const groups = sections.map((section) => ({
    id: String(section.id || section._id),
    name: section.name,
    tasks: layout.scheduled.filter(
      (t) => String(t.section?.id || t.section?._id || t.section) === String(section.id || section._id),
    ),
  }));
  const known = new Set(groups.map((g) => g.id));
  const other = layout.scheduled.filter((t) => !known.has(String(t.section?.id || t.section?._id || t.section)));
  if (other.length) groups.push({ id: "other", name: isClient ? "Other work" : "Other tasks", tasks: other });

  const monthBands = [];
  if (layout.start) {
    for (let date = layout.start; date <= layout.end; date = addDays(date, 1)) {
      const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
      const last = monthBands[monthBands.length - 1];
      if (last?.key === key) last.days += 1;
      else monthBands.push({ key, date, days: 1 });
    }
  }
  const grid = `repeating-linear-gradient(to right, transparent 0, transparent ${layout.dayWidth * step - 1}px, #EFEBE3 ${layout.dayWidth * step - 1}px, #EFEBE3 ${layout.dayWidth * step}px)`;
  const estimatedCount = layout.scheduled.filter((t) => t.estimated).length;

  const TodayLine = () =>
    todayOffset !== null ? (
      <div className="absolute inset-y-0 z-10 w-px bg-[#202925]/70" style={{ left: todayOffset }} aria-hidden="true" />
    ) : null;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#202925]">
            Project timeline
          </h2>
          <p className="mt-0.5 max-w-2xl text-sm text-[#5E6661]">
            {intro ||
              (isClient
                ? "The stages of your project and when we expect them to happen. Dates may move as work progresses; we keep this up to date."
                : "Built from site tasks. Real dates are used where they exist; tasks without a planned start are sequenced automatically and shown as estimated.")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!isClient && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-[#4A524D] hover:bg-[#F4F1EA]">
              <input
                type="checkbox"
                checked={autoSchedule}
                onChange={(e) => setAutoSchedule(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#4D5B4B]"
              />
              Auto-schedule undated tasks
            </label>
          )}
          <div className="inline-flex rounded-md bg-[#F4F1EA] p-0.5" role="group" aria-label="Timeline scale">
            {["week", "day"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setZoom(option)}
                aria-pressed={zoom === option}
                className={`rounded-[5px] px-3 py-1 text-[13px] capitalize transition ${
                  zoom === option
                    ? "bg-white font-medium text-[#202925] shadow-[0_0_0_1px_#E4DED3]"
                    : "text-[#5E6661] hover:text-[#202925]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSummary && <Summary layout={layout} today={today} surface={surface} />}

      {!layout.start ? (
        <div className="rounded-[10px] border border-dashed border-[#D8D2C6] bg-[#FAF8F4] p-8 text-center text-sm text-[#5E6661]">
          {isClient
            ? "Your timeline will appear here once the work is planned."
            : "Add site tasks (or a milestone date) and the timeline builds itself."}
        </div>
      ) : (
        <div
          className={`max-w-full overflow-x-auto bg-white ${surface}`}
          role="region"
          aria-label="Project timeline"
          tabIndex={0}
        >
          <div style={{ width: layout.width + labelWidth }}>
            <div className="sticky top-0 z-20 flex border-b border-[#E4DED3] bg-[#FAF8F4]">
              <div
                className="sticky left-0 z-30 flex shrink-0 items-end border-r border-[#E4DED3] bg-[#FAF8F4] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A807B]"
                style={{ width: labelWidth }}
              >
                {isClient ? "Stage" : "Task / milestone"}
              </div>
              <div style={{ width: layout.width }}>
                <div className="flex h-7 border-b border-[#EFEBE3]">
                  {monthBands.map((band) => (
                    <div
                      key={band.key}
                      className="shrink-0 overflow-hidden whitespace-nowrap border-r border-[#EFEBE3] px-2 py-1 text-xs font-semibold text-[#4A524D]"
                      style={{ width: band.days * layout.dayWidth }}
                    >
                      {band.days * layout.dayWidth >= 90
                        ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(band.date)
                        : ""}
                    </div>
                  ))}
                </div>
                <div className="relative h-9">
                  {layout.ticks.map((tick) => (
                    <div
                      key={tick.toISOString()}
                      className="absolute top-0 flex h-full items-center whitespace-nowrap border-l border-[#EFEBE3] px-2 text-[11.5px] text-[#7A807B]"
                      style={{ left: daysBetween(layout.start, tick) * layout.dayWidth, width: layout.dayWidth * step }}
                    >
                      {formatGanttDate(tick)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {groups
              .filter((g) => g.tasks.length)
              .map((group) => (
                <div key={group.id}>
                  <div className="border-b border-[#EFEBE3] bg-[#F4F1EA]">
                    <div
                      className="sticky left-0 px-3 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#4A524D]"
                      style={{ width: labelWidth }}
                    >
                      {group.name}
                    </div>
                  </div>
                  {group.tasks.map((task) => {
                    const s = statusOf(task);
                    const statusLabel = isClient ? s.client : s.admin;
                    const workers = (task.assignedWorkers || []).filter(Boolean);
                    const who = workers.length ? workers.map((w) => w.name).join(", ") : task.assignedTo?.name;
                    return (
                      <div key={task.id || task._id} className="flex h-12 border-b border-[#F4F1EA]">
                        <div
                          className="sticky left-0 z-10 flex shrink-0 flex-col justify-center border-r border-[#E4DED3] bg-white px-3"
                          style={{ width: labelWidth }}
                        >
                          <span className="truncate text-[13.5px] font-medium text-[#202925]" title={task.name}>
                            {task.name}
                          </span>
                          <span className="truncate text-xs text-[#7A807B]">
                            {range(task.start, task.end)}
                            {task.estimated ? " · estimated" : ""}
                            {showWorkers && ` · ${who || "Unassigned"}`}
                          </span>
                        </div>
                        <div className="relative h-12" style={{ width: layout.width, backgroundImage: grid }}>
                          <TodayLine />
                          <div
                            className="absolute top-3 h-6 rounded-[4px]"
                            style={{
                              left: daysBetween(layout.start, task.start) * layout.dayWidth + 2,
                              width: Math.max(6, task.duration * layout.dayWidth - 4),
                              background: task.estimated && task.status === "Scheduled" ? ESTIMATED_FILL : s.fill,
                              border: `1px ${task.estimated ? "dashed" : "solid"} ${task.estimated ? "#9A9284" : s.border}`,
                            }}
                            title={`${task.name}: ${range(task.start, task.end)} · ${statusLabel}${task.estimated ? " (estimated)" : ""}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}

            {layout.milestones.length > 0 && (
              <div>
                <div className="border-b border-[#EFEBE3] bg-[#F4F1EA]">
                  <div
                    className="sticky left-0 px-3 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#4A524D]"
                    style={{ width: labelWidth }}
                  >
                    Milestones
                  </div>
                </div>
                {layout.milestones.map((m) => (
                  <div key={m.id || m._id} className="flex h-11 border-b border-[#F4F1EA]">
                    <div
                      className="sticky left-0 z-10 flex shrink-0 flex-col justify-center border-r border-[#E4DED3] bg-white px-3"
                      style={{ width: labelWidth }}
                    >
                      <span className="truncate text-[13.5px] font-medium text-[#202925]">{m.name}</span>
                      <span className="text-xs text-[#7A807B]">{formatGanttDate(m.date)}</span>
                    </div>
                    <div className="relative h-11" style={{ width: layout.width, backgroundImage: grid }}>
                      <TodayLine />
                      <div
                        className="absolute top-[15px] h-3 w-3 rotate-45 border-2 border-[#202925] bg-white"
                        style={{ left: daysBetween(layout.start, m.date) * layout.dayWidth + layout.dayWidth / 2 - 6 }}
                        title={`${m.name}: ${formatGanttDate(m.date)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {!isClient && layout.undated.length > 0 && (
        <p className="mt-3 text-sm text-[#8A5A00]">
          {layout.undated.length} site task{layout.undated.length === 1 ? "" : "s"} without a planned start
          {layout.undated.length === 1 ? " is" : " are"} hidden. Turn on auto-schedule to place
          {layout.undated.length === 1 ? " it" : " them"}.
        </p>
      )}
      {!isClient && autoSchedule && estimatedCount > 0 && (
        <p className="mt-3 text-[13px] text-[#5E6661]">
          {estimatedCount} task{estimatedCount === 1 ? " is" : "s are"} estimated from task order and duration. Set a
          planned start in Site Tasks to fix {estimatedCount === 1 ? "its" : "their"} dates.
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#5E6661]">
        {Object.values(STATUS).map((s) => (
          <span key={s.admin} className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-[3px]" style={{ background: s.fill, border: `1px solid ${s.border}` }} />
            {isClient ? s.client : s.admin}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <i className="h-2.5 w-2.5 rounded-[3px] border border-dashed border-[#9A9284]" style={{ background: ESTIMATED_FILL }} />
          Estimated
        </span>
        {layout.milestones.length > 0 && (
          <span className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rotate-45 border-2 border-[#202925]" />
            Milestone
          </span>
        )}
        {todayOffset !== null && (
          <span className="flex items-center gap-1.5">
            <i className="h-3 w-px bg-[#202925]" />
            Today
          </span>
        )}
      </div>
    </div>
  );
}
