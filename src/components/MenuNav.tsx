"use client";

import { useEffect, useState } from "react";

type Item = { slug: string; label: string; count: number };

export default function MenuNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.slug ?? "");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-16 z-40 border-b border-ink/10 bg-sand-50/92 backdrop-blur-md lg:top-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav
          aria-label="Menu sections"
          className="flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <a
              key={item.slug}
              href={`#${item.slug}`}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active === item.slug
                  ? "border-ink bg-ink text-sand-50"
                  : "border-ink/15 bg-transparent text-ink-soft hover:border-sea-400 hover:text-sea-600"
              }`}
            >
              {item.label}
              <span
                className={`text-[10px] ${
                  active === item.slug ? "text-sand-200/70" : "text-ink-muted"
                }`}
              >
                {item.count}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
