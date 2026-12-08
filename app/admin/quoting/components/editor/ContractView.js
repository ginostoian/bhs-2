"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  FilePlus2,
  Lock,
  Plus,
  Send,
  Trash2,
  Undo2,
  Wallet,
} from "lucide-react";
import QuoteView from "@/components/documents/QuoteView";
import { formatCurrency } from "@/libs/documentFormat";
import PaymentStages from "./PaymentStages";
import { toPreview, uid } from "./quoteModel";
import {
  Button,
  Card,
  Field,
  Modal,
  TextArea,
  TextInput,
  cx,
  inputClass,
} from "./ui";

const VAR_STATUS = {
  draft: ["Draft", "bg-[#EDE9E0] text-[#4A524D]"],
  sent: ["Awaiting client", "bg-[#FFF4DB] text-[#8A5A00]"],
  approved: ["Approved", "bg-[#EEF5EF] text-[#2F6B3F]"],
  declined: ["Declined", "bg-[#FDF0EE] text-[#B42318]"],
  withdrawn: ["Withdrawn", "bg-[#EDE9E0] text-[#7A807B]"],
};

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

const blankLine = () => ({
  _key: uid(),
  name: "",
  description: "",
  quantity: 1,
  unit: "",
  unitPrice: 0,
  costPrice: "",
});

