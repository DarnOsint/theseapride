import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ReservationForm from "@/components/ReservationForm";
import { site, whatsappLink } from "@/lib/site";

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export const metadata = {
  title: "Visit",
  description:
    "Find The Sea Pride at Ring Road and Bodija, Ibadan. Reserve a table, order on WhatsApp, or plan your visit with hours, address and directions.",
};

export default function ContactPage() {
  return (
    <>
      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden bg-sand-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(18,128,126,0.12),transparent_65%)]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-12 pt-14 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:pb-16 lg:pt-20">
          <div>
            <p className="eyebrow flex items-center gap-2 text-sea-600">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
              Ring Road · Bodija
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.8rem,8vw,6rem)] font-medium leading-[0.92] tracking-[-0.03em] text-ink">
              Come sit <span className="italic text-sea-600">with us.</span>
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            Reserve a table, order in, or just ask a question. WhatsApp is the fastest way to reach
            the kitchen — a call works too.
          </p>
        </div>
      </section>

      {/* ─────────── Contact + form ─────────── */}
      <section className="bg-sand-50 pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="space-y-4">
              <a
                href={whatsappLink("Hello Sea Pride!")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-sea-900 p-6 text-sand-50"
              >
                <div>
                  <p className="eyebrow text-sea-300">Fastest</p>
                  <p className="mt-2 font-display text-2xl">Order or reserve on WhatsApp</p>
                  <p className="mt-1 text-sm text-sand-200/75">We usually reply within minutes.</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-sea-200 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <div className="rounded-2xl border border-ink/10 bg-sand-100 p-6">
                <p className="eyebrow text-sea-600">The details</p>
                <ul className="mt-4 space-y-3.5 text-sm text-ink-soft">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-500" />
                    <span className="leading-relaxed">{site.address}</span>
                  </li>
                  <li>
                    <a href={site.phoneHref} className="flex items-center gap-3 hover:text-ink">
                      <Phone className="h-4 w-4 shrink-0 text-sea-500" />
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-3 hover:text-ink"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-sea-500" />
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-ink"
                    >
                      <Instagram className="h-4 w-4 shrink-0 text-sea-500" />
                      @the_sea_pride
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-sand-100 p-6">
                <p className="eyebrow text-sea-600">Hours</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {site.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between gap-4 border-b border-ink/5 pb-2.5 last:border-0 last:pb-0"
                    >
                      <span className="flex items-center gap-2 text-ink-muted">
                        <Clock className="h-3.5 w-3.5 text-sea-500" />
                        {h.day}
                      </span>
                      <span className="font-medium text-ink">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-ink/10 bg-sand-100 p-6 sm:p-8">
              <p className="eyebrow text-sea-600">Reserve</p>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                Save your <span className="italic text-sea-600">seat.</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Tell us when you are coming and we will hold a table. For groups of 13 or more, send
                a note and the team will plan it with you.
              </p>
              <div className="mt-6">
                <ReservationForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── Map ─────────── */}
      <section className="border-t border-ink/10 bg-sand-100">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-sea-600">Directions</p>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                Iyana Anfani, <span className="italic text-sea-600">Ring Road.</span>
              </h2>
            </div>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-sea-600"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10">
            <iframe
              title="The Sea Pride location"
              src={site.mapEmbed}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full grayscale-[0.2]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
