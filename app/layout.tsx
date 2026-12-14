import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Production origin by default, so a build without NEXT_PUBLIC_SITE_URL still
// emits correct canonical and Open Graph URLs (link previews on LinkedIn etc.).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vaibhav3000.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The name comes first in the title and description: people find this site by
// searching for "Vaibhav Mahore" or "Vaibhav Mahore portfolio".
const title = "Vaibhav Mahore | AI/ML Engineer Portfolio";
const description =
  "Vaibhav Mahore, AI/ML engineer at IISc Bangalore. Efficient sequence models " +
  "(S4 → Mamba-3), LLM evaluation infrastructure, and verifiable tool-using AI agents.";
const homeUrl = new URL(`${basePath}/`, siteUrl).toString();

// Ownership tokens from Google Search Console and Bing Webmaster Tools. They are
// public by design; an empty string leaves the tag out.
const googleSiteVerification = "mIXxBQddYOuTneeR5vreo4EPtfjyD3p2cjq8CeO6UwQ";
const bingSiteVerification = "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Vaibhav Mahore" },
  description,
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(bingSiteVerification ? { other: { "msvalidate.01": bingSiteVerification } } : {}),
  },
  authors: [{ name: "Vaibhav Mahore" }],
  keywords: [
    "Vaibhav Mahore",
    "AI/ML Engineer",
    "Machine Learning",
    "State Space Models",
    "Mamba",
    "LLM Evaluation",
    "IISc Bangalore",
  ],
  alternates: { canonical: homeUrl },
  openGraph: {
    title,
    description,
    url: homeUrl,
    type: "website",
    locale: "en_US",
    siteName: "Vaibhav Mahore Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F2EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0C0A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS availability so scroll-reveal styles only hide content when they can be shown again */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {/* Applies the saved (or system) theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
