import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import { site } from "@/data/site";
import { themeInitScript } from "@/lib/theme";
import { siteUrl } from "@/lib/url";
import "./globals.css";

const display = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} - Portfolio - ${site.heroRole}`,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} - Portfolio`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Ange Désiré Ballou Bi",
    "développeur web",
    "développeur mobile",
    "full stack",
    "Next.js",
    "web designer",
    "portfolio",
    "Côte d'Ivoire",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: `${site.name} - Portfolio`,
    title: `${site.name} - Portfolio - ${site.heroRole}`,
    description: site.tagline,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - Portfolio - ${site.heroRole}`,
    description: site.tagline,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable}`}
    >
      <head>
        {/* Applique le thème mémorisé AVANT le premier affichage (évite le flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#contenu"
          className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-transform focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
