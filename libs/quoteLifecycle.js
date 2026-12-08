import crypto from "crypto";
import Lead from "@/models/Lead";
import ProjectChange from "@/models/ProjectChange";
import Payment from "@/models/Payment";
import { notifyAdmins } from "@/libs/notificationService";

// Quote lifecycle: Draft → Sent (versioned on every send) → Accepted (locked)
// → Variations (priced, client-approved changes on top of the contract).

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const text = (v) => (v === undefined || v === null ? "" : String(v));

/** Fields that define what the client agrees to. Locked once accepted. */
export const CONTENT_FIELDS = [
  "title",
  "projectType",
  "client",
  "projectAddress",
  "projectDescription",
  "startDate",
  "estimatedDuration",
  "services",
  "pricing",
  "paymentTerms",
  "termsAndConditions",
  "warrantyInformation",
  "leadTime",
  "validUntil",
  "specialInstructions",
  "template",
];

export const isLocked = (quote) => !!quote?.lockedAt;

export const grossTotal = (quote) =>
  round2((Number(quote.total) || 0) * (1 + (Number(quote.pricing?.vatRate ?? 20) || 0) / 100));

const contentSignature = (q) =>
  crypto
    .createHash("sha1")
    .update(
      JSON.stringify({
        title: q.title,
        total: q.total,
        vat: q.pricing?.vatRate,
        services: (q.services || []).map((s) => ({
          t: s.type,
          n: s.categoryName || s.headingText,
          i: (s.items || []).map((i) => [i.name, i.description, i.quantity, i.unit, i.unitPrice]),
        })),
        stages: q.paymentTerms?.milestones || [],
      }),
    )
    .digest("hex");

const toPlain = (v) => JSON.parse(JSON.stringify(v ?? null));

/**
 * Record what the client is being sent. The first send is version 1; a
 * resend only creates a new version when the content changed.
 * Returns the version number now in front of the client.
 */
export function recordVersion(quote, { userId, note } = {}) {
  const versions = quote.versions || [];
  const last = versions[versions.length - 1];
  const sig = contentSignature(quote);
  const lastSig = last ? contentSignature({ ...last, pricing: { vatRate: last.vatRate } }) : null;
  if (last && sig === lastSig) return last.number;
  const number = last ? (last.number || versions.length) + 1 : 1;
  // Strip internal cost data from the snapshot: it is what the client saw
  const services = toPlain(quote.services).map((s) => ({
    ...s,
    items: (s.items || []).map(({ costPrice, internalNote, ...item }) => item),
  }));
  quote.versions.push({
    number,
    sentAt: new Date(),
    sentBy: userId,
    note: text(note).slice(0, 500),
    total: quote.total,
    vatRate: quote.pricing?.vatRate ?? 20,
    title: quote.title,
    services,
    paymentTerms: toPlain(quote.paymentTerms),
  });
  quote.versionNumber = number;
  quote.version = `${number}.0.0`;
  return number;
}

