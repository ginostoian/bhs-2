import test from "node:test";
import assert from "node:assert/strict";
import { buildGanttLayout, daysBetween } from "../libs/ganttTimeline.mjs";

test("schedule bars use real dated, inclusive durations across month boundaries", () => {
  const layout = buildGanttLayout({
    tasks: [
      {
        id: "a",
        plannedStartDate: "2026-09-30T00:00:00.000Z",
        estimatedDuration: 3,
      },
      {
        id: "b",
        plannedStartDate: "2026-09-27T00:00:00.000Z",
        estimatedDuration: 1,
      },
    ],
    zoom: "day",
  });
  const [first, second] = layout.scheduled;
  assert.equal(first.end.toISOString(), "2026-10-02T00:00:00.000Z");
  assert.equal(first.duration, 3);
  assert.equal(
    daysBetween(layout.start, first.start) >
      daysBetween(layout.start, second.start),
    true,
  );
  assert.equal(layout.width, layout.ticks.length * layout.dayWidth);
});

test("with auto-schedule off, undated tasks get no dates and milestones stay visible", () => {
  const layout = buildGanttLayout({
    tasks: [{ id: "unscheduled", estimatedDuration: 2 }],
    milestones: [{ id: "handover", date: "2026-10-12" }],
    autoSchedule: false,
  });
  assert.equal(layout.scheduled.length, 0);
  assert.equal(layout.undated.length, 1);
  assert.equal(layout.milestones.length, 1);
  assert.ok(layout.start <= layout.milestones[0].date);
});

test("undated tasks follow each other and are marked as estimated", () => {
  const { scheduled, undated } = buildGanttLayout({
    tasks: [
      { id: "second", order: 2, estimatedDuration: 1 },
      { id: "first", order: 1, estimatedDuration: 2 },
    ],
    projectStart: "2099-01-05",
  });
  assert.equal(undated.length, 0);
  assert.deepEqual(scheduled.map((t) => t.id), ["first", "second"]);
  assert.ok(scheduled.every((t) => t.estimated));
  assert.equal(scheduled[0].start.toISOString(), "2099-01-05T00:00:00.000Z");
  assert.equal(scheduled[1].start.toISOString(), "2099-01-07T00:00:00.000Z");
});

test("a finished task without a start date keeps its real completion date", () => {
  const { scheduled } = buildGanttLayout({
    tasks: [
      { id: "done", status: "Done", completionDate: "2026-10-09T15:00:00.000Z", estimatedDuration: 3 },
    ],
    projectStart: "2099-01-05",
  });
  assert.equal(scheduled[0].start.toISOString(), "2026-10-07T00:00:00.000Z");
  assert.equal(scheduled[0].end.toISOString(), "2026-10-09T00:00:00.000Z");
  assert.equal(scheduled[0].estimated, true);
});
