"use client";

import { GripVertical, Plus, Trash2, Wand2 } from "lucide-react";
import { formatCurrency } from "@/libs/documentFormat";
import { STANDARD_STAGES, stageAmounts, uid } from "./quoteModel";
import { Card, cx, inputClass } from "./ui";

/**
 * Payment stages (percent of the total inc. VAT). Shown to the client on the
 * quote and turned into the project's payment schedule once accepted.
 */
export default function PaymentStages({ quote, set, total, readOnly }) {
  const stages = quote.paymentTerms?.milestones || [];
  const amounts = stageAmounts(total, stages);
  const sum =
    Math.round(
      stages.reduce((s, m) => s + (Number(m.percentage) || 0), 0) * 100,
    ) / 100;
  const write = (next) => set(["paymentTerms", "milestones"], next);
  const update = (index, patch) =>
    write(stages.map((m, i) => (i === index ? { ...m, ...patch } : m)));

  return (
    <Card
      title="Payment stages"
      action={
        !readOnly && (
          <button
            type="button"
            onClick={() =>
              write(STANDARD_STAGES.map((m) => ({ ...m, _key: uid() })))
            }
            className="inline-flex items-center gap-1 text-[12px] text-[#7A807B] hover:text-[#202925]"
            title="Replace with the standard plan"
          >
            <Wand2 className="h-3.5 w-3.5" /> Standard plan
          </button>
        )
      }
      bodyClassName="p-0"
    >
      {stages.length === 0 ? (
        <div className="px-4 py-4 text-[12.5px] text-[#7A807B]">
          No stages yet. Stages show the client when each payment falls due and
          become the project&apos;s payment plan once the quote is accepted.
          {!readOnly && (
            <button
              type="button"
              onClick={() =>
                write(STANDARD_STAGES.map((m) => ({ ...m, _key: uid() })))
              }
              className="mt-2 block font-medium text-[#4D5B4B] hover:underline"
            >
              Use the standard 5-stage plan
            </button>
          )}
        </div>
      ) : (
        <ol className="divide-y divide-[#F1EDE6]">
          {stages.map((stage, index) => (
            <li
              key={stage._key || index}
              className="group flex items-center gap-2 px-3 py-2"
            >
              <GripVertical
                className="h-3.5 w-3.5 shrink-0 text-[#D8D2C6]"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                {readOnly ? (
                  <p className="truncate text-[13px]">{stage.description}</p>
                ) : (
                  <input
                    value={stage.description}
                    onChange={(e) =>
                      update(index, { description: e.target.value })
                    }
                    aria-label={`Stage ${index + 1} name`}
                    className="w-full !rounded-none border-0 bg-transparent p-0 text-[13px] outline-none focus:ring-0"
                  />
                )}
                {readOnly ? (
                  stage.trigger && (
                    <p className="truncate text-[11.5px] text-[#8B918C]">
                      {stage.trigger}
                    </p>
                  )
                ) : (
                  <input
                    value={stage.trigger || ""}
                    onChange={(e) => update(index, { trigger: e.target.value })}
                    placeholder="When it's due"
                    aria-label={`Stage ${index + 1} trigger`}
                    className="w-full !rounded-none border-0 bg-transparent p-0 text-[11.5px] text-[#7A807B] outline-none placeholder:text-[#C2BCB0] focus:ring-0"
                  />
                )}
              </div>
              {readOnly ? (
                <span className="w-10 text-right text-[12.5px] tabular-nums text-[#7A807B]">
                  {stage.percentage}%
                </span>
              ) : (
                <div className="relative w-14">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={stage.percentage}
                    onChange={(e) =>
                      update(index, {
                        percentage: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    aria-label={`Stage ${index + 1} percent`}
                    className={cx(
                      inputClass,
                      "h-7 py-0 pr-5 text-right text-[12.5px] tabular-nums",
                    )}
                  />
                  <span className="pointer-events-none absolute right-1.5 top-1.5 text-[11px] text-[#A9A79F]">
                    %
                  </span>
                </div>
              )}
              <span className="w-[76px] shrink-0 text-right text-[12.5px] font-medium tabular-nums">
                {formatCurrency(amounts[index])}
              </span>
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => write(stages.filter((_, i) => i !== index))}
                  className="text-[#C2BCB0] opacity-0 hover:text-[#B42318] focus:opacity-100 group-hover:opacity-100"
                  aria-label={`Remove stage ${index + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </li>
          ))}
        </ol>
      )}
      {stages.length > 0 && (
        <div className="flex items-center justify-between border-t border-[#EFEBE3] px-4 py-2.5 text-[12.5px]">
          {!readOnly ? (
            <button
              type="button"
              onClick={() =>
                write([
                  ...stages,
                  {
                    description: `Stage ${stages.length + 1}`,
                    percentage: Math.max(0, 100 - sum),
                    trigger: "",
                    _key: uid(),
                  },
                ])
              }
              className="inline-flex items-center gap-1 text-[#4D5B4B] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" /> Add stage
            </button>
          ) : (
            <span />
          )}
          <span
            className={cx(
              "tabular-nums",
              sum === 100 ? "text-[#2F6B3F]" : "font-medium text-[#B42318]",
            )}
          >
            {sum === 100 ? "Adds up to 100%" : `${sum}% — must total 100%`}
          </span>
        </div>
      )}
    </Card>
  );
}
