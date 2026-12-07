import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

type Props = {
  number: string;
  /** Appended to EMPEZAR so Blanca knows where the lead came from. */
  context?: string;
  variant?: "brand" | "dark";
  icon?: boolean;
  className?: string;
  children?: ReactNode;
};

export function WhatsAppButton({
  number,
  context,
  variant = "brand",
  icon = true,
  className = "",
  children,
}: Props) {
  return (
    <a
      href={whatsappLink(number, leadMessage(context))}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variant === "brand" ? "btn-brand" : "btn-dark"} ${className}`}
      data-cta="whatsapp"
    >
      {icon && <WhatsAppIcon />}
      {children ?? "Escríbeme EMPEZAR"}
    </a>
  );
}
