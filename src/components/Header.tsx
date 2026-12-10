"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, site, whatsappLink } from "@/lib/site";

function Mark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sea-500 text-sand-50">
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M3 15c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M3 10.5c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M12 4.5c1.3 1.1 2 2.3 2 3.4 0 .9-.8 1.5-2 1.5s-2-.6-2-1.5c0-1.1.7-2.3 2-3.4Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-ink/10 bg-sand-50/90 backdrop-blur-md"
          : "border-transparent bg-sand-50/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <Mark />
          <span className="font-display text-lg tracking-tight text-ink lg:text-xl">
            The Sea&nbsp;Pride
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-sm font-medium transition-colors ${
                isActive(link.href) ? "text-sea-600" : "text-ink-soft hover:text-ink"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-sea-500 transition-transform duration-300 ${
                  isActive(link.href) ? "scale-x-100" : ""
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={site.phoneHref}
            className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink(site.tagline)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
          >
            Reserve
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-sand-50 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-ink/5 py-3.5 font-display text-xl text-ink last:border-0"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappLink(site.tagline)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-sand-50"
              >
                Reserve on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={site.phoneHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-ink/15 px-5 py-3 text-sm font-medium text-ink-soft"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
