export const metadata = { robots: { index: false, follow: false } };
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/libs/next-auth";
import { redirect } from "next/navigation";
import NotificationBell from "./components/NotificationBell";
import AdminUtilitiesDropdown from "./components/AdminUtilitiesDropdown";
import CommandPalette from "./components/CommandPalette";
import SessionProvider from "./components/SessionProvider";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import AdminShell from "./components/AdminShell";
import "@/styles/admin-tokens.css";
import "@/styles/admin.css";

/**
 * Admin Layout
 * Provides sidebar navigation and admin role verification
 */
export default async function AdminLayout({ children }) {
  // Check authentication and admin role
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin");
  }

  if (session.user.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <SessionProvider session={session}>
      <div className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <AdminShell
          user={session.user}
          fontClass={`${GeistSans.variable} ${GeistMono.variable}`}
          search={<CommandPalette />}
          actions={
            <>
              <AdminUtilitiesDropdown />
              <NotificationBell />
            </>
          }
        >
          {children}
        </AdminShell>
      </div>
    </SessionProvider>
  );
}
