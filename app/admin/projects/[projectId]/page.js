import { getServerSession } from "next-auth/next";
import { authOptions } from "@/libs/next-auth";
import mongoose from "mongoose";
import connectMongoose from "@/libs/mongoose";
import Project from "@/models/Project";
import User from "@/models/User";
import Document from "@/models/Document";
import Payment from "@/models/Payment";
import Expense from "@/models/Expense";
import ProjectChange from "@/models/ProjectChange";
import ItemPurchase from "@/models/ItemPurchase";
import Quote from "@/models/Quote";
import Invoice from "@/models/Invoice";
import Attendance from "@/models/Attendance";
import { notFound } from "next/navigation";
import ProjectDetailClient from "./components/ProjectDetailClient";

/**
 * Individual Project Detail Page
 * Displays project information with tabs for different views
 */
export default async function ProjectDetailPage({ params, searchParams }) {
  // Get admin session
  const session = await getServerSession(authOptions);

  // Connect to MongoDB
  await connectMongoose();

  // Get project ID from params
  const { projectId } = params;
  const activeTab = searchParams.tab || "overview";

  // Fetch project with populated data
  if (!mongoose.isValidObjectId(projectId)) notFound();
  const project = await Project.findById(projectId)
    .populate("user", "name email projectStatus")
    .populate("projectManager", "name position email")
    .lean();

  if (!project) {
    notFound();
  }
  // The client account may have been deleted; keep the project viewable
  const clientId = project.user?._id || null;
  const singleProjectClient = clientId
    ? (await Project.countDocuments({ user: clientId })) === 1
    : false;

  // Fetch all related data in parallel after getting project to improve performance
  const [
    documents,
    paymentsRaw,
    expensesRaw,
    itemPurchasesRaw,
    changesRaw,
    sourceQuote,
    invoicesRaw,
    attendanceRaw,
  ] = await Promise.all([
    Document.find({
      ...(singleProjectClient
        ? {
            $or: [
              { project: projectId },
              { project: { $exists: false }, user: clientId },
            ],
          }
        : { project: projectId }),
    })
      .sort({ createdAt: -1 })
      .lean(),
    Payment.find({
      ...(singleProjectClient
        ? {
            $or: [
              { project: projectId },
              { project: { $exists: false }, user: clientId },
            ],
          }
        : { project: projectId }),
    })
      .sort({ order: 1 })
      .lean(),
    Expense.find({ project: projectId }).sort({ order: 1 }).lean(),
    ItemPurchase.find({ project: projectId }).sort({ order: 1 }).lean(),
    ProjectChange.find({ project: projectId })
      .sort({ order: 1 })
      .populate("user", "name email")
      .populate("decidedBy", "name")
      .lean(),
    project.sourceQuote
      ? Quote.findById(project.sourceQuote)
          .select("total status clientResponse quoteNumber")
          .lean()
      : null,
    Invoice.find({ project: projectId }).select("total status").lean(),
    Attendance.find({ project: projectId, status: "Present" })
      .select("hours")
      .lean(),
  ]);

  // Group documents by type
  const documentsByType = documents.reduce((acc, doc) => {
    if (!acc[doc.type]) {
      acc[doc.type] = [];
    }
    acc[doc.type].push({
      id: doc._id.toString(),
      type: doc.type,
      content: doc.content,
      status: doc.status,
      createdAt: doc.createdAt,
    });
    return acc;
  }, {});

  // Fetch user's payments
  const payments = paymentsRaw.map((doc) => ({
    id: doc._id.toString(),
    user: doc.user.toString(),
    name: doc.name,
    dueDate: doc.dueDate,
    amount: doc.amount,
    status: doc.status,
    order: doc.order,
    paymentNumber: doc.paymentNumber,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    statusChangeEmailSent: doc.statusChangeEmailSent,
    project: doc.project?.toString() || null,
  }));

  // Fetch project expenses
  const expenses = expensesRaw.map((doc) => ({
    id: doc._id.toString(),
    project: doc.project.toString(),
    name: doc.name,
    amount: doc.amount,
    purchaseDate: doc.purchaseDate,
    type: doc.type,
    category: doc.category,
    customCategory: doc.customCategory,
    purchaseLink: doc.purchaseLink,
    notes: doc.notes,
    files: (doc.files || []).map((file) => ({
      _id: file._id?.toString(),
      fileId: file.fileId,
      fileName: file.fileName,
      fileUrl: file.fileUrl,
      filePath: file.filePath,
    })),
    order: doc.order,
    status: doc.status,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }));

  // Fetch project item purchases
  const itemPurchases = itemPurchasesRaw.map((doc) => ({
    _id: doc._id.toString(),
    project: doc.project.toString(),
    itemName: doc.itemName,
    store: doc.store,
    quotedPrice: doc.quotedPrice,
    paidPrice: doc.paidPrice,
    tradeDiscount: doc.tradeDiscount,
    purchaseDate: doc.purchaseDate,
    deliveryDate: doc.deliveryDate,
    notes: doc.notes,
    order: doc.order,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }));

  // Fetch project changes
  const changes = changesRaw.map((doc) => ({
    id: doc._id.toString(),
    project: doc.project.toString(),
    user: doc.user
      ? {
          id: doc.user._id.toString(),
          name: doc.user.name,
          email: doc.user.email,
        }
      : null,
    changeNumber: doc.changeNumber,
    name: doc.name,
    description: doc.description,
    cost: doc.cost,
    status: doc.status,
    includedInPaymentPlan: doc.includedInPaymentPlan,
    type: doc.type,
    order: doc.order,
    adminNotes: doc.adminNotes,
    requestedDate: doc.requestedDate,
    decisionDate: doc.decisionDate,
    decidedBy: doc.decidedBy
      ? {
          id: doc.decidedBy._id.toString(),
          name: doc.decidedBy.name,
        }
      : null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }));

  // Convert project to plain object
  const projectData = {
    id: project._id.toString(),
    name: project.name,
    description: project.description,
    type: project.type,
    status: project.status,
    priority: project.priority,
    progress: project.progress,
    startDate: project.startDate,
    projectedFinishDate: project.projectedFinishDate,
    completionDate: project.completionDate,
    location: project.location,
    budget: project.budget,
    sourceLead: project.sourceLead?.toString() || null,
    sourceQuote: project.sourceQuote?.toString() || null,
    handoverNotes: project.handoverNotes || "",
    remainingCostEstimate: project.remainingCostEstimate ?? null,
    clientTimeline: {
      shared: !!project.clientTimeline?.shared,
      sharedAt: project.clientTimeline?.sharedAt || null,
      note: project.clientTimeline?.note || "",
    },
    notes: project.notes,
    tags: project.tags,
    projectManager: project.projectManager
      ? {
          id: project.projectManager._id.toString(),
          name: project.projectManager.name,
          position: project.projectManager.position,
          email: project.projectManager.email,
        }
      : null,
    user: project.user
      ? {
          id: project.user._id.toString(),
          name: project.user.name,
          email: project.user.email,
          projectStatus: project.user.projectStatus,
        }
      : {
          id: "",
          name: "Client account missing",
          email: "",
          projectStatus: null,
        },
    tasksCount: project.tasksCount || 0,
    completedTasksCount: project.completedTasksCount || 0,
  };

  return (
    <div>
      <ProjectDetailClient
        project={projectData}
        documentsByType={documentsByType}
        payments={payments}
        expenses={expenses}
        changes={changes}
        itemPurchases={itemPurchases}
        activeTab={activeTab}
        sourceQuote={
          sourceQuote
            ? {
                total: sourceQuote.total,
                status: sourceQuote.status,
                clientResponse: sourceQuote.clientResponse,
                quoteNumber: sourceQuote.quoteNumber,
              }
            : null
        }
        invoices={invoicesRaw.map((invoice) => ({
          total: invoice.total,
          status: invoice.status,
        }))}
        recordedLabourHours={attendanceRaw.reduce(
          (sum, item) => sum + (Number(item.hours) || 0),
          0,
        )}
      />
    </div>
  );
}