/** Accept the quote (online by the client, or recorded by an admin). Locks it. */
export async function acceptQuote(quote, { name, email, method, userId, note, ip, userAgent }) {
  if (isLocked(quote)) throw Object.assign(new Error("This quote has already been accepted."), { status: 409 });
  if (!["sent", "pending"].includes(quote.status) && method === "online")
    throw Object.assign(new Error("This quote isn't open for acceptance."), { status: 409 });
  if (method === "online" && quote.validUntil && new Date(quote.validUntil) < new Date(new Date().toDateString()))
    throw Object.assign(new Error("This quote has expired. Please ask us for an updated quote."), { status: 410 });
  const cleanName = text(name).trim().slice(0, 120);
  if (cleanName.length < 2) throw Object.assign(new Error("Please type your full name to accept."), { status: 400 });

  if (!quote.versions?.length) recordVersion(quote, { userId, note: "Accepted" });
  const now = new Date();
  quote.acceptance = {
    acceptedAt: now,
    name: cleanName,
    email: text(email).trim().slice(0, 200) || quote.client?.email,
    method,
    recordedBy: userId,
    note: text(note).slice(0, 1000),
    ip: text(ip).slice(0, 64),
    userAgent: text(userAgent).slice(0, 300),
    versionNumber: quote.versionNumber || 1,
    total: quote.total,
    totalIncVat: grossTotal(quote),
  };
  quote.lockedAt = now;
  quote.status = "won";
  quote.clientResponse = "accepted";
  quote.revisionHistory.push({
    version: quote.version,
    changes:
      method === "online"
        ? `Accepted online by ${cleanName} (v${quote.versionNumber || 1})`
        : `Acceptance recorded for ${cleanName} (v${quote.versionNumber || 1})`,
    modifiedBy: userId || quote.lastModifiedBy,
  });

  // Side effects never block the acceptance itself
  if (quote.linkedLead) {
    try {
      const lead = await Lead.findById(quote.linkedLead);
      if (lead && lead.stage !== "Won") {
        lead.stage = "Won";
        if (!lead.value) lead.value = quote.total;
        await lead.save();
      }
    } catch (error) {
      console.error("Quote accepted: lead update failed", error);
    }
  }
  try {
    await notifyAdmins({
      type: "system_alert",
      title: `Quote #${quote.quoteNumber} accepted`,
      message: `${cleanName} accepted “${quote.title}” (${new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(grossTotal(quote))} inc. VAT).`,
      priority: "high",
      metadata: { link: `/admin/quoting/${quote._id}/edit`, quoteId: String(quote._id) },
    });
  } catch (error) {
    console.error("Quote accepted: notification failed", error);
  }
  return quote;
}

/** Clean and total a variation's lines server-side. */
export function normalizeVariation(input = {}) {
  const items = (Array.isArray(input.items) ? input.items : [])
    .map((i) => {
      const quantity = Number(i.quantity) || 0;
      const unitPrice = Number(i.unitPrice) || 0;
      const item = {
        name: text(i.name).trim().slice(0, 200),
        description: text(i.description).slice(0, 2000),
        quantity,
        unit: text(i.unit).trim().slice(0, 30),
        unitPrice,
        total: round2(quantity * unitPrice),
      };
      if (i.costPrice !== null && i.costPrice !== undefined && i.costPrice !== "")
        item.costPrice = Number(i.costPrice) || 0;
      return item;
    })
    .filter((i) => i.name || i.unitPrice);
  return {
    title: text(input.title).trim().slice(0, 160) || "Variation",
    description: text(input.description).slice(0, 4000),
    reason: text(input.reason).slice(0, 1000),
    items,
    total: round2(items.reduce((s, i) => s + i.total, 0)),
  };
}

export const variationToken = () => `var_${crypto.randomBytes(18).toString("base64url")}`;

/** Contract value: accepted quote + approved variations (net and gross). */
export function contractValue(quote) {
  const approved = (quote.variations || []).filter((v) => v.status === "approved");
  const variationsNet = round2(approved.reduce((s, v) => s + (Number(v.total) || 0), 0));
  const base = Number(quote.acceptance?.total ?? quote.total) || 0;
  const vat = Number(quote.pricing?.vatRate ?? 20) || 0;
  return {
    base,
    variationsNet,
    net: round2(base + variationsNet),
    gross: round2((base + variationsNet) * (1 + vat / 100)),
  };
}

/**
 * Client decision on a variation. Approved variations are mirrored into the
 * linked project's Changes so project value and payments stay in step.
 */
export async function decideVariation(quote, variation, { approve, name, note }) {
  if (variation.status !== "sent")
    throw Object.assign(new Error("This variation is no longer awaiting a decision."), { status: 409 });
  const cleanName = text(name).trim().slice(0, 120);
  if (approve && cleanName.length < 2)
    throw Object.assign(new Error("Please type your full name to approve."), { status: 400 });
  variation.status = approve ? "approved" : "declined";
  variation.decidedAt = new Date();
  variation.decidedName = cleanName;
  variation.decisionNote = text(note).slice(0, 1000);

  if (variation.projectChange) {
    try {
      await ProjectChange.findByIdAndUpdate(variation.projectChange, {
        status: approve ? "Accepted" : "Declined",
        decisionDate: new Date(),
      });
    } catch (error) {
      console.error("Variation decision: project change sync failed", error);
    }
  }
  try {
    await notifyAdmins({
      type: "system_alert",
      title: `Variation ${approve ? "approved" : "declined"} · Quote #${quote.quoteNumber}`,
      message: `${cleanName || "The client"} ${approve ? "approved" : "declined"} “${variation.title}”.`,
      priority: approve ? "medium" : "high",
      metadata: { link: `/admin/quoting/${quote._id}/edit`, quoteId: String(quote._id) },
    });
  } catch (error) {
    console.error("Variation decision: notification failed", error);
  }
}

