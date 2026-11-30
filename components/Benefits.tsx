"use client";

import { useLanguage } from "@/components/LanguageProvider";

const benefitIcons = [
  {
    icon: (
      <svg className="w-8 h-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
  {
    icon: (
      <svg className="w-8 h-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    icon: (
      <svg className="w-8 h-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function Benefits() {
  const { locale } = useLanguage();
  const copy = locale === "es"
    ? {
        heading: "Beneficios de nuestro",
        accent: "método",
        subtitle: "Descubre cómo FIRA transforma tu cuerpo y mente con un enfoque único de bienestar integral.",
        benefits: [
          {
            title: "Un cuerpo más estilizado, alineado y elegante",
            description: "Pilates no abulta los músculos: los estiliza. Trabaja el cuerpo como un todo para crear una figura más alargada, firme y proporcionada. Mejora la postura, fortalece el abdomen y aporta una fuerza natural sin rigidez.",
          },
          {
            title: "Movimiento como ritual, no como castigo",
            description: "Aquí, el movimiento es consciente, nunca un castigo ni una exigencia extrema. Es un ritual de autocuidado, una forma de honrar tu cuerpo y agradecerle todo lo que hace por ti cada día.",
          },
          {
            title: "Más energía y mejor ánimo",
            description: "Al moverte con control y presencia, tu sistema nervioso recupera el equilibrio. El estrés disminuye, el cuerpo se relaja y tu ánimo mejora de forma natural.",
          },
        ],
      }
    : {
        heading: "Benefits of our",
        accent: "method",
        subtitle: "Discover how FIRA transforms your body and mind through a distinctive, holistic approach to wellness.",
        benefits: [
          {
            title: "A longer, aligned, more elegant physique",
            description: "Pilates does not bulk muscles; it lengthens and defines them. By working the body as a whole, it creates a firmer, more balanced silhouette. Posture improves, the core grows stronger, and your body looks naturally powerful without stiffness.",
          },
          {
            title: "Movement as ritual, never punishment",
            description: "Here, movement is mindful, never a punishment or an extreme demand. It is a self-care ritual: a way to honor your body and appreciate everything it carries for you each day.",
          },
          {
            title: "More energy, a brighter mood",
            description: "Moving with control and presence helps regulate your nervous system. Stress eases, the body relaxes, and your mood lifts naturally.",
          },
        ],
      };

  return (
    <section className="relative py-24 md:py-32 px-4">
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

      {/* Cards */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {copy.benefits.map((benefit, index) => (
          <div
            key={index}
            className="reveal-up glass-card p-8 flex flex-col gap-4 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-rose-glow/50 flex items-center justify-center">
              {benefitIcons[index].icon}
            </div>
            <h3 className="text-xl font-bold leading-snug">{benefit.title}</h3>
            <p className="text-warm-gray text-sm leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
