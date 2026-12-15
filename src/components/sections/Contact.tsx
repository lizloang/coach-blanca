import type { SiteSettings } from "@/lib/types";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

const card =
  "flex flex-col gap-2.5 rounded-[18px] border border-line bg-graphite p-7 no-underline transition-colors hover:border-brand";

export function Contact({ settings, context }: { settings: SiteSettings; context?: string }) {
  const text = settings.sections.contact;
  return (
    <section id="platiquemos" className="band">
      <div className="container-site">
        <h2 className="h-section">
          {text.title}
          {text.highlight && <span className="text-brand"> {text.highlight}</span>}
        </h2>
        {text.intro && <p className="lead">{text.intro}</p>}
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
            <p className="flex-1 text-soft">{text.whatsappText}</p>
            <span className="text-sm font-bold tracking-[0.04em] text-brand uppercase">Enviar mensaje</span>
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
            <p className="-mt-1.5 text-sm font-semibold text-pink">@{settings.instagramHandle}</p>
            <p className="flex-1 text-soft">{text.instagramText}</p>
            <span className="text-sm font-bold tracking-[0.04em] text-brand uppercase">Ver perfil</span>
          </a>
        </div>
      </div>
    </section>
  );
}
