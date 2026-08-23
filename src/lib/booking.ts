import type { BookingRequest, BookingResult } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Handles a completed booking form submission.
 *
 * Today this is a thin adapter that formats the request into a WhatsApp
 * message and hands back a wa.me URL for the UI to open — there is no
 * backend yet. The function signature (`BookingRequest -> Promise<BookingResult>`)
 * is the intended seam: swap the body for a real API/calendar call later
 * without touching `BookingForm` or any other caller.
 */
export async function submitBooking(request: BookingRequest): Promise<BookingResult> {
  try {
    const message = [
      `Hi, I'd like to book an appointment.`,
      `Service: ${request.serviceName}`,
      `Preferred date: ${request.date}`,
      `Preferred time: ${request.time}`,
      `Name: ${request.name}`,
      `Phone: ${request.phone}`,
      request.notes ? `Notes: ${request.notes}` : undefined,
    ]
      .filter(Boolean)
      .join("\n");

    const redirectUrl = buildWhatsAppUrl({ message });
    return { ok: true, redirectUrl };
  } catch {
    return { ok: false, error: "Something went wrong preparing your request. Please try again." };
  }
}
