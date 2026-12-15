import { WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp({ number, context }: { number: string; context?: string }) {
  return (
    <a
      href={whatsappLink(number, leadMessage(context))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Blanca por WhatsApp"
      data-cta="whatsapp-float"
      className="fixed right-4 bottom-4 z-40 grid size-[58px] place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_18px_rgba(0,0,0,.5)] focus-visible:outline-brand lg:hidden"
    >
      <WhatsAppIcon className="size-7.5" />
    </a>
  );
}
