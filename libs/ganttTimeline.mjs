const DAY = 24 * 60 * 60 * 1000;

export function utcDay(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

export function addDays(date, days) {
  return new Date(date.getTime() + days * DAY);
}

export function daysBetween(start, end) {
  return Math.round((end.getTime() - start.getTime()) / DAY);
}

export function formatGanttDate(date, options = {}) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    ...options,
  }).format(date);
}

const sectionKey = (task) => String(task.section?.id || task.section?._id || task.section || "");

/**
 * Place every site task on the calendar.
 * - Done / started tasks use their real dates.
 * - Tasks with a planned start use it.
 * - Anything else is sequenced automatically after the previous task
 *   (section order, then task order), starting at the project start date,
 *   and flagged `estimated` so the chart can show it differently.
 * Pass autoSchedule: false to leave undated tasks off the chart.
 */
export function scheduleTasks({
  tasks = [],
  sections = [],
  projectStart,
  autoSchedule = true,
}) {
  const rank = new Map(sections.map((section, index) => [String(section.id || section._id), index]));
  const ordered = tasks
    .map((task, index) => ({ task, index }))
    .sort(
      (a, b) =>
        (rank.get(sectionKey(a.task)) ?? 9999) - (rank.get(sectionKey(b.task)) ?? 9999) ||
        (Number(a.task.order) || 0) - (Number(b.task.order) || 0) ||
        a.index - b.index,
    )
    .map(({ task }) => task);

  const knownDates = ordered
    .flatMap((t) => [utcDay(t.plannedStartDate), utcDay(t.actualStartDate)])
    .filter(Boolean)
    .map((d) => d.getTime());
  let cursor =
    utcDay(projectStart) ||
    (knownDates.length ? new Date(Math.min(...knownDates)) : utcDay(new Date()));

  const today = utcDay(new Date());
  const scheduled = [];
  const undated = [];
  for (const task of ordered) {
    const estimate = Math.max(1, Math.ceil(Number(task.estimatedDuration) || 1));
    const planned = utcDay(task.plannedStartDate);
    const actual = utcDay(task.actualStartDate);
    const completed = utcDay(task.completionDate);
    let start;
    let end;
    let source;
    if (task.status === "Done" && completed && (actual || planned)) {
      start = actual || planned;
      end = completed < start ? start : completed;
      source = "actual";
    } else if (task.status === "Done" && completed) {
      // Only the finish was recorded, so count the duration back from it
      start = addDays(completed, 1 - estimate);
      end = completed;
      source = "estimated";
    } else if (actual && task.status !== "Scheduled") {
      start = actual;
      end = addDays(start, estimate - 1);
      source = "actual";
    } else if (planned) {
      start = planned;
      end = addDays(start, estimate - 1);
      source = "planned";
    } else if (autoSchedule) {
      // Work that hasn't happened yet can't be estimated into the past
      start = task.status !== "Done" && cursor < today ? today : cursor;
      end = addDays(start, estimate - 1);
      source = "estimated";
    } else {
      undated.push(task);
      continue;
    }
    const duration = daysBetween(start, end) + 1;
    scheduled.push({ ...task, start, end, duration, source, estimated: source === "estimated" });
    const next = addDays(end, 1);
    if (next > cursor) cursor = next;
  }
  return { scheduled, undated };
}

export function buildGanttLayout({
  tasks = [],
  sections = [],
  milestones = [],
  zoom = "week",
  projectStart,
  autoSchedule = true,
}) {
  const { scheduled, undated } = scheduleTasks({ tasks, sections, projectStart, autoSchedule });
  const datedMilestones = milestones.flatMap((milestone) => {
    const date = utcDay(milestone.date);
    return date ? [{ ...milestone, date }] : [];
  });
  const dates = [
    ...scheduled.flatMap((task) => [task.start, task.end]),
    ...datedMilestones.map((milestone) => milestone.date),
  ];
  if (!dates.length)
    return {
      scheduled,
      undated,
      milestones: datedMilestones,
      ticks: [],
      start: null,
      end: null,
      width: 0,
      dayWidth: zoom === "day" ? 42 : 13,
    };

  const earliest = new Date(Math.min(...dates.map((date) => date.getTime())));
  const latest = new Date(Math.max(...dates.map((date) => date.getTime())));
  let start = addDays(earliest, -3);
  let end = addDays(latest, 7);
  if (zoom === "week") {
    start = addDays(start, -((start.getUTCDay() + 6) % 7));
    end = addDays(end, 6 - ((end.getUTCDay() + 6) % 7));
  }
  const dayWidth = zoom === "day" ? 42 : 13;
  const step = zoom === "day" ? 1 : 7;
  const ticks = [];
  for (let date = start; date <= end; date = addDays(date, step)) {
    ticks.push(date);
  }
  return {
    scheduled,
    undated,
    milestones: datedMilestones,
    ticks,
    start,
    end,
    dayWidth,
    width: (daysBetween(start, end) + 1) * dayWidth,
  };
}
