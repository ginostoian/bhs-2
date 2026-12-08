import { PageHeader } from "@/components/admin/ui";
import { INBOX_SOURCES, loadInbox } from "@/libs/adminInbox";
import InboxClient from "./InboxClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leads inbox | Admin" };

export default async function InboxPage() {
  const items = await loadInbox({ limit: 80 });
  const rows = items.map((i) => ({
    ...i,
    createdAt: i.createdAt ? new Date(i.createdAt).toISOString() : null,
  }));
  return (
    <>
      <PageHeader
        title="Leads inbox"
        description="Every website enquiry in one place: contact forms, renovation forms and calculator estimates. Reply fast, then move the good ones into the pipeline."
      />
      <InboxClient items={rows} sources={INBOX_SOURCES} />
    </>
  );
}
