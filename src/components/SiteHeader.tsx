import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

const LINKS = [
  { href: "/#como-funciona", label: "Cómo trabajo" },
  { href: "/#planes", label: "Planes" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#platiquemos", label: "Contacto" },
];

export function SiteHeader({ whatsappNumber, context }: { whatsappNumber: string; context?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink px-[max(5vw,16px)]">
      <nav aria-label="Principal" className="container-site flex min-h-16 items-center gap-x-8 py-2.5">
        <Link href="/" className="mr-auto font-display text-[28px] leading-none no-underline">
          Coach Blanca <span className="text-brand">Mejía</span>
        </Link>
        <ul className="hidden gap-x-7 text-[15px] lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="py-2 no-underline hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        {/* Desktop only: on mobile the floating button is the WhatsApp entry point. */}
        <a
          href={whatsappLink(whatsappNumber, leadMessage(context))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a Blanca por WhatsApp"
          title="WhatsApp"
          data-cta="whatsapp-header"
          className="hidden size-11 place-items-center rounded-full bg-whatsapp text-white transition-opacity hover:opacity-85 lg:grid"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      </nav>
    </header>
  );
}
