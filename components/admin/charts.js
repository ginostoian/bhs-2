import { compactCurrency, formatMoney } from "./ui";

// Server-rendered charts for the admin. One measure per chart, one axis,
// recessive grid, native <title> tooltips on every mark, and an sr-only
// table so the data is never chart-only.

const OLIVE = "#4D5B4B";

/**
 * Monthly bars: actual months solid, forecast months hatched + outlined
 * (texture, not a second hue, separates actual from expected).
 * data: [{ label, value, forecast?: boolean, detail?: string }]
 */
export function CashFlowChart({ data, height = 180, title = "Cash flow" }) {
  const width = 640;
  const pad = { top: 16, right: 8, bottom: 26, left: 44 };
  const max = Math.max(1, ...data.map((d) => d.value));
  const nice = niceMax(max);
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const slot = innerW / data.length;
  const barW = Math.min(36, slot - 2 * 6);
  const ticks = [0, nice / 2, nice];
  const firstForecast = data.findIndex((d) => d.forecast);

  return (
    <figure className="m-0">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${title}: ${data.map((d) => `${d.label} ${formatMoney(d.value)}${d.forecast ? " expected" : ""}`).join(", ")}`}
      >
        <defs>
          <pattern id="cash-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#F4F1EA" />
            <line x1="0" y1="0" x2="0" y2="6" stroke={OLIVE} strokeWidth="2" strokeOpacity="0.55" />
          </pattern>
        </defs>
        {ticks.map((t) => {
          const y = pad.top + innerH - (t / nice) * innerH;
          return (
            <g key={t}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#EFEBE3" strokeWidth="1" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#8B918C">
                {compactCurrency(t)}
              </text>
            </g>
          );
        })}
        {firstForecast > 0 && (
          <g>
            <line
              x1={pad.left + slot * firstForecast}
              x2={pad.left + slot * firstForecast}
              y1={pad.top - 6}
              y2={pad.top + innerH}
              stroke="#C9C2B5"
              strokeDasharray="3 3"
            />
            <text x={pad.left + slot * firstForecast + 4} y={pad.top - 2} fontSize="10.5" fill="#7A807B">
              Today
            </text>
          </g>
        )}
        {data.map((d, i) => {
          const h = Math.max(d.value > 0 ? 2 : 0, (d.value / nice) * innerH);
          const x = pad.left + slot * i + (slot - barW) / 2;
          const y = pad.top + innerH - h;
          const r = Math.min(4, h / 2);
          return (
            <g key={d.label + i}>
              <title>{`${d.label}: ${formatMoney(d.value)} ${d.forecast ? "expected" : "collected"}${d.detail ? ` · ${d.detail}` : ""}`}</title>
              {/* hit target larger than the mark */}
              <rect x={pad.left + slot * i} y={pad.top} width={slot} height={innerH} fill="transparent" />
              {h > 0 && (
                <path
                  d={roundedTop(x, y, barW, h, r)}
                  fill={d.forecast ? "url(#cash-hatch)" : OLIVE}
                  stroke={d.forecast ? OLIVE : "none"}
                  strokeWidth={d.forecast ? 1.25 : 0}
                />
              )}
              <text x={pad.left + slot * i + slot / 2} y={height - 8} textAnchor="middle" fontSize="11" fill={d.forecast ? "#7A807B" : "#4A524D"}>
                {d.label}
              </text>
            </g>
          );
        })}
        <line x1={pad.left} x2={width - pad.right} y1={pad.top + innerH} y2={pad.top + innerH} stroke="#D8D2C6" />
      </svg>
      <figcaption className="mt-2 flex items-center gap-4 text-[12px] text-[#5E6661]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-[#4D5B4B]" /> Collected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-[3px] border border-[#4D5B4B]"
            style={{ background: "repeating-linear-gradient(45deg,#F4F1EA 0 2px,#4D5B4B88 2px 3px)" }}
          />
          Expected (payment plan)
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.label}</td>
              <td>{formatMoney(d.value)}</td>
              <td>{d.forecast ? "Expected" : "Collected"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Horizontal magnitude bars with values as text. rows: [{ label, value, count, href? }] */
export function StageBars({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label} title={`${r.label}: ${r.count} leads · ${formatMoney(r.value)}`}>
          <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
            <span className="truncate text-[#202925]">{r.label}</span>
            <span className="shrink-0 tabular-nums text-[#5E6661]">
              <span className="font-medium text-[#202925]">{compactCurrency(r.value)}</span>
              <span className="ml-1.5 text-[#8B918C]">{r.count}</span>
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#F1EDE6]">
            <div
              className="h-full rounded-full bg-[#4D5B4B]"
              style={{ width: `${r.value > 0 ? Math.max(2, (r.value / max) * 100) : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function niceMax(v) {
  const mag = 10 ** Math.floor(Math.log10(v));
  const n = v / mag;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * mag;
}

function roundedTop(x, y, w, h, r) {
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}
