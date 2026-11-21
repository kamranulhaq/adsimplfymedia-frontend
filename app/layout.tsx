import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Effects from "@/components/Effects";
import Cursor from "@/components/Cursor";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { organizationJsonLd } from "@/lib/seo";
import { getContent } from "@/lib/content";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { site: copy } = await getContent();
  return {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Digital Marketing Agency`, template: `%s | ${site.name}` },
  description: copy.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Marketing",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "text/plain": "/llms.txt" } },
  };
}

async function OrgJsonLd() {
  return <JsonLd data={organizationJsonLd(await getContent())} />;
}

export const viewport: Viewport = {
  themeColor: "#071A14",
  colorScheme: "dark",
};

// Sets the reveal-on-scroll class before paint, so content doesn't flash in.
const revealBoot = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)document.documentElement.classList.add('js')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <OrgJsonLd />
        <div style={{ fontFamily: "var(--font-sans), system-ui, sans-serif", color: "#F7F5EA", background: "#071A14", overflowX: "clip", position: "relative" }}>
          <div id="bar" aria-hidden="true" style={{ position: "fixed", left: 0, top: 0, width: "100%", height: "3px", background: "#F2E94E", transform: "scaleX(0)", transformOrigin: "left", zIndex: 40 }}></div>
          <div id="glow" aria-hidden="true" style={{ position: "fixed", left: 0, top: 0, width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(126,224,176,0.16), rgba(126,224,176,0) 62%)", pointerEvents: "none", zIndex: 30, mixBlendMode: "screen", transform: "translate3d(-600px, -600px, 0)" }}></div>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
        <Effects />
        <Cursor />
      </body>
    </html>
  );
}
