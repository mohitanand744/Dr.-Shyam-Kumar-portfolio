"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  MapPin,
  Menu,
  X,
  Languages,
  Clock,
  CalendarCheck,
  ChevronDown,
  ArrowRight,
  Bone,
  Activity,
  Trophy,
  Brain,
  Stethoscope,
  Accessibility,
  Baby,
  Home,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { SERVICE_KEYS } from "@/config/content";
import Logo from "@/components/Logo";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

type ServiceKey = (typeof SERVICE_KEYS)[number];

const SERVICE_ICONS: Record<ServiceKey, typeof Bone> = {
  ortho: Bone,
  spine: Activity,
  sports: Trophy,
  neuro: Brain,
  postop: Stethoscope,
  geriatric: Accessibility,
  pediatric: Baby,
  home: Home,
};

export const NAV_LINKS = [
  { href: "/#treatments", key: "navbar.navTreatments" },
  { href: "/#team", key: "navbar.navTeam" },
  { href: "/#testimonials", key: "navbar.navReviews" },
  { href: "/#contact", key: "navbar.navContact" },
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
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, t } = useLanguage();
  const { openConsultation } = useModal();
  const pathname = usePathname();
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMega = () => {
    clearCloseTimer();
    if (!megaOpen) {
      hoverOpenedAtRef.current = Date.now();
      setMegaOpen(true);
    }
  };

  const toggleMegaByClick = () => {
    clearCloseTimer();
    // Ignore the instant click right after hover opened the menu so it doesn't snap shut.
    if (megaOpen && Date.now() - hoverOpenedAtRef.current < 350) return;
    setMegaOpen((o) => !o);
  };

  const scheduleMegaClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 150);
  };

  const close = () => {
    setIsOpen(false);
    setMegaOpen(false);
    setMobileServicesOpen(false);
  };

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    close();
    if (pathname !== "/" || !href.startsWith("/#")) return;
    const id = href.slice(2);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.history.pushState(null, "", `#${id}`);
    el.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes mobile menu and mega menu.
  useEffect(() => {
    if (!isOpen && !megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, megaOpen]);

  // Click outside closes desktop mega menu.
  useEffect(() => {
    if (!megaOpen) return;
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [megaOpen]);

  useEffect(() => () => clearCloseTimer(), []);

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
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <Phone size={14} className="text-accent-300" aria-hidden="true" />
              <a href={`tel:${clinic.phoneRaw}`} className="hover:text-accent-200 whitespace-nowrap">
                {clinic.phone}
              </a>
              <span className="text-primary-300" aria-hidden="true">/</span>
              <a href={`tel:${clinic.phone2Raw}`} className="hover:text-accent-200 whitespace-nowrap">
                {clinic.phone2}
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav aria-label={t("a11y.mainNav")} className="container mx-auto max-w-7xl px-4 py-3">
        <div className="flex justify-between items-center gap-4">
          <Logo title={t("common.clinicName")} subtitle={t("common.clinicType")} onClick={close} />

          <div className="hidden xl:flex items-center gap-6 font-semibold text-slate-600 text-[0.95rem] whitespace-nowrap">
            {/* Services Mega Menu */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleMegaClose}
            >
              <button
                type="button"
                onClick={toggleMegaByClick}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                aria-controls="services-mega-menu"
                className={`inline-flex items-center gap-1.5 py-2 transition-colors ${
                  megaOpen ? "text-primary-800" : "hover:text-primary-700"
                }`}
              >
                {t("navbar.navServices")}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${megaOpen ? "rotate-180 text-accent-600" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    id="services-mega-menu"
                    role="region"
                    aria-label={t("navbar.navServices")}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98, pointerEvents: "none" }}
                    transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[44rem] whitespace-normal z-50"
                  >
                    <div className="overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-2xl shadow-primary-950/12">
                      <div className="grid grid-cols-2 gap-1.5 p-4">
                        {SERVICE_KEYS.map((key) => {
                          const Icon = SERVICE_ICONS[key];
                          return (
                            <Link
                              key={key}
                              href={`/services/${key}`}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-primary-50/80 transition-colors"
                            >
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors shrink-0">
                                <Icon size={18} aria-hidden="true" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-bold text-primary-950 group-hover:text-primary-800 leading-snug">
                                  {t(`services.${key}.title`)}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5 line-clamp-1 font-normal">
                                  {t(`services.${key}.text`)}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between gap-4 bg-slate-50 border-t border-slate-100 px-5 py-3">
                        <Link
                          href="/#services"
                          onClick={(e) => handleHashClick(e, "/#services")}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-800 hover:text-accent-700 transition-colors"
                        >
                          {language === "hi" ? "सभी सेवाएं देखें" : "View all services"}
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaOpen(false);
                            openConsultation();
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-4 py-1.5 text-xs font-bold shadow-sm transition-colors"
                        >
                          <CalendarCheck size={14} aria-hidden="true" />
                          {t("common.bookAppointment")}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => handleHashClick(e, l.href)}
                className="hover:text-primary-700 transition-colors py-2"
              >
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
        className={`xl:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl overflow-y-auto transition-all duration-300 ${
          isOpen ? "max-h-[calc(100vh-5rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-4 py-4 gap-1">
          {/* Expandable Services accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((o) => !o)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between px-4 py-3 text-slate-700 font-semibold rounded-xl hover:bg-primary-50 hover:text-primary-800 transition-colors"
            >
              <span>{t("navbar.navServices")}</span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-accent-600" : ""}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {mobileServicesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                  className="overflow-hidden"
                >
                  <div className="grid sm:grid-cols-2 gap-1 px-2 pb-2 pt-1">
                    {SERVICE_KEYS.map((key) => {
                      const Icon = SERVICE_ICONS[key];
                      return (
                        <Link
                          key={key}
                          href={`/services/${key}`}
                          onClick={close}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-primary-50 transition-colors"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-accent-600 shadow-xs shrink-0">
                            <Icon size={16} aria-hidden="true" />
                          </span>
                          <span className="text-sm font-semibold text-primary-950">{t(`services.${key}.title`)}</span>
                        </Link>
                      );
                    })}
                    <Link
                      href="/#services"
                      onClick={(e) => handleHashClick(e, "/#services")}
                      className="sm:col-span-2 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-primary-800 hover:text-accent-700"
                    >
                      {language === "hi" ? "सभी सेवाएं देखें" : "View all services"}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={(e) => handleHashClick(e, l.href)}
              className="px-4 py-3 text-slate-700 font-semibold rounded-xl hover:bg-primary-50 hover:text-primary-800 transition-colors"
            >
              {t(l.key)}
            </Link>
          ))}
          <div className="grid grid-cols-[auto_1fr] gap-2.5 pt-3 mt-2 border-t border-slate-100">
            <a
              href={`tel:${clinic.phoneRaw}`}
              className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap px-3.5 sm:px-4 py-3 rounded-full border border-primary-200 text-primary-800 text-sm sm:text-base font-bold"
            >
              <Phone size={18} className="shrink-0" aria-hidden="true" />
              {t("common.callNow")}
            </a>
            <button
              type="button"
              onClick={() => {
                close();
                openConsultation();
              }}
              className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap px-3.5 sm:px-4 py-3 rounded-full bg-accent-600 text-white text-sm sm:text-base font-bold shadow-md"
            >
              <CalendarCheck size={18} className="shrink-0" aria-hidden="true" />
              {t("mobileBar.book")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
