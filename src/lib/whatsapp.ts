/** Keyword Blanca asks people to send so she can spot leads from the site. */
export const WA_KEYWORD = "EMPEZAR";

/**
 * Builds a wa.me link with a prefilled message.
 * The number must be digits only in international format (e.g. 5218112345678).
 */
export function whatsappLink(number: string, message: string = WA_KEYWORD): string {
  const digits = number.replace(/\D/g, "");
  if (!digits) throw new Error("WhatsApp number is empty");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Message that tells Blanca where the lead came from. */
export function leadMessage(context?: string): string {
  return context ? `${WA_KEYWORD} - ${context}` : WA_KEYWORD;
}
