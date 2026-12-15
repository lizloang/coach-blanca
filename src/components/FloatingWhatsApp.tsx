import { WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp pill, bottom right, on every screen size. */
export function FloatingWhatsApp({ number, context }: { number: string; context?: string }) {
  return (
    <a
      href={whatsappLink(number, leadMessage(context))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Blanca por WhatsApp"
      data-cta="whatsapp-float"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-graphite-2 p-1.5 pr-5 text-[17px] font-semibold text-white no-underline shadow-[0_8px_24px_rgba(0,0,0,.45)] transition-colors hover:bg-[#3a3a3a] focus-visible:outline-brand md:right-6 md:bottom-6"
    >
      <span className="grid size-11 place-items-center rounded-full bg-[#25d366]">
        <WhatsAppIcon className="size-6.5" />
      </span>
      ¿Tienes dudas?
    </a>
  );
}
