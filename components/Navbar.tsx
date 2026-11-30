"use client";

import { useState, useEffect } from "react";
import { BOOKING_URL } from "@/lib/constants";
import { useLanguage } from "@/components/LanguageProvider";

function LanguageToggle({ mobile = false }: { mobile?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="flex items-center rounded-full border border-foreground/10 bg-white/40 p-1"
      aria-label={locale === "en" ? "Choose language" : "Elegir idioma"}
    >
      {(["en", "es"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={`${mobile ? "min-h-11 min-w-12" : "min-h-9 min-w-10"} rounded-full px-2 text-xs font-bold transition-colors ${
            locale === option
              ? "bg-coral text-white shadow-sm"
              : "text-foreground/60 hover:text-coral"
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { locale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const english = locale === "en";
  const navLinks = [
    { label: english ? "Home" : "Inicio", href: "/#inicio" },
    { label: english ? "Classes" : "Clases", href: "/#clases" },
    { label: english ? "Memberships" : "Membresías", href: "/#precios" },
    { label: english ? "Schedule" : "Calendario", href: "/calendario" },
    { label: english ? "Contact" : "Contacto", href: "/#contacto" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl glass-nav transition-all duration-300 ${
        mobileOpen ? "rounded-[2rem]" : "rounded-full"
      } ${
        scrolled ? "shadow-lg shadow-coral/5" : ""
      }`}
    >
      <div className="flex items-center justify-between px-4 py-2 md:px-6 md:py-3">
        {/* Logo */}
        <a href="/" className="flex min-h-11 flex-shrink-0 items-center" aria-label="FIRA Wellness Club">
          <span className="fira-logo fira-logo-nav" aria-hidden="true" />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sm font-medium text-foreground/70 hover:text-coral transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <LanguageToggle />
          <a
            href={BOOKING_URL}
            className="inline-flex min-h-11 items-center gap-2 bg-coral text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-coral-dark transition-colors duration-200 shadow-md shadow-coral/20"
          >
            {english ? "Book a Class" : "Reserva Clase"}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative lg:hidden flex min-h-11 min-w-11 items-center justify-center p-2"
          aria-label={english ? "Toggle menu" : "Abrir o cerrar menú"}
          aria-expanded={mobileOpen}
        >
          <span
            className={`absolute w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden overflow-hidden">
          <div className="flex flex-col items-center gap-4 pb-6 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sm font-medium text-foreground/70 hover:text-coral transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={BOOKING_URL}
                className="inline-flex min-h-11 items-center bg-coral text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-coral-dark transition-colors shadow-md shadow-coral/20"
              >
                {english ? "Book a Class" : "Reserva Clase"}
              </a>
              <LanguageToggle mobile />
          </div>
        </div>
      )}
    </nav>
  );
}
