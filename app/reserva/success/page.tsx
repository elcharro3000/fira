import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cookies } from "next/headers";
import { confirmBookingAndSendEmails } from "@/lib/confirm-booking";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function ReservaSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  const english = locale === "en";
  if (session_id) {
    // Sends the confirmation emails (idempotent). This is the reliable path
    // that does not depend on the Stripe webhook being configured.
    await confirmBookingAndSendEmails(session_id);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto glass-card p-8 sm:p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral mb-4">
            {english ? "Reservation confirmed" : "Reserva confirmada"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {english ? "Thank you for your payment" : "Gracias por tu pago"}
          </h1>
          <p className="text-warm-gray mb-8 leading-relaxed">
            {english
              ? "Your payment was processed by Stripe. You will receive your class confirmation by email."
              : "Tu pago fue procesado por Stripe. Recibirás la confirmación de tu clase por correo."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="/calendario"
              className="inline-flex justify-center rounded-full border border-coral/30 px-6 py-3 font-semibold text-coral hover:border-coral/60 transition-colors"
            >
              {english ? "View schedule" : "Ver calendario"}
            </a>
            <a
              href="/"
              className="inline-flex justify-center rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-coral-dark transition-colors shadow-md shadow-coral/20"
            >
              {english ? "Back to home" : "Volver al inicio"}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
