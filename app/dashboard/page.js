import { cookies } from "next/headers";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/libs/next-auth";
import connectMongoose from "@/libs/mongoose";
import Project from "@/models/Project";
import Document from "@/models/Document";
import Quote from "@/models/Quote";
import Invoice from "@/models/Invoice";
import Payment from "@/models/Payment";
import ProjectChange from "@/models/ProjectChange";
import Ticket from "@/models/Ticket";
import Task from "@/models/Task";
import TaskSection from "@/models/TaskSection";
import { contractValue } from "@/libs/quoteLifecycle";
import { scheduleTasks } from "@/libs/ganttTimeline.mjs";
import ClientOverview, {
  formatClientDate,
} from "@/components/client-portal/ClientOverview";

const iso = (value) => (value ? new Date(value).toISOString() : null);

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  await connectMongoose();

  const userId = session.user.id;
  const selectedProjectId = cookies().get("selectedProjectId")?.value;
  const projects = await Project.find({ user: userId })
    .populate("projectManager", "name position")
    .sort({ createdAt: -1 })
    .lean();
  const selectedProject =
    projects.find((project) => project._id.toString() === selectedProjectId) ||
    projects[0] ||
    null;
  const projectFilter = selectedProject ? { project: selectedProject._id } : {};
  const timelineShared = !!selectedProject?.clientTimeline?.shared;

  const [
    legacyDocuments,
    quotes,
    invoices,
    payments,
    openChanges,
    openTickets,
    contractQuote,
    timelineTasks,
    timelineSections,
  ] = await Promise.all([
    Document.find({
      user: userId,
      type: { $in: ["quote", "invoice"] },
      ...projectFilter,
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
    Quote.find({ linkedUser: userId, status: { $ne: "draft" } })
      .sort({ createdAt: -1 })
      .limit(20)
      .select(
        "title quoteNumber status createdAt validUntil lockedAt publicToken total pricing.vatRate variations.number variations.title variations.status variations.total variations.publicToken variations.projectChange",
      )
      .lean(),
    Invoice.find({
      linkedUser: userId,
      ...projectFilter,
      status: { $ne: "draft" },
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title invoiceNumber status createdAt")
      .lean(),
    selectedProject
      ? Payment.find({ user: userId, project: selectedProject._id })
          .sort({ dueDate: 1, order: 1 })
          .select("name amount status dueDate")
          .lean()
      : [],
    ProjectChange.find({ user: userId, status: "Review", ...projectFilter })
      .sort({ requestedDate: -1 })
      .limit(5)
      .select("name changeNumber cost requestedDate")
      .lean(),
    Ticket.find({
      user: userId,
      status: { $nin: ["Resolved", "Closed"] },
      ...projectFilter,
    })
      .sort({ updatedAt: -1 })
      .limit(3)
      .select("title ticketNumber status updatedAt")
      .lean(),
    selectedProject
      ? Quote.findOne({
          project: selectedProject._id,
          linkedUser: userId,
          lockedAt: { $ne: null },
        })
          .select(
            "total pricing.vatRate acceptance.total variations.status variations.total",
          )
          .lean()
      : null,
    timelineShared
      ? Task.find({ project: selectedProject._id })
          .select(
            "name section status order estimatedDuration plannedStartDate actualStartDate completionDate",
          )
          .lean()
      : [],
    timelineShared
      ? TaskSection.find({ project: selectedProject._id })
          .sort({ order: 1 })
          .select("_id")
          .lean()
      : [],
  ]);

  // Things waiting on the client, most urgent first
  const now = Date.now();
  const actions = [];
  for (const p of payments) {
    if (p.status === "Paid" || !p.dueDate) continue;
    const due = new Date(p.dueDate).getTime();
    if (due > now + 14 * 86400000) continue;
    actions.push({
      id: `pay-${p._id}`,
      kind: "payment",
      urgent: due < now,
      title: `${due < now ? "Overdue" : "Payment due"}: ${p.name}`,
      detail: `${due < now ? "Was due" : "Due"} ${formatClientDate(p.dueDate)}`,
      amount: p.amount,
      href: "/dashboard/payments",
    });
  }
  for (const q of quotes) {
    if (q.status === "sent" && !q.lockedAt) {
      const expired = q.validUntil && new Date(q.validUntil).getTime() < now;
      if (!expired)
        actions.push({
          id: `quote-${q._id}`,
          kind: "quote",
          title: `Review quote: ${q.title || q.quoteNumber}`,
          detail: q.validUntil
            ? `Valid until ${formatClientDate(q.validUntil)}`
            : `Quote ${q.quoteNumber}`,
          href: q.publicToken
            ? `/quotes/${q.publicToken}`
            : "/dashboard/quotes",
        });
    }
    for (const v of q.variations || []) {
      // Variations linked to the project are listed as project changes below
      if (v.status !== "sent" || v.projectChange || !v.publicToken) continue;
      actions.push({
        id: `var-${q._id}-${v.number}`,
        kind: "variation",
        title: `Approve variation: ${v.title}`,
        detail: `Variation V${v.number} · quote ${q.quoteNumber}`,
        amount: v.total,
        amountNote: "+VAT",
        href: `/quotes/variation/${v.publicToken}`,
      });
    }
  }
  for (const c of openChanges) {
    actions.push({
      id: `change-${c._id}`,
      kind: "change",
      title: `Decide on change: ${c.name}`,
      detail: `Requested ${formatClientDate(c.requestedDate)}`,
      amount: c.cost,
      href: "/dashboard/changes",
    });
  }
  actions.sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0));

  // Money: contract value (accepted quote + approved variations) and payments
  const contract = contractQuote ? contractValue(contractQuote) : null;
  const scheduleTotal = payments.reduce(
    (s, p) => s + (Number(p.amount) || 0),
    0,
  );
  const paid = payments
    .filter((p) => p.status === "Paid")
    .reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const dueTime = (p) => (p.dueDate ? new Date(p.dueDate).getTime() : Infinity);
  const nextPayment =
    payments
      .filter((p) => p.status !== "Paid")
      .sort((a, b) => dueTime(a) - dueTime(b))[0] || null;

  // Timeline: only when the team has shared it
  let timeline = null;
  if (timelineShared && timelineTasks.length) {
    const { scheduled } = scheduleTasks({
      tasks: timelineTasks.map((t) => ({
        ...t,
        id: t._id.toString(),
        section: t.section?.toString(),
      })),
      sections: timelineSections.map((s) => ({ id: s._id.toString() })),
      projectStart: selectedProject.startDate,
    });
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const open = scheduled.filter((t) => t.status !== "Done");
    timeline = {
      total: scheduled.length,
      done: scheduled.length - open.length,
      now: open
        .filter(
          (t) =>
            t.status === "In Progress" || (t.start <= today && t.end >= today),
        )
        .slice(0, 3)
        .map((t) => ({ id: t.id, name: t.name })),
      next: open
        .filter((t) => t.start > today)
        .sort((a, b) => a.start - b.start)
        .slice(0, 3)
        .map((t) => ({ id: t.id, name: t.name, start: iso(t.start) })),
      finish: scheduled.length
        ? iso(new Date(Math.max(...scheduled.map((t) => t.end.getTime()))))
        : null,
      estimated: open.some((t) => t.estimated),
    };
  }

  const recentDocuments = [
    ...legacyDocuments.map((document) => ({
      id: document._id.toString(),
      kind: "archive",
      title:
        document.type === "invoice" ? "Archived invoice" : "Archived quote",
      detail: `Added ${formatClientDate(document.createdAt)}`,
      href: "/dashboard/quote-archive",
      createdAt: document.createdAt,
    })),
    ...quotes.slice(0, 5).map((quote) => ({
      id: quote._id.toString(),
      kind: "quote",
      title: quote.title || quote.quoteNumber || "Quote",
      detail: `Quote ${quote.quoteNumber || ""} · ${quote.lockedAt ? "Accepted" : quote.status}`,
      href: "/dashboard/quotes",
      createdAt: quote.createdAt,
    })),
    ...invoices.map((invoice) => ({
      id: invoice._id.toString(),
      kind: "invoice",
      title: invoice.title || invoice.invoiceNumber || "Invoice",
      detail: `Invoice ${invoice.invoiceNumber || ""} · ${invoice.status}`,
      href: "/dashboard/invoices",
      createdAt: invoice.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
    .map(({ createdAt, ...d }) => d);

  const project = selectedProject
    ? {
        name: selectedProject.name,
        status: selectedProject.status,
        location: selectedProject.location || "",
        progress: Math.max(
          0,
          Math.min(100, Math.round(selectedProject.progress || 0)),
        ),
        startDate: iso(selectedProject.startDate),
        finishDate: iso(
          selectedProject.projectedFinishDate || selectedProject.completionDate,
        ),
        manager: selectedProject.projectManager
          ? {
              name: selectedProject.projectManager.name,
              position:
                selectedProject.projectManager.position || "Project manager",
            }
          : null,
        timelineShared,
      }
    : null;

  return (
    <ClientOverview
      firstName={(session.user.name || "there").split(" ")[0]}
      project={project}
      actions={JSON.parse(JSON.stringify(actions.slice(0, 6)))}
      actionsTotal={actions.length}
      money={{
        contractGross: contract?.gross ?? null,
        variationsNet: contract?.variationsNet ?? 0,
        scheduleTotal,
        paid,
        nextPayment: nextPayment
          ? {
              name: nextPayment.name,
              amount: nextPayment.amount,
              dueDate: iso(nextPayment.dueDate),
            }
          : null,
      }}
      timeline={timeline}
      recentDocuments={recentDocuments}
      openTickets={openTickets.map((t) => ({
        id: t._id.toString(),
        title: t.title,
        detail: `${t.ticketNumber} · ${t.status}`,
      }))}
    />
  );
}
