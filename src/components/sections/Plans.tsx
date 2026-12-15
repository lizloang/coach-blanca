import type { ComponentType } from "react";
import type { Plan, PlanIcon, SectionText } from "@/lib/types";
import { CheckCircleIcon, DocumentIcon, DumbbellIcon, PhoneIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

type Props = {
  plans: Plan[];
  section: SectionText;
  whatsappNumber: string;
  context?: string;
  heading?: string;
  lead?: string;
};

const ICONS: Record<PlanIcon, ComponentType<{ className?: string }>> = {
  pdf: DocumentIcon,
  online: PhoneIcon,
  presencial: DumbbellIcon,
};

function iconFor(plan: Plan): ComponentType<{ className?: string }> {
  if (plan.icon) return ICONS[plan.icon];
  return plan.inPerson ? DumbbellIcon : PhoneIcon;
}

/** Puts the featured plan in the middle, as in the Figma layout. */
function centerFeatured(plans: Plan[]): Plan[] {
  const featured = plans.find((p) => p.featured);
  if (!featured || plans.length !== 3) return plans;
  const rest = plans.filter((p) => p !== featured);
  return [rest[0], featured, rest[1]];
}

export function Plans({ plans, section, whatsappNumber, context, heading, lead }: Props) {
  const ordered = centerFeatured(plans);
  return (
    <section id="planes" className="band bg-paper text-ink">
      <div className="container-site">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="h-section">
            {heading ?? section.title}
            {!heading && section.highlight && <span className="text-brand"> {section.highlight}</span>}
          </h2>
          {(lead ?? section.intro) && <p className="lead mx-auto text-[#444]">{lead ?? section.intro}</p>}
        </div>
        <div
          className={`mx-auto mt-12 grid max-w-[460px] items-start gap-6 lg:max-w-none ${
            ordered.length === 2 ? "lg:mx-auto lg:max-w-[820px] lg:grid-cols-2" : "lg:grid-cols-3"
          } ${ordered.some((p) => p.featured) ? "lg:pt-10" : ""}`}
        >
          {ordered.map((plan) => {
            const Icon = iconFor(plan);
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-[14px] bg-white text-center ${
                  plan.featured
                    ? "order-first mt-10 shadow-[0_18px_40px_-18px_rgba(0,0,0,.35)] ring-2 ring-ink lg:order-none lg:-mt-10"
                    : "shadow-[0_2px_14px_rgba(0,0,0,.07)] ring-1 ring-[#e6e6e6]"
                }`}
              >
                {plan.featured && (
                  <p className="absolute inset-x-[-2px] bottom-full rounded-t-[14px] bg-ink py-2.5 text-sm font-bold text-brand">
                    El más popular
                  </p>
                )}
                <div className="flex flex-col items-center gap-2 px-7 pt-9 pb-7">
                  <span
                    className={`mb-1 grid size-12 place-items-center rounded-full ${
                      plan.featured ? "bg-brand text-ink" : "bg-ink text-brand"
                    }`}
                  >
                    <Icon />
                  </span>
                  <h3 className="text-[19px] leading-tight font-bold">{plan.name}</h3>
                  <span className="text-sm font-semibold text-[#555]">{plan.modality}</span>
                  <p className="mt-4 text-[48px] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap">
                    {formatPrice(plan.price)}
                    <small className="ml-1 text-sm font-medium tracking-normal text-[#666]">
                      {plan.unit}
                    </small>
                  </p>
                  {plan.altPrice && <p className="text-sm font-semibold text-[#333]">{plan.altPrice}</p>}
                  {plan.description && <p className="mt-3 text-[15px] text-[#444]">{plan.description}</p>}
                </div>
                <ul className="flex-1 space-y-3 border-t border-[#eee] px-7 py-6 text-left">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-[#333]">
                      <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-[#c99a00]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="px-7 pb-7">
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
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#666]">Precios en pesos mexicanos.</p>
      </div>
    </section>
  );
}
