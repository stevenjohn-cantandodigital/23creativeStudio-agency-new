import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: site.url, images: ["/logo.png"] },
  twitter: { card: "summary_large_image", site: "@23creativestudio", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", width: "device-width", initialScale: 1 };

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: "+1-610-800-2879",
  description: site.description,
  address: { "@type": "PostalAddress", streetAddress: "932 E Hunting Park Ave", addressLocality: "Philadelphia", addressRegion: "PA", postalCode: "19124", addressCountry: "US" },
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
