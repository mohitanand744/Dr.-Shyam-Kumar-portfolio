"use client";

import { Bone, Activity, Trophy, Brain, Stethoscope, Accessibility, Baby, Home, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import SectionHeading from "@/components/SectionHeading";
import { SERVICE_KEYS } from "@/config/content";

const ICONS = {
  ortho: Bone,
  spine: Activity,
  sports: Trophy,
  neuro: Brain,
  postop: Stethoscope,
  geriatric: Accessibility,
  pediatric: Baby,
  home: Home,
};

export default function Services() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section id="services" aria-labelledby="services-title" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          id="services-title"
          eyebrow={t("services.subtitle")}
          title={t("services.title")}
          description={t("services.description")}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_KEYS.map((key) => {
            const Icon = ICONS[key];
            return (
              <article
                key={key}
                className="group relative bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-100 hover:border-accent-200 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-accent-600 text-accent-600 group-hover:text-white shadow-sm flex items-center justify-center mb-5 transition-colors">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-primary-950 mb-2">{t(`services.${key}.title`)}</h3>
                <p className="text-slate-600 text-[0.95rem] leading-relaxed flex-grow">{t(`services.${key}.text`)}</p>
                <button
                  type="button"
                  onClick={openConsultation}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-700 hover:text-accent-700 self-start"
                >
                  {t("common.bookAppointment")}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
