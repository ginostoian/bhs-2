"use client";

import { formatCurrency } from "@/libs/documentFormat";
import { calculateQuoteTotals } from "@/libs/quoteTerms";
import { lineTotal } from "./quoteModel";
import { Card, cx, inputClass } from "./ui";

const Row = ({ label, value, strong, muted }) => (
  <div className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
    <span className={muted ? "text-[#7A807B]" : "text-[#4A524D]"}>{label}</span>
    <span className={cx("tabular-nums", strong && "font-semibold")}>
      {value}
    </span>
  </div>
);

/** Margin vs target with a meter and a one-click reprice. */
function MarginTarget({ margin, target, onTarget, uncosted, onReprice }) {
  const below = margin !== null && margin < target;
  const pct =
    margin === null ? 0 : Math.max(0, Math.min(100, (margin / 50) * 100));
  return (
    <div className="mt-2 rounded-lg bg-[#FAF8F4] p-3 shadow-[inset_0_0_0_1px_#EFEBE3]">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-[#4A524D]">Margin</span>
        <span
          className={cx(
            "text-[18px] font-semibold tabular-nums tracking-[-0.02em]",
            margin === null
              ? "text-[#A3A8A4]"
              : below
                ? margin < target - 10
                  ? "text-[#B42318]"
                  : "text-[#8A5A00]"
                : "text-[#2F6B3F]",
          )}
        >
          {margin === null ? "—" : `${margin.toFixed(1)}%`}
        </span>
      </div>
      <div className="relative mt-2 h-1.5 rounded-full bg-[#EFEBE3]">
        <div
          className={cx(
            "h-full rounded-full",
            below ? "bg-[#C68A1B]" : "bg-[#2F6B3F]",
          )}
          style={{ width: `${pct}%` }}
        />
        <span
          className="absolute -top-1 h-3.5 w-[2px] rounded-full bg-[#202925]"
          style={{ left: `calc(${Math.min(100, (target / 50) * 100)}% - 1px)` }}
          title={`Target ${target}%`}
        />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[12.5px]">
        <label className="flex items-center gap-1.5 text-[#7A807B]">
          Target
          <input
            type="number"
            min={0}
            max={90}
            value={target}
            onChange={(e) =>
              onTarget(Math.max(0, Math.min(90, Number(e.target.value) || 0)))
            }
            className={cx(
              inputClass,
              "h-7 w-14 py-0 text-right text-[12.5px] tabular-nums",
            )}
            aria-label="Target margin percent"
          />
          %
        </label>
        {below && (
          <button
            type="button"
            onClick={onReprice}
            className="font-medium text-[#4D5B4B] hover:underline"
            title="Set each costed row's price to cost ÷ (1 − target)"
          >
            Price to target
          </button>
        )}
      </div>
      {below && (
        <p className="mt-2 text-[12px] text-[#8A5A00]">
          {(target - margin).toFixed(1)} pts under target. Check for missed
          scope or underpriced lines before sending.
        </p>
      )}
      {uncosted > 0 && (
        <p className="mt-1.5 text-[12px] text-[#7A807B]">
          {uncosted} row{uncosted === 1 ? " has" : "s have"} no cost, so the
          margin only covers costed rows.
        </p>
      )}
    </div>
  );
}

export default function SummaryPanel({
  quote,
  set,
  edit,
  showCosts,
  onToggleCosts,
}) {
  // Totals are computed from live line totals (quantity × rate)
  const totals = calculateQuoteTotals({
    ...quote,
    services: quote.services.map((service) => ({
      ...service,
      items: (service.items || []).map((item) => ({
        ...item,
        total: lineTotal(item),
      })),
    })),
  });
  const pricing = quote.pricing;
  const depositMode =
    Number(pricing.depositPercentage) > 0 ? "percent" : "amount";
  const sectionCount = quote.services.filter(
    (s) => s.type !== "heading",
  ).length;

  const setPricing = (key, value) => set(["pricing", key], value);

  return (
    <Card title="Summary" bodyClassName="p-4 pt-2">
      <Row
        label={`${totals.lines} line${totals.lines === 1 ? "" : "s"} · ${sectionCount} section${sectionCount === 1 ? "" : "s"}`}
        value=""
        muted
      />
      <Row label="Subtotal" value={formatCurrency(totals.subtotal)} />
      <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
        <label htmlFor="vat-rate" className="text-[#4A524D]">
          VAT
        </label>
        <div className="flex items-center gap-2">
          <select
            id="vat-rate"
            value={pricing.vatRate ?? 20}
            onChange={(e) => setPricing("vatRate", Number(e.target.value))}
            className={cx(inputClass, "h-8 w-[76px] py-0 text-xs")}
          >
            <option value={20}>20%</option>
            <option value={5}>5%</option>
            <option value={0}>0%</option>
          </select>
          <span className="tabular-nums">{formatCurrency(totals.vat)}</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-lg bg-[#202925] px-3 py-2.5 text-white">
        <span className="text-sm font-semibold">Total inc. VAT</span>
        <span className="text-lg font-bold tabular-nums">
          {formatCurrency(totals.total)}
        </span>
      </div>

      {/* Deposit */}
      <div className="mt-4 border-t border-[#EDE9E0] pt-3">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium">Deposit to book</span>
          <input
            type="checkbox"
            checked={!!pricing.depositRequired}
            onChange={(e) => setPricing("depositRequired", e.target.checked)}
            className="h-4 w-4 accent-[#4D5B4B]"
          />
        </label>
        {pricing.depositRequired && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex shrink-0 overflow-hidden border border-[#D8D2C6] text-xs">
              {[
                ["amount", "£"],
                ["percent", "%"],
              ].map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    if (mode === depositMode) return;
                    if (mode === "percent") {
                      setPricing("depositPercentage", 10);
                    } else {
                      setPricing("depositPercentage", 0);
                      setPricing("depositAmount", totals.deposit);
                    }
                  }}
                  className={cx(
                    "h-8 w-8",
                    mode === depositMode
                      ? "bg-[#4D5B4B] text-white"
                      : "bg-white text-[#4A524D] hover:bg-[#F4F1EA]",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={0}
              step={depositMode === "percent" ? 1 : 50}
              value={
                depositMode === "percent"
                  ? pricing.depositPercentage
                  : (pricing.depositAmount ?? 0)
              }
              onChange={(e) =>
                setPricing(
                  depositMode === "percent"
                    ? "depositPercentage"
                    : "depositAmount",
                  Math.max(0, Number(e.target.value) || 0),
                )
              }
              aria-label={
                depositMode === "percent"
                  ? "Deposit percentage"
                  : "Deposit amount"
              }
              className={cx(
                inputClass,
                "h-8 w-20 min-w-0 flex-1 py-0 text-right tabular-nums",
              )}
            />
            <span className="w-24 shrink-0 text-right text-sm font-semibold tabular-nums text-[#A65B43]">
              {formatCurrency(totals.deposit)}
            </span>
          </div>
        )}
      </div>

      {/* Internal economics */}
      <div className="mt-4 border-t border-[#EDE9E0] pt-3">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium">
            Costs & margin{" "}
            <span className="text-xs font-normal text-[#A65B43]">internal</span>
          </span>
          <input
            type="checkbox"
            checked={showCosts}
            onChange={onToggleCosts}
            className="h-4 w-4 accent-[#4D5B4B]"
          />
        </label>
        {showCosts && (
          <div className="mt-1">
            {totals.costedLines === 0 ? (
              <p className="py-1.5 text-xs text-[#7A807B]">
                Add a cost price to rows (the Cost column) to see margin.
              </p>
            ) : (
              <>
                <Row
                  label={`Cost (${totals.costedLines}/${totals.lines} rows)`}
                  value={formatCurrency(totals.cost)}
                />
                <Row
                  label="Gross profit"
                  value={formatCurrency(totals.profit)}
                  strong
                />
                <MarginTarget
                  margin={totals.margin}
                  target={Number(pricing.targetMargin ?? 25)}
                  onTarget={(v) => setPricing("targetMargin", v)}
                  uncosted={totals.lines - totals.costedLines}
                  onReprice={() =>
                    edit({
                      type: "repriceToMargin",
                      margin: Number(pricing.targetMargin ?? 25),
                    })
                  }
                />
              </>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
