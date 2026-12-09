import { getServerSession } from "next-auth/next";
import { FileText } from "lucide-react";
import { authOptions } from "@/libs/next-auth";
import connectMongoose from "@/libs/mongoose";
import Quote from "@/models/Quote";
import { sanitizePublicQuote } from "@/libs/quoteService";
import UserQuotesList from "./components/UserQuotesList";
import {
  ClientEmptyState,
  ClientPageHeader,
} from "@/components/client-portal/ClientPage";

export default async function QuotesPage() {
  const session = await getServerSession(authOptions);
  await connectMongoose();

  const quotes = await Quote.find({
    linkedUser: session.user.id,
    status: { $ne: "draft" },
  })
    .sort({ createdAt: -1 })
    .lean()
    .then((documents) =>
      documents.map((document) => {
        // Never send cost prices, internal notes or version history to the
        // client's browser: same cleaning as the public quote page
        const { _id, ...clean } = sanitizePublicQuote(document);
        return { ...JSON.parse(JSON.stringify(clean)), id: _id.toString() };
      }),
    );

  return (
    <div>
      <ClientPageHeader
        title="Quotes"
        description="Review, track and download the quotes Better Homes has shared with you."
        meta={{ label: "Available quotes", value: quotes.length }}
      />
      {quotes.length ? (
        <UserQuotesList quotes={quotes} />
      ) : (
        <ClientEmptyState
          icon={FileText}
          title="No quotes yet"
          description="Your project quotes will appear here once they are created by Better Homes."
        />
      )}
    </div>
  );
}
