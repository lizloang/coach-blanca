import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#planes", label: "Planes" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#platiquemos", label: "Contacto" },
];

export function SiteHeader({ whatsappNumber, context }: { whatsappNumber: string; context?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/92 px-[max(5vw,16px)] backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="container-site flex flex-wrap items-center gap-x-6.5 gap-y-2 py-2.5"
      >
        <Link href="/" className="mr-auto font-display text-[28px] leading-none no-underline">
          Coach Blanca <span className="text-brand">Mejía</span>
        </Link>
        <ul className="hidden gap-x-5.5 text-[15px] lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="py-2 no-underline hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <WhatsAppButton
          number={whatsappNumber}
          context={context}
          icon={false}
          className="min-h-11 px-4.5 py-2 text-[13px]"
        />
      </nav>
    </header>
  );
}
