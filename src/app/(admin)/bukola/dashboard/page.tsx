import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  UtensilsCrossed,
  LayoutList,
  Star,
  ImageIcon,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { isAuthenticated } from "@/lib/admin-auth";

export default async function DashboardPage() {
  if (!(await isAuthenticated())) redirect("/bukola/login");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  const sb = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

  const [
    categories,
    visibleCategories,
    items,
    available,
    featured,
    onSite,
    withImages,
    withDescriptions,
  ] = await Promise.all([
    sb.from("menu_categories").select("*", { count: "exact", head: true }),
    sb.from("menu_categories").select("*", { count: "exact", head: true }).eq("show_on_website", true),
    sb.from("menu_items").select("*", { count: "exact", head: true }),
    sb.from("menu_items").select("*", { count: "exact", head: true }).eq("is_available", true),
    sb.from("menu_items").select("*", { count: "exact", head: true }).eq("is_featured", true),
    sb.from("menu_items").select("*", { count: "exact", head: true }).eq("show_on_website", true),
    sb.from("menu_items").select("*", { count: "exact", head: true }).not("image_url", "is", null),
    sb.from("menu_items").select("*", { count: "exact", head: true }).not("description", "is", null),
  ]);

  const total = items.count ?? 0;
  const photos = withImages.count ?? 0;
  const described = withDescriptions.count ?? 0;
  const readiness = total ? Math.round(((photos + described) / (total * 2)) * 100) : 0;

  const stats = [
    {
      label: "Sections",
      value: `${visibleCategories.count ?? 0}/${categories.count ?? 0}`,
      hint: "visible on site",
      icon: LayoutList,
      accent: "text-sky-300",
    },
    {
      label: "Dishes",
      value: String(total),
      hint: `${onSite.count ?? 0} on the website`,
      icon: UtensilsCrossed,
      accent: "text-sea-300",
    },
    {
      label: "Available",
      value: `${available.count ?? 0}/${total}`,
      hint: "on the pass today",
      icon: Star,
      accent: "text-amber-300",
    },
    {
      label: "Featured",
      value: String(featured.count ?? 0),
      hint: "on the homepage",
      icon: Star,
      accent: "text-coral-400",
    },
  ];

  return (
    <div className="max-w-6xl">
      <h1 className="font-display text-3xl text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-sand-200/50">
        A quick read on what the public site is showing right now.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <Icon className={`h-5 w-5 ${stat.accent}`} />
              <p className="mt-4 font-display text-3xl text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-sand-100/70">{stat.label}</p>
              <p className="mt-0.5 text-[11px] text-sand-200/35">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl text-white">Website readiness</h2>
              <p className="mt-1 text-sm text-sand-200/50">
                Dishes with a photo and a description read best on the site.
              </p>
            </div>
            <span className="font-display text-3xl text-sea-300">{readiness}%</span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sea-500 to-sea-300"
              style={{ width: `${readiness}%` }}
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="flex items-center gap-2 text-sm text-sand-100/70">
                <ImageIcon className="h-4 w-4 text-sea-300" /> Photos
              </p>
              <p className="mt-2 font-display text-2xl text-white">
                {photos}
                <span className="text-sm text-sand-200/40"> / {total}</span>
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="flex items-center gap-2 text-sm text-sand-100/70">
                <UtensilsCrossed className="h-4 w-4 text-sea-300" /> Descriptions
              </p>
              <p className="mt-2 font-display text-2xl text-white">
                {described}
                <span className="text-sm text-sand-200/40"> / {total}</span>
              </p>
            </div>
          </div>

          <Link
            href="/bukola/menu"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-sea-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sea-400"
          >
            Open menu editor <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="font-display text-xl text-white">Quick links</h2>
          <div className="mt-4 space-y-2.5">
            <Link
              href="/menu"
              target="_blank"
              className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-sand-100/80 transition-colors hover:border-sea-400/40 hover:text-white"
            >
              Public menu <ExternalLink className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-sand-100/80 transition-colors hover:border-sea-400/40 hover:text-white"
            >
              Homepage <ExternalLink className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              target="_blank"
              className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-sand-100/80 transition-colors hover:border-sea-400/40 hover:text-white"
            >
              Contact page <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
