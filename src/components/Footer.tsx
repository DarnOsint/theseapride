import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import { navLinks, site, whatsappLink } from "@/lib/site";

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-sand-100">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-sea-600">Ring Road · Ibadan</p>
            <div className="mt-4 text-ink">
              <Logo markClassName="h-11 w-11" wordClassName="text-3xl lg:text-4xl" tagline={false} />
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted">
              Coastal kitchen · Seafood
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Fresh catch, charcoal grills and generous platters — served slowly, in a room built
              for good company.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-sea-500 hover:text-sea-600"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink(site.tagline)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-sand-50 transition-colors hover:bg-sea-600"
              >
                Order on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Visit</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-500" />
                <span className="leading-relaxed">{site.address}</span>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-ink">
                  <Phone className="h-4 w-4 shrink-0 text-sea-500" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-ink">
                  <Mail className="h-4 w-4 shrink-0 text-sea-500" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Hours</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {site.hours.map((h) => (
                <li key={h.day} className="flex flex-col border-b border-ink/5 pb-2.5 last:border-0">
                  <span className="text-ink-muted">{h.day}</span>
                  <span className="font-medium text-ink">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-3">
            <span>Ring Road, Ibadan</span>
            <span className="h-1 w-1 rounded-full bg-ink-muted/50" />
            <span>Bodija, Ibadan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
