import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolio.nameLatin} — ${portfolio.title}`,
  description: portfolio.tagline,
  metadataBase: (() => {
    try {
      const u = portfolio.siteUrl?.trim();
      if (u && /^https?:\/\//i.test(u)) return new URL(u);
    } catch {
      /* ignore */
    }
    return new URL("https://example.com");
  })(),
  openGraph: {
    title: `${portfolio.nameLatin} — ${portfolio.title}`,
    description: portfolio.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
