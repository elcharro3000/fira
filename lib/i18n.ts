export type Locale = "en" | "es";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "fira-locale";

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === "es" ? "es" : DEFAULT_LOCALE;
}

export function getIntlLocale(locale: Locale): string {
  return locale === "es" ? "es-MX" : "en-US";
}

const serviceNames: Record<string, Record<Locale, string>> = {
  "core-sculpt": { en: "Core Sculpt", es: "Core Sculpt" },
  "lower-body-burn": { en: "Lower Body Burn", es: "Lower Body Burn" },
  "full-body-burn": { en: "Full Body Burn", es: "Full Body Burn" },
  "flow-full-body": { en: "Flow Full Body", es: "Flow Full Body" },
  "stretching-meditation": {
    en: "Stretching & Meditation",
    es: "Stretching & Meditation",
  },
  "reformer-burn": { en: "Reformer Burn", es: "Reformer Burn" },
  "reformer-sculpt": { en: "Reformer Sculpt", es: "Reformer Sculpt" },
  "stretch-relax-restore": {
    en: "Stretch: Relax & Restore",
    es: "Stretch: Relax & Restore",
  },
  "sculpt-model-training": {
    en: "Sculpt: Model Training",
    es: "Sculpt: Model Training",
  },
  "power-strength": { en: "Power Strength", es: "Power Strength" },
  "yoga-soundbath": { en: "Yoga & Sound Bath", es: "Yoga y Soundbath" },
};

export function getServiceDisplayName(
  serviceId: string,
  locale: Locale,
  fallback = "Class",
): string {
  return serviceNames[serviceId]?.[locale] ?? fallback;
}
