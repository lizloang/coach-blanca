import type { SiteSettings } from "@/lib/types";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

const card =
  "flex flex-col gap-2.5 rounded-[18px] border border-line bg-graphite p-7 no-underline transition-colors hover:border-brand";

export function Contact({ settings, context }: { settings: SiteSettings; context?: string }) {
  return (
    <section id="platiquemos" className="band">
      <div className="container-site">
        <h2 className="h-section">Platiquemos</h2>
        <p className="lead">¿Dudas sobre qué plan te conviene? Escríbeme por donde te acomode.</p>
        <div className="mt-7.5 grid gap-4.5 md:grid-cols-2">
          <a
            className={card}
            href={whatsappLink(settings.whatsappNumber, leadMessage(context))}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
          >
            <WhatsAppIcon className="size-10 text-whatsapp" />
            <h3 className="text-[19px] font-bold">WhatsApp</h3>
            <p className="flex-1 text-soft">Mándame EMPEZAR y te respondo para armar tu plan.</p>
            <span className="text-sm font-bold tracking-[0.04em] text-brand uppercase">Escríbeme</span>
          </a>
          <a
            className={card}
            href={`https://www.instagram.com/${settings.instagramHandle}/`}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="instagram"
          >
            <InstagramIcon className="size-10 text-pink" />
            <h3 className="text-[19px] font-bold">Instagram</h3>
            <p className="flex-1 text-soft">
              Sígueme en @{settings.instagramHandle} o mándame DM con la palabra EMPEZAR.
            </p>
            <span className="text-sm font-bold tracking-[0.04em] text-brand uppercase">Ver Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
