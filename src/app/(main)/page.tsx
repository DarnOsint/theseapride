import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { getMenu, getFeatured, getMenuCount, formatPrice } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

const TICKER = [
  "Fresh catch daily",
  "Charcoal grill",
  "Seafood platters",
  "Handmade pasta",
  "Coastal cocktails",
  "Table for good company",
];

function Tide({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M0 40q50 -30 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M0 55q50 -24 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

export const revalidate = 30;

export default async function Home() {
  const [menu, featured, counts] = await Promise.all([
    getMenu(),
    getFeatured(6),
    getMenuCount(),
  ]);

  const previewCats = menu.slice(0, 8);

  return (
    <>
      {/* ─────────── Masthead ─────────── */}
      <section className="relative overflow-hidden bg-sand-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 text-sea-500/10"
        >
          <LogoMark className="h-[420px] w-[420px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 lg:pb-20">
          <div className="flex items-center justify-between border-b border-ink/15 pb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
            <span>Sea Pride · Ibadan</span>
            <span className="hidden sm:inline">Coastal kitchen since the first pot</span>
            <span>Nigeria</span>
          </div>

          <div className="grid gap-12 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14 lg:pt-14">
            <div>
              <p className="eyebrow flex items-center gap-2 text-sea-600">
                <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
                A coastal kitchen in Ibadan
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,8vw,5.6rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink">
                The sea,
                <br />
                pride of
                <br />
                <span className="italic text-sea-600">the table.</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
                Fresh catch, charcoal grills and generous platters — served slowly, in a room
                built for good company. Two tables across Ibadan, one long shoreline.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/menu"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
                >
                  Explore the menu
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={whatsappLink("Hello Sea Pride! I'd like to reserve a table.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-sea-500 hover:text-sea-600"
                >
                  Reserve a table
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Information card instead of stock photography */}
            <div className="border border-ink/15 bg-sand-100/60 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <LogoMark className="h-12 w-12 text-sea-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
                  Est. table no. 1
                </span>
              </div>
              <p className="mt-6 font-display text-2xl leading-snug text-ink">
                A shoreline brought indoors, and a kitchen that respects the catch.
              </p>
              <dl className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-500" />
                  <dd className="leading-relaxed text-ink-soft">{site.address}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-sea-500" />
                  <dd className="text-ink-soft">
                    Today · <span className="font-medium text-ink">{site.hours[0].time}</span>
                  </dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-sea-500" />
                  <dd>
                    <a href={site.phoneHref} className="text-ink-soft hover:text-ink">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-6 grid grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-5 text-center">
                <div>
                  <p className="font-display text-2xl text-ink">{counts.dishes}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Dishes
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-ink">{counts.categories}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Sections
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-ink">2</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Rooms
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tide className="relative block h-12 w-full text-sea-500/35" />
      </section>

      {/* ─────────── Ticker ─────────── */}
      <div className="marquee-mask overflow-hidden border-y border-ink/10 bg-sea-900 py-3.5 text-sand-50">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
              {[...TICKER, ...previewCats.slice(0, 4).map((c) => c.displayName)].map((word) => (
                <span key={word} className="flex items-center gap-8 text-sm font-medium tracking-wide">
                  {word}
                  <span className="text-sea-300">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─────────── Manifesto ─────────── */}
      <section className="bg-sand-50 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.5fr_1.5fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-sea-600">01 — Our table</p>
            <p className="mt-4 max-w-[12rem] text-sm leading-relaxed text-ink-muted">
              A shoreline brought indoors, and a kitchen that respects the catch.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ink">
              We cook the way the coast does — with <span className="italic text-sea-600">fire</span>,
              a little patience, and the confidence to let{" "}
              <span className="italic text-coral-500">good fish</span> speak plainly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm font-semibold text-ink transition-colors hover:border-sea-500 hover:text-sea-600"
              >
                Read our story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="flex items-center gap-2 text-sm text-ink-muted">
                <MapPin className="h-4 w-4 text-sea-500" />
                Ring Road &amp; Bodija
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── Signature dishes ─────────── */}
      <section className="border-t border-ink/5 bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <p className="eyebrow text-sea-600">02 — Signatures</p>
              <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                The dishes people <span className="italic text-coral-500">come back for.</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-sea-600"
              >
                See the full menu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          {featured.length > 0 ? (
            <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {featured.map((item, i) => (
                <Reveal key={item.id} delay={(i % 2) * 70}>
                  <article className="group flex gap-5 border-t border-ink/15 pt-5">
                    <span className="w-6 shrink-0 pt-1 font-mono text-xs text-ink-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.image ? (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand-200">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-sand-50 font-display text-2xl text-sea-500">
                        {item.name.charAt(0)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <h3 className="font-display text-xl leading-snug text-ink">{item.name}</h3>
                        <span className="leaders" />
                        <span className="whitespace-nowrap font-display text-lg text-sea-600">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      )}
                      <a
                        href={whatsappLink(`Hello Sea Pride! I'd like to order the ${item.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-sea-600"
                      >
                        Order this
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-10 border-t border-ink/15 pt-6 text-sm text-ink-muted">
              The kitchen is setting the table. See what is on today&rsquo;s menu.
            </p>
          )}
        </div>
      </section>

      {/* ─────────── Menu preview ─────────── */}
      <section className="bg-sand-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-sea-600">03 — The menu</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                A long table of{" "}
                <span className="italic text-sea-600">coastal favourites.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
                From bright starters to table-filling platters and a considered drinks list. Prices
                update live from the kitchen, so what you see is what is being served today.
              </p>
              <Link
                href="/menu"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
              >
                Browse all {counts.dishes} dishes
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={80}>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {previewCats.map((cat, i) => (
                  <li key={cat.id}>
                    <Link
                      href={`/menu#${cat.slug}`}
                      className="group flex items-center gap-4 py-4 transition-colors hover:text-sea-600"
                    >
                      <span className="w-7 shrink-0 font-mono text-xs text-ink-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl text-ink transition-colors group-hover:text-sea-600">
                        {cat.displayName}
                      </span>
                      <span className="leaders" />
                      <span className="shrink-0 text-xs text-ink-muted">{cat.items.length} dishes</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sea-600" />
                    </Link>
                  </li>
                ))}
              </ul>
              {menu.length > previewCats.length && (
                <p className="mt-4 text-xs text-ink-muted">
                  Plus {menu.length - previewCats.length} more sections — wine, champagne and the
                  bar list.
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────── Visit / CTA ─────────── */}
      <section className="bg-sand-50 pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-sea-900 p-8 text-sand-50 sm:p-12 lg:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 text-sand-50/[0.06]"
              >
                <LogoMark className="h-72 w-72" />
              </div>
              <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                <div>
                  <p className="eyebrow text-sea-300">04 — Visit</p>
                  <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.02em]">
                    Come hungry, leave <span className="italic text-sea-200">slow.</span>
                  </h2>
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/80">
                    {site.address}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink("Hello Sea Pride! I'd like to reserve a table.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-sand-50 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sea-200"
                    >
                      Reserve on WhatsApp
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-sand-50/25 px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:border-sand-50/60"
                    >
                      Find us
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:border-l lg:border-sand-50/15 lg:pl-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sea-300">
                    Opening hours
                  </p>
                  <ul className="mt-4 space-y-3">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-baseline justify-between gap-4 border-b border-sand-50/10 pb-3 text-sm last:border-0"
                      >
                        <span className="text-sand-200/70">{h.day}</span>
                        <span className="whitespace-nowrap font-medium">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-center gap-2 text-sm text-sand-200/80">
                    <Phone className="h-4 w-4 text-sea-300" />
                    <a href={site.phoneHref} className="hover:text-sand-50">
                      {site.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