/** Create / edit a draft variation. */
function VariationModal({ initial, vatRate, onClose, onSave, busy }) {
  const [form, setForm] = useState(() => ({
    title: initial?.title || "",
    description: initial?.description || "",
    reason: initial?.reason || "",
    items: initial?.items?.length
      ? initial.items.map((i) => ({
          ...i,
          _key: i._id || uid(),
          costPrice: i.costPrice ?? "",
        }))
      : [blankLine()],
  }));
  const setItem = (k, patch) =>
    setForm((f) => ({
      ...f,
      items: f.items.map((i) => (i._key === k ? { ...i, ...patch } : i)),
    }));
  const net = round2(
    form.items.reduce(
      (s, i) => s + (Number(i.quantity) || 0) * (Number(i.unitPrice) || 0),
      0,
    ),
  );
  const cost = form.items.reduce(
    (s, i) =>
      s +
      (i.costPrice === ""
        ? 0
        : (Number(i.quantity) || 0) * (Number(i.costPrice) || 0)),
    0,
  );
  const costed = form.items.some((i) => i.costPrice !== "");
  const margin = costed && net ? ((net - cost) / net) * 100 : null;

  return (
    <Modal
      title={
        initial?._id ? `Edit variation V${initial.number}` : "New variation"
      }
      onClose={onClose}
      wide="xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={busy || !form.title.trim()}
            onClick={() => onSave(form)}
          >
            Save draft
          </Button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Title" className="sm:col-span-2">
          <TextInput
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Upgrade to engineered oak flooring"
          />
        </Field>
        <Field label="What's changing (client sees this)">
          <TextArea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </Field>
        <Field
          label="Why (client sees this)"
          hint="Client request, site discovery, design change…"
        >
          <TextArea
            rows={3}
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
          />
        </Field>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg shadow-[0_0_0_1px_#E4DED3]">
        <table className="w-full min-w-[640px] text-[13px]">
          <thead className="bg-[#FAF8F4] text-left text-[12px] text-[#7A807B]">
            <tr>
              <th className="px-3 py-2 font-medium">Item</th>
              <th className="w-16 px-2 py-2 text-right font-medium">Qty</th>
              <th className="w-16 px-2 py-2 font-medium">Unit</th>
              <th className="w-24 px-2 py-2 text-right font-medium">Rate</th>
              <th className="w-24 px-2 py-2 text-right font-medium">
                Cost <span className="text-[#A65B43]">int.</span>
              </th>
              <th className="w-24 px-3 py-2 text-right font-medium">Total</th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {form.items.map((i) => (
              <tr key={i._key} className="border-t border-[#F1EDE6]">
                <td className="px-2 py-1.5">
                  <input
                    className={cx(inputClass, "h-8 py-0")}
                    value={i.name}
                    onChange={(e) => setItem(i._key, { name: e.target.value })}
                    placeholder="Item"
                  />
                </td>
                <td className="px-1 py-1.5">
                  <input
                    type="number"
                    className={cx(inputClass, "h-8 py-0 text-right")}
                    value={i.quantity}
                    onChange={(e) =>
                      setItem(i._key, { quantity: e.target.value })
                    }
                  />
                </td>
                <td className="px-1 py-1.5">
                  <input
                    className={cx(inputClass, "h-8 py-0")}
                    value={i.unit}
                    onChange={(e) => setItem(i._key, { unit: e.target.value })}
                    placeholder="m²"
                  />
                </td>
                <td className="px-1 py-1.5">
                  <input
                    type="number"
                    className={cx(inputClass, "h-8 py-0 text-right")}
                    value={i.unitPrice}
                    onChange={(e) =>
                      setItem(i._key, { unitPrice: e.target.value })
                    }
                  />
                </td>
                <td className="px-1 py-1.5">
                  <input
                    type="number"
                    className={cx(inputClass, "h-8 py-0 text-right")}
                    value={i.costPrice}
                    onChange={(e) =>
                      setItem(i._key, { costPrice: e.target.value })
                    }
                    placeholder="—"
                  />
                </td>
                <td className="px-3 py-1.5 text-right tabular-nums">
                  {formatCurrency(
                    (Number(i.quantity) || 0) * (Number(i.unitPrice) || 0),
                  )}
                </td>
                <td className="pr-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        items: f.items.filter((x) => x._key !== i._key),
                      }))
                    }
                    className="text-[#C2BCB0] hover:text-[#B42318]"
                    aria-label="Remove line"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEBE3] px-3 py-2.5 text-[13px]">
          <button
            type="button"
            onClick={() =>
              setForm((f) => ({ ...f, items: [...f.items, blankLine()] }))
            }
            className="inline-flex items-center gap-1 text-[#4D5B4B] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" /> Add line
          </button>
          <div className="flex items-center gap-4 tabular-nums">
            {margin !== null && (
              <span
                className={margin < 20 ? "text-[#8A5A00]" : "text-[#2F6B3F]"}
              >
                Margin {margin.toFixed(1)}%
              </span>
            )}
            <span className="text-[#7A807B]">Net {formatCurrency(net)}</span>
            <span className="font-semibold">
              Inc. VAT {formatCurrency(net * (1 + vatRate / 100))}
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

/** Record a decision the client gave outside the link (email, phone, on site). */
function RecordDecisionModal({ variation, clientName, onClose, onSave, busy }) {
  const [approve, setApprove] = useState(true);
  const [name, setName] = useState(clientName || "");
  const [note, setNote] = useState("");
  return (
    <Modal
      title={`Record decision · V${variation.number}`}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={busy || name.trim().length < 2}
            onClick={() => onSave({ approve, name, note })}
          >
            Record {approve ? "approval" : "decline"}
          </Button>
        </>
      }
    >
      <div className="mb-3 flex rounded-md bg-[#F4F1EA] p-0.5 text-[13px]">
        {[
          [true, "Approved"],
          [false, "Declined"],
        ].map(([v, l]) => (
          <button
            key={l}
            type="button"
            onClick={() => setApprove(v)}
            className={cx(
              "h-8 flex-1 rounded-[5px]",
              approve === v
                ? "bg-white font-medium shadow-[0_0_0_1px_#E4DED3]"
                : "text-[#7A807B]",
            )}
          >
            {l}
          </button>
        ))}
      </div>
      <Field label="Client name">
        <TextInput value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label="How was it confirmed?" className="mt-3">
        <TextInput
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Email 12 Mar, signed on site"
        />
      </Field>
    </Modal>
  );
}

/**
 * Accepted quote: the locked contract with its acceptance record, contract
 * value, variations and payment stages.
 */
