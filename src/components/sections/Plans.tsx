import type { Plan } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

type Props = {
  plans: Plan[];
  whatsappNumber: string;
  context?: string;
  heading?: string;
  lead?: string;
};

export function Plans({ plans, whatsappNumber, context, heading, lead }: Props) {
  return (
    <section id="planes" className="band bg-paper text-ink">
      <div className="container-site">
        <h2 className="h-section">{heading ?? "Planes de entrenamiento personalizado"}</h2>
        <p className="lead text-[#444]">
          {lead ??
            "En línea desde cualquier parte, o en persona en Escobedo y el área metropolitana de Monterrey."}
        </p>
        <div className="mt-7.5 grid max-w-[560px] gap-4.5 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col gap-3 rounded-[18px] p-7 ${
                plan.featured
                  ? "order-first border-2 border-brand bg-ink text-white lg:order-none"
                  : "border border-[#e2e2e2] bg-white shadow-[0_2px_0_rgba(0,0,0,.04)]"
              }`}
            >
              {plan.featured && (
                <span className="self-start rounded-full bg-brand px-3 py-0.5 text-xs font-bold tracking-[0.04em] text-ink uppercase">
                  La más recomendada
                </span>
              )}
              <span className={`text-[13px] ${plan.featured ? "text-[#bbb]" : "text-[#666]"}`}>
                {plan.modality}
              </span>
              <h3 className="text-[19px] leading-tight font-bold">{plan.name}</h3>
              <p
                className={`font-display text-[58px] leading-none whitespace-nowrap ${plan.featured ? "text-brand" : ""}`}
              >
                {formatPrice(plan.price)}{" "}
                <small
                  className={`font-sans text-sm font-medium ${plan.featured ? "text-[#bbb]" : "text-[#666]"}`}
                >
                  {plan.unit}
                </small>
              </p>
              {plan.altPrice && <p className="-mt-1.5 text-sm font-semibold">{plan.altPrice}</p>}
              <ul
                className={`flex-1 space-y-2.5 border-t pt-3.5 ${plan.featured ? "border-line" : "border-[#eee]"}`}
              >
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`relative pl-6.5 text-[15px] ${plan.featured ? "text-[#ddd]" : "text-[#333]"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-[7px] left-0 h-2 w-3.5 -rotate-45 border-b-[2.5px] border-l-[2.5px] ${
                        plan.featured ? "border-brand" : "border-[#c99a00]"
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(
                  whatsappNumber,
                  leadMessage(`me interesa: ${plan.name}${context ? ` (${context})` : ""}`),
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="whatsapp-plan"
                className={`btn w-full ${plan.featured ? "btn-brand" : "btn-dark"}`}
              >
                Lo quiero
              </a>
            </article>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-[#666]">Precios en pesos mexicanos.</p>
      </div>
    </section>
  );
}
