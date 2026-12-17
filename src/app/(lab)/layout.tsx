import type { Metadata, Viewport } from "next";
import "./lab.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Laboratorio de diseño", template: "%s · Laboratorio · Coach Blanca Mejía" },
  description:
    "Propuestas de rediseño para la web de Coach Blanca Mejía, entrenadora personal en Escobedo, Nuevo León.",
  // Explorations only: never indexed, never linked from the live site.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
