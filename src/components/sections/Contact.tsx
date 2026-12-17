import type { SiteSettings } from "@/lib/types";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

/** One contact channel in the horizontal strip: name, short text and a button. */
const channel =
  "flex flex-col items-start gap-3 border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10";

export function Contact({ settings, context }: { settings: SiteSettings; context?: string }) {
  const text = settings.sections.contact;
  return (
    <section id="platiquemos" data-bg="ink" className="band">
      <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_1fr_1fr] lg:items-start lg:gap-10">
        <div>
          <h2 className="h-section">
            {text.title}
            {text.highlight && <span className="text-brand"> {text.highlight}</span>}
          </h2>
          {text.intro && <p className="lead">{text.intro}</p>}
        </div>
        <div className={channel}>
          <h3 className="flex items-center gap-3 text-[19px] font-bold">
            <WhatsAppIcon className="size-7 text-whatsapp" />
            WhatsApp
          </h3>
          <p className="text-soft">{text.whatsappText}</p>
          <a
            className="btn btn-brand mt-2"
            href={whatsappLink(settings.whatsappNumber, leadMessage(context))}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
          >
            Enviar mensaje
          </a>
        </div>
        <div className={channel}>
          <h3 className="flex items-center gap-3 text-[19px] font-bold">
            <InstagramIcon className="size-7 text-pink" />
            Instagram
          </h3>
          <p className="text-soft">{text.instagramText}</p>
          <a
            className="btn btn-ghost mt-2"
            href={`https://www.instagram.com/${settings.instagramHandle}/`}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="instagram"
          >
            Ver @{settings.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
