"use client";

import { AlertTriangle, CalendarClock, CheckCircle2, Coins, PiggyBank, Wallet } from "lucide-react";
import { cx, formatMoney, formatShortDate } from "@/components/admin/ui";

const DAY = 86400000;

function Meter({ value, marker, tone = "olive" }) {
  const fill = { olive: "bg-[#4D5B4B]", warn: "bg-[#C68A1B]", bad: "bg-[#B42318]", good: "bg-[#2F6B3F]" }[tone];
  return (
    <div className="relative mt-2.5 h-1.5 w-full rounded-full bg-[#EFEBE3]">
      <div className={cx("h-full rounded-full", fill)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      {marker !== undefined && (
        <span
          className="absolute -top-1 h-3.5 w-[2px] rounded-full bg-[#202925]"
          style={{ left: `calc(${Math.max(0, Math.min(100, marker))}% - 1px)` }}
          title="Time elapsed"
        />
      )}
    </div>
  );
}

function Tile({ icon: Icon, label, value, sub, children, onClick, tone }) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cx(
        "min-w-0 rounded-[10px] bg-white px-4 py-3.5 text-left shadow-[0_0_0_1px_#E4DED3]",
        onClick && "transition-shadow hover:shadow-[0_0_0_1px_#C9C2B5,0_4px_12px_rgba(32,41,37,0.06)]",
      )}
    >
      <p className="flex items-center gap-1.5 text-[12.5px] text-[#5E6661]">
        <Icon className={cx("h-3.5 w-3.5", tone === "bad" ? "text-[#B42318]" : tone === "warn" ? "text-[#A87213]" : "text-[#7A807B]")} strokeWidth={1.9} />
        {label}
      </p>
      <p className="mt-1.5 truncate text-[20px] font-semibold tabular-nums leading-tight tracking-[-0.02em] text-[#202925]">{value}</p>
      {sub && <p className="mt-0.5 truncate text-[12px] text-[#7A807B]">{sub}</p>}
      {children}
    </Comp>
  );
}

/**
 * The project at a glance: programme, contract value with variations, money
 * in, costs and margin, and anything blocking. Each tile opens its tab.
 */
