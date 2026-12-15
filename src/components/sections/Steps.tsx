import type { SiteSettings } from "@/lib/types";

export function Steps({ settings }: { settings: SiteSettings }) {
  const section = settings.sections.steps;
  return (
    <section
      id="como-funciona"
      className="bg-[#f3f2ed] px-[max(5vw,16px)] py-[clamp(72px,8.5vw,120px)] text-[#151515]"
    >
      <div className="container-site grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:max-w-[420px]">
          {section.eyebrow && (
            <p className="mb-4 text-[13px] font-bold tracking-[0.14em] text-[#555555] uppercase">
              {section.eyebrow}
            </p>
          )}
          <h2 className="text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            {section.title}
          </h2>
          <span aria-hidden="true" className="mt-6 mb-6 block h-[3px] w-12 bg-brand" />
          <p className="text-[17px] leading-relaxed text-[#555555]">{settings.stepsLead}</p>
        </div>
        <ol className="border-b border-[#d9d7cf]">
          {settings.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[48px_1fr] gap-x-4 border-t border-[#d9d7cf] py-8 sm:grid-cols-[72px_1fr] sm:gap-x-6"
            >
              <span
                aria-hidden="true"
                className="text-[22px] leading-[1.3] font-medium tracking-[-0.01em] text-[#9a9a96] tabular-nums sm:text-[26px]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[clamp(19px,1.6vw,22px)] leading-snug font-bold text-[#151515]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[56ch] leading-relaxed text-[#555555]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
