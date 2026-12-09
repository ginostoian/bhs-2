import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";

// Client portal page kit, in the same finish as the admin kit
// (components/admin/ui.js): calm headers, ring cards, ink primary buttons.
export {
  Panel as ClientPanel,
  Stat as ClientStat,
} from "@/components/admin/ui";

const card =
  "rounded-[10px] bg-white shadow-[0_0_0_1px_#E4DED3,0_1px_2px_rgba(32,41,37,0.04)]";

export function ClientPageHeader({
  title,
  description,
  action,
  meta,
  eyebrow,
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-1 text-[12px] font-medium text-[#A65B43]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.025em] text-[#202925] sm:text-[24px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-[#5E6661]">
            {description}
          </p>
        ) : null}
      </div>
      {action || meta ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {meta ? (
            <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[12.5px] shadow-[0_0_0_1px_#E4DED3]">
              <span className="text-[#7A807B]">{meta.label}</span>
              <span className="font-medium text-[#202925]">{meta.value}</span>
            </span>
          ) : null}
          {action}
        </div>
      ) : null}
    </header>
  );
}

export function ClientPrimaryLink({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-[#202925] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#303B33] hover:text-white ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}

export function ClientSecondaryLink({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-white px-3.5 text-[13px] font-medium text-[#202925] shadow-[0_0_0_1px_#E4DED3] transition-colors hover:bg-[#FAF8F4] hover:text-[#202925] ${className}`}
    >
      {children}
    </Link>
  );
}

export function ClientEmptyState({
  title,
  description,
  action,
  icon: Icon = Inbox,
}) {
  return (
    <div className={`${card} px-6 py-12 text-center sm:px-10`}>
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F1EA] text-[#4D5B4B]">
        <Icon
          aria-hidden="true"
          className="h-[18px] w-[18px]"
          strokeWidth={1.75}
        />
      </div>
      <h2 className="mt-4 text-[15px] font-semibold text-[#202925]">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-[13.5px] leading-relaxed text-[#5E6661]">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ClientSectionHeading({
  title,
  actionHref,
  actionLabel = "View all",
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-4">
      <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-[#202925]">
        {title}
      </h2>
      {actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#4D5B4B] hover:text-[#202925]"
        >
          {actionLabel}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      ) : null}
    </div>
  );
}
