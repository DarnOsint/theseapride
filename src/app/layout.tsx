import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const siteUrl = "https://www.theseapride.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Sea Pride — Seafood Restaurant in Ibadan",
    template: "%s · The Sea Pride",
  },
  description:
    "The Sea Pride is a coastal seafood restaurant in Ibadan. Fresh catch, charcoal grills, generous platters and a warm, unhurried table. Explore the menu and reserve your seat.",
  keywords: [
    "The Sea Pride",
    "Seafood restaurant Ibadan",
    "seafood platter Ibadan",
    "grilled fish Ibadan",
    "restaurant Ring Road Ibadan",
  ],
  openGraph: {
    title: "The Sea Pride — Seafood Restaurant in Ibadan",
    description:
      "Fresh catch, charcoal grills and generous platters in the heart of Ibadan.",
    url: siteUrl,
    siteName: "The Sea Pride",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Sea Pride — Seafood Restaurant in Ibadan",
    description:
      "Fresh catch, charcoal grills and generous platters in the heart of Ibadan.",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