export default function ProjectHealth({
  project,
  tasks = [],
  payments = [],
  expenses = [],
  itemPurchases = [],
  changes = [],
  sourceQuote,
  onNavigate,
}) {
  const now = Date.now();

  // Programme: % of site tasks done vs % of planned time elapsed
  const done = tasks.filter((t) => t.status === "Done").length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : Math.round(project.progress || 0);
  const start = project.startDate ? new Date(project.startDate).getTime() : null;
  const finish = project.projectedFinishDate || project.completionDate;
  const end = finish ? new Date(finish).getTime() : null;
  const elapsed = start && end && end > start ? Math.round(((now - start) / (end - start)) * 100) : null;
  const daysLeft = end ? Math.ceil((end - now) / DAY) : null;
  const behind = elapsed !== null && project.status !== "Finished" && elapsed - progress > 10;
  const late = daysLeft !== null && daysLeft < 0 && project.status !== "Finished";

  // Contract value: agreed quote + accepted variations
  const accepted = changes.filter((c) => c.status === "Accepted");
  const pending = changes.filter((c) => c.status === "Review");
  const variationsTotal = accepted.reduce((s, c) => s + (Number(c.cost) || 0), 0);
  const pendingTotal = pending.reduce((s, c) => s + (Number(c.cost) || 0), 0);
  const quoteAgreed = sourceQuote && (sourceQuote.status === "won" || sourceQuote.clientResponse === "accepted");
  const base = quoteAgreed ? Number(sourceQuote.total) || 0 : 0;
  const scheduleTotal = payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const contract = base ? base + variationsTotal : scheduleTotal;

  // Money in
  const paid = payments.filter((p) => p.status === "Paid").reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const overdue = payments.filter((p) => p.status !== "Paid" && p.dueDate && new Date(p.dueDate).getTime() < now);
  const nextDue = payments
    .filter((p) => p.status !== "Paid" && p.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];
  const collectedPct = scheduleTotal ? Math.round((paid / scheduleTotal) * 100) : 0;

  // Costs and margin
  const costs =
    expenses.filter((e) => e.type === "Expense").reduce((s, e) => s + (Number(e.amount) || 0), 0) +
    itemPurchases.reduce((s, i) => s + (Number(i.paidPrice) || 0), 0);
  const remaining = project.remainingCostEstimate;
  const forecastCost = remaining != null ? costs + Number(remaining) : null;
  const margin = contract && forecastCost != null ? (contract - forecastCost) / contract : null;
  const spendPct = contract ? Math.round((costs / contract) * 100) : 0;

  const blocked = tasks.filter((t) => t.status === "Blocked").length;
  const issues = [
    late && `Past finish date by ${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? "" : "s"}`,
    behind && !late && `${elapsed - progress} pts behind programme`,
    blocked && `${blocked} blocked task${blocked === 1 ? "" : "s"}`,
    pending.length && `${pending.length} variation${pending.length === 1 ? "" : "s"} awaiting client`,
    overdue.length && `${overdue.length} overdue payment${overdue.length === 1 ? "" : "s"}`,
  ].filter(Boolean);

  return (
    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
      <Tile
        icon={CalendarClock}
        label="Programme"
        value={`${progress}% done`}
        sub={
          end
            ? daysLeft >= 0
              ? `${daysLeft} days to ${formatShortDate(finish)}`
              : `Due ${formatShortDate(finish)}`
            : "No finish date set"
        }
        tone={late ? "bad" : behind ? "warn" : undefined}
        onClick={() => onNavigate("gantt")}
      >
        <Meter value={progress} marker={elapsed ?? undefined} tone={late ? "bad" : behind ? "warn" : "olive"} />
      </Tile>

      <Tile
        icon={Coins}
        label="Contract value"
        value={contract ? formatMoney(contract) : "—"}
        sub={
          base
            ? `Quote ${formatMoney(base)} · variations ${variationsTotal >= 0 ? "+" : ""}${formatMoney(variationsTotal)}`
            : "From payment plan · link the agreed quote"
        }
        onClick={() => onNavigate(base ? "changes" : "handover")}
      >
        {pendingTotal !== 0 && (
          <p className="mt-1 text-[12px] text-[#A87213]">+{formatMoney(pendingTotal)} pending approval</p>
        )}
      </Tile>

      <Tile
        icon={Wallet}
        label="Collected"
        value={formatMoney(paid)}
        sub={
          nextDue
            ? `Next: ${formatMoney(nextDue.amount)} · ${formatShortDate(nextDue.dueDate)}`
            : scheduleTotal
              ? "Fully collected"
              : "No payment plan yet"
        }
        tone={overdue.length ? "bad" : undefined}
        onClick={() => onNavigate("payments")}
      >
        <Meter value={collectedPct} tone={overdue.length ? "bad" : "good"} />
      </Tile>

      <Tile
        icon={PiggyBank}
        label="Costs to date"
        value={formatMoney(costs)}
        sub={
          margin !== null
            ? `Forecast margin ${Math.round(margin * 100)}%`
            : "Add remaining cost for a margin forecast"
        }
        tone={margin !== null && margin < 0.15 ? "warn" : undefined}
        onClick={() => onNavigate("expenses")}
      >
        <Meter value={spendPct} tone={spendPct > 85 ? "warn" : "olive"} />
      </Tile>

      <Tile
        icon={issues.length ? AlertTriangle : CheckCircle2}
        label="Attention"
        value={issues.length ? `${issues.length} issue${issues.length === 1 ? "" : "s"}` : "On track"}
        tone={issues.length ? "warn" : undefined}
      >
        {issues.length ? (
          <ul className="mt-1 space-y-0.5 text-[12px] text-[#5E6661]">
            {issues.slice(0, 3).map((i) => (
              <li key={i} className="truncate">· {i}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-0.5 text-[12px] text-[#7A807B]">Nothing blocking</p>
        )}
      </Tile>
    </div>
  );
}
