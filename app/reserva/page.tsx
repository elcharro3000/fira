"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import { getIntlLocale, getServiceDisplayName, type Locale } from "@/lib/i18n";
import { getSlotStartsAt } from "@/lib/schedule";

const copy = {
  en: {
    eyebrow: "Reservation",
    confirmTitle: "Confirm your class",
    chooseTitle: "Choose your time",
    confirmDescription: "Enter your details to pay and confirm your spot.",
    chooseDescription: "Select an available time on the calendar to reserve your spot.",
    cancelled: "Payment was cancelled. You can try again whenever you're ready.",
    classLabel: "Class",
    scheduleLabel: "Time",
    pending: "Pending",
    fullName: "Full name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone",
    phonePlaceholder: "55 0000 0000",
    changeTime: "Change time",
    openingPayment: "Opening checkout...",
    payWithStripe: "Pay with Stripe",
    viewCalendar: "View calendar",
    fallbackError: "We couldn't start checkout.",
  },
  es: {
    eyebrow: "Reserva",
    confirmTitle: "Confirma tu clase",
    chooseTitle: "Elige tu horario",
    confirmDescription: "Completa tus datos para pagar y confirmar tu lugar.",
    chooseDescription: "Selecciona un horario disponible en el calendario para reservar tu lugar.",
    cancelled: "El pago fue cancelado. Puedes intentarlo de nuevo cuando quieras.",
    classLabel: "Clase",
    scheduleLabel: "Horario",
    pending: "Pendiente",
    fullName: "Nombre completo",
    namePlaceholder: "Tu nombre",
    email: "Email",
    emailPlaceholder: "tu@email.com",
    phone: "Teléfono",
    phonePlaceholder: "55 0000 0000",
    changeTime: "Cambiar horario",
    openingPayment: "Abriendo pago...",
    payWithStripe: "Pagar con Stripe",
    viewCalendar: "Ver calendario",
    fallbackError: "No pudimos iniciar el pago.",
  },
} satisfies Record<Locale, Record<string, string>>;

const checkoutErrors: Record<Locale, Record<string, string>> = {
  en: {
    STRIPE_NOT_CONFIGURED: "Checkout is temporarily unavailable.",
    INVALID_REQUEST_BODY: "The reservation request is invalid.",
    INVALID_LOCALE: "The selected language is invalid.",
    INVALID_SERVICE: "The selected class is invalid.",
    MISSING_RESERVATION_DETAILS: "Complete all reservation details and enter a valid email.",
    INVALID_SLOT: "The selected time is invalid.",
    SLOT_UNAVAILABLE: "That time is no longer available.",
    SLOT_IN_PAST: "That time has already passed.",
    SLOT_FULL: "That class is full.",
    CHECKOUT_FAILED: "We couldn't start checkout. Please try again.",
  },
  es: {
    STRIPE_NOT_CONFIGURED: "El pago no está disponible temporalmente.",
    INVALID_REQUEST_BODY: "La solicitud de reserva no es válida.",
    INVALID_LOCALE: "El idioma seleccionado no es válido.",
    INVALID_SERVICE: "La clase seleccionada no es válida.",
    MISSING_RESERVATION_DETAILS: "Completa todos los datos de reserva e ingresa un email válido.",
    INVALID_SLOT: "El horario seleccionado no es válido.",
    SLOT_UNAVAILABLE: "Ese horario ya no está disponible.",
    SLOT_IN_PAST: "Ese horario ya pasó.",
    SLOT_FULL: "Esa clase está llena.",
    CHECKOUT_FAILED: "No pudimos iniciar el pago. Intenta de nuevo.",
  },
};

function formatSlot(slotId: string | null, locale: Locale): string | null {
  if (!slotId) return null;

  const [date, time] = slotId.split("T");
  const [timePart] = (time ?? "").split("--");
  const [hourValue, minuteValue] = (timePart ?? "").split(":").map(Number);
  if (!date || Number.isNaN(hourValue) || Number.isNaN(minuteValue)) return null;

  const [year, month, day] = date.split("-").map(Number);
  const startsAt = getSlotStartsAt(date, hourValue, minuteValue);
  const displayDate = new Intl.DateTimeFormat(getIntlLocale(locale), {
    dateStyle: "full",
    timeZone: "America/Mexico_City",
  }).format(new Date(Date.UTC(year, month - 1, day, 12, 0, 0)));
  const displayTime = new Intl.DateTimeFormat(getIntlLocale(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Mexico_City",
  }).format(startsAt);

  return `${displayDate}, ${displayTime}`;
}

