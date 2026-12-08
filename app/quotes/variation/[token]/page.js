"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { formatCurrency } from "@/libs/documentFormat";

const fmt = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

/** Client page to approve or decline a priced variation on an accepted quote. */
export default function VariationApprovalPage({ params }) {
  const { token } = params;
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [declining, setDeclining] = useState(false);

  useEffect(() => {
    fetch(`/api/quotes/variations/${token}`)
      .then(async (r) => {
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || "This link isn't valid.");
        setData(j);
        setName(j.quote.clientName || "");
      })
      .catch((e) => setError(e.message));
  }, [token]);

  const decide = async (approve) => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch(`/api/quotes/variations/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approve, name, note }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      setData(j);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!data && !error)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#7A807B]" />
      </div>
    );
  if (!data)
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#202925]">Variation not found</h1>
        <p className="mt-2 text-[#4A524D]">{error}</p>
      </div>
    );

  const { quote, variation: v } = data;
  const vat = (n) => n * (1 + (v.vatRate ?? 20) / 100);
  const newContract = quote.contract.gross + (v.status === "sent" ? vat(v.total) : 0);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <p className="text-sm font-medium text-[#A65B43]">
        Variation V{v.number} · Quote #{quote.quoteNumber}
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#202925]">{v.title}</h1>
      <p className="mt-2 text-[#4A524D]">
        {quote.title}
        {quote.projectAddress ? ` · ${quote.projectAddress}` : ""}
      </p>

      {(v.description || v.reason) && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {v.description && (
            <div className="rounded-lg border border-[#D8D2C6] bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-[#7A807B]">What&apos;s changing</p>
              <p className="mt-1 whitespace-pre-line text-sm text-[#202925]">{v.description}</p>
            </div>
          )}
          {v.reason && (
            <div className="rounded-lg border border-[#D8D2C6] bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-[#7A807B]">Why</p>
              <p className="mt-1 whitespace-pre-line text-sm text-[#202925]">{v.reason}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-lg border border-[#D8D2C6] bg-white">
        <table className="w-full text-sm">
          <thead className="bg-[#FAF8F4] text-left text-xs text-[#7A807B]">
            <tr>
              <th className="px-4 py-2.5 font-medium">Item</th>
              <th className="px-3 py-2.5 text-right font-medium">Qty</th>
              <th className="px-3 py-2.5 text-right font-medium">Rate</th>
              <th className="px-4 py-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {v.items.map((i, idx) => (
              <tr key={idx} className="border-t border-[#EDE9E0] align-top">
                <td className="px-4 py-3">
                  <p className="font-medium text-[#202925]">{i.name}</p>
                  {i.description && <p className="mt-0.5 text-xs text-[#7A807B]">{i.description}</p>}
                </td>
                <td className="px-3 py-3 text-right tabular-nums">
                  {i.quantity} {i.unit}
                </td>
                <td className="px-3 py-3 text-right tabular-nums">{formatCurrency(i.unitPrice)}</td>
                <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(i.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="space-y-1 border-t border-[#D8D2C6] bg-[#FAF8F4] px-4 py-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[#4A524D]">Variation (ex. VAT)</span>
            <span className="tabular-nums">{formatCurrency(v.total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#4A524D]">VAT ({v.vatRate}%)</span>
            <span className="tabular-nums">{formatCurrency(vat(v.total) - v.total)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-[#202925]">
            <span>This variation</span>
            <span className="tabular-nums">{formatCurrency(vat(v.total))}</span>
          </div>
          <div className="flex justify-between pt-1 text-[#7A807B]">
            <span>{v.status === "sent" ? "New contract total if approved" : "Contract total"}</span>
            <span className="tabular-nums">{formatCurrency(newContract)}</span>
          </div>
        </div>
      </div>

      {v.status === "sent" ? (
        <div className="mt-6 rounded-lg border border-[#D8D2C6] bg-white p-5">
          <label className="block text-sm font-medium text-[#202925]">
            Your full name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border border-[#D8D2C6] px-3 py-2 text-base"
            />
          </label>
          {declining && (
            <label className="mt-3 block text-sm font-medium text-[#202925]">
              Anything we should know? (optional)
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="mt-1 block w-full rounded-md border border-[#D8D2C6] px-3 py-2 text-base"
              />
            </label>
          )}
          {error && <p className="mt-3 rounded-md bg-[#FDF0EE] px-3 py-2 text-sm text-[#B42318]">{error}</p>}
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            {declining ? (
              <>
                <button type="button" onClick={() => setDeclining(false)} className="h-11 px-4 text-sm text-[#4A524D]">
                  Back
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => decide(false)}
                  className="h-11 rounded-md border border-[#F1C9C2] px-5 text-sm font-medium text-[#B42318]"
                >
                  Decline variation
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => setDeclining(true)} className="h-11 rounded-md px-4 text-sm text-[#4A524D] hover:bg-[#F4F1EA]">
                  Decline
                </button>
                <button
                  type="button"
                  disabled={busy || name.trim().length < 2}
                  onClick={() => decide(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[#202925] px-6 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  Approve {formatCurrency(vat(v.total))}
                </button>
              </>
            )}
          </div>
          <p className="mt-3 text-xs text-[#7A807B]">
            Approving adds this amount to your contract. Nothing changes until you approve.
          </p>
        </div>
      ) : (
        <div
          className={`mt-6 flex items-center gap-3 rounded-lg p-5 text-sm ${
            v.status === "approved" ? "bg-[#EEF5EF] text-[#1F452A]" : "bg-[#FDF0EE] text-[#731B13]"
          }`}
        >
          {v.status === "approved" ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
          <span>
            {v.status === "approved" ? "Approved" : "Declined"}
            {v.decidedName ? ` by ${v.decidedName}` : ""} on {fmt(v.decidedAt)}.
          </span>
        </div>
      )}
    </main>
  );
}
