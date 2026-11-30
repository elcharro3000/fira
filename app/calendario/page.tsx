"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import { getIntlLocale, getServiceDisplayName, type Locale } from "@/lib/i18n";

interface Slot {
  date: string;
  hour: number;
  minute: number;
  slotId: string;
  className: string;
  serviceId: string;
  available: boolean;
  startsAt: string;
}

const DEFAULT_SERVICE_ID = "reformer-burn";
const STUDIO_TIME_ZONE = "America/Mexico_City";

const copy: Record<Locale, Record<string, string>> = {
  en: {
    title: "Class",
    titleAccent: "calendar",
    subtitle: "Select a class to reserve your spot.",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    loading: "Loading schedule...",
    loadError: "We couldn't load the schedule. Please try again later.",
    empty: "There are no classes scheduled for this week.",
    reserve: "Reserve",
    past: "Past",
    full: "Full",
    available: "Available",
  },
  es: {
    title: "Calendario de",
    titleAccent: "clases",
    subtitle: "Selecciona una clase para reservar tu lugar.",
    previousWeek: "Semana anterior",
    nextWeek: "Semana siguiente",
    loading: "Cargando horarios...",
    loadError: "No pudimos cargar los horarios. Intenta de nuevo más tarde.",
    empty: "No hay clases programadas para esta semana.",
    reserve: "Reservar",
    past: "Pasado",
    full: "Lleno",
    available: "Disponible",
  },
};

function getStudioToday(): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: STUDIO_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day), 12));
}

function toDateKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function getMondayOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
}

function formatSlotTime(hour: number, minute: number, locale: Locale): string {
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2020, 0, 1, hour, minute)));
}

function formatDateRange(monday: Date, locale: Locale): string {
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatRange(monday, sunday);
}

