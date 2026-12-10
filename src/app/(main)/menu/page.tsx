import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import MenuNav from "@/components/MenuNav";
import Reveal from "@/components/Reveal";
import { getMenu, getMenuCount, formatPrice } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Menu",
  description:
    "The full Sea Pride menu — seafood platters, charcoal grills, soups, rice, pasta and a considered drinks list. Prices update live from the kitchen.",
};

export const revalidate = 30;

export default async function MenuPage() {
  const [menu, counts] = await Promise.all([getMenu(), getMenuCount()]);

  return (
    <>
      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden bg-sand-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(18,128,126,0.13),transparent_65%)]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-12 pt-14 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:pb-16 lg:pt-20">
          <div>
            <p className="eyebrow flex items-center gap-2 text-sea-600">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
              {counts.dishes} dishes · {counts.categories} sections
            </p>
            <h1 className="mt-4 font-display text-[clamp(3rem,9vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.03em] text-ink">
              The <span className="italic text-sea-600">Menu</span>
            </h1>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink-soft">
              Everything is cooked to order. Prices are in Nigerian Naira and update live from the
              kitchen — if it is on this page, it is on the pass today.
            </p>
            <a
              href={whatsappLink("Hello Sea Pride! I'd like to place an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
            >
              Order on WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─────────── Category nav ─────────── */}
      <MenuNav
        items={menu.map((c) => ({
          slug: c.slug,
          label: c.displayName,
          count: c.items.length,
        }))}
      />

      {/* ─────────── Sections ─────────── */}
      <div className="bg-sand-50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {menu.map((cat, index) => (
            <section
              key={cat.id}
              id={cat.slug}
              className="scroll-mt-32 border-t border-ink/10 py-14 first:border-t-0 lg:scroll-mt-36 lg:py-20"
            >
              <Reveal>
                <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-xs text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-4">
                      {cat.image && (
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand-200">
                          <Image
                            src={cat.image}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <h2 className="font-display text-[clamp(1.75rem,4vw,2.6rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                          {cat.displayName}
                        </h2>
                        {cat.note && (
                          <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
                            {cat.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-ink-muted">
                    {cat.items.length} dishes
                  </span>
                </div>
              </Reveal>

              <div className="grid gap-x-10 gap-y-7 lg:grid-cols-2">
                {cat.items.map((item) => (
                  <article key={item.id} className="group">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-medium leading-snug text-ink">{item.name}</h3>
                      <span className="leaders" />
                      <span className="whitespace-nowrap font-display text-lg text-sea-600">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    {item.description && (
                      <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      {item.serves && (
                        <span className="rounded-full bg-sand-200/70 px-2.5 py-0.5 text-[11px] text-ink-soft">
                          Serves {item.serves}
                        </span>
                      )}
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-sand-200/70 px-2.5 py-0.5 text-[11px] text-ink-soft"
                        >
                          {tag}
                        </span>
                      ))}
                      <a
                        href={whatsappLink(`Hello Sea Pride! I'd like to order the ${item.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted opacity-0 transition-all hover:text-sea-600 group-hover:opacity-100"
                      >
                        Order
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          {menu.length === 0 && (
            <div className="border-t border-ink/10 py-24 text-center">
              <p className="font-display text-3xl text-ink">The menu is being set.</p>
              <p className="mt-2 text-sm text-ink-muted">
                Please check back shortly, or{" "}
                <a
                  href={whatsappLink("Hello Sea Pride! What is on the menu today?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-sea-600 underline-offset-4 hover:underline"
                >
                  ask us on WhatsApp
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ─────────── Closing note ─────────── */}
      <section className="border-t border-ink/10 bg-sand-100 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow flex items-center gap-2 text-sea-600">
              <Sparkles className="h-3.5 w-3.5" />
              A note from the kitchen
            </p>
            <p className="mt-4 font-display text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.1] tracking-[-0.01em] text-ink">
              Allergies or a favourite dish not listed? Tell us — the kitchen is happy to make
              something just for your table.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              Delivery available within Ibadan. Call{" "}
              <a href={site.phoneHref} className="font-medium text-ink underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center sm:px-8">
          <p className="eyebrow text-ink-muted">Ready when you are</p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
          >
            Reserve a table
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
