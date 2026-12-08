import Link from "next/link";
import { ArrowUpRight, Bell, Bot, FlaskConical, Mail, MailCheck, Megaphone, Send } from "lucide-react";
import connectMongo from "@/libs/mongoose";
import Notification from "@/models/Notification";
import EmailAutomation from "@/models/EmailAutomation";
import McpToken from "@/models/McpToken";
import { PageHeader, Panel, StatGrid, Stat } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "System | Admin" };

const SECTIONS = [
  {
    title: "Client communication",
    items: [
      { icon: Bell, name: "Notification rules", href: "/admin/notification-management", text: "Which events notify clients and staff, and how." },
      { icon: Megaphone, name: "Send notification", href: "/admin/notifications", text: "Announcements and one-off messages to clients." },
      { icon: Mail, name: "Email automation", href: "/admin/email-automation", text: "Lead nurture sequences and scheduled emails." },
      { icon: MailCheck, name: "Email analytics", href: "/admin/email-analytics", text: "Delivery, opens and clicks across all email." },
    ],
  },
  {
    title: "Automation",
    items: [{ icon: Bot, name: "AI agents", href: "/admin/ai-agents", text: "Tokens and audit log for agents connected to this dashboard." }],
  },
  {
    title: "Testing tools",
    items: [
      { icon: Send, name: "Email testing", href: "/admin/email-testing", text: "Preview and send any email template to yourself." },
      { icon: FlaskConical, name: "Test notifications", href: "/admin/test-notifications", text: "Fire test notifications without touching clients." },
    ],
  },
];

async function safeCount(fn) {
  try {
    return await fn();
  } catch {
    return null;
  }
}

export default async function SystemPage() {
  await connectMongo();
  const since = new Date(Date.now() - 7 * 864e5);
  const [notifications, automations, tokens] = await Promise.all([
    safeCount(() => Notification.countDocuments({ createdAt: { $gte: since } })),
    safeCount(() => EmailAutomation.countDocuments({})),
    safeCount(() => McpToken.countDocuments({ revokedAt: null })),
  ]);
  return (
    <>
      <PageHeader title="System" description="Notifications, email, automation and testing tools. Rarely needed day to day, all in one place." />
      <StatGrid columns={3}>
        <Stat label="Notifications this week" value={notifications ?? "—"} tone="olive" href="/admin/notification-management" />
        <Stat label="Email automations" value={automations ?? "—"} tone="olive" href="/admin/email-automation" />
        <Stat label="Agent tokens" value={tokens ?? "—"} tone="clay" href="/admin/ai-agents" />
      </StatGrid>
      <div className="space-y-6">
        {SECTIONS.map((section) => (
          <Panel key={section.title} title={section.title} padded={false}>
            <ul className="grid divide-y divide-[#F1EDE6] sm:grid-cols-2 sm:divide-y-0">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group flex items-start gap-3 px-5 py-4 hover:bg-[#FBFAF7]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F1EA] text-[#4D5B4B]">
                      <item.icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-medium">{item.name}</span>
                      <span className="block text-[12.5px] text-[#7A807B]">{item.text}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A9A79F]" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </>
  );
}
