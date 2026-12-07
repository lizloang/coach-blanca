import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default async function PrivacyPage() {
  const { settings } = await getSiteContent();
  return (
    <article className="band">
      <div className="container-site max-w-[70ch] space-y-4 text-soft">
        <h1 className="mb-6 text-[clamp(44px,6vw,72px)] text-white">Aviso de privacidad</h1>
        <p>
          {settings.name}, con domicilio en {settings.city}, {settings.region}, es responsable del uso de los
          datos personales que compartes al contactarme por WhatsApp o Instagram.
        </p>
        <h2 className="pt-4 text-3xl text-white">¿Para qué uso tus datos?</h2>
        <p>
          Para responder tus mensajes, diseñar tu plan de entrenamiento y dar seguimiento a tu progreso. Los
          datos de salud que me compartas (por ejemplo, si vives con hipertensión o diabetes o vienes de una
          cirugía) se usan solo para adaptar tu plan y no se comparten con nadie.
        </p>
        <h2 className="pt-4 text-3xl text-white">Este sitio</h2>
        <p>
          Esta página no tiene formularios ni pide tus datos. Al dar clic en un botón de WhatsApp o Instagram
          sales a esa aplicación, que tiene su propio aviso de privacidad.
        </p>
        <h2 className="pt-4 text-3xl text-white">Tus derechos</h2>
        <p>
          Puedes pedir acceso, corrección o eliminación de tus datos en cualquier momento escribiéndome por
          WhatsApp al {settings.whatsappDisplay}.
        </p>
      </div>
    </article>
  );
}
