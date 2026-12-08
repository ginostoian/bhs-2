import connectMongo from "@/libs/mongoose";
import Contact from "@/models/Contact";
import BathroomRenovation from "@/models/BathroomRenovation";
import KitchenRenovation from "@/models/KitchenRenovation";
import GeneralRenovation from "@/models/GeneralRenovation";
import Lead from "@/models/Lead";

// One view over every website enquiry source. Each source keeps its own
// collection and page; this module normalises them for the Leads inbox and
// the sidebar badge.

const CALCULATORS = [
  { key: "renovation-calc", label: "Renovation calculator", customSource: "Renovation Calculator", href: "/admin/renovation-calculator-leads" },
  { key: "extension-calc", label: "Extension calculator", customSource: "Extension Calculator", href: "/admin/extension-calculator-leads" },
  { key: "kitchen-calc", label: "Kitchen calculator", customSource: "Kitchen Calculator", href: "/admin/kitchen-calculator-leads" },
];

export const INBOX_SOURCES = [
  { key: "contact", label: "Contact form", href: "/admin/contact-submissions" },
  { key: "bathroom", label: "Bathroom form", href: "/admin/bathroom-renovations" },
  { key: "kitchen", label: "Kitchen form", href: "/admin/kitchen-renovations" },
  { key: "general", label: "General renovation form", href: "/admin/general-renovations" },
  ...CALCULATORS.map(({ key, label, href }) => ({ key, label, href })),
];

const isNewStatus = (status) => !status || ["new", "New"].includes(status);

const formFilter = { $or: [{ status: "new" }, { status: { $exists: false } }] };

/** Count of unhandled enquiries across all sources. */
export async function countNewEnquiries() {
  await connectMongo();
  const [contact, bathroom, kitchen, general, calc] = await Promise.all([
    Contact.countDocuments(formFilter),
    BathroomRenovation.countDocuments(formFilter),
    KitchenRenovation.countDocuments({ $or: [{ status: "New" }, { status: { $exists: false } }] }),
    GeneralRenovation.countDocuments(formFilter),
    Lead.countDocuments({
      source: "Other",
      customSource: { $in: CALCULATORS.map((c) => c.customSource) },
      isActive: true,
      isArchived: false,
      stage: "New Enquiry",
    }),
  ]);
  return contact + bathroom + kitchen + general + calc;
}

const s = (v) => (v === undefined || v === null ? "" : String(v));

/** Latest enquiries from every source, newest first. */
export async function loadInbox({ limit = 60 } = {}) {
  await connectMongo();
  const [contacts, bathrooms, kitchens, generals, calcLeads] = await Promise.all([
    Contact.find({}).sort({ createdAt: -1 }).limit(limit).lean(),
    BathroomRenovation.find({}).sort({ createdAt: -1 }).limit(limit).lean(),
    KitchenRenovation.find({}).sort({ createdAt: -1 }).limit(limit).lean(),
    GeneralRenovation.find({}).sort({ createdAt: -1 }).limit(limit).lean(),
    Lead.find({
      source: "Other",
      customSource: { $in: CALCULATORS.map((c) => c.customSource) },
      isActive: true,
      isArchived: false,
    })
      .select("name email phone stage value budget customSource createdAt updatedAt calculatorData address postcode")
      .sort({ updatedAt: -1 })
      .limit(limit)
      .lean(),
  ]);

  const items = [];
  for (const c of contacts)
    items.push({
      id: s(c._id),
      source: "contact",
      name: `${s(c.firstName)} ${s(c.lastName)}`.trim() || s(c.email),
      email: s(c.email),
      phone: s(c.phone),
      summary: s(c.message || c.topic || c.qualification?.service).slice(0, 180),
      budget: s(c.qualification?.budget || c.budget),
      status: s(c.status || "new"),
      isNew: isNewStatus(c.status),
      createdAt: c.createdAt,
    });
  for (const b of bathrooms)
    items.push({
      id: s(b._id),
      source: "bathroom",
      name: s(b.name) || s(b.email),
      email: s(b.email),
      phone: s(b.phone),
      summary: [b.bathroomSize, b.layout, b.additionalInfo].filter(Boolean).join(" · ").slice(0, 180),
      budget: s(b.budget),
      status: s(b.status || "new"),
      isNew: isNewStatus(b.status),
      createdAt: b.createdAt,
    });
  for (const k of kitchens)
    items.push({
      id: s(k._id),
      source: "kitchen",
      name: s(k.name) || s(k.email),
      email: s(k.email),
      phone: s(k.phone),
      summary: [k.propertyType, k.kitchenSize, k.address, k.notes || k.additionalRequests].filter(Boolean).join(" · ").slice(0, 180),
      budget: "",
      status: s(k.status || "New"),
      isNew: isNewStatus(k.status),
      createdAt: k.createdAt,
    });
  for (const g of generals)
    items.push({
      id: s(g._id),
      source: "general",
      name: s(g.name) || s(g.email),
      email: s(g.email),
      phone: s(g.phone),
      summary: [g.propertyType, g.numberOfRooms && `${g.numberOfRooms} rooms`, g.address, g.additionalRequests].filter(Boolean).join(" · ").slice(0, 180),
      budget: "",
      status: s(g.status || "new"),
      isNew: isNewStatus(g.status),
      createdAt: g.createdAt,
    });
  for (const l of calcLeads) {
    const calc = CALCULATORS.find((c) => c.customSource === l.customSource);
    const estimate = l.calculatorData?.latestSubmission?.estimate || {};
    const low = estimate.low ?? estimate.min ?? estimate.totalLow;
    const high = estimate.high ?? estimate.max ?? estimate.totalHigh;
    items.push({
      id: s(l._id),
      source: calc?.key || "renovation-calc",
      leadId: s(l._id),
      name: s(l.name) || s(l.email),
      email: s(l.email),
      phone: s(l.phone),
      summary:
        low && high
          ? `Estimate £${Math.round(low).toLocaleString("en-GB")} – £${Math.round(high).toLocaleString("en-GB")}`
          : "Calculator estimate",
      budget: s(l.budget),
      value: l.value || 0,
      status: s(l.stage),
      isNew: l.stage === "New Enquiry",
      createdAt: l.updatedAt || l.createdAt,
    });
  }

  items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return items;
}
