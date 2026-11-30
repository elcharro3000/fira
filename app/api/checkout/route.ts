import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createBooking, getPaidBookingsForSlot, updateBookingStatus } from "@/lib/bookings-store";
import { getSheetScheduleSlots } from "@/lib/google-sheets-schedule";
import { getServiceDisplayName, type Locale } from "@/lib/i18n";
import { SERVICES, getSlotStartsAt, slotFromId } from "@/lib/schedule";

interface CheckoutRequestBody {
  serviceId?: string;
  slotId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  locale?: string;
}

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function getStripe(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  return secretKey ? new Stripe(secretKey) : null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return errorResponse("STRIPE_NOT_CONFIGURED", 500);
  }

  let body: CheckoutRequestBody;
  try {
    body = (await request.json()) as CheckoutRequestBody;
  } catch {
    return errorResponse("INVALID_REQUEST_BODY", 400);
  }
  if (body.locale !== "en" && body.locale !== "es") {
    return errorResponse("INVALID_LOCALE", 400);
  }
  const locale: Locale = body.locale;
  const serviceId = body.serviceId ?? "reformer-burn";
  const service = SERVICES.find((item) => item.id === serviceId);
  const slotId = body.slotId ?? "";
  const customerName = body.customerName?.trim() ?? "";
  const customerEmail = body.customerEmail?.trim() ?? "";
  const customerPhone = body.customerPhone?.trim() ?? "";

  if (!service) {
    return errorResponse("INVALID_SERVICE", 400);
  }

  if (!slotId || !customerName || !isValidEmail(customerEmail) || !customerPhone) {
    return errorResponse("MISSING_RESERVATION_DETAILS", 400);
  }

  const slot = slotFromId(slotId);
  if (!slot.date) {
    return errorResponse("INVALID_SLOT", 400);
  }

  let scheduleSlot;
  try {
    const from = new Date(`${slot.date}T00:00:00`);
    const to = new Date(`${slot.date}T23:59:59`);
    scheduleSlot = (await getSheetScheduleSlots(from, to)).find(
      (item) => item.slotId === slotId,
    );
  } catch {
    return errorResponse("CHECKOUT_FAILED", 500);
  }

  if (!scheduleSlot) {
    return errorResponse("SLOT_UNAVAILABLE", 409);
  }

  const startsAt = getSlotStartsAt(slot.date, slot.hour, slot.minute);
  if (startsAt < new Date()) {
    return errorResponse("SLOT_IN_PAST", 409);
  }

  if (getPaidBookingsForSlot(slotId).length >= scheduleSlot.capacity) {
    return errorResponse("SLOT_FULL", 409);
  }

  const serviceName = getServiceDisplayName(service.id, locale, service.name);

  const booking = createBooking({
    serviceId: service.id,
    serviceName,
    slotId,
    startsAt: startsAt.toISOString(),
    customerName,
    customerEmail,
    customerPhone,
    amountCents: service.priceCents,
    currency: "mxn",
    stripeSessionId: null,
    status: "pending",
  });

  const origin = request.nextUrl.origin;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale,
      customer_email: customerEmail,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "mxn",
            unit_amount: service.priceCents,
            product_data: {
              name: serviceName,
              description: "FIRA Wellness Club",
              metadata: {
                serviceId: service.id,
                serviceName,
                locale,
              },
            },
          },
        },
      ],
      metadata: {
        bookingId: booking.id,
        serviceId: service.id,
        serviceName,
        slotId,
        startsAt: startsAt.toISOString(),
        customerName,
        customerEmail,
        customerPhone,
        locale,
      },
      success_url: `${origin}/reserva/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/reserva?serviceId=${encodeURIComponent(service.id)}&slotId=${encodeURIComponent(slotId)}&cancelled=1`,
    });

    if (!session.url) {
      return errorResponse("CHECKOUT_FAILED", 502);
    }

    updateBookingStatus(booking.id, "pending", session.id);
    return NextResponse.json({ url: session.url });
  } catch {
    return errorResponse("CHECKOUT_FAILED", 502);
  }
}