/** Mirror a sent variation into the project's Changes (status Review). */
export async function linkVariationToProject(quote, variation) {
  if (!quote.project || variation.projectChange) return;
  const userId = quote.linkedUser;
  if (!userId) return;
  const last = await ProjectChange.findOne({ project: quote.project }).sort({ changeNumber: -1 }).select("changeNumber order").lean();
  const change = await ProjectChange.create({
    project: quote.project,
    user: userId,
    changeNumber: (last?.changeNumber || 0) + 1,
    name: `Variation V${variation.number}: ${variation.title}`.slice(0, 200),
    description:
      [variation.description, ...variation.items.map((i) => `• ${i.name} — ${i.quantity} ${i.unit || ""} × £${i.unitPrice} = £${i.total}`)]
        .filter(Boolean)
        .join("\n") || variation.title,
    cost: variation.total,
    status: "Review",
    type: "Labour",
    order: (last?.order || 0) + 1,
    adminNotes: `Created from quote #${quote.quoteNumber}. Amount ex. VAT.`,
  });
  variation.projectChange = change._id;
}

/** Pull decisions made in the client portal back onto the quote. */
export async function syncVariationsFromProject(quote) {
  const linked = (quote.variations || []).filter((v) => v.projectChange && v.status === "sent");
  if (!linked.length) return false;
  const changes = await ProjectChange.find({ _id: { $in: linked.map((v) => v.projectChange) } })
    .select("status decisionDate")
    .lean();
  const byId = Object.fromEntries(changes.map((c) => [String(c._id), c]));
  let changed = false;
  for (const v of linked) {
    const c = byId[String(v.projectChange)];
    if (c?.status === "Accepted" || c?.status === "Declined") {
      v.status = c.status === "Accepted" ? "approved" : "declined";
      v.decidedAt = c.decisionDate || new Date();
      v.decidedName = v.decidedName || "Client portal";
      changed = true;
    }
  }
  return changed;
}

/**
 * Turn the quote's payment stages into the project's payment schedule.
 * Only when the project has no payments yet, so nothing is duplicated.
 */
export async function createPaymentPlan(quote) {
  if (!quote.project || !quote.linkedUser)
    throw Object.assign(new Error("Link the quote to a client and a project first."), { status: 422 });
  const stages = quote.paymentTerms?.milestones || [];
  if (!stages.length) throw Object.assign(new Error("Add payment stages to the quote first."), { status: 422 });
  const existing = await Payment.countDocuments({ project: quote.project });
  if (existing) throw Object.assign(new Error("This project already has a payment plan."), { status: 409 });

  const total = grossTotal(quote);
  let allocated = 0;
  const start = quote.startDate ? new Date(quote.startDate) : new Date();
  const docs = stages.map((stage, index) => {
    const last = index === stages.length - 1;
    const amount = last ? round2(total - allocated) : round2((total * (Number(stage.percentage) || 0)) / 100);
    allocated = round2(allocated + amount);
    // Spread due dates from the start date; the team adjusts them in the plan
    const due = new Date(start.getTime() + index * 14 * 86400000);
    return {
      user: quote.linkedUser,
      project: quote.project,
      name: text(stage.description).trim() || `Stage ${index + 1}`,
      dueDate: due,
      amount,
      status: "Scheduled",
      order: index,
    };
  });
  // Sequential saves so the per-user payment number middleware runs in order
  const created = [];
  for (const doc of docs) created.push(await Payment.create(doc));
  return created;
}