export default function ContractView({ quote, applyServer, totals }) {
  const [modal, setModal] = useState(null); // { type: "new" | "edit" | "record", variation }
  const [busy, setBusy] = useState(false);
  const vatRate = Number(quote.pricing?.vatRate ?? 20);
  const variations = useMemo(
    () => [...(quote.variations || [])].sort((a, b) => b.number - a.number),
    [quote.variations],
  );

  const approvedNet = variations
    .filter((v) => v.status === "approved")
    .reduce((s, v) => s + (Number(v.total) || 0), 0);
  const pendingNet = variations
    .filter((v) => v.status === "sent")
    .reduce((s, v) => s + (Number(v.total) || 0), 0);
  const baseNet = Number(quote.acceptance?.total ?? quote.total) || 0;
  const contractNet = baseNet + approvedNet;
  const gross = (n) => n * (1 + vatRate / 100);

  const call = async (url, method, body, success) => {
    setBusy(true);
    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Something went wrong");
      if (result.quote) applyServer(result.quote);
      if (success) toast.success(success);
      return result;
    } catch (error) {
      toast.error(error.message);
      return null;
    } finally {
      setBusy(false);
    }
  };

  const base = `/api/admin/quoting/${quote._id}/variations`;
  const saveVariation = async (form) => {
    const payload = {
      ...form,
      items: form.items.map(({ _key, ...i }) => ({
        ...i,
        costPrice: i.costPrice === "" ? null : i.costPrice,
      })),
    };
    const ok =
      modal.type === "edit"
        ? await call(
            `${base}/${modal.variation._id}`,
            "PUT",
            { action: "update", ...payload },
            "Variation saved",
          )
        : await call(base, "POST", payload, "Variation drafted");
    if (ok) setModal(null);
  };
  const linkFor = (v) =>
    typeof window !== "undefined" && v.publicToken
      ? `${window.location.origin}/quotes/variation/${v.publicToken}`
      : null;
  const copy = async (v) => {
    try {
      await navigator.clipboard.writeText(linkFor(v));
      toast.success("Approval link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  const acc = quote.acceptance || {};

  return (
    <div className="grid gap-4 px-4 py-5 sm:px-6 lg:px-8 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0 space-y-4">
        <div className="flex items-start gap-3 rounded-[10px] bg-[#EEF5EF] px-4 py-3 shadow-[inset_0_0_0_1px_#BED8C3]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6B3F]" />
          <div className="text-[13px] text-[#1F452A]">
            <p className="font-medium">
              Accepted by {acc.name || "the client"} on{" "}
              {fmtDate(acc.acceptedAt)}
              {acc.versionNumber ? ` · version ${acc.versionNumber}` : ""}
              {acc.method === "recorded-by-admin"
                ? " · recorded by the team"
                : " · online"}
            </p>
            <p className="mt-0.5 text-[#275734]">
              This quote is now the contract baseline and can&apos;t be edited.
              Any change to scope or price goes through a variation the client
              approves.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-[10px] shadow-[0_0_0_1px_#E4DED3]">
          <div className="bg-[#EDE9E0]">
            <QuoteView quote={toPreview(quote)} hideToolbar />
          </div>
        </div>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-[140px] xl:self-start">
        <Card title="Contract value" bodyClassName="p-4 pt-3">
          <dl className="space-y-1.5 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-[#7A807B]">Accepted quote</dt>
              <dd className="tabular-nums">{formatCurrency(baseNet)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#7A807B]">Approved variations</dt>
              <dd className="tabular-nums">
                {approvedNet >= 0 ? "+" : ""}
                {formatCurrency(approvedNet)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-[#EFEBE3] pt-1.5">
              <dt className="text-[#4A524D]">Contract (ex. VAT)</dt>
              <dd className="font-medium tabular-nums">
                {formatCurrency(contractNet)}
              </dd>
            </div>
          </dl>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-[#202925] px-3 py-2.5 text-white">
            <span className="text-[13px] font-medium">Contract inc. VAT</span>
            <span className="text-[17px] font-semibold tabular-nums">
              {formatCurrency(gross(contractNet))}
            </span>
          </div>
          {pendingNet !== 0 && (
            <p className="mt-2 text-[12px] text-[#8A5A00]">
              +{formatCurrency(gross(pendingNet))} inc. VAT awaiting client
              approval
            </p>
          )}
          {totals?.margin !== null && totals?.margin !== undefined && (
            <p className="mt-2 text-[12px] text-[#7A807B]">
              Quoted margin {totals.margin.toFixed(1)}% (internal)
            </p>
          )}
        </Card>

        <Card
          title="Variations"
          action={
            <Button
              size="sm"
              variant="primary"
              onClick={() => setModal({ type: "new" })}
            >
              <FilePlus2 className="h-3.5 w-3.5" /> New variation
            </Button>
          }
          bodyClassName="p-0"
        >
          {variations.length === 0 ? (
            <p className="px-4 py-5 text-[12.5px] text-[#7A807B]">
              No variations yet. Price any extra work or change here and send it
              for approval before doing it, so nothing is done for free.
            </p>
          ) : (
            <ul className="divide-y divide-[#F1EDE6]">
              {variations.map((v) => {
                const [label, tone] = VAR_STATUS[v.status] || VAR_STATUS.draft;
                return (
                  <li key={v._id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium">
                          <span className="mr-1.5 text-[#8B918C]">
                            V{v.number}
                          </span>
                          {v.title}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#7A807B]">
                          {v.items?.length || 0} line
                          {v.items?.length === 1 ? "" : "s"}
                          {v.sentAt ? ` · sent ${fmtDate(v.sentAt)}` : ""}
                          {v.decidedAt
                            ? ` · ${v.status} ${fmtDate(v.decidedAt)}${v.decidedName ? ` by ${v.decidedName}` : ""}`
                            : ""}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[13.5px] font-semibold tabular-nums">
                          {formatCurrency(gross(v.total))}
                        </p>
                        <span
                          className={cx(
                            "mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium",
                            tone,
                          )}
                        >
                          {label}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {v.status === "draft" && (
                        <>
                          <Button
                            size="sm"
                            onClick={() =>
                              setModal({ type: "edit", variation: v })
                            }
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="olive"
                            disabled={busy}
                            onClick={() =>
                              call(
                                `${base}/${v._id}`,
                                "PUT",
                                { action: "send" },
                                "Sent for approval. Copy the link to share it.",
                              )
                            }
                          >
                            <Send className="h-3.5 w-3.5" /> Send for approval
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={busy}
                            onClick={() =>
                              call(
                                `${base}/${v._id}`,
                                "DELETE",
                                null,
                                "Draft deleted",
                              )
                            }
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                      {v.status === "sent" && (
                        <>
                          <Button size="sm" onClick={() => copy(v)}>
                            <Copy className="h-3.5 w-3.5" /> Copy link
                          </Button>
                          <Button
                            size="sm"
                            onClick={() =>
                              window.open(linkFor(v), "_blank", "noopener")
                            }
                          >
                            <ExternalLink className="h-3.5 w-3.5" /> Open
                          </Button>
                          <Button
                            size="sm"
                            onClick={() =>
                              setModal({ type: "record", variation: v })
                            }
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Record
                            decision
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={busy}
                            onClick={() =>
                              call(
                                `${base}/${v._id}`,
                                "PUT",
                                { action: "withdraw" },
                                "Variation withdrawn",
                              )
                            }
                          >
                            <Undo2 className="h-3.5 w-3.5" /> Withdraw
                          </Button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <PaymentStages
          quote={quote}
          set={() => {}}
          total={gross(baseNet)}
          readOnly
        />
        {quote.project ? (
          <Card title="Project" bodyClassName="p-4 pt-3">
            <p className="text-[12.5px] text-[#7A807B]">
              Approved variations appear in the project&apos;s Variations tab
              and contract value.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={`/admin/projects/${quote.project}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E0DAD0] bg-white px-3 text-[13px] font-medium hover:bg-[#FAF8F4]"
              >
                Open project
              </Link>
              {(quote.paymentTerms?.milestones || []).length > 0 && (
                <Button
                  disabled={busy}
                  onClick={async () => {
                    const r = await call(
                      `/api/admin/quoting/${quote._id}/payment-plan`,
                      "POST",
                      null,
                    );
                    if (r)
                      toast.success(
                        `Created ${r.count} payment stages on the project`,
                      );
                  }}
                >
                  <Wallet className="h-4 w-4" /> Create payment plan
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <Card title="Project" bodyClassName="p-4 pt-3">
            <p className="text-[12.5px] text-[#7A807B]">
              Not linked to a project yet. Open the project&apos;s Handover tab and
              pick this quote as the agreed quote to sync variations and create
              the payment plan.
            </p>
          </Card>
        )}
      </aside>

      {(modal?.type === "new" || modal?.type === "edit") && (
        <VariationModal
          initial={modal.variation}
          vatRate={vatRate}
          busy={busy}
          onClose={() => setModal(null)}
          onSave={saveVariation}
        />
      )}
      {modal?.type === "record" && (
        <RecordDecisionModal
          variation={modal.variation}
          clientName={quote.client?.name}
          busy={busy}
          onClose={() => setModal(null)}
          onSave={async (d) => {
            if (
              await call(
                `${base}/${modal.variation._id}`,
                "PUT",
                { action: "record", ...d },
                "Decision recorded",
              )
            )
              setModal(null);
          }}
        />
      )}
    </div>
  );
}
