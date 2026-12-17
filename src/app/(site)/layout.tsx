import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "../globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollBackground } from "@/components/ScrollBackground";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteContent } from "@/lib/content";
import { localBusinessSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

/** Only for the Coach Blanca Mejía wordmark. */
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});
const manrope = Manrope({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: settings.seo.title,
      template: "%s | Coach Blanca Mejía",
    },
    description: settings.seo.description,
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: "Coach Blanca Mejía",
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

export const viewport: Viewport = { themeColor: "#111111" };

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();
  const { settings } = content;
  return (
    <html lang="es-MX" className={`${bebas.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
        >
          Saltar al contenido
        </a>
        <JsonLd data={localBusinessSchema(content)} />
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter content={content} />
        <FloatingWhatsApp number={settings.whatsappNumber} />
        <ScrollBackground />
      </body>
    </html>
  );
}
