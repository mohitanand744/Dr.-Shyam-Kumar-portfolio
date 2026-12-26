"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CalendarCheck, Phone, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { LogoMark } from "@/components/Logo";
import { EASE_SMOOTH, VIEWPORT_ONCE } from "@/components/MotionPrimitives";

export default function CallToAction() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section aria-label={t("cta.title")} className="py-6 md:py-8 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_SMOOTH }}
          className="relative overflow-hidden rounded-[2.5rem] bg-accent-800 px-6 py-12 md:px-14 md:py-16 shadow-2xl"
        >
          <Image
            src="/images/rehabilitation.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-[center_45%]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent-900/95 via-accent-800/80 to-accent-900/60"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -right-10 -bottom-10 opacity-10" aria-hidden="true">
            <LogoMark className="w-64 h-64" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">{t("cta.title")}</h2>
              <p className="text-lg text-accent-50">{t("cta.text")}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={openConsultation}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-primary-950 hover:bg-accent-50 px-8 h-14 rounded-full font-extrabold text-[0.95rem] shadow-xl shadow-black/20 ring-1 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.98] whitespace-nowrap"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-600 text-white shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <CalendarCheck size={16} aria-hidden="true" />
                </span>
                {t("cta.button")}
                <ArrowRight size={17} className="text-accent-700 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <div className="w-full sm:w-auto flex flex-col gap-2">
                <a
                  href={`tel:${clinic.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 border border-white/60 bg-accent-950/30 hover:bg-white/15 hover:border-white text-white px-5 py-2 rounded-full font-bold text-sm backdrop-blur-xs transition-all whitespace-nowrap"
                >
                  <Phone size={14} className="text-accent-200" aria-hidden="true" />
                  {clinic.phone}
                </a>
                <a
                  href={`tel:${clinic.phone2Raw}`}
                  className="inline-flex items-center justify-center gap-2 border border-white/60 bg-accent-950/30 hover:bg-white/15 hover:border-white text-white px-5 py-2 rounded-full font-bold text-sm backdrop-blur-xs transition-all whitespace-nowrap"
                >
                  <Phone size={14} className="text-accent-200" aria-hidden="true" />
                  {clinic.phone2}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
