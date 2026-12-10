export const site = {
  name: "The Sea Pride",
  shortName: "Sea Pride",
  legalName: "The Sea Pride Seafood",
  tagline: "A coastal table in the heart of Ibadan.",
  description:
    "Fresh catch, charcoal grills and generous platters — served slowly, in a room built for good company.",
  phoneDisplay: "0706 227 0224",
  phoneHref: "tel:+2347062270224",
  whatsapp: "2347062270224",
  email: "hello@theseapride.com",
  address:
    "Iyana Anfani Roundabout, 26 MKO Abiola Way, Anfani Road, Ring Road, Ibadan, Nigeria",
  addressShort: "Ring Road, Ibadan",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Sea+Pride+26+MKO+Abiola+Way+Ring+Road+Ibadan",
  mapEmbed:
    "https://www.google.com/maps?q=The+Sea+Pride+26+MKO+Abiola+Way+Ring+Road+Ibadan&output=embed",
  instagram: "https://www.instagram.com/the_sea_pride",
  facebook: "",
  tiktok: "",
  hours: [
    { day: "Monday – Thursday", time: "11:00 — 22:00" },
    { day: "Friday – Saturday", time: "11:00 — 23:00" },
    { day: "Sunday", time: "10:00 — 21:00" },
  ],
  outlets: [
    { name: "Ring Road", area: "Iyana Anfani, Ring Road", primary: true },
    { name: "Bodija", area: "Bodija, Ibadan", primary: false },
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const reservationMessage =
  "Hello Sea Pride! I'd like to reserve a table. Name: ____ · Date: ____ · Time: ____ · Guests: ____";

export const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Visit" },
] as const;
