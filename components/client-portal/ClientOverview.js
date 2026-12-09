import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardPenLine,
  CreditCard,
  FileClock,
  FileText,
  GanttChartSquare,
  LifeBuoy,
  MapPin,
  ReceiptText,
  UserRound,
} from "lucide-react";
import {
  ClientEmptyState,
  ClientPanel,
  ClientPrimaryLink,
  ClientSecondaryLink,
  ClientStat,
} from "@/components/client-portal/ClientPage";

export function formatClientDate(value) {
  if (!value) return "Date not set";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatClientCurrency(value) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

const shortDate = (value) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(value));

function getGreeting() {
  const hour = new Date().toLocaleString("en-GB", {
    hour: "numeric",
    hour12: false,
    timeZone: "Europe/London",
  });
  const h = Number(hour);
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

const ACTION_ICONS = {
  payment: CreditCard,
  quote: FileClock,
  variation: ClipboardPenLine,
  change: ClipboardPenLine,
};

function Row({ icon: Icon, title, detail, href, trailing, urgent, external }) {
  const Comp = external ? "a" : Link;
  return (
    <Comp
      href={href}
      className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-[#FBFAF7]"
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
          urgent ? "bg-[#FDF0EE] text-[#B42318]" : "bg-[#F4F1EA] text-[#4D5B4B]"
        }`}
      >
        <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-medium text-[#202925]">
          {title}
        </span>
        <span
          className={`block truncate text-[12.5px] ${urgent ? "text-[#B42318]" : "text-[#7A807B]"}`}
        >
          {detail}
        </span>
      </span>
      {trailing ? (
        <span className="shrink-0 text-right text-[13.5px] font-medium tabular-nums text-[#202925]">
          {trailing}
        </span>
      ) : null}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#B8B0A2] transition-transform group-hover:translate-x-0.5 group-hover:text-[#4D5B4B]"
      />
    </Comp>
  );
}

function Empty({ children }) {
  return (
    <p className="px-5 py-8 text-center text-[13px] text-[#7A807B]">
      {children}
    </p>
  );
}

export default function ClientOverview({
  firstName,
  project,
  actions = [],
  actionsTotal = 0,
  money,
  timeline,
  recentDocuments = [],
  openTickets = [],
}) {
  if (!project) {
    return (
      <div>
        <h1 className="mb-6 text-[24px] font-semibold tracking-[-0.025em] text-[#202925]">
          {getGreeting()}, {firstName}
        </h1>
        <ClientEmptyState
          icon={Building2}
          title="No project linked yet"
          description="Once your renovation is set up, its progress, payments, documents and timeline will all appear here."
          action={
            <ClientPrimaryLink href="/dashboard/request-quote">
              Request a quote
            </ClientPrimaryLink>
          }
        />
      </div>
    );
  }

  const daysLeft = project.finishDate
    ? Math.ceil((new Date(project.finishDate) - Date.now()) / 86400000)
    : null;
  const paidPct = money.scheduleTotal
    ? Math.round((money.paid / money.scheduleTotal) * 100)
    : 0;
  const nextOverdue =
    money.nextPayment?.dueDate &&
    new Date(money.nextPayment.dueDate).getTime() < Date.now();

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="mb-1 text-[12px] font-medium text-[#A65B43]">
            {new Intl.DateTimeFormat("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date())}
          </p>
          <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[#202925]">
            {getGreeting()}, {firstName}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#5E6661]">
            {actionsTotal
              ? `${actionsTotal} thing${actionsTotal === 1 ? " needs" : "s need"} your attention on ${project.name}.`
              : `Everything is up to date on ${project.name}.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.timelineShared && (
            <ClientSecondaryLink href="/dashboard/project#timeline">
              <GanttChartSquare className="h-4 w-4" aria-hidden="true" />
              Timeline
            </ClientSecondaryLink>
          )}
          <ClientPrimaryLink href="/dashboard/project">
            Project details
          </ClientPrimaryLink>
        </div>
      </header>

      {/* Project hero */}
      <section className="overflow-hidden rounded-[12px] bg-[#202925] text-white shadow-[0_1px_2px_rgba(32,41,37,0.08)]">
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-medium">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#B6C9B1]"
                  aria-hidden="true"
                />
                {project.status || "Not started"}
              </span>
              {project.location && (
                <span className="inline-flex items-center gap-1 text-white/65">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.location}
                </span>
              )}
            </div>
            <h2 className="mt-3 truncate text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
              {project.name}
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[12.5px] sm:grid-cols-3">
              <div>
                <dt className="text-white/55">Started</dt>
                <dd className="mt-0.5 font-medium">
                  {project.startDate
                    ? formatClientDate(project.startDate)
                    : "To be confirmed"}
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Target finish</dt>
                <dd className="mt-0.5 font-medium">
                  {project.finishDate
                    ? formatClientDate(project.finishDate)
                    : "To be confirmed"}
                </dd>
              </div>
              {project.manager && (
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-white/55">{project.manager.position}</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-medium">
                    <UserRound
                      className="h-3.5 w-3.5 text-white/60"
                      aria-hidden="true"
                    />
                    {project.manager.name}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <div className="rounded-[10px] bg-white/[0.06] p-4 ring-1 ring-white/10">
            <div className="flex items-end justify-between gap-4">
              <span className="text-[12.5px] text-white/65">
                Overall progress
              </span>
              <span className="text-[30px] font-semibold tabular-nums leading-none tracking-[-0.03em]">
                {project.progress}%
              </span>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-white/15"
              role="progressbar"
              aria-label="Project progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={project.progress}
            >
              <div
                className="h-full rounded-full bg-[#B6C9B1]"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <p className="mt-2.5 text-[12.5px] text-white/65">
              {timeline
                ? `${timeline.done} of ${timeline.total} stages complete`
                : daysLeft !== null && daysLeft >= 0
                  ? `${daysLeft} day${daysLeft === 1 ? "" : "s"} to target finish`
                  : "We'll keep this up to date as work progresses"}
            </p>
          </div>
        </div>
      </section>

      {/* Money at a glance */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <ClientStat
          label="Contract value"
          tone="olive"
          value={
            money.contractGross !== null
              ? formatClientCurrency(money.contractGross)
              : "—"
          }
          hint={
            money.contractGross !== null
              ? money.variationsNet
                ? `Inc. VAT · includes ${formatClientCurrency(money.variationsNet)} of approved changes (ex. VAT)`
                : "Inc. VAT · your accepted quote"
              : "Shown once your quote is accepted"
          }
          href="/dashboard/quotes"
        />
        <ClientStat
          label="Paid so far"
          tone="good"
          value={formatClientCurrency(money.paid)}
          hint={
            money.scheduleTotal
              ? `${paidPct}% of ${formatClientCurrency(money.scheduleTotal)} payment plan`
              : "No payment plan yet"
          }
          href="/dashboard/payments"
        />
        <ClientStat
          label={nextOverdue ? "Payment overdue" : "Next payment"}
          tone={nextOverdue ? "bad" : "clay"}
          value={
            money.nextPayment
              ? formatClientCurrency(money.nextPayment.amount)
              : "—"
          }
          hint={
            money.nextPayment
              ? `${money.nextPayment.name}${money.nextPayment.dueDate ? ` · ${nextOverdue ? "was due" : "due"} ${formatClientDate(money.nextPayment.dueDate)}` : ""}`
              : money.scheduleTotal
                ? "All payments made"
                : "Nothing due"
          }
          href="/dashboard/payments"
        />
        <ClientStat
          label={
            timeline
              ? timeline.estimated
                ? "Estimated finish"
                : "Planned finish"
              : "Target finish"
          }
          tone="info"
          value={
            timeline?.finish
              ? formatClientDate(timeline.finish)
              : project.finishDate
                ? formatClientDate(project.finishDate)
                : "—"
          }
          hint={
            timeline
              ? "From your project timeline"
              : "Set by your project manager"
          }
          href={
            project.timelineShared
              ? "/dashboard/project#timeline"
              : "/dashboard/project"
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <ClientPanel
          title="Needs your attention"
          description={
            actionsTotal ? "Decisions and payments waiting on you" : undefined
          }
          padded={false}
        >
          {actions.length ? (
            <div className="divide-y divide-[#F4F1EA]">
              {actions.map((a) => (
                <Row
                  key={a.id}
                  icon={ACTION_ICONS[a.kind] || FileText}
                  title={a.title}
                  detail={a.detail}
                  href={a.href}
                  external={a.href.startsWith("/quotes/")}
                  urgent={a.urgent}
                  trailing={
                    a.amount !== undefined && a.amount !== null
                      ? `${formatClientCurrency(a.amount)}${a.amountNote ? ` ${a.amountNote}` : ""}`
                      : null
                  }
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center px-5 py-10 text-center">
              <CheckCircle2
                className="h-6 w-6 text-[#2F6B3F]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="mt-2 text-[14px] font-medium text-[#202925]">
                You&apos;re all caught up
              </p>
              <p className="mt-0.5 text-[13px] text-[#7A807B]">
                Quotes to review, changes and payments due will show here.
              </p>
            </div>
          )}
        </ClientPanel>

        {timeline ? (
          <ClientPanel
            title="On site"
            description="From your project timeline"
            padded={false}
            actions={
              <Link
                href="/dashboard/project#timeline"
                className="text-[12.5px] font-medium text-[#4D5B4B] hover:text-[#202925]"
              >
                Full timeline →
              </Link>
            }
          >
            <div className="px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#89918E]">
                Now
              </p>
              {timeline.now.length ? (
                <ul className="mt-2 space-y-1.5">
                  {timeline.now.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center gap-2 text-[13.5px] text-[#202925]"
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#4D5B4B]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{t.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] text-[#7A807B]">
                  No work on site today
                </p>
              )}
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#89918E]">
                Coming up
              </p>
              {timeline.next.length ? (
                <ul className="mt-2 space-y-1.5">
                  {timeline.next.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-baseline justify-between gap-3 text-[13.5px]"
                    >
                      <span className="truncate text-[#202925]">{t.name}</span>
                      <span className="shrink-0 tabular-nums text-[#7A807B]">
                        {shortDate(t.start)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] text-[#7A807B]">
                  Nothing else scheduled yet
                </p>
              )}
            </div>
          </ClientPanel>
        ) : (
          <ClientPanel
            title="Recent documents"
            padded={false}
            actions={
              <Link
                href="/dashboard/quotes"
                className="text-[12.5px] font-medium text-[#4D5B4B] hover:text-[#202925]"
              >
                View all →
              </Link>
            }
          >
            <DocumentRows documents={recentDocuments} />
          </ClientPanel>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {timeline && (
          <ClientPanel
            title="Recent documents"
            padded={false}
            actions={
              <Link
                href="/dashboard/quotes"
                className="text-[12.5px] font-medium text-[#4D5B4B] hover:text-[#202925]"
              >
                View all →
              </Link>
            }
          >
            <DocumentRows documents={recentDocuments} />
          </ClientPanel>
        )}
        <ClientPanel
          title="Support"
          padded={false}
          className={timeline ? "" : "lg:col-span-2"}
          actions={
            <Link
              href="/dashboard/tickets"
              className="text-[12.5px] font-medium text-[#4D5B4B] hover:text-[#202925]"
            >
              All requests →
            </Link>
          }
        >
          {openTickets.length ? (
            <div className="divide-y divide-[#F4F1EA]">
              {openTickets.map((t) => (
                <Row
                  key={t.id}
                  icon={LifeBuoy}
                  title={t.title}
                  detail={t.detail}
                  href={`/dashboard/tickets/${t.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[13.5px] font-medium text-[#202925]">
                  Questions about your project?
                </p>
                <p className="mt-0.5 text-[13px] text-[#7A807B]">
                  Raise a request and the team will reply here in your portal.
                </p>
              </div>
              <ClientSecondaryLink href="/dashboard/tickets/new">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                Contact support
              </ClientSecondaryLink>
            </div>
          )}
        </ClientPanel>
      </div>
    </div>
  );
}

function DocumentRows({ documents }) {
  if (!documents.length)
    return <Empty>Quotes and invoices shared with you will appear here.</Empty>;
  const icon = { quote: FileClock, invoice: ReceiptText, archive: FileText };
  return (
    <div className="divide-y divide-[#F4F1EA]">
      {documents.map((d) => (
        <Row
          key={`${d.kind}-${d.id}`}
          icon={icon[d.kind] || FileText}
          title={d.title}
          detail={d.detail}
          href={d.href}
        />
      ))}
    </div>
  );
}
