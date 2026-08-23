import { business } from "@/config/business";

interface BuildWhatsAppUrlOptions {
  service?: string;
  message?: string;
}

/**
 * Builds a wa.me deep link with a pre-filled, encoded message. This is the
 * single place that knows the wa.me URL format — every WhatsApp CTA in the
 * app should go through this function rather than constructing the link
 * itself, so the number and message format stay consistent everywhere.
 */
export function buildWhatsAppUrl({ service, message }: BuildWhatsAppUrlOptions = {}): string {
  const text =
    message ??
    (service
      ? `Hi ${business.name}, I'd like to book an appointment for ${service}.`
      : `Hi ${business.name}, I'd like to know more about your services.`);

  const params = new URLSearchParams({ text });
  return `https://wa.me/${business.whatsappNumber}?${params.toString()}`;
}

export function buildTelUrl(): string {
  return `tel:${business.phoneDial}`;
}
