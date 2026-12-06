import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/style/globals.css";
import Providers from "./providers";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lumina CV — Gestion de CV bilingue",
    template: "%s · Lumina CV",
  },
  description:
    "Créez, gérez et exportez votre CV professionnel bilingue (FR/EN) en PDF A4. Une plateforme sécurisée propulsée par Next.js, Prisma et NeonDB.",
  applicationName: "Lumina CV",
  authors: [{ name: "Rajoharitiana Ainasoa Raharison", url: siteUrl }],
  creator: "Rajoharitiana Ainasoa Raharison",
  publisher: "Lumina CV",
  generator: "Next.js",
  keywords: [
    "CV",
    "Resume",
    "PDF",
    "générateur de CV",
    "curriculum vitae",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "bilingue",
    "français",
    "anglais",
    "A4",
    "portfolio",
  ],
  category: "productivity",
  classification: "Career & Professional Development",
  alternates: {
    canonical: siteUrl,
    languages: {
      fr: siteUrl,
      en: `${siteUrl}/en`,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "Lumina CV",
    title: "Lumina CV — Gestion de CV bilingue",
    description:
      "Créez, gérez et exportez votre CV professionnel bilingue (FR/EN) en PDF A4.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lumina CV — Aperçu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina CV — Gestion de CV bilingue",
    description:
      "Créez, gérez et exportez votre CV professionnel bilingue (FR/EN) en PDF A4.",
    images: ["/og-image.png"],
    creator: "@Rajharit77",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning className={inter.variable}>
      <body className={`${inter.className} min-h-screen antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}