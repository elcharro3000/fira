import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { cookies } from "next/headers";
import LanguageProvider from "@/components/LanguageProvider";
import ThemeManager from "@/components/ThemeManager";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  const english = locale === "en";
  const title = english
    ? "FIRA Wellness Club | Pilates in Polanco"
    : "FIRA Wellness Club | Pilates en Polanco";
  const description = english
    ? "Take the first step beyond your limits with FIRA Wellness Club. Reformer Pilates in Polanco, Mexico City."
    : "Da el primer paso más allá de tus límites con FIRA Wellness Club. Pilates reformer en Polanco, Ciudad de México.";

  return {
    metadataBase: new URL("https://www.firawellness.com"),
    title,
    description,
    keywords: ["pilates", "wellness", "polanco", "reformer", "FIRA", "Mexico City"],
    icons: {
      icon: "/FIRA LOGO.avif",
      apple: "/FIRA LOGO.avif",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: english ? "en_US" : "es_MX",
      images: [
        {
          url: "/FIRA LOGO.avif",
          width: 800,
          height: 400,
          alt: "FIRA Wellness Club",
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE)?.value);

  return (
    <html lang={locale} className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <ThemeManager />
        <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
