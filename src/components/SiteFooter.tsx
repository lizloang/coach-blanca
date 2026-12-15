import Link from "next/link";
import { cacheLife } from "next/cache";
import type { SiteContent } from "@/lib/types";
import { municipalityPath } from "@/lib/site";

export function SiteFooter({ content }: { content: SiteContent }) {
  const { settings, municipalities } = content;
  return (
    <footer className="band border-t border-line text-sm text-[#aaa]">
      <div className="container-site grid gap-7 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="mb-2.5 font-logo text-2xl leading-none text-white uppercase">{settings.name}</p>
          <p className="mb-3">
            Entrenadora personal en {settings.city}, {settings.region}.
          </p>
          <p>{settings.disclaimer}</p>
        </div>
        <div>
          <h2 className="mb-2.5 text-lg text-white">Entrenadora personal en:</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {municipalities.map((m) => (
              <li key={m.slug}>
                <Link
                  href={municipalityPath(m.slug)}
                  aria-label={`Entrenadora personal en ${m.shortName}`}
                  className="hover:text-brand"
                >
                  {m.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2.5 text-lg text-white">Contacto</h2>
          <p className="mb-3">
            WhatsApp: {settings.whatsappDisplay}
            <br />
            <a href={`https://www.instagram.com/${settings.instagramHandle}/`} className="hover:text-brand">
              Instagram @{settings.instagramHandle}
            </a>
          </p>
          <p>
            <Link href="/aviso-de-privacidad" className="hover:text-brand">
              Aviso de privacidad
            </Link>
          </p>
          <p className="mt-6 text-xs">
            © <CurrentYear /> {settings.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Cached so the footer stays in the static shell, refreshed daily. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
