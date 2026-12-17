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
    <section id="planes" data-bg="paper" className="band bg-paper text-ink">
      <div className="container-site">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="h-section">
            {heading ?? section.title}
            {!heading && section.highlight && <span className="text-brand"> {section.highlight}</span>}
          </h2>
          {(lead ?? section.intro) && <p className="lead text-page-muted mx-auto">{lead ?? section.intro}</p>}
        </div>
        {/* On desktop each card spans 5 rows of a shared subgrid, so icons, prices,
            separators and buttons line up and every card takes the tallest height. */}
        <div
          className={`mx-auto mt-12 grid max-w-[460px] gap-6 lg:max-w-none lg:gap-x-6 lg:gap-y-0 ${
            ordered.length === 2 ? "lg:mx-auto lg:max-w-[820px] lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {ordered.map((plan) => {
            const Icon = iconFor(plan);
            const dark = Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                data-featured={dark || undefined}
                className={`group relative flex flex-col rounded-[14px] text-center ring-1 transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_22px_44px_-18px_rgba(0,0,0,.32)] hover:ring-2 hover:ring-brand motion-safe:hover:-translate-y-1.5 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0 ${
                  dark
                    ? "order-first bg-ink text-white ring-ink lg:order-none"
                    : "bg-white text-ink shadow-[0_1px_4px_rgba(0,0,0,.05)] ring-[#e4e4e4]"
                }`}
              >
                <div className="flex flex-col items-center gap-2 px-7 pt-9">
                  <span
                    className={`mb-1 grid size-12 place-items-center rounded-full transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-110 ${
                      dark ? "bg-brand text-ink" : "bg-ink text-brand"
                    }`}
                  >
                    <Icon />
                  </span>
                  <h3 className="text-[19px] leading-tight font-bold">{plan.name}</h3>
                  <span className={`text-sm font-semibold ${dark ? "text-soft" : "text-[#555]"}`}>
                    {plan.modality}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 px-7 pt-6">
                  <p className="text-[48px] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap">
                    {formatPrice(plan.price)}
                    <small
                      className={`ml-1 text-sm font-medium tracking-normal ${dark ? "text-soft" : "text-[#666]"}`}
                    >
                      {plan.unit}
                    </small>
                  </p>
                  {plan.altPrice && (
                    <p className={`text-sm font-semibold ${dark ? "text-soft" : "text-[#333]"}`}>
                      {plan.altPrice}
                    </p>
                  )}
                </div>
                <div className="px-7 pt-4 pb-7">
                  {plan.description && (
                    <p className={`text-[15px] ${dark ? "text-soft" : "text-[#444]"}`}>{plan.description}</p>
                  )}
                </div>
                <ul
                  className={`flex-1 space-y-3 border-t px-7 py-6 text-left ${
                    dark ? "border-graphite-2" : "border-[#eee]"
                  }`}
                >
                  {plan.features.map((f) => (
                    <li key={f} className={`flex gap-3 text-[15px] ${dark ? "text-soft" : "text-[#333]"}`}>
                      <CheckCircleIcon
                        className={`mt-0.5 size-5 shrink-0 ${dark ? "text-brand" : "text-[#c99a00]"}`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto px-7 pb-7">
                  <a
                    href={whatsappLink(
                      whatsappNumber,
                      leadMessage(`me interesa: ${plan.name}${context ? ` (${context})` : ""}`),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="whatsapp-plan"
                    className={`btn w-full ${dark ? "btn-brand" : "btn-dark"}`}
                  >
                    Lo quiero
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <p className="text-page-muted mt-6 text-center text-[13px]">Precios en pesos mexicanos.</p>
      </div>
    </section>
  );
}
