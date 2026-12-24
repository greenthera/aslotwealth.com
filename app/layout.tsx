import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./globals.css";
import { withBasePath } from "@/lib/basePath";
import { SITE_URL, homeMetadata } from "@/lib/seo";
import { entityJsonLd } from "@/lib/entities";
import Script from "next/script";
import { CookieConsentBanner } from "@/components/CookieConsent";

/* Two families, two roles. Limited weights keep the payload small on
   Indian mobile networks; next/font self-hosts and preloads both. */
/* Humanist-geometric, warm and confident at text sizes, and it holds up
   against Garamond's high-contrast strokes. Variable axis so body copy can
   sit at 450 — 400 read thin, 500 is heavy over a paragraph. */
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Shared with the sister Aslot & Associates site, so the two brands read as
   family. Garamond proportions need a touch more size and weight than a
   neutral text serif — the scale in globals.css accounts for that. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Aslot Wealth Advisor – Personalised Investment Management",
  description:
    "A family wealth practice in Surat since 1989. Goal-aligned portfolios built for the long run. ₹75 crore+ AUM, 250+ clients, 99% retention.",
  authors: [{ name: "Aslot Wealth Advisor" }],
  // withBasePath() is a no-op except on a GitHub Pages build at /<repo>/.
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), sizes: "any" },
      { url: withBasePath("/favicon.svg"), type: "image/svg+xml" },
      { url: withBasePath("/favicon-96x96.png"), sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  appleWebApp: { title: "Aslot" },
  manifest: withBasePath("/site.webmanifest"),
  // canonical + og:url for the homepage; every other page sets its own.
  ...homeMetadata,
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        {/* Google Consent Mode defaults: everything denied until the visitor
            chooses. GTM (GA4 + Microsoft Clarity) is loaded by
            lib/cookieConsent.ts only after "Accept" / Analytics is allowed.
            No <noscript> GTM: without JavaScript nobody can consent. */}
        <Script id="consent-defaults" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);};
          window.gtag('consent', 'default', {
            ad_storage: 'denied', ad_user_data: 'denied',
            ad_personalization: 'denied', analytics_storage: 'denied',
            wait_for_update: 500
          });
        `}</Script>
      </head>
      <body className={`${sans.variable} ${cormorant.variable} antialiased`}>
        {children}
        <CookieConsentBanner />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityJsonLd) }}
        />
      </body>
    </html>
  );
}
