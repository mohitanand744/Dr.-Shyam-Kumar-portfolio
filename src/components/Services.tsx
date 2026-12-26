"use client";

import Image from "next/image";
import Link from "next/link";
import { Bone, Activity, Trophy, Brain, Stethoscope, Accessibility, Baby, Home, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import SectionHeading from "@/components/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { SERVICE_KEYS } from "@/config/content";

type ServiceKey = (typeof SERVICE_KEYS)[number];

const ICONS: Record<ServiceKey, typeof Bone> = {
  ortho: Bone,
  spine: Activity,
  sports: Trophy,
  neuro: Brain,
  postop: Stethoscope,
  geriatric: Accessibility,
  pediatric: Baby,
  home: Home,
};

/** Dedicated clinic photo for every service card. */
const BG_IMAGES: Record<ServiceKey, { src: string; position: string }> = {
  ortho: { src: "/images/services/ortho.jpg", position: "object-[center_25%]" },
  spine: { src: "/images/services/spine.jpg", position: "object-[center_25%]" },
  sports: { src: "/images/services/sports.jpg", position: "object-[center_25%]" },
  neuro: { src: "/images/services/neuro.jpg", position: "object-[center_25%]" },
  postop: { src: "/images/services/postop.jpg", position: "object-[center_25%]" },
  geriatric: { src: "/images/services/geriatric.jpg", position: "object-[center_25%]" },
  pediatric: { src: "/images/services/pediatric.jpg", position: "object-[center_25%]" },
  home: { src: "/images/services/home.jpg", position: "object-[center_25%]" },
};

export default function Services() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-clip py-20 md:py-28 bg-gradient-to-b from-white via-primary-50/30 to-white"
    >
      {/* Distinct subtle diagonal hairline pattern & dual corner glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(31, 68, 57, 0.045) 0px, rgba(31, 68, 57, 0.045) 1px, transparent 1px, transparent 22px)",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          }}
        />
        <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl" />
        <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-accent-100/55 blur-3xl" />
        {/* Delicate angled accent bars framing opposite corners */}
        <span className="hidden md:block absolute top-16 right-12 h-px w-28 -rotate-45 bg-gradient-to-r from-transparent via-accent-400/35 to-transparent" />
        <span className="hidden md:block absolute top-20 right-8 h-px w-16 -rotate-45 bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />
        <span className="hidden md:block absolute bottom-16 left-12 h-px w-28 -rotate-45 bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <SectionHeading
          id="services-title"
          eyebrow={t("services.subtitle")}
          title={t("services.title")}
          description={t("services.description")}
        />

        <StaggerGroup stagger={0.05} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_KEYS.map((key) => {
            const Icon = ICONS[key];
            const bgImage = BG_IMAGES[key];
            return (
              <StaggerItem
                as="article"
                hoverLift
                key={key}
                className="group relative overflow-hidden bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-100 hover:border-accent-200 hover:shadow-xl transition-[background-color,border-color,box-shadow] duration-300 flex flex-col"
              >
                <Image
                  src={bgImage.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  aria-hidden="true"
                  className={`pointer-events-none object-cover ${bgImage.position} opacity-[0.18] group-hover:opacity-[0.26] group-hover:scale-105 transition-all duration-500`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50/75 via-slate-50/80 to-slate-50/95 group-hover:from-white/65 group-hover:via-white/80 group-hover:to-white/95 transition-colors duration-300"
                />

                <div className="relative z-10 flex flex-col flex-grow">
                  <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-accent-600 text-accent-600 group-hover:text-white shadow-sm flex items-center justify-center mb-5 transition-colors">
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-primary-950 mb-2">{t(`services.${key}.title`)}</h3>
                  <p className="text-slate-600 text-[0.95rem] leading-relaxed flex-grow">{t(`services.${key}.text`)}</p>
                  <div className="mt-5 pt-4 border-t border-slate-200/70 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={openConsultation}
                      className="inline-flex items-center justify-center gap-1.5 w-full rounded-full bg-accent-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-700 hover:shadow-md active:scale-[0.98]"
                    >
                      {t("common.bookAppointment")}
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>
                    <Link
                      href={`/services/${key}`}
                      className="inline-flex items-center justify-center gap-1.5 w-full rounded-full border border-primary-200 bg-white/90 px-4 py-2 text-sm font-semibold text-primary-800 shadow-xs transition-all duration-200 hover:border-primary-800 hover:bg-primary-800 hover:text-white active:scale-[0.98]"
                    >
                      {t("common.readMore")}
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
