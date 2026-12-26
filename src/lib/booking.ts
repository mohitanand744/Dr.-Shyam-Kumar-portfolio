import { clinic } from "@/config/clinic";

export interface BookingPayload {
  name: string;
  phone: string;
  age?: string;
  date?: string;
  time?: string;
  visit?: string;
  issue: string;
  subject?: string;
}

/** Shared FormSubmit sender used by both the main BookingForm and the Quick Callback popup. */
export async function submitBookingRequest(payload: BookingPayload) {
  const res = await fetch(clinic.bookingEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: payload.subject ?? `New appointment request: ${payload.name}`,
      _template: "table",
      _captcha: "false",
      Name: payload.name,
      Phone: payload.phone,
      Age: payload.age ?? "",
      "Preferred date": payload.date ?? "",
      "Preferred time": payload.time ?? "",
      "Visit type": payload.visit ?? "",
      Concern: payload.issue,
    }),
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    const detail = body?.message ? ` — ${body.message}` : "";
    throw new Error(`Booking request failed with status ${res.status}${detail}`);
  }

  return res.json().catch(() => null);
}
