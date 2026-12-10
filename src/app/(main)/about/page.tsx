import Link from "next/link";
import { ArrowUpRight, MapPin, Clock, Fish, Flame, Leaf, HeartHandshake } from "lucide-react";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { getMenu } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Our Story",
  description:
    "The Sea Pride is a coastal seafood kitchen in Ibadan — fresh catch, charcoal fire and a room built for good company. Meet the people and the idea behind the table.",
};

const VALUES = [
  {
    icon: Fish,
    title: "The day's catch",
    body: "We buy small and often, choosing fish that looks the way it should. Nothing sits, nothing hides behind sauce.",
  },
  {
    icon: Flame,
    title: "Fire first",
    body: "The charcoal grill is the heart of the kitchen. Smoke, char and citrus do most of the seasoning here.",
  },
  {
    icon: Leaf,
    title: "Coastal, not complicated",
    body: "Bright starters, deep pots and generous platters. We cook the coast the way the coast cooks it.",
  },
  {
    icon: HeartHandshake,
    title: "A table for company",
    body: "Plates are built to share. The room is warm, the pace is unhurried, and nobody is rushed out.",
  },
];

export const revalidate = 60;

export default async function AboutPage() {
  const menu = await getMenu();
  const index = menu.slice(0, 7);

  return (
    <>
      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden bg-sand-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(228,87,46,0.10),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
          <p className="eyebrow flex items-center gap-2 text-sea-600">
            <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
            Since the first pot
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,8vw,6rem)] font-medium leading-[0.92] tracking-[-0.03em] text-ink">
            A shoreline, brought{" "}
            <span className="italic text-sea-600">indoors.</span>
          </h1>
        </div>
      </section>

      {/* ─────────── Story ─────────── */}
      <section className="bg-sand-50 pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="flex h-full flex-col justify-between border border-ink/15 bg-sand-100/60 p-7 sm:p-9">
              <div className="flex items-start justify-between">
                <LogoMark className="h-16 w-16 text-sea-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
                  Ring Road · Bodija
                </span>
              </div>
              <div className="mt-16">
                <p className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] leading-[1.08] tracking-[-0.01em] text-ink">
                  Sun on the water,
                  <br />
                  salt on the table,
                  <br />
                  <span className="italic text-sea-600">fire in the kitchen.</span>
                </p>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-5">
                  {["Seafood", "Grill", "Platters", "Bar"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/15 px-3 py-1 text-[11px] font-medium text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:pt-6">
            <p className="font-display text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.12] tracking-[-0.01em] text-ink">
              The Sea Pride began with a simple belief: the best seafood deserves to be celebrated,
              not dressed up beyond recognition.
            </p>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-soft">
              <p>
                We are a coastal kitchen in the middle of Ibadan. Every morning the team chooses the
                day&rsquo;s catch, then builds a menu around what looks good — platters for the
                middle of the table, deep pots for the end of a long week, and a grill that never
                quite goes cold.
              </p>
              <p>
                Two rooms carry the same idea: Ring Road and Bodija. Warm light, cold drinks, and
                food that is generous without being fussy. Whether it is a family celebration or a
                quiet Tuesday, the table is set the same way.
              </p>
              <p>Order in, or come and sit with us. Either way, you get the coast.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello Sea Pride! I'd like to reserve a table.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
              >
                Reserve a table
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-sea-500 hover:text-sea-600"
              >
                See the menu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── Values ─────────── */}
      <section className="border-y border-ink/10 bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-sea-600">What we hold to</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Four things we will not{" "}
              <span className="italic text-sea-600">compromise.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={(i % 2) * 70}>
                  <div className="flex gap-5 border-t border-ink/15 pt-6">
                    <span className="font-mono text-xs text-ink-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-5 w-5 text-sea-600" />
                        <h3 className="font-display text-xl text-ink">{v.title}</h3>
                      </div>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                        {v.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────── Rooms / visit ─────────── */}
      <section className="bg-sand-50 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow text-sea-600">Find us</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Two rooms, one <span className="italic text-sea-600">shoreline.</span>
            </h2>
            <div className="mt-8 space-y-4">
              {site.outlets.map((o) => (
                <div
                  key={o.name}
                  className="flex items-start justify-between gap-4 border-t border-ink/10 pt-4"
                >
                  <div>
                    <p className="font-display text-xl text-ink">{o.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-sea-500" />
                      {o.area}
                    </p>
                  </div>
                  {o.primary && (
                    <span className="mt-1 rounded-full bg-sea-100 px-2.5 py-1 text-[11px] font-semibold text-sea-700">
                      Main
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-sand-100 p-5 text-sm">
              <p className="flex items-start gap-2.5 text-ink-soft">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-500" />
                {site.address}
              </p>
              {site.hours.map((h) => (
                <p key={h.day} className="flex items-center gap-2.5 text-ink-soft">
                  <Clock className="h-4 w-4 shrink-0 text-sea-500" />
                  <span className="text-ink-muted">{h.day}</span>
                  <span className="font-medium text-ink">{h.time}</span>
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex h-full flex-col rounded-2xl border border-ink/15 bg-sand-100/60 p-7 sm:p-9">
              <div className="flex items-baseline justify-between gap-4">
                <p className="eyebrow text-sea-600">On the menu</p>
                <Link
                  href="/menu"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-sea-600"
                >
                  Full menu
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
              {index.length > 0 ? (
                <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                  {index.map((cat, i) => (
                    <li key={cat.id}>
                      <Link
                        href={`/menu#${cat.slug}`}
                        className="group flex items-center gap-3 py-3.5 transition-colors hover:text-sea-600"
                      >
                        <span className="w-6 shrink-0 font-mono text-[11px] text-ink-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-lg text-ink transition-colors group-hover:text-sea-600">
                          {cat.displayName}
                        </span>
                        <span className="leaders" />
                        <span className="shrink-0 text-xs text-ink-muted">
                          {cat.items.length} dishes
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm leading-relaxed text-ink-muted">
                  The menu is being set. Ask us on WhatsApp what is fresh today.
                </p>
              )}
              <p className="mt-auto pt-6 text-xs leading-relaxed text-ink-muted">
                The kitchen updates the menu as the day moves, so what you see online is what is
                being served.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
