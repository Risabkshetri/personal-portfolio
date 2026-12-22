import "./globals.css";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { site } from "../lib/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Geist for text, Instrument Serif (one weight, plus italic for emphasis) for
// display headlines, Geist Mono for index numbers and meta labels.
const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.shortBio,
  alternates: { canonical: "/" },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: site.title,
    description: site.shortBio,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@risab_kshetri",
    title: site.title,
    description: site.shortBio,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#f2f2f0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen text-black-100">
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 pt-[72px]">{children}</main>
          <Footer />
        </div>
        {/* TODO(rishab): create the Plausible site for rishabchhetri.in (or swap
            this for `@vercel/analytics`). Until then this script 404s harmlessly. */}
        <Script
          defer
          data-domain={site.domain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
