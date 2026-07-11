import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const publicBase = "https://hellysaint.github.io/alora-scent-chapters";
const title = "ALORA — Scent Chapters";
const description = "Нишевый парфюмерный discovery box: три аромата, три состояния, одна ваша история.";

export const metadata: Metadata = {
  metadataBase: new URL(publicBase),
  title,
  description,
  icons: { icon: `${publicBase}/favicon.svg`, shortcut: `${publicBase}/favicon.svg` },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: `${publicBase}/og.png`, width: 1792, height: 936, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${publicBase}/og.png`] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
