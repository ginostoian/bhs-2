"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import { calculateQuoteTotals } from "@/libs/quoteTerms";
import { formatCurrency } from "@/libs/documentFormat";

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Sticky accept bar on the client's quote page. Accepting records the name,
 * time and version, and locks the quote as the agreed contract.
 */
export default function AcceptQuotePanel({ quote, token, onAccepted }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(quote.client?.name || "");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const totals = calculateQuoteTotals(quote);
  const accepted = quote.acceptance?.acceptedAt;
  const openVariations = (quote.variations || []).filter((v) => v.status === "sent" && v.publicToken);
  const expired = quote.validUntil && new Date(quote.validUntil) < new Date(new Date().toDateString());
  const canAccept = !accepted && ["sent", "pending"].includes(quote.status) && !expired && String(token).startsWith("quote_");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/quotes/${token}/accept`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, agree }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      setOpen(false);
      onAccepted?.(result.acceptance);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!accepted && !canAccept && !openVariations.length) return null;

  return (
    <>
      <div className="h-24 print:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D8D2C6] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          {accepted ? (
            <p className="flex items-center gap-2 text-sm text-[#2F6B3F]">
              <CheckCircle2 className="h-5 w-5" />
              <span>
                Accepted by <strong>{quote.acceptance.name}</strong> on {fmt(accepted)}. Thank you — we&apos;ll be in touch to
                schedule your start date.
              </span>
            </p>
          ) : (
            <div>
              <p className="text-xs text-[#7A807B]">Total inc. VAT</p>
              <p className="text-xl font-semibold tabular-nums text-[#202925]">{formatCurrency(totals.total)}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {openVariations.map((v) => (
              <a
                key={v.number}
                href={`/quotes/variation/${v.publicToken}`}
                className="inline-flex h-10 items-center rounded-md border border-[#C68A1B] bg-[#FFF8E8] px-4 text-sm font-medium text-[#6B4600]"
              >
                Review variation V{v.number}
              </a>
            ))}
            {canAccept && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex h-10 items-center rounded-md bg-[#202925] px-5 text-sm font-semibold text-white hover:bg-[#303B33]"
              >
                Accept quote
              </button>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#202925]/45 sm:items-center sm:p-4"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <form
            onSubmit={submit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="accept-title"
            className="w-full max-w-md rounded-t-xl bg-white p-6 shadow-2xl sm:rounded-xl"
          >
            <h2 id="accept-title" className="text-lg font-semibold text-[#202925]">
              Accept your quote
            </h2>
            <p className="mt-1 text-sm text-[#4A524D]">
              {quote.title} · {formatCurrency(totals.total)} inc. VAT
              {quote.versionNumber > 1 ? ` · version ${quote.versionNumber}` : ""}
            </p>
            <label className="mt-5 block text-sm font-medium text-[#202925]">
              Your full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                autoFocus
                className="mt-1 block w-full rounded-md border border-[#D8D2C6] px-3 py-2 text-base"
              />
            </label>
            <label className="mt-4 flex items-start gap-2.5 text-sm text-[#4A524D]">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#202925]"
              />
              I accept this quote, its payment schedule and the terms shown on this page. Any later changes
              will be agreed with me as a priced variation.
            </label>
            {error && <p className="mt-3 rounded-md bg-[#FDF0EE] px-3 py-2 text-sm text-[#B42318]">{error}</p>}
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="h-10 rounded-md px-4 text-sm text-[#4A524D]">
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy || !agree || name.trim().length < 2}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#202925] px-5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                Accept quote
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
