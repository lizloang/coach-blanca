import type { Faq as FaqItem, SectionText } from "@/lib/types";

export function Faq({ faqs, section }: { faqs: FaqItem[]; section: SectionText }) {
  return (
    <section id="preguntas" data-bg="ink" className="band">
      <div className="container-site">
        <h2 className="h-section">
          {section.title}
          {section.highlight && <span className="text-brand"> {section.highlight}</span>}
        </h2>
        <div>
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-line">
              <summary className="flex min-h-11 cursor-pointer list-none justify-between gap-4 py-4.5 text-lg leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="text-[26px] leading-none text-brand group-open:hidden">
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-[26px] leading-none text-brand group-open:inline"
                >
                  –
                </span>
              </summary>
              <p className="mb-4 max-w-[70ch] text-soft">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
