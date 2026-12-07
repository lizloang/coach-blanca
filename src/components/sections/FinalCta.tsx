import { WhatsAppButton } from "@/components/WhatsAppButton";

export function FinalCta({ whatsappNumber, context }: { whatsappNumber: string; context?: string }) {
  return (
    <section className="band bg-brand text-ink">
      <div className="container-site flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="h-section">¿Lista para empezar?</h2>
          <p className="mt-2.5 max-w-[52ch] text-lg">
            Mándame EMPEZAR por WhatsApp y platicamos qué plan te conviene. Sin compromiso.
          </p>
        </div>
        <WhatsAppButton number={whatsappNumber} context={context} variant="dark" />
      </div>
    </section>
  );
}
