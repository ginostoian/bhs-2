"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import toast from "react-hot-toast";
import { Eye, EyeOff, FileDown, Link2 } from "lucide-react";
import ProjectTimeline from "@/components/timeline/ProjectTimeline";
import { buildGanttLayout, formatGanttDate } from "@/libs/ganttTimeline.mjs";

const btn =
  "inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-[13px] font-medium text-[#202925] shadow-[0_0_0_1px_#E4DED3] transition hover:bg-[#FAF8F4] disabled:opacity-50";

function ClientSharing({ projectId, value, onChange }) {
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(value.note || "");
  const dirtyNote = note.trim() !== (value.note || "");

  const save = async (patch, message) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/client-timeline`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update");
      onChange(data.clientTimeline);
      toast.success(message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mb-5 rounded-[10px] bg-white p-4 shadow-[0_0_0_1px_#E4DED3]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              value.shared ? "bg-[#EEF5EF] text-[#2F6B3F]" : "bg-[#F4F1EA] text-[#7A807B]"
            }`}
          >
            {value.shared ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#202925]">
              {value.shared ? "Visible in the client portal" : "Not shown to the client"}
            </p>
            <p className="mt-0.5 text-[13px] text-[#5E6661]">
              {value.shared
                ? `Shared${value.sharedAt ? ` on ${formatGanttDate(new Date(value.sharedAt), { year: "numeric" })}` : ""}. The client sees stage names, dates and status on their Project page. Workers and internal notes stay hidden. Updates to site tasks show up automatically.`
                : "Share it to show this timeline on the client's Project page. It stays in step with site tasks automatically."}
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={!!value.shared}
          disabled={saving}
          onClick={() =>
            save({ shared: !value.shared }, value.shared ? "Timeline hidden from the client" : "Timeline shared with the client")
          }
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
            value.shared ? "bg-[#4D5B4B]" : "bg-[#D8D2C6]"
          } disabled:opacity-50`}
        >
          <span className="sr-only">Show timeline in the client portal</span>
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow transition ${value.shared ? "translate-x-[22px]" : "translate-x-0.5"}`}
          />
        </button>
      </div>
      {value.shared && (
        <div className="mt-3 flex flex-col gap-2 border-t border-[#EFEBE3] pt-3 sm:flex-row sm:items-start">
          <label className="sr-only" htmlFor="timeline-client-note">
            Note for the client
          </label>
          <textarea
            id="timeline-client-note"
            rows={2}
            maxLength={600}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional note shown above the timeline, e.g. “Kitchen fit depends on the worktop delivery date.”"
            className="min-h-[38px] flex-1 resize-y rounded-md border border-[#E4DED3] bg-white px-3 py-2 text-[13px] text-[#202925] placeholder:text-[#A3A79F] focus:border-[#4D5B4B] focus:outline-none"
          />
          <button
            type="button"
            disabled={!dirtyNote || saving}
            onClick={() => save({ note }, "Note saved")}
            className={btn}
          >
            Save note
          </button>
        </div>
      )}
    </div>
  );
}

export default function GanttChart({
  projectId,
  projectName,
  projectStart,
  tasks,
  sections,
  milestones = [],
  clientTimeline,
  onClientTimelineChange,
}) {
  const [shareLink, setShareLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [sharing, setSharing] = useState(
    clientTimeline || { shared: false, sharedAt: null, note: "" },
  );

  const generateShareLink = async () => {
    setBusy(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/gantt-share`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Could not create share link");
      const data = await response.json();
      setShareLink(data.shareUrl);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const exportPDF = () => {
    const layout = buildGanttLayout({ tasks, sections, milestones, projectStart });
    const pdf = new jsPDF();
    pdf.setFontSize(17);
    pdf.text(projectName, 15, 18);
    pdf.setFontSize(10);
    pdf.text("Project timeline", 15, 25);
    let y = 37;
    const rows = [
      ...layout.scheduled.map(
        (task) =>
          `${task.name}  |  ${formatGanttDate(task.start)} - ${formatGanttDate(task.end)}  |  ${task.status}${task.estimated ? " (estimated)" : ""}`,
      ),
      ...layout.milestones.map(
        (milestone) =>
          `${milestone.name}  |  ${formatGanttDate(milestone.date)}  |  Milestone`,
      ),
    ];
    rows.forEach((row) => {
      if (y > 275) {
        pdf.addPage();
        y = 20;
      }
      const lines = pdf.splitTextToSize(row, 180);
      pdf.text(lines, 15, y);
      y += Math.max(8, lines.length * 5);
    });
    if (!rows.length) pdf.text("No site tasks or milestones yet", 15, y);
    pdf.save(`project-timeline-${projectId}.pdf`);
  };

  return (
    <div>
      <ClientSharing
        projectId={projectId}
        value={sharing}
        onChange={(next) => {
          setSharing(next);
          onClientTimelineChange?.(next);
        }}
      />

      <div className="mb-4 flex flex-wrap justify-end gap-2">
        <button type="button" onClick={generateShareLink} disabled={busy} className={btn}>
          <Link2 className="h-3.5 w-3.5" />
          {busy ? "Creating link…" : "Public share link"}
        </button>
        <button type="button" onClick={exportPDF} className={btn}>
          <FileDown className="h-3.5 w-3.5" />
          Export PDF
        </button>
      </div>
      {shareLink && (
        <div className="mb-4 rounded-[10px] bg-[#FAF8F4] p-3 text-sm text-[#202925] shadow-[0_0_0_1px_#E4DED3]">
          <label htmlFor="schedule-share-link" className="mb-1 block font-medium">
            Anyone with this link can view the timeline
          </label>
          <input
            id="schedule-share-link"
            readOnly
            value={shareLink}
            onFocus={(event) => event.target.select()}
            className="w-full rounded-md border border-[#E4DED3] bg-white px-2 py-1.5"
          />
        </div>
      )}
      <ProjectTimeline
        tasks={tasks}
        sections={sections}
        milestones={milestones}
        projectStart={projectStart}
      />
    </div>
  );
}
