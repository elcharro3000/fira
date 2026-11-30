import { Resend } from "resend";
import { RESEND_FROM_EMAIL, STUDIO_EMAIL } from "@/lib/constants";
import { getIntlLocale, type Locale } from "@/lib/i18n";

export type BookingEmailPayload = {
  bookingId?: string;
  sessionId: string;
  serviceName: string;
  startsAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  locale: Locale;
};

export type BookingEmailResult = {
  customerEmailSent: boolean;
  studioEmailSent: boolean;
};

export type SendBookingEmailsOptions = {
  sendCustomerEmail?: boolean;
  sendStudioEmail?: boolean;
};

function formatBookingDate(startsAt: string, locale: Locale): string {
  if (!startsAt) return "";
  const parsed = new Date(startsAt);
  if (Number.isNaN(parsed.getTime())) return startsAt;
  return parsed.toLocaleDateString(getIntlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Mexico_City",
  });
}

async function sendPushNotification(
  payload: BookingEmailPayload,
  formattedDate: string
): Promise<void> {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;
  try {
    const headers: Record<string, string> = {
      Title: "Nueva reserva en FIRA",
      Priority: "high",
      Tags: "calendar,tada",
    };
    if (process.env.NTFY_TOKEN) {
      headers.Authorization = `Bearer ${process.env.NTFY_TOKEN}`;
    }
    await fetch(`https://ntfy.sh/${topic}`, {
      method: "POST",
      headers,
      body: `${payload.customerName} | ${payload.serviceName} | ${formattedDate}`,
    });
  } catch (e) {
    console.error("Push notification failed", {
      sessionId: payload.sessionId,
      error: e instanceof Error ? e.message : String(e),
    });
  }
}

export async function sendBookingEmails(
  resend: Resend | null,
  payload: BookingEmailPayload,
  options: SendBookingEmailsOptions = {}
): Promise<BookingEmailResult> {
  const { sendCustomerEmail = true, sendStudioEmail = true } = options;
  const result: BookingEmailResult = {
    customerEmailSent: false,
    studioEmailSent: false,
  };
  const formattedDate = formatBookingDate(payload.startsAt, payload.locale);
  const studioFormattedDate = formatBookingDate(payload.startsAt, "es");
  const customerCopy = payload.locale === "es"
    ? {
        subject: `Reserva confirmada — ${payload.serviceName}`,
        title: "Reserva confirmada ✓",
        greeting: `Hola ${payload.customerName},`,
        message: "Tu clase en FIRA Wellness Club está confirmada.",
        classLabel: "Clase",
        dateLabel: "Fecha y hora",
        addressLabel: "Dirección",
        closing: "Nos vemos en el estudio.",
      }
    : {
        subject: `Reservation confirmed — ${payload.serviceName}`,
        title: "Reservation confirmed ✓",
        greeting: `Hi ${payload.customerName},`,
        message: "Your class at FIRA Wellness Club is confirmed.",
        classLabel: "Class",
        dateLabel: "Date and time",
        addressLabel: "Address",
        closing: "We’ll see you at the studio.",
      };

  // Fire push notification regardless of email config — owner needs instant alerts
  await sendPushNotification(payload, formattedDate);

  if (!resend) {
    console.error("booking email skipped: missing RESEND_API_KEY", {
      sessionId: payload.sessionId,
      bookingId: payload.bookingId,
    });
    return result;
  }
  if (!payload.customerEmail) {
    console.error("booking email skipped: missing customer email", {
      sessionId: payload.sessionId,
      bookingId: payload.bookingId,
    });
    return result;
  }

  if (sendCustomerEmail) {
    try {
      const { error } = await resend.emails.send({
        from: RESEND_FROM_EMAIL,
        to: payload.customerEmail,
        replyTo: STUDIO_EMAIL,
        subject: customerCopy.subject,
        html: `
          <h2 style="color:#E8587A;">${customerCopy.title}</h2>
          <p>${customerCopy.greeting}</p>
          <p>${customerCopy.message}</p>
          <ul>
            <li><strong>${customerCopy.classLabel}:</strong> ${payload.serviceName}</li>
            <li><strong>${customerCopy.dateLabel}:</strong> ${formattedDate}</li>
            <li><strong>${customerCopy.addressLabel}:</strong> Av. Horacio 632, Polanco, Ciudad de México</li>
          </ul>
          <p>${customerCopy.closing}</p>
          <p>— FIRA Wellness Club</p>
        `,
      });
      if (error) {
        console.error("Client confirmation email rejected", {
          sessionId: payload.sessionId,
          bookingId: payload.bookingId,
          to: payload.customerEmail,
          from: RESEND_FROM_EMAIL,
          error,
        });
      } else {
        result.customerEmailSent = true;
      }
    } catch (e) {
      console.error("Client confirmation email failed", {
        sessionId: payload.sessionId,
        bookingId: payload.bookingId,
        to: payload.customerEmail,
        from: RESEND_FROM_EMAIL,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  }

  if (sendStudioEmail) {
    try {
      const { error } = await resend.emails.send({
        from: RESEND_FROM_EMAIL,
        to: STUDIO_EMAIL,
        subject: `Nueva reserva: ${payload.customerName} — ${payload.serviceName}`,
        html: `
          <h2>Nueva reserva</h2>
          <p><strong>Cliente:</strong> ${payload.customerName}</p>
          <p><strong>Email:</strong> ${payload.customerEmail}</p>
          <p><strong>Teléfono:</strong> ${payload.customerPhone}</p>
          <p><strong>Clase:</strong> ${payload.serviceName}</p>
          <p><strong>Fecha y hora:</strong> ${studioFormattedDate}</p>
          <p><strong>Session Stripe:</strong> ${payload.sessionId}</p>
        `,
      });
      if (error) {
        console.error("Studio notification email rejected", {
          sessionId: payload.sessionId,
          bookingId: payload.bookingId,
          to: STUDIO_EMAIL,
          from: RESEND_FROM_EMAIL,
          error,
        });
      } else {
        result.studioEmailSent = true;
      }
    } catch (e) {
      console.error("Studio notification email failed", {
        sessionId: payload.sessionId,
        bookingId: payload.bookingId,
        to: STUDIO_EMAIL,
        from: RESEND_FROM_EMAIL,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  }

  return result;
}
