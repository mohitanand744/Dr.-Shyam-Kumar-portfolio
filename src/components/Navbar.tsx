"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone, MapPin, Menu, X, Languages, Clock, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import Logo from "@/components/Logo";

export const NAV_LINKS = [
  { href: "#services", key: "navbar.navServices" },
  { href: "#treatments", key: "navbar.navTreatments" },
  { href: "#team", key: "navbar.navTeam" },
  { href: "#facilities", key: "navbar.navFacilities" },
  { href: "#testimonials", key: "navbar.navReviews" },
  { href: "#contact", key: "navbar.navContact" },
];

function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, toggleLanguage, t } = useLanguage();
  const btn = (code: "en" | "hi", label: string) => (
    <button
      type="button"
      onClick={() => language !== code && toggleLanguage()}
      aria-pressed={language === code}
      aria-label={code === "en" ? "English" : "हिन्दी"}
      lang={code}
      className={`px-2.5 py-1 min-h-6 text-[10px] sm:text-xs font-bold transition-all rounded-full ${
        language === code ? "bg-primary-800 text-white shadow-sm" : "text-slate-600 hover:text-primary-700"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t("a11y.language")} className={`flex items-center gap-1 bg-slate-50 p-1 rounded-full border border-slate-200 ${className}`}>
      <Languages size={14} className="ml-1 text-slate-500" aria-hidden="true" />
      {btn("en", "EN")}
      {btn("hi", "हिं")}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-md" : "shadow-sm"}`}>
      {/* Top bar */}
      <div className="hidden md:block bg-primary-900 text-primary-100 text-sm">
        <div className="container mx-auto max-w-7xl px-4 py-2 flex justify-between items-center gap-4">
          <p className="font-medium text-primary-100/90">{t("navbar.topNote")}</p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-accent-300" aria-hidden="true" />
              {t("common.hoursShort")}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-accent-300" aria-hidden="true" />
              {t("common.addressShort")}
            </span>
            <a href={`tel:${clinic.phoneRaw}`} className="flex items-center gap-1.5 font-semibold text-white hover:text-accent-200">
              <Phone size={14} className="text-accent-300" aria-hidden="true" />
              {clinic.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav aria-label={t("a11y.mainNav")} className="container mx-auto max-w-7xl px-4 py-3">
        <div className="flex justify-between items-center gap-4">
          <Logo title={t("common.clinicName")} subtitle={t("common.clinicType")} onClick={close} />

          <div className="hidden xl:flex items-center gap-6 font-semibold text-slate-600 text-[0.95rem] whitespace-nowrap">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-primary-700 transition-colors py-2">
                {t(l.key)}
              </Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={openConsultation}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-accent-600 hover:bg-accent-700 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              {t("common.bookAppointment")}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="xl:hidden flex items-center gap-2">
            <LanguageToggle />
            <a
              href={`tel:${clinic.phoneRaw}`}
              className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full bg-accent-50 text-accent-700"
              aria-label={`${t("common.callNow")} ${clinic.phone}`}
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-full text-primary-900 hover:bg-slate-100"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? t("navbar.closeMenu") : t("navbar.menu")}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`xl:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-4 py-4 gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="px-4 py-3 text-slate-700 font-semibold rounded-xl hover:bg-primary-50 hover:text-primary-800 transition-colors"
            >
              {t(l.key)}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-slate-100">
            <a
              href={`tel:${clinic.phoneRaw}`}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-primary-200 text-primary-800 font-bold"
            >
              <Phone size={18} aria-hidden="true" />
              {t("common.callNow")}
            </a>
            <button
              type="button"
              onClick={() => {
                close();
                openConsultation();
              }}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-accent-600 text-white font-bold shadow-md"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              {t("mobileBar.book")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
