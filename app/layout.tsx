import type { Metadata } from "next";
import { Newsreader, Inter, Noto_Serif_KR, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const themeInit = `(function(){try{var t=localStorage.getItem('theme')||'hanji';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','hanji');}})();`;

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifKR = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const TITLE = "Korean, a visual guide · 한국어";
const DESCRIPTION =
  "Learn to read Korean: Hangul, syllable blocks, batchim, and the phrases you hear in every k-drama. A slow, readerly guide with a small playground.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Korean, a visual guide",
  },
  description: DESCRIPTION,
  applicationName: "Korean, a visual guide",
  keywords: [
    "Korean",
    "Hangul",
    "한글",
    "한국어",
    "learn Korean",
    "Korean alphabet",
    "syllable blocks",
    "batchim",
    "K-drama phrases",
    "Korean phrasebook",
    "Korean for beginners",
  ],
  authors: [{ name: "Esaú Morais", url: "https://github.com/esau-morais" }],
  creator: "Esaú Morais",
  publisher: "Esaú Morais",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Korean, a visual guide",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@esau_morais",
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
  category: "education",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5efe4" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1510" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${notoSerifKR.variable} ${notoSansKR.variable}`}
    >
      <head>
        <script>{themeInit}</script>
      </head>
      <body className="min-h-screen flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
