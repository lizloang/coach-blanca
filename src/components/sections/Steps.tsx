import type { SiteSettings } from "@/lib/types";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Steps({ settings, context }: { settings: SiteSettings; context?: string }) {
  return (
    <section id="como-funciona" className="band">
      <div className="container-site">
        <h2 className="h-section">
          Así <span className="text-brand">funciona</span>
        </h2>
        <p className="lead">{settings.stepsLead}</p>
        <ol className="mt-7.5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {settings.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-graphite p-6.5"
            >
              <span aria-hidden="true" className="font-display text-[64px] leading-[0.9] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[19px] leading-tight font-bold">{step.title}</h3>
              <p className="text-soft">{step.body}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-2.5 rounded-[18px] bg-brand p-6.5 text-ink">
            <p className="font-display text-5xl leading-[0.95] uppercase">¿Empezamos?</p>
            <p className="text-[#222]">Siempre se puede volver a empezar.</p>
            <WhatsAppButton number={settings.whatsappNumber} context={context} variant="dark" icon={false}>
              Escríbeme
            </WhatsAppButton>
          </li>
        </ol>
      </div>
    </section>
  );
}
