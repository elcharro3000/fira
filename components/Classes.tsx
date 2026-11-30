"use client";

import { useLanguage } from "@/components/LanguageProvider";

interface ClassDetails {
  name: string;
  serviceId: string;
  active: boolean;
  description: string;
  intensity: string;
  icon: string;
  intro?: string;
  tagline?: string;
}

const classes: ClassDetails[] = [
  {
    name: "Core Sculpt",
    serviceId: "core-sculpt",
    active: false,
    description:
      "Fortalece el centro del cuerpo con movimientos precisos y controlados. Mejora postura, estabilidad y conexión mente–cuerpo.",
    intensity: "Media",
    icon: "🎯",
  },
  {
    name: "Lower Body Burn",
    serviceId: "lower-body-burn",
    active: false,
    description:
      "Trabajo profundo de piernas y glúteos con enfoque en control y resistencia. Intenso, lento y altamente efectivo.",
    intensity: "Alta",
    icon: "🔥",
  },
  {
    name: "Full Body Burn",
    serviceId: "full-body-burn",
    active: false,
    description:
      "Entrenamiento completo que activa todo el cuerpo de forma equilibrada. Fuerza, coordinación y energía en una sola sesión.",
    intensity: "Alta",
    icon: "⚡",
  },
  {
    name: "Flow Full Body",
    serviceId: "flow-full-body",
    active: false,
    description:
      "Movimiento continuo y consciente que conecta respiración y fuerza. Ideal para fluir, soltar tensión y recuperar equilibrio.",
    intensity: "Media",
    icon: "🌊",
  },
  {
    name: "Stretching & Meditation",
    serviceId: "stretching-meditation",
    active: false,
    description:
      "Estiramientos suaves y respiración guiada para relajar el cuerpo y la mente. Una pausa consciente para cerrar la semana con calma.",
    intensity: "Baja",
    icon: "🧘",
  },
  {
    name: "Reformer Burn",
    serviceId: "reformer-burn",
    active: false,
    description:
      "Clase intensa y fluida que trabaja todo el cuerpo, combinando fuerza, control y resistencia desde un enfoque consciente.",
    intensity: "Alta",
    icon: "💪",
  },
  {
    name: "REFORMER SCULPT",
    serviceId: "reformer-sculpt",
    active: true,
    intro: "Not your typical Reformer class.",
    description:
      "An elevated, high-intensity Reformer experience combining Pilates precision, dynamic resistance, and sculpt-focused sequences. Designed to challenge your core, build strength, and enhance full-body definition through controlled movements and seamless transitions.",
    tagline: "DEEP CORE. FULL BODY BURN. INTENTIONAL MOVEMENT.",
    intensity: "Alta",
    icon: "💪",
  },
  {
    name: "SCULPT: MODEL TRAINING",
    serviceId: "sculpt-model-training",
    active: true,
    intro: "Not Pilates. Not strength training. Somewhere in between.",
    description:
      "A full-body sculpt experience combining Pilates-inspired movements, light weights, and high-repetition sequences. Designed to build strength, refine posture, and sculpt every muscle through precise, controlled, and intentional movement.",
    tagline: "LOW IMPACT. HIGH BURN. VERY INTENTIONAL.",
    intensity: "Alta",
    icon: "✨",
  },
  {
    name: "STRETCH: RELAX & RESTORE",
    serviceId: "stretch-relax-restore",
    active: true,
    intro: "The art of slowing down.",
    description:
      "A restorative experience designed to release tension, improve flexibility, and reconnect body and mind. Through deep stretching, mindful movement, intentional breathing, and guided meditation, each session invites you to slow down, reset, and find balance.",
    tagline: "SLOW DOWN. LET GO. RESTORE.",
    intensity: "Baja",
    icon: "🌿",
  },
  {
    name: "POWER STRENGTH",
    serviceId: "power-strength",
    active: true,
    intro: "Where strength meets intensity.",
    description:
      "A high-energy, full-body workout combining functional training, explosive movements, and dynamic strength sequences. Designed to build power, boost endurance, and challenge your athletic performance through a powerful mix of strength, cardio, and conditioning. Expect explosive energy, elevated heart rates, and a full-body challenge that pushes you beyond your comfort zone.",
    tagline: "MOVE FASTER. FEEL STRONGER. POWER THROUGH.",
    intensity: "Alta",
    icon: "⚡",
  },
  {
    name: "Yoga y Soundbath",
    serviceId: "yoga-soundbath",
    active: true,
    description:
      "Una sesión para bajar el ritmo, mover el cuerpo con suavidad y cerrar con una experiencia sonora profunda que ayuda a descansar y reconectar.",
    intensity: "Baja",
    icon: "🧘",
  },
];

