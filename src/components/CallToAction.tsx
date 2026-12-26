"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CalendarCheck, Phone } from "lucide-react";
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
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={openConsultation}
                className="inline-flex items-center justify-center gap-2 bg-white text-accent-800 hover:bg-accent-50 px-7 py-4 rounded-full font-bold shadow-lg transition-colors"
              >
                <CalendarCheck size={20} aria-hidden="true" />
                {t("cta.button")}
              </button>
              <a
                href={`tel:${clinic.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/70 bg-accent-900/25 hover:bg-white/10 hover:border-white text-white px-7 py-4 rounded-full font-bold backdrop-blur-[2px] transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
                {clinic.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
