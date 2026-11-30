"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

interface TermsSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const terms: Record<"en" | "es", { title: string; updated: string; sections: TermsSection[] }> = {
  en: {
    title: "Terms and Conditions",
    updated: "Last updated: July 2026",
    sections: [
      {
        title: "1. Acceptance of terms",
        paragraphs: [
          "By accessing and using the FIRA Wellness Club website, you agree to comply with these Terms and Conditions. If you do not agree with any part of them, please do not use our services.",
        ],
      },
      {
        title: "2. Service description",
        paragraphs: [
          "FIRA Wellness Club provides an online system to view class schedules, make individual or package reservations, purchase recurring monthly memberships, and manage class credits through a personal dashboard. All classes and services are provided in person at our facilities.",
        ],
      },
      {
        title: "3. Monthly memberships",
        paragraphs: [
          "Memberships are recurring payment plans that include a set number of classes per month or unlimited access, depending on the selected plan. Current prices are:",
          "Billing occurs at the beginning of each billing period through Stripe. The number of classes renews each month. Unused classes do not roll over to the following month unless otherwise stated in the selected membership.",
        ],
        bullets: [
          "Essential — 5 classes/month — $1,600 MXN",
          "Balance — 8 classes/month — $2,400 MXN",
          "Intense — 12 classes/month — $3,360 MXN",
          "Unlimited — unlimited classes/month — $4,500 MXN",
        ],
      },
      {
        title: "4. Class packages",
        paragraphs: [
          "Class packages are prepaid credits purchased as a one-time payment. Each package includes a fixed number of classes that are deducted when a reservation is made. Packages do not currently expire, but FIRA Wellness Club reserves the right to establish a maximum validity period in the future with advance notice to members.",
        ],
      },
      {
        title: "5. Individual classes (drop-in)",
        paragraphs: [
          "Drop-in classes cost $350 MXN each and are purchased through a one-time Stripe payment. Once the reservation is made and payment is confirmed, the class is secured for the selected time.",
        ],
      },
      {
        title: "6. Reservation process",
        paragraphs: [
          "Reservations can be made through the website by selecting the desired class and time. Drop-in classes are paid for at the time of booking through Stripe. For registered members with a package or membership, classes are deducted from available credits. Reservation confirmation is subject to availability at the selected time.",
        ],
      },
      {
        title: "7. Cancellations and refunds",
        paragraphs: [
          "Classes may be canceled at least 4 hours in advance so the credit or space can be reused. Late cancellations or no-shows will result in the loss of the class credit or payment.",
          "Package and membership refunds are evaluated on a case-by-case basis. To request a refund, contact firawellness@gmail.com. Individual drop-in payments are nonrefundable, but the member may cancel within the established window to avoid losing the credit.",
        ],
      },
      {
        title: "8. Payments and payment processor",
        paragraphs: [
          "All payments are processed through Stripe Mexico. FIRA Wellness Club does not store or have access to complete bank card details. Stripe may apply the corresponding fees (3.6% + $3 MXN per domestic card transaction). Prices are listed in Mexican pesos (MXN) and include applicable taxes.",
        ],
      },
      {
        title: "9. Personal data",
        paragraphs: [
          "To provide the service, we collect and store the following information in Supabase, a secure database: name, email address, phone number, purchase history, available credits, and reservation history. This data is used exclusively to operate reservations, notifications, and class access.",
          "We do not share personal information with third parties for advertising or sales purposes. Data may be shared with Stripe as necessary to process payments. By registering or making a purchase, you agree to the processing of your information under these terms.",
        ],
      },
      {
        title: "10. Communications",
        paragraphs: [
          "When you make a reservation, you will receive confirmation emails sent through Resend. The studio also receives phone notifications through ntfy. These communications are part of normal service operations and are not spam or unsolicited marketing.",
        ],
      },
      {
        title: "11. Member account",
        paragraphs: [
          "Registered members may access a personal dashboard to view available credits, reservations, and purchase history. Members are responsible for keeping account credentials confidential. FIRA Wellness Club is not responsible for unauthorized access caused by shared credentials.",
        ],
      },
      {
        title: "12. Liability",
        paragraphs: [
          "FIRA Wellness Club works to keep the website available and functioning correctly but does not guarantee uninterrupted availability. In-person classes are subject to instructor availability and studio conditions. FIRA Wellness Club is not responsible for injuries or damages that occur during class participation. By attending, each participant acknowledges the inherent risks of physical activity.",
        ],
      },
      {
        title: "13. Changes",
        paragraphs: [
          "FIRA Wellness Club reserves the right to change these terms at any time. Changes will be published on this page and, when relevant, registered members will be notified by email.",
        ],
      },
      {
        title: "14. Contact",
        paragraphs: ["If you have questions about these terms, contact us using the information below:"],
        bullets: [
          "Email: firawellness@gmail.com",
          "Address: Av. Horacio 632, Polanco, Mexico City",
          "Instagram: @firawellnessclub",
          "TikTok: @firawellnessclub",
        ],
      },
    ],
  },
  es: {
    title: "Términos y Condiciones",
    updated: "Última actualización: Julio 2026",
    sections: [
      {
        title: "1. Aceptación de los términos",
        paragraphs: [
          "Al acceder y utilizar el sitio web de FIRA Wellness Club, aceptas cumplir con los presentes Términos y Condiciones. Si no estás de acuerdo con alguna parte, te pedimos que no utilices nuestros servicios.",
        ],
      },
      {
        title: "2. Descripción del servicio",
        paragraphs: [
          "FIRA Wellness Club ofrece un sistema en línea para consultar horarios de clases, realizar reservaciones individuales o por paquete, adquirir membresías mensuales recurrentes y gestionar créditos de clase a través de un tablero personal. Todos los servicios se imparten de forma presencial en nuestras instalaciones.",
        ],
      },
      {
        title: "3. Membresías mensuales",
        paragraphs: [
          "Las membresías son planes de pago recurrente que ofrecen un número determinado de clases por mes o acceso ilimitado, según el plan elegido. Los precios actuales son:",
          "El cobro se realiza al inicio de cada periodo de facturación a través de Stripe. El número de clases se renueva cada mes. Las clases no utilizadas dentro del periodo no se acumulan al mes siguiente, a menos que se especifique lo contrario en la membresía contratada.",
        ],
        bullets: [
          "Esencial — 5 clases/mes — $1,600 MXN",
          "Balance — 8 clases/mes — $2,400 MXN",
          "Intenso — 12 clases/mes — $3,360 MXN",
          "Ilimitado — clases ilimitadas/mes — $4,500 MXN",
        ],
      },
      {
        title: "4. Paquetes de clases",
        paragraphs: [
          "Los paquetes de clases son créditos prepagados que se compran como pago único. Cada paquete tiene un número fijo de clases que se descuentan al realizar una reservación. Los paquetes no tienen fecha de vencimiento, pero FIRA Wellness Club se reserva el derecho de establecer una vigencia máxima en el futuro notificando a las usuarias con anticipación.",
        ],
      },
      {
        title: "5. Clases individuales (drop-in)",
        paragraphs: [
          "Las clases sueltas tienen un costo de $350 MXN cada una y se adquieren mediante pago único a través de Stripe. Una vez realizada la reservación y confirmado el pago, la clase queda asegurada en el horario seleccionado.",
        ],
      },
      {
        title: "6. Proceso de reservación",
        paragraphs: [
          "Las reservaciones pueden realizarse a través del sitio web seleccionando la clase y el horario deseado. Para clases sueltas, el pago se realiza en el momento de la reservación a través de Stripe. Para usuarias registradas con paquete o membresía, las clases se descuentan de los créditos disponibles. La confirmación de la reservación está sujeta a la disponibilidad del horario seleccionado.",
        ],
      },
      {
        title: "7. Cancelación y reembolsos",
        paragraphs: [
          "Las clases se pueden cancelar con al menos 4 horas de anticipación para que el crédito o el espacio pueda ser reutilizado. Cancelaciones tardías o inasistencias sin aviso resultarán en la pérdida del crédito de clase o del pago realizado.",
          "Los reembolsos de paquetes y membresías se evalúan caso por caso. Para solicitar un reembolso, contáctanos en firawellness@gmail.com. Una vez realizado el pago de una clase individual (drop-in), no se realizan reembolsos, pero la usuaria puede cancelar dentro del plazo establecido para no perder el crédito.",
        ],
      },
      {
        title: "8. Pagos y procesador de pagos",
        paragraphs: [
          "Todos los pagos se procesan a través de Stripe México. FIRA Wellness Club no almacena ni tiene acceso a los datos completos de tarjetas bancarias. Stripe puede aplicar las comisiones correspondientes (3.6% + $3 MXN por transacción con tarjeta nacional). Los precios están expresados en pesos mexicanos (MXN) e incluyen los impuestos aplicables.",
        ],
      },
      {
        title: "9. Datos personales",
        paragraphs: [
          "Para brindar el servicio, recopilamos y almacenamos en Supabase (base de datos segura) los siguientes datos: nombre, correo electrónico, número de teléfono, historial de compras, créditos disponibles e historial de reservaciones. Estos datos se utilizan exclusivamente para operar el sistema de reservaciones, notificaciones y control de acceso a clases.",
          "No compartimos tus datos personales con terceros para fines publicitarios ni de venta. Los datos pueden ser compartidos con Stripe en la medida necesaria para procesar pagos. Al registrarte o realizar una compra, aceptas el tratamiento de tus datos conforme a estos términos.",
        ],
      },
      {
        title: "10. Comunicaciones",
        paragraphs: [
          "Al realizar una reservación, recibirás correos electrónicos de confirmación enviados a través de Resend. El estudio también recibe notificaciones por teléfono a través del servicio ntfy. Estas comunicaciones son parte del funcionamiento normal del servicio y no constituyen spam ni comunicaciones comerciales no solicitadas.",
        ],
      },
      {
        title: "11. Cuenta de usuaria",
        paragraphs: [
          "Las usuarias registradas pueden acceder a un tablero personal donde consultan sus créditos disponibles, historial de reservaciones y compras. Es responsabilidad de la usuaria mantener la confidencialidad de su cuenta. FIRA Wellness Club no se hace responsable por accesos no autorizados derivados del uso compartido de credenciales.",
        ],
      },
      {
        title: "12. Responsabilidad",
        paragraphs: [
          "FIRA Wellness Club se esfuerza por mantener el sitio disponible y funcionando correctamente, pero no garantiza disponibilidad ininterrumpida. Las clases presenciales están sujetas a disponibilidad de instructores y condiciones del estudio. FIRA Wellness Club no se responsabiliza por lesiones o daños ocurridos durante la práctica de las clases. Al asistir, la usuaria reconoce los riesgos inherentes a la actividad física.",
        ],
      },
      {
        title: "13. Modificaciones",
        paragraphs: [
          "FIRA Wellness Club se reserva el derecho de modificar estos términos en cualquier momento. Los cambios serán publicados en esta página y, cuando sea relevante, se notificará a las usuarias registradas por correo electrónico.",
        ],
      },
      {
        title: "14. Contacto",
        paragraphs: ["Si tienes preguntas sobre estos términos, puedes contactarnos en:"],
        bullets: [
          "Correo: firawellness@gmail.com",
          "Dirección: Av. Horacio 632, Polanco, Ciudad de México",
          "Instagram: @firawellnessclub",
          "TikTok: @firawellnessclub",
        ],
      },
    ],
  },
};

export default function TermsPage() {
  const { locale } = useLanguage();
  const copy = terms[locale];

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.title}</h1>
          <p className="mt-2 text-sm text-warm-gray/60">{copy.updated}</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-warm-gray sm:text-base">
            {copy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-lg font-bold text-foreground">{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={paragraph} className={index > 0 ? "mt-2" : undefined}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="ml-5 mt-2 list-disc space-y-1">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
