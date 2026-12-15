import type { SiteSettings } from "@/lib/types";

export function Steps({ settings }: { settings: SiteSettings }) {
  return (
    <section id="como-funciona" className="band">
      <div className="container-site">
        <h2 className="h-section">
          {settings.sections.steps.title}{" "}
          {settings.sections.steps.highlight && (
            <span className="text-brand">{settings.sections.steps.highlight}</span>
          )}
        </h2>
        <p className="lead">{settings.stepsLead}</p>
        <ol className="mt-7.5 grid gap-4 md:grid-cols-3">
          {settings.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-graphite p-6.5"
            >
              <span
                aria-hidden="true"
                className="text-[44px] leading-none font-extrabold tracking-[-0.03em] text-brand"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[19px] leading-tight font-bold">{step.title}</h3>
              <p className="text-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
