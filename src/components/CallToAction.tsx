"use client";

import { CalendarCheck, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { LogoMark } from "@/components/Logo";

export default function CallToAction() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section aria-label={t("cta.title")} className="py-16 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-accent-600 to-accent-800 px-6 py-12 md:px-14 md:py-14 shadow-2xl">
          <LogoMark className="absolute -right-10 -bottom-10 w-64 h-64 opacity-10" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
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
                className="inline-flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white text-white px-7 py-4 rounded-full font-bold transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
                {clinic.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
