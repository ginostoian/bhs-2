import Link from "next/link";
import { ArrowUpRight, Calculator, Coins, FileStack, Layers } from "lucide-react";
import connectMongo from "@/libs/mongoose";
import RateCard from "@/models/RateCard";
import TemplateService from "@/models/TemplateService";
import QuoteTemplate from "@/models/QuoteTemplate";
import CalculatorRates from "@/models/CalculatorRates";
import { PageHeader, Panel, StatGrid, Stat, formatShortDate } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pricing library | Admin" };

const CALCULATORS = [
  { type: "renovation", name: "Renovation calculator", href: "/admin/renovation-calculator-rates" },
  { type: "extension", name: "Extension calculator", href: "/admin/extension-calculator-rates" },
  { type: "loft", name: "Loft calculator", href: "/admin/loft-calculator-rates" },
  { type: "kitchen", name: "Kitchen calculator", href: "/admin/kitchen-calculator-rates" },
  { type: "bathroom", name: "Bathroom calculator", href: "/admin/bathroom-calculator-rates" },
];

export default async function PricingLibraryPage() {
  await connectMongo();
  const [rateCards, services, templates, calcRates, rateCats, serviceCats] = await Promise.all([
    RateCard.countDocuments({ isActive: { $ne: false } }),
    TemplateService.countDocuments({ isActive: { $ne: false } }),
    QuoteTemplate.countDocuments({ isActive: { $ne: false } }),
    CalculatorRates.find({}).select("calculatorType overrides updatedAt").lean(),
    RateCard.distinct("category"),
    TemplateService.distinct("category"),
  ]);
  const calcByType = Object.fromEntries(calcRates.map((c) => [c.calculatorType, c]));

  const blocks = [
    {
      icon: Coins,
      title: "Rate cards",
      href: "/admin/quoting/rates",
      count: rateCards,
      text: `Labour and material rates used when pricing quote lines. ${rateCats.filter(Boolean).length} categories.`,
    },
    {
      icon: Layers,
      title: "Services",
      href: "/admin/quoting/template-services",
      count: services,
      text: `Reusable priced services you can search and insert straight into the quote grid. ${serviceCats.filter(Boolean).length} categories.`,
    },
    {
      icon: FileStack,
      title: "Quote templates",
      href: "/admin/quoting/templates",
      count: templates,
      text: "Starter quotes per project type, so scope is never forgotten.",
    },
  ];

  return (
    <>
      <PageHeader
        title="Pricing library"
        description="Everything that drives your prices: quote building blocks and the rates behind the website calculators."
      />
      <StatGrid columns={4}>
        <Stat label="Rate cards" value={rateCards} tone="olive" href="/admin/quoting/rates" />
        <Stat label="Services" value={services} tone="olive" href="/admin/quoting/template-services" />
        <Stat label="Quote templates" value={templates} tone="olive" href="/admin/quoting/templates" />
        <Stat label="Calculators customised" value={`${calcRates.filter((c) => Object.keys(c.overrides || {}).length).length} / ${CALCULATORS.length}`} tone="clay" />
      </StatGrid>

      <div className="grid gap-4 lg:grid-cols-3">
        {blocks.map((b) => (
          <Link
            key={b.href}
            href={b.href}
            className="group rounded-[10px] bg-white p-5 shadow-[0_0_0_1px_#E4DED3] transition-shadow hover:shadow-[0_0_0_1px_#C9C2B5,0_6px_18px_rgba(32,41,37,0.07)]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F1EA] text-[#4D5B4B]">
                <b.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#A9A79F] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em]">
              {b.title} <span className="ml-1 font-normal tabular-nums text-[#8B918C]">{b.count}</span>
            </p>
            <p className="mt-1 text-[13px] text-[#5E6661]">{b.text}</p>
          </Link>
        ))}
      </div>

      <Panel className="mt-6" title="Website calculators" description="Rates shown to the public on the calculator pages. Changes go live immediately." padded={false}>
        <ul className="divide-y divide-[#F1EDE6]">
          {CALCULATORS.map((c) => {
            const row = calcByType[c.type];
            const overrides = Object.keys(row?.overrides || {}).length;
            return (
              <li key={c.type}>
                <Link href={c.href} className="flex items-center gap-3 px-5 py-3 hover:bg-[#FBFAF7]">
                  <Calculator className="h-4 w-4 text-[#7A807B]" strokeWidth={1.75} />
                  <span className="flex-1 text-[13.5px] font-medium">{c.name}</span>
                  <span className="text-[12.5px] text-[#7A807B]">
                    {overrides ? `${overrides} custom rate${overrides === 1 ? "" : "s"}` : "Default rates"}
                  </span>
                  <span className="hidden w-28 text-right text-[12.5px] tabular-nums text-[#8B918C] sm:block">
                    {row?.updatedAt ? `Updated ${formatShortDate(row.updatedAt)}` : "—"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A9A79F]" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Panel>
    </>
  );
}
