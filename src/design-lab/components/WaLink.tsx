import type { AnchorHTMLAttributes, ReactNode } from "react";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  number: string;
  /** Full message; defaults to the lead keyword plus `context`. */
  message?: string;
  /** Where on the page the click came from, so Blanca knows the source. */
  context?: string;
  /** data-cta value for analytics. */
  cta: string;
  children: ReactNode;
};

/** A WhatsApp link that always opens in a new tab and carries the lead keyword. */
export function WaLink({ number, message, context, cta, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={whatsappLink(number, message ?? leadMessage(context))}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={cta}
    >
      {children}
    </a>
  );
}