function IntensityBadge({ level, label }: { level: string; label: string }) {
  const colors: Record<string, string> = {
    Baja: "bg-green-100 text-green-700",
    Media: "bg-amber-100 text-amber-700",
    Alta: "bg-coral/10 text-coral",
  };
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colors[level] || ""}`}>
      {label}
    </span>
  );
}

export default function Classes() {
  const { locale } = useLanguage();
  const copy = locale === "es"
    ? {
        heading: "Nuestras",
        accent: "clases",
        subtitle: "Cada sesión está diseñada para fortalecer, estilizar y equilibrar tu cuerpo de forma inteligente y sostenible.",
        book: "Reserva una clase",
        quote: "Suscribirte no es comprometerte con un entrenamiento. Es elegir un estilo de vida donde tu cuerpo, tu mente y tu energía son prioridad.",
        intensity: { Baja: "Baja", Media: "Media", Alta: "Alta" },
        classes: {
          "reformer-sculpt": {
            intro: "No es la típica clase de Reformer.",
            description: "Una experiencia elevada y de alta intensidad en Reformer que combina la precisión de Pilates, resistencia dinámica y secuencias enfocadas en esculpir. Diseñada para desafiar tu core, desarrollar fuerza y definir todo el cuerpo mediante movimientos controlados y transiciones fluidas.",
            tagline: "CORE PROFUNDO. ACTIVACIÓN TOTAL. MOVIMIENTO INTENCIONAL.",
          },
          "sculpt-model-training": {
            intro: "No es Pilates. No es entrenamiento de fuerza. Es algo intermedio.",
            description: "Una experiencia de cuerpo completo que combina movimientos inspirados en Pilates, pesas ligeras y secuencias de altas repeticiones. Diseñada para desarrollar fuerza, mejorar la postura y esculpir cada músculo mediante movimientos precisos, controlados e intencionales.",
            tagline: "BAJO IMPACTO. ALTA INTENSIDAD. MUY INTENCIONAL.",
          },
          "stretch-relax-restore": {
            intro: "El arte de bajar el ritmo.",
            description: "Una experiencia restaurativa diseñada para liberar tensión, mejorar la flexibilidad y reconectar cuerpo y mente. Mediante estiramientos profundos, movimiento consciente, respiración intencional y meditación guiada, cada sesión te invita a bajar el ritmo, renovarte y encontrar equilibrio.",
            tagline: "BAJA EL RITMO. SUELTA. RESTAURA.",
          },
          "power-strength": {
            intro: "Donde la fuerza se encuentra con la intensidad.",
            description: "Un entrenamiento energético de cuerpo completo que combina trabajo funcional, movimientos explosivos y secuencias dinámicas de fuerza. Diseñado para desarrollar potencia, aumentar la resistencia y desafiar tu rendimiento atlético con una poderosa mezcla de fuerza, cardio y acondicionamiento. Prepárate para una energía explosiva, un ritmo cardiaco elevado y un reto de cuerpo completo que te llevará más allá de tu zona de confort.",
            tagline: "MUÉVETE MÁS RÁPIDO. SIÉNTETE MÁS FUERTE. SUPÉRATE.",
          },
          "yoga-soundbath": {
            name: "Yoga y Soundbath",
            description: "Una sesión para bajar el ritmo, mover el cuerpo con suavidad y cerrar con una experiencia sonora profunda que te ayuda a descansar y reconectar.",
          },
        },
      }
    : {
        heading: "Our",
        accent: "classes",
        subtitle: "Every session is designed to strengthen, sculpt, and balance your body intelligently and sustainably.",
        book: "Book a class",
        quote: "A membership is more than a commitment to a workout. It is choosing a lifestyle where your body, mind, and energy come first.",
        intensity: { Baja: "Low", Media: "Medium", Alta: "High" },
        classes: {
          "reformer-sculpt": {
            intro: "Not your typical Reformer class.",
            description: "An elevated, high-intensity Reformer experience combining Pilates precision, dynamic resistance, and sculpt-focused sequences. Designed to challenge your core, build strength, and enhance full-body definition through controlled movements and seamless transitions.",
            tagline: "DEEP CORE. FULL BODY BURN. INTENTIONAL MOVEMENT.",
          },
          "sculpt-model-training": {
            intro: "Not Pilates. Not strength training. Somewhere in between.",
            description: "A full-body sculpt experience combining Pilates-inspired movements, light weights, and high-repetition sequences. Designed to build strength, refine posture, and sculpt every muscle through precise, controlled, and intentional movement.",
            tagline: "LOW IMPACT. HIGH BURN. VERY INTENTIONAL.",
          },
          "stretch-relax-restore": {
            intro: "The art of slowing down.",
            description: "A restorative experience designed to release tension, improve flexibility, and reconnect body and mind. Through deep stretching, mindful movement, intentional breathing, and guided meditation, each session invites you to slow down, reset, and find balance.",
            tagline: "SLOW DOWN. LET GO. RESTORE.",
          },
          "power-strength": {
            intro: "Where strength meets intensity.",
            description: "A high-energy, full-body workout combining functional training, explosive movements, and dynamic strength sequences. Designed to build power, boost endurance, and challenge your athletic performance through a powerful mix of strength, cardio, and conditioning. Expect explosive energy, elevated heart rates, and a full-body challenge that pushes you beyond your comfort zone.",
            tagline: "MOVE FASTER. FEEL STRONGER. POWER THROUGH.",
          },
          "yoga-soundbath": {
            name: "Yoga & Sound Bath",
            description: "A session designed to help you slow down, move gently, and finish with an immersive sound experience that encourages deep rest and reconnection.",
          },
        },
      };
  const activeClasses = classes.filter((cls) => cls.active).map((cls) => ({
    ...cls,
    ...copy.classes[cls.serviceId as keyof typeof copy.classes],
  }));

  return (
    <section id="clases" className="relative py-24 md:py-32 px-4">
      {/* Background accent */}
      <div className="absolute inset-0 section-glow pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className="reveal-up text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            {copy.heading}{" "}
            <span className="font-[family-name:var(--font-playfair)] italic text-coral">
              {copy.accent}
            </span>
          </h2>
          <p className="text-warm-gray text-base sm:text-lg leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Class Cards - first row of 3, second row of 2 centered */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {activeClasses.map((cls, index) => (
            <div
              key={index}
              className={`reveal-up glass-card p-8 flex flex-col gap-4 transition-all duration-300 group ${
                index >= 3 ? "lg:col-span-1 lg:mx-auto lg:w-full" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{cls.icon}</span>
                <IntensityBadge level={cls.intensity} label={copy.intensity[cls.intensity as keyof typeof copy.intensity]} />
              </div>
              <h3 className="text-xl font-bold">{cls.name}</h3>
              {cls.intro && (
                <p className="font-[family-name:var(--font-playfair)] text-base italic leading-relaxed text-foreground">
                  {cls.intro}
                </p>
              )}
              <p className="text-warm-gray text-sm leading-relaxed flex-grow">
                {cls.description}
              </p>
              {cls.tagline && (
                <p className="text-xs font-bold tracking-[0.14em] text-coral">
                  {cls.tagline}
                </p>
              )}
              <a
                href={`/reserva?serviceId=${cls.serviceId}`}
                className="inline-flex min-h-11 items-center gap-2 text-coral font-semibold text-sm group-hover:gap-3 transition-all duration-300"
              >
                {copy.book}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div
          className="reveal-up text-center mt-16 max-w-3xl mx-auto"
        >
          <blockquote className="text-warm-gray text-base sm:text-lg italic leading-relaxed font-[family-name:var(--font-playfair)]">
            &ldquo;{copy.quote}&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