function ReservaContent() {
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const text = copy[locale];
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const serviceId = searchParams.get("serviceId") ?? "reformer-burn";
  const slotId = searchParams.get("slotId");
  const cancelled = searchParams.get("cancelled") === "1";
  const serviceName = getServiceDisplayName(serviceId, locale, text.classLabel);
  const slotLabel = formatSlot(slotId, locale);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          slotId,
          customerName,
          customerEmail,
          customerPhone,
          locale,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.url) {
        const code = typeof data.error === "string" ? data.error : "CHECKOUT_FAILED";
        throw new Error(checkoutErrors[locale][code] ?? text.fallbackError);
      }

      window.location.href = data.url;
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : text.fallbackError,
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen pt-28 pb-16 px-4">
      <div className="max-w-2xl mx-auto glass-card p-8 sm:p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral mb-4">
          {text.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          {slotLabel ? text.confirmTitle : text.chooseTitle}
        </h1>
        <p className="text-warm-gray mb-8 leading-relaxed">
          {slotLabel
            ? text.confirmDescription
            : text.chooseDescription}
        </p>

        {cancelled && (
          <div className="mb-6 rounded-2xl border border-coral/20 bg-coral/10 px-4 py-3 text-sm text-coral">
            {text.cancelled}
          </div>
        )}

        <div className="rounded-2xl bg-white/60 border border-peach/40 p-5 mb-8 text-left">
          <div className="flex justify-between gap-4 py-2 border-b border-peach/30">
            <span className="text-warm-gray">{text.classLabel}</span>
            <span className="font-semibold text-right">{serviceName}</span>
          </div>
          <div className="flex justify-between gap-4 py-2">
            <span className="text-warm-gray">{text.scheduleLabel}</span>
            <span className="font-semibold text-right">
              {slotLabel ?? text.pending}
            </span>
          </div>
        </div>

        {slotLabel ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="customerName">
                {text.fullName}
              </label>
              <input
                id="customerName"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
                className="w-full rounded-2xl border border-peach/50 bg-white/70 px-4 py-3 outline-none transition-colors focus:border-coral"
                placeholder={text.namePlaceholder}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="customerEmail">
                {text.email}
              </label>
              <input
                id="customerEmail"
                type="email"
                value={customerEmail}
                onChange={(event) => setCustomerEmail(event.target.value)}
                required
                className="w-full rounded-2xl border border-peach/50 bg-white/70 px-4 py-3 outline-none transition-colors focus:border-coral"
                placeholder={text.emailPlaceholder}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="customerPhone">
                {text.phone}
              </label>
              <input
                id="customerPhone"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                required
                className="w-full rounded-2xl border border-peach/50 bg-white/70 px-4 py-3 outline-none transition-colors focus:border-coral"
                placeholder={text.phonePlaceholder}
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-coral/20 bg-coral/10 px-4 py-3 text-sm text-coral">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a
                href="/calendario"
                className="inline-flex justify-center rounded-full border border-coral/30 px-6 py-3 font-semibold text-coral hover:border-coral/60 transition-colors"
              >
                {text.changeTime}
              </a>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex justify-center rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-coral-dark disabled:cursor-not-allowed disabled:opacity-60 transition-colors shadow-md shadow-coral/20"
              >
                {submitting ? text.openingPayment : text.payWithStripe}
              </button>
            </div>
          </form>
        ) : (
          <a
            href="/calendario"
            className="inline-flex justify-center rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-coral-dark transition-colors shadow-md shadow-coral/20"
          >
            {text.viewCalendar}
          </a>
        )}
      </div>
    </main>
  );
}

export default function ReservaPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={null}>
        <ReservaContent />
      </Suspense>
    </>
  );
}
