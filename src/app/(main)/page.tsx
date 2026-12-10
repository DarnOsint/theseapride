import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star, MapPin, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getMenu, getFeatured, getMenuCount, formatPrice, heroImage } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

const TICKER = [
  "Fresh catch daily",
  "Charcoal grill",
  "Seafood platters",
  "Handmade pasta",
  "Coastal cocktails",
  "Table for good company",
];

const TESTIMONIALS = [
  {
    quote:
      "The seafood platter was unreal — lobster, prawns and crab, all singing. We ate like it was a celebration, because it was.",
    name: "Adebayo O.",
    context: "Sunday lunch",
  },
  {
    quote:
      "I hosted my birthday here and the room felt made for it. The grilled prawns are still the first thing anyone mentions.",
    name: "Chioma N.",
    context: "Birthday dinner",
  },
  {
    quote:
      "The fisherman soup tastes like somewhere the sea is close by. Deep, peppery, and served with real care.",
    name: "Usman M.",
    context: "Weeknight dinner",
  },
];

export const revalidate = 30;

export default async function Home() {
  const [menu, featured, counts] = await Promise.all([
    getMenu(),
    getFeatured(6),
    getMenuCount(),
  ]);

  const bySlug = (slug: string) => menu.find((c) => c.slug === slug)?.image ?? heroImage;
  const heroMain = bySlug("seafood-platters");
  const heroSmall = bySlug("from-the-grill");
  const gallery = [
    { image: bySlug("from-the-grill"), label: "From the charcoal grill" },
    { image: bySlug("pasta"), label: "Hand-tossed pasta" },
    { image: bySlug("starters-and-salads"), label: "Bright starters" },
  ];
  const previewCats = menu.slice(0, 8);

  return (
    <>
      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden bg-sand-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(18,128,126,0.14),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-56 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(228,87,46,0.10),transparent_65%)]"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pb-24 lg:pt-20">
          <div>
            <p className="animate-fade-up eyebrow flex items-center gap-2 text-sea-600">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
              A coastal kitchen in Ibadan
            </p>
            <h1 className="mt-5 animate-fade-up font-display text-[clamp(2.6rem,7vw,4.6rem)] font-medium leading-[0.94] tracking-[-0.02em] text-ink">
              The sea,
              <br />
              pride of
              <br />
              <span className="italic text-sea-600">the table.</span>
            </h1>
            <p className="mt-6 max-w-md animate-fade-up text-base leading-relaxed text-ink-soft">
              Fresh catch, charcoal grills and generous platters — served slowly, in a room built
              for good company. Two tables across Ibadan, one long shoreline.
            </p>
            <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3">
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

            <dl className="mt-10 flex animate-fade-up items-center gap-8 border-t border-ink/10 pt-6 sm:gap-12">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">Dishes</dt>
                <dd className="mt-1 font-display text-2xl text-ink">{counts.dishes}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">Sections</dt>
                <dd className="mt-1 font-display text-2xl text-ink">{counts.categories}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">Tables in</dt>
                <dd className="mt-1 font-display text-2xl text-ink">Ibadan</dd>
              </div>
            </dl>
          </div>

          <div className="relative animate-fade-up">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-editorial sm:aspect-[5/5]">
              <Image
                src={heroMain}
                alt="A generous seafood platter at The Sea Pride"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-4 w-40 overflow-hidden rounded-2xl border-4 border-sand-50 shadow-lg sm:-left-8 sm:w-48">
              <div className="relative aspect-square">
                <Image
                  src={heroSmall}
                  alt="Charcoal-grilled fish"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute right-4 top-5 flex items-center gap-2 rounded-full bg-sand-50/95 px-3.5 py-2 text-[11px] font-semibold text-ink shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sea-500" />
              </span>
              Open today · 11:00 — 22:00
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── Ticker ─────────── */}
      <div className="marquee-mask overflow-hidden border-y border-ink/10 bg-sea-900 py-3.5 text-sand-50">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
              {TICKER.map((word) => (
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

          <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 70}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-200">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl leading-snug text-ink">{item.name}</h3>
                    <span className="whitespace-nowrap font-display text-lg text-sea-600">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <a
                    href={whatsappLink(`Hello Sea Pride! I'd like to order the ${item.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-sea-600"
                  >
                    Order this
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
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

      {/* ─────────── Gallery ─────────── */}
      <section className="bg-sea-900 py-20 text-sand-50 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <Reveal>
              <p className="eyebrow text-sea-300">04 — The room</p>
              <h2 className="mt-4 max-w-lg font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">
                Warm light, cold drinks,{" "}
                <span className="italic text-sea-200">salt in the air.</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="max-w-xs text-sm leading-relaxed text-sand-200/80">
                Two rooms in Ibadan, both built around the same idea: a meal worth lingering over.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.image} delay={i * 80}>
                <figure className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={g.image}
                    alt={g.label}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 right-4 text-sm font-medium text-sand-50">
                    {g.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── Testimonials ─────────── */}
      <section className="bg-sand-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-sea-600">05 — Guests</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Kind words from the <span className="italic text-sea-600">table next door.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-sand-50 p-6">
                  <div>
                    <div className="flex gap-0.5 text-coral-500">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-4 font-display text-lg leading-snug text-ink">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 text-sm text-ink-muted">
                    <span className="font-semibold text-ink">{t.name}</span> · {t.context}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── Visit / CTA ─────────── */}
      <section className="bg-sand-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-ink/10 bg-sea-900 lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="eyebrow text-sea-300">06 — Visit</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.02em] text-sand-50">
                Come hungry, leave <span className="italic text-sea-200">slow.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/80">
                {site.address}
              </p>
              <div className="mt-7 flex flex-col gap-3 text-sm text-sand-200/85">
                {site.hours.map((h) => (
                  <div key={h.day} className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-sea-300" />
                    <span className="w-40 text-sand-200/70">{h.day}</span>
                    <span className="font-medium text-sand-50">{h.time}</span>
                  </div>
                ))}
              </div>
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
            <div className="relative min-h-[320px]">
              <Image
                src={bySlug("wine")}
                alt="The bar at The Sea Pride"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-sea-900 via-sea-900/25 to-transparent lg:from-sea-900" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