export default function CalendarioPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const text = copy[locale];
  const [monday, setMonday] = useState<Date>(() => getMondayOfWeek(getStudioToday()));
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setUTCDate(monday.getUTCDate() + i);
    return d;
  });

  const fromStr = toDateKey(weekDays[0]);
  const toStr = toDateKey(weekDays[6]);

  const fetchAvailability = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(
        `/api/availability?from=${fromStr}&to=${toStr}&serviceId=${DEFAULT_SERVICE_ID}`,
        { cache: "no-store" },
      );
      if (!res.ok) throw new Error("Availability request failed");
      const data = await res.json();
      if (data.slots) {
        setSlots(data.slots as Slot[]);
      }
    } catch {
      setSlots([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [fromStr, toStr]);

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const prevWeek = () => {
    const d = new Date(monday);
    d.setUTCDate(d.getUTCDate() - 7);
    setMonday(d);
  };

  const nextWeek = () => {
    const d = new Date(monday);
    d.setUTCDate(d.getUTCDate() + 7);
    setMonday(d);
  };

  const handleReservar = (slot: Slot) => {
    router.push(
      `/reserva?serviceId=${slot.serviceId || DEFAULT_SERVICE_ID}&slotId=${encodeURIComponent(slot.slotId)}`,
    );
  };

  const now = new Date();
  const todayKey = toDateKey(getStudioToday());
  const slotsByDateTime = new Map<string, Slot[]>();
  const allTimes = new Set<string>();
  slots.forEach((slot) => {
    const timeKey = `${slot.hour}:${String(slot.minute).padStart(2, "0")}`;
    allTimes.add(timeKey);
    const dateTimeKey = `${slot.date}-${timeKey}`;
    const existing = slotsByDateTime.get(dateTimeKey) ?? [];
    slotsByDateTime.set(dateTimeKey, [...existing, slot]);
  });
  const sortedTimes = Array.from(allTimes).sort((a, b) => {
    const [ah, am] = a.split(":").map(Number);
    const [bh, bm] = b.split(":").map(Number);
    return ah !== bh ? ah - bh : am - bm;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-16 px-2 sm:px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
              {text.title}{" "}
              <span className="font-[family-name:var(--font-playfair)] italic text-coral">
                {text.titleAccent}
              </span>
            </h1>
            <p className="text-warm-gray">
              {text.subtitle}
            </p>
          </div>

          {/* Week navigation */}
          <div className="flex items-center justify-between mb-6 glass-card px-4 py-3">
            <button
              onClick={prevWeek}
              className="flex items-center gap-1 text-sm font-medium text-warm-gray hover:text-coral transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              {text.previousWeek}
            </button>
            <span className="font-semibold text-sm sm:text-base">
              {formatDateRange(monday, locale)}
            </span>
            <button
              onClick={nextWeek}
              className="flex items-center gap-1 text-sm font-medium text-warm-gray hover:text-coral transition-colors"
            >
              {text.nextWeek}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Calendar grid */}
          {loading ? (
            <div className="text-center py-20 text-warm-gray">{text.loading}</div>
          ) : error ? (
            <div className="text-center py-20 text-warm-gray">
              {text.loadError}
            </div>
          ) : sortedTimes.length === 0 ? (
            <div className="text-center py-20 text-warm-gray">
              {text.empty}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-1.5 min-w-[640px]">
                <thead>
                  <tr>
                    {/* Time label column header */}
                    <th className="w-20" />
                    {weekDays.map((day, i) => {
                      const isToday = toDateKey(day) === todayKey;
                      return (
                        <th key={i} className="text-center pb-2">
                          <div
                            className={`text-xs font-medium uppercase tracking-wide ${
                              isToday ? "text-coral" : "text-warm-gray"
                            }`}
                          >
                            {new Intl.DateTimeFormat(getIntlLocale(locale), {
                              weekday: "short",
                              timeZone: "UTC",
                            }).format(day)}
                          </div>
                          <div
                            className={`text-lg font-bold mt-0.5 w-9 h-9 mx-auto flex items-center justify-center rounded-full ${
                              isToday
                                ? "bg-coral text-white"
                                : "text-foreground"
                            }`}
                          >
                            {new Intl.NumberFormat(getIntlLocale(locale)).format(day.getUTCDate())}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {sortedTimes.map((timeStr) => {
                    const [rowH, rowM] = timeStr.split(":").map(Number);
                    return (
                      <tr key={timeStr}>
                        {/* Time label */}
                        <td className="text-right pr-3 text-xs text-warm-gray whitespace-nowrap py-1">
                          {formatSlotTime(rowH, rowM, locale)}
                        </td>
                        {weekDays.map((day, di) => {
                          const dateStr = toDateKey(day);
                          const timeKey = `${rowH}:${String(rowM).padStart(2, "0")}`;
                          const daySlots = slotsByDateTime.get(`${dateStr}-${timeKey}`) ?? [];

                          if (daySlots.length === 0) {
                            return <td key={di} />;
                          }

                          return (
                            <td key={di} className="p-0 align-top">
                              <div className="space-y-1.5">
                                {daySlots.map((slot) => {
                                  const isPast = new Date(slot.startsAt) < now;
                                  const bookable = !isPast && slot.available;

                                  return (
                                    <div
                                      key={slot.slotId}
                                      className={`rounded-xl p-2 text-center transition-all duration-200 ${
                                        bookable
                                          ? "bg-white/70 border border-peach/40 hover:border-coral/50 hover:bg-rose-glow/40 cursor-pointer"
                                          : isPast
                                          ? "bg-white/30 border border-peach/20 opacity-40"
                                          : "bg-coral/10 border border-coral/20 opacity-60"
                                      }`}
                                    >
                                      <p className="text-xs font-medium text-foreground mb-1">
                                        {getServiceDisplayName(
                                          slot.serviceId,
                                          locale,
                                          locale === "es" ? "Clase" : "Class",
                                        )}
                                      </p>
                                      {bookable ? (
                                        <button
                                          onClick={() => handleReservar(slot)}
                                          className="w-full text-xs font-semibold text-coral hover:text-coral-dark transition-colors"
                                        >
                                          {text.reserve}
                                        </button>
                                      ) : (
                                        <span className="text-xs text-warm-gray">
                                          {isPast ? text.past : text.full}
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 justify-center text-xs text-warm-gray">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-white border border-peach/40" />
              {text.available}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-coral/10 border border-coral/20" />
              {text.full}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-white/30 border border-peach/20 opacity-40" />
              {text.past}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
