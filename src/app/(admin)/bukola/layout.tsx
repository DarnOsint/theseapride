import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, UtensilsCrossed, ExternalLink, LogOut } from "lucide-react";
import { isAuthenticated, logout } from "@/lib/admin-auth";

export default async function BukolaLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAuthenticated();

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08110f] px-4">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#08110f]">
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#0b1a17]">
        <div className="border-b border-white/10 p-6">
          <Link href="/bukola/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sea-500 font-display text-sm text-white">
              SP
            </span>
            <span>
              <span className="block font-display text-lg leading-tight text-white">The Sea Pride</span>
              <span className="block text-[11px] uppercase tracking-[0.16em] text-sand-200/40">
                Menu admin
              </span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <Link
            href="/bukola/dashboard"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-sand-100/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
          <Link
            href="/bukola/menu"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-sand-100/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <UtensilsCrossed className="h-4 w-4" /> Menu editor
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-sand-100/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" /> View website
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4">
          <form
            action={async () => {
              "use server";
              await logout();
              redirect("/bukola/login");
            }}
          >
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-sand-100/60 transition-colors hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
          <p className="px-4 pt-2 text-[10px] text-sand-200/25">Signed in as Bukola</p>
        </div>
      </aside>

      <div className="ml-64 flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#08110f]/85 px-8 backdrop-blur">
          <div>
            <p className="text-sm text-sand-100/80">Welcome back, Bukola</p>
            <p className="text-[11px] text-sand-200/40">
              Changes publish to the live site instantly
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-sand-100 transition-colors hover:border-sea-400"
          >
            Open site <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </header>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
