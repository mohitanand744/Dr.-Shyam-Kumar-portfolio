"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Home, CalendarCheck, Phone, ArrowRight, Activity, Bone, Trophy, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { LogoMark } from "@/components/Logo";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

const QUICK_SERVICES = [
  { key: "ortho", Icon: Bone },
  { key: "spine", Icon: Activity },
  { key: "sports", Icon: Trophy },
  { key: "home", Icon: Home },
] as const;

export default function NotFoundContent() {
  const { language, t } = useLanguage();
  const { openConsultation } = useModal();
  const hi = language === "hi";

  return (
    <section className="relative overflow-clip bg-gradient-to-b from-primary-50/70 via-white to-white py-20 md:py-28 min-h-[72vh] flex items-center">
      {/* Architectural grid boxes + ambient glow background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(31, 68, 57, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 68, 57, 0.06) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse 75% 65% at 50% 42%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 42%, #000 35%, transparent 100%)",
          }}
        />
        <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-primary-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-accent-100/65 blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
        {/* Emblem + stylized 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_SMOOTH }}
          className="inline-flex items-center justify-center gap-2 sm:gap-4 mb-6 select-none"
          aria-hidden="true"
        >
          <span className="text-7xl sm:text-8xl md:text-[7.5rem] font-extrabold leading-none tracking-tight text-primary-900">
            4
          </span>
          <span className="relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center rounded-full bg-white border-4 border-accent-200 shadow-xl shadow-primary-950/10">
            <LogoMark className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20" />
          </span>
          <span className="text-7xl sm:text-8xl md:text-[7.5rem] font-extrabold leading-none tracking-tight text-accent-600">
            4
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-accent-50 border border-accent-100 px-3.5 py-1 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-accent-800 mb-4">
            {hi ? "पेज नहीं मिला" : "Page not found"}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-950 tracking-tight leading-tight mb-4">
            {hi ? "हम आपकी रिकवरी की राह नहीं खोने देंगे" : "Let's get you back on track"}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-9">
            {hi
              ? "जो पेज आप खोज रहे हैं वह हट गया है, नाम बदल गया है या अभी उपलब्ध नहीं है। आप होमपेज पर लौट सकते हैं या नीचे से हमारी मुख्य सेवाएं देख सकते हैं।"
              : "The page you are looking for may have moved, been renamed, or doesn't exist. Head back to the homepage or explore our physiotherapy services below."}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 mb-12">
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary-800 hover:bg-primary-900 text-white px-7 py-3.5 font-bold shadow-lg shadow-primary-900/15 transition-all hover:-translate-y-0.5"
            >
              <Home size={18} aria-hidden="true" />
              {hi ? "होमपेज पर जाएं" : "Back to Home"}
            </Link>
            <button
              type="button"
              onClick={openConsultation}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-7 py-3.5 font-bold shadow-md transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              {t("common.bookAppointment")}
            </button>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-primary-200 bg-white hover:border-primary-400 text-primary-900 px-5 py-3.5 font-bold shadow-xs transition-colors">
              <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-accent-700 whitespace-nowrap">
                <Phone size={17} className="text-accent-600" aria-hidden="true" />
                {clinic.phone}
              </a>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <a href={`tel:${clinic.phone2Raw}`} className="hover:text-accent-700 whitespace-nowrap">
                {clinic.phone2}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Helpful quick links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_SMOOTH }}
          className="rounded-[2rem] bg-white/90 backdrop-blur-xs border border-slate-200/80 shadow-xl shadow-primary-950/5 p-6 sm:p-8 text-left"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2 className="text-lg font-extrabold text-primary-950">
              {hi ? "लोकप्रिय सेवाएं देखें" : "Popular physiotherapy services"}
            </h2>
            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-700 hover:text-accent-700 transition-colors"
            >
              {hi ? "सभी सेवाएं" : "View all services"}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {QUICK_SERVICES.map(({ key, Icon }) => (
              <Link
                key={key}
                href={`/services/${key}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/80 hover:bg-white hover:border-accent-200 hover:shadow-md p-4 transition-all"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-accent-600 group-hover:bg-accent-600 group-hover:text-white shadow-xs transition-colors shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-primary-950 text-sm sm:text-base truncate">
                    {t(`services.${key}.title`)}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">{t(`services.${key}.text`)}</span>
                </span>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-accent-600 group-hover:translate-x-1 transition-all shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <p className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500 text-center">
            <MapPin size={14} className="text-accent-600 shrink-0" aria-hidden="true" />
            {t("common.addressShort")} · {t("common.hoursShort")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
