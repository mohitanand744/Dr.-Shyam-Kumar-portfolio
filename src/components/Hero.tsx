"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Phone, CalendarCheck, Leaf } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

export default function Hero() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section id="hero" className="relative overflow-clip bg-gradient-to-b from-primary-50 via-white to-white">
      {/* Soft decorative shapes */}
      <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-accent-100/60 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-40 -left-40 w-[420px] h-[420px] rounded-full bg-primary-100/70 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto max-w-7xl px-4 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-50 text-accent-800 text-sm font-semibold border border-accent-100 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
              </span>
              {t("hero.badge")}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-950 leading-[1.08] tracking-tight mb-6"
            >
              <span className="block text-sm sm:text-base font-bold uppercase tracking-[0.15em] text-primary-700 leading-normal mb-3">
                {t("hero.headingKicker")}
              </span>
              {t("hero.heading1")}
              <br />
              <span className="text-accent-600">{t("hero.heading2")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_SMOOTH }}
              className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_SMOOTH }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
            >
              <button
                type="button"
                onClick={openConsultation}
                className="group inline-flex justify-center items-center gap-2 bg-accent-600 hover:bg-accent-700 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-accent-600/20 transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <CalendarCheck size={20} aria-hidden="true" />
                {t("common.bookAppointment")}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </button>
              <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-white text-primary-900 border border-primary-200 hover:border-primary-400 px-5 py-3.5 rounded-full text-sm sm:text-base font-bold shadow-sm transition-all">
                <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-accent-700 whitespace-nowrap">
                  <Phone size={16} className="text-accent-600" aria-hidden="true" />
                  {clinic.phone}
                </a>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <a href={`tel:${clinic.phone2Raw}`} className="inline-flex items-center gap-1.5 hover:text-accent-700 whitespace-nowrap">
                  {clinic.phone2}
                </a>
              </div>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_SMOOTH }}
              className="flex flex-wrap gap-x-6 gap-y-3 justify-center lg:justify-start text-sm font-semibold text-slate-700"
            >
              {["hero.trust1", "hero.trust2", "hero.trust3"].map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent-600" aria-hidden="true" />
                  {t(k)}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_SMOOTH }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-primary-800" aria-hidden="true" />
            <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/hero-clinic.jpg"
                alt={t("facilities.img1")}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[center_20%]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.42, ease: EASE_SMOOTH },
                y: { duration: 5, delay: 0.9, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute -bottom-6 left-4 sm:-left-6 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 flex items-center gap-3 max-w-[15rem]"
            >
              <div className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                <CalendarCheck size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-primary-950 text-sm">{t("hero.cardTitle")}</p>
                <p className="text-xs text-slate-500">{t("hero.cardText")}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5, ease: EASE_SMOOTH },
                y: { duration: 5.5, delay: 1.1, repeat: Infinity, ease: "easeInOut" },
              }}
              className="hidden sm:flex absolute -top-5 right-4 lg:-right-4 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 items-center gap-3 max-w-[15rem]"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                <Leaf size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-primary-950 text-sm">{t("hero.card2Title")}</p>
                <p className="text-xs text-slate-500">{t("hero.card2Text")}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
