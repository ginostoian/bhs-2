"use client";

// Kept for existing imports (admin schedule and the public /gantt/[token] page)
import ProjectTimeline from "@/components/timeline/ProjectTimeline";

export default function GanttTimeline(props) {
  return <ProjectTimeline {...props} />;
}
