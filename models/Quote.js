import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema(
  {
    quoteNumber: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    projectType: {
      type: String,
      required: true,
      enum: [
        "bathroom-renovation",
        "kitchen-renovation",
        "electrical-rewiring",
        "boiler-installation",
        "full-home-renovation",
        "home-extension",
        "loft-conversion",
        "garden-work",
        "custom",
      ],
    },
    // Only the name is required so drafts can be saved early; the send
    // endpoint validates what a client-facing quote needs (libs/quoteService).
    client: {
      name: {
        type: String,
        required: true,
      },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      address: { type: String, default: "" },
      postcode: { type: String, default: "" },
    },
    projectAddress: {
      type: String,
      default: "",
    },
    projectDescription: {
      type: String,
      default: "",
    },
    startDate: {
      type: Date,
    },
    estimatedDuration: {
      type: String,
      default: "",
    },
    template: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "QuoteTemplate",
    },
    services: [
      {
        // Support for both categories and headings
        type: {
          type: String,
          enum: ["category", "heading"],
          default: "category",
        },
        categoryName: {
          type: String,
          required: function () {
            return this.type === "category";
          },
        },
        categoryTotal: {
          type: Number,
          required: function () {
            return this.type === "category";
          },
          default: 0,
        },
        // For headings
        headingText: {
          type: String,
          required: function () {
            return this.type === "heading";
          },
        },
        headingDescription: {
          type: String,
        },
        // Client-facing intro shown under a category's header
        description: {
          type: String,
        },
        // Order for drag and drop
        order: {
          type: Number,
          default: 0,
        },
        items: [
          {
            name: {
              type: String,
              required: true,
            },
            description: {
              type: String,
              default: "",
            },
            quantity: {
              type: Number,
              required: true,
            },
            unit: {
              type: String,
              default: "",
            },
            unitPrice: {
              type: Number,
              required: true,
            },
            total: {
              type: Number,
              required: true,
            },
            // Legacy fields - temporarily optional for migration
            customerUnitPrice: {
              type: Number,
              required: false,
            },
            customerTotal: {
              type: Number,
              required: false,
            },
            // Client-facing note shown under the item
            notes: {
              type: String,
            },
            // Internal only — never sent to the client (see sanitizePublicQuote)
            costPrice: {
              type: Number,
            },
            internalNote: {
              type: String,
            },
          },
        ],
      },
    ],
    total: {
      type: Number,
      required: true,
    },
    pricing: {
      depositRequired: {
        type: Boolean,
        default: false,
      },
      depositAmount: {
        type: Number,
        default: 0,
      },
      depositPercentage: {
        type: Number,
        default: 0,
      },
      vatRate: {
        type: Number,
        default: 20,
      },
      // Internal: the gross margin the quote should hit (percent of net price)
      targetMargin: {
        type: Number,
        default: 25,
      },
    },
    paymentTerms: {
      deposit: {
        type: Number,
        default: 0,
      },
      milestones: [
        {
          description: String,
          percentage: Number,
          trigger: String,
        },
      ],
    },
    termsAndConditions: {
      type: String,
      default: "",
    },
    warrantyInformation: {
      type: String,
      default: "",
    },
    leadTime: {
      type: String,
      required: true,
      default: "2 weeks notice required",
    },
    status: {
      type: String,
      required: true,
      enum: ["draft", "pending", "sent", "won", "lost", "expired"],
      default: "draft",
    },
    validUntil: {
      type: Date,
      required: true,
    },
    sentAt: {
      type: Date,
    },
    clientResponse: {
      type: String,
      enum: ["pending", "accepted", "rejected", "negotiating"],
      default: "pending",
    },
    version: {
      type: String,
      default: "1.0.0",
    },
    revisionHistory: [
      {
        version: String,
        changes: String,
        modifiedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        modifiedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    lastModifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shareableLink: {
      type: String,
    },
    internalNotes: {
      type: String,
    },
    specialInstructions: {
      type: String,
    },

    // User linking for dashboard integration (optional)
    linkedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },

    // Lead linking (if created from CRM lead)
    linkedLead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      index: true,
    },
    // Project linking for data separation
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      index: true,
    },

    // Public viewing token for shareable links
    publicToken: {
      type: String,
      unique: true,
      sparse: true, // Allow null values but ensure uniqueness when present
    },

    // ── Lifecycle: versions → acceptance (locks) → variations ───────────
    // Each send/resend snapshots what the client saw.
    versionNumber: { type: Number, default: 1 },
    versions: [
      {
        number: Number,
        sentAt: Date,
        sentBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        note: String,
        total: Number,
        vatRate: Number,
        title: String,
        services: mongoose.Schema.Types.Mixed,
        paymentTerms: mongoose.Schema.Types.Mixed,
      },
    ],
    // Proof of acceptance. Once set, the quote is the contract baseline and
    // can't be edited: later changes are variations.
    acceptance: {
      acceptedAt: Date,
      name: String,
      email: String,
      method: { type: String, enum: ["online", "recorded-by-admin"] },
      recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      note: String,
      ip: String,
      userAgent: String,
      versionNumber: Number,
      total: Number,
      totalIncVat: Number,
    },
    lockedAt: { type: Date },
    variations: [
      {
        number: Number,
        title: { type: String, trim: true },
        description: String,
        reason: String,
        items: [
          {
            name: String,
            description: String,
            quantity: { type: Number, default: 1 },
            unit: String,
            unitPrice: { type: Number, default: 0 },
            costPrice: Number,
            total: Number,
          },
        ],
        total: { type: Number, default: 0 },
        vatRate: { type: Number, default: 20 },
        status: {
          type: String,
          enum: ["draft", "sent", "approved", "declined", "withdrawn"],
          default: "draft",
        },
        publicToken: String,
        sentAt: Date,
        decidedAt: Date,
        decidedName: String,
        decisionNote: String,
        projectChange: { type: mongoose.Schema.Types.ObjectId, ref: "ProjectChange" },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],

    // Tracking fields
    viewCount: {
      type: Number,
      default: 0,
    },
    lastViewed: {
      type: Date,
    },
    firstViewed: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

// Virtual for formatted quote number
QuoteSchema.virtual("formattedQuoteNumber").get(function () {
  return `#${this.quoteNumber}`;
});

// Pre-save middleware to generate public token
QuoteSchema.pre("save", function (next) {
  // Generate public token if not exists and status is not draft
  if (!this.publicToken && this.status !== "draft") {
    this.publicToken = `quote_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  next();
});

// Virtual for deposit amount
QuoteSchema.virtual("depositAmount").get(function () {
  // Use new simplified pricing structure
  if (this.pricing && this.pricing.depositAmount > 0) {
    return this.pricing.depositAmount;
  }
  if (this.pricing && this.pricing.depositPercentage > 0) {
    return (this.total * this.pricing.depositPercentage) / 100;
  }

  return 0;
});

// Ensure virtuals are serialized
QuoteSchema.set("toJSON", { virtuals: true });
QuoteSchema.set("toObject", { virtuals: true });

export default mongoose.models.Quote || mongoose.model("Quote", QuoteSchema);
