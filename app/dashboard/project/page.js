import { cookies } from "next/headers";
import { getServerSession } from "next-auth/next";
import {
  Banknote,
  CalendarDays,
  CircleDot,
  MapPin,
  UserRound,
} from "lucide-react";
import { authOptions } from "@/libs/next-auth";
import connectMongoose from "@/libs/mongoose";
import Project from "@/models/Project";
import Task from "@/models/Task";
import TaskSection from "@/models/TaskSection";
import Milestone from "@/models/Milestone";
import ProjectTimeline from "@/components/timeline/ProjectTimeline";
import {
  ClientEmptyState,
  ClientPageHeader,
  ClientPrimaryLink,
} from "@/components/client-portal/ClientPage";

function formatDate(value) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function formatCurrency(value) {
  if (value === null || value === undefined) return "Not set";
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
}

const iso = (value) => (value ? new Date(value).toISOString() : null);

/**
 * Only what the client should see: stage names, sections, dates and status.
 * Never workers, descriptions, attachments or internal notes.
 */
async function loadClientTimeline(projectId) {
  const [sections, tasks, milestones] = await Promise.all([
    TaskSection.find({ project: projectId })
      .sort({ order: 1 })
      .select("name order")
      .lean(),
    Task.find({ project: projectId })
      .select(
        "name section status order estimatedDuration plannedStartDate actualStartDate completionDate",
      )
      .sort({ order: 1 })
      .lean(),
    Milestone.find({ project: projectId })
      .sort({ date: 1 })
      .select("name date status")
      .lean(),
  ]);
  return {
    sections: sections.map((s) => ({ id: s._id.toString(), name: s.name })),
    tasks: tasks.map((t) => ({
      id: t._id.toString(),
      name: t.name,
      section: t.section ? t.section.toString() : null,
      status: t.status,
      order: t.order || 0,
      estimatedDuration: t.estimatedDuration,
      plannedStartDate: iso(t.plannedStartDate),
      actualStartDate: iso(t.actualStartDate),
      completionDate: iso(t.completionDate),
    })),
    milestones: milestones.map((m) => ({
      id: m._id.toString(),
      name: m.name,
      date: iso(m.date),
      status: m.status,
    })),
  };
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3 border-b border-[#EFEBE3] py-4 last:border-b-0">
      <Icon
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 shrink-0 text-[#4D5B4B]"
        strokeWidth={1.65}
      />
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#89918e]">
          {label}
        </p>
        <p className="mt-1 text-sm font-medium leading-5 text-[#202925]">
          {value}
        </p>
      </div>
    </div>
  );
}

export default async function ProjectDetailsPage() {
  const session = await getServerSession(authOptions);
  await connectMongoose();

  const selectedProjectId = cookies().get("selectedProjectId")?.value;
  const projects = await Project.find({ user: session.user.id })
    .populate("projectManager", "name position")
    .sort({ createdAt: -1 })
    .lean();
  const project =
    projects.find((item) => item._id.toString() === selectedProjectId) ||
    projects[0] ||
    null;

  if (!project) {
    return (
      <div>
        <ClientPageHeader
          title="Project details"
          description="A clear view of the renovation project linked to your account."
        />
        <ClientEmptyState
          title="No project linked yet"
          description="When your renovation project is created, its status, dates and progress will appear here."
          action={
            <ClientPrimaryLink href="/dashboard/request-quote">
              Request a quote
            </ClientPrimaryLink>
          }
        />
      </div>
    );
  }

  const progress = Math.max(0, Math.min(100, project.progress || 0));
  const timeline = project.clientTimeline?.shared
    ? await loadClientTimeline(project._id)
    : null;

  return (
    <div>
      <ClientPageHeader
        title={project.name}
        description={
          project.description || "Your renovation project at a glance."
        }
        meta={{ label: "Project status", value: project.status }}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
        <section className="rounded-[10px] bg-white p-5 shadow-[0_0_0_1px_#E4DED3,0_1px_2px_rgba(32,41,37,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[14px] font-semibold text-[#202925]">
              Overall progress
            </h2>
            <span className="text-[28px] font-semibold tabular-nums tracking-[-0.03em] text-[#202925]">
              {progress}%
            </span>
          </div>
          <div
            className="mt-5 h-2 overflow-hidden rounded-full bg-[#e5e2da]"
            role="progressbar"
            aria-label="Project progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-[#4D5B4B]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
            <DetailRow
              icon={CircleDot}
              label="Project type"
              value={project.type || "Not set"}
            />
            <DetailRow
              icon={MapPin}
              label="Location"
              value={project.location || "Not set"}
            />
            <DetailRow
              icon={CalendarDays}
              label="Started"
              value={formatDate(project.startDate)}
            />
            <DetailRow
              icon={CalendarDays}
              label="Projected finish"
              value={formatDate(
                project.projectedFinishDate || project.completionDate,
              )}
            />
            <DetailRow
              icon={Banknote}
              label="Budget"
              value={formatCurrency(project.budget)}
            />
            <DetailRow
              icon={UserRound}
              label="Project manager"
              value={project.projectManager?.name || "To be assigned"}
            />
          </div>
        </section>

        <aside className="rounded-[10px] bg-white p-5 shadow-[0_0_0_1px_#E4DED3,0_1px_2px_rgba(32,41,37,0.04)] sm:p-6">
          <h2 className="text-[14px] font-semibold text-[#202925]">
            Project records
          </h2>
          <p className="mt-1 text-[13px] leading-5 text-[#5E6661]">
            Open the areas where your project documents and decisions are kept.
          </p>
          <div className="mt-4">
            {[
              ["Quotes", "/dashboard/quotes"],
              ["Invoices", "/dashboard/invoices"],
              ["Payments", "/dashboard/payments"],
              ["Project changes", "/dashboard/changes"],
              ["Photos", "/dashboard/photos"],
              ["Instructions", "/dashboard/instructions"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="flex min-h-10 items-center justify-between border-b border-[#EFEBE3] text-[13.5px] text-[#202925] transition-colors last:border-b-0 hover:text-[#4D5B4B]"
              >
                {label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </aside>
      </div>

      {timeline && (
        <section id="timeline" className="mt-8 scroll-mt-20">
          <ProjectTimeline
            variant="client"
            tasks={timeline.tasks}
            sections={timeline.sections}
            milestones={timeline.milestones}
            projectStart={iso(project.startDate)}
            intro={project.clientTimeline.note || undefined}
          />
        </section>
      )}
    </div>
  );
}
