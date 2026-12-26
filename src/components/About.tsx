"use client";

import Image from "next/image";
import { CheckCircle2, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-clip py-20 md:py-28 bg-gradient-to-b from-white via-accent-50/25 to-white"
    >
      {/* Unique organic flowing wave contours & subtle crosshatch accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full text-primary-700/[0.07]"
          fill="none"
        >
          <path d="M-80 180 C 260 60, 560 300, 920 170 S 1340 40, 1520 140" stroke="currentColor" strokeWidth="1.4" />
          <path d="M-80 225 C 260 105, 560 345, 920 215 S 1340 85, 1520 185" stroke="currentColor" strokeWidth="1" strokeDasharray="6 9" />
          <path d="M-80 650 C 320 510, 620 790, 980 640 S 1320 500, 1520 620" stroke="currentColor" strokeWidth="1.4" />
          <path d="M-80 695 C 320 555, 620 835, 980 685 S 1320 545, 1520 665" stroke="currentColor" strokeWidth="1" strokeDasharray="6 9" />
        </svg>
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 30%, rgba(184, 134, 74, 0.14), transparent 36%), radial-gradient(circle at 88% 72%, rgba(31, 68, 57, 0.11), transparent 40%)",
          }}
        />
        {/* Subtle floating minimal plus marks evoking care & healing */}
        <span className="hidden md:block absolute top-24 left-[8%] text-2xl font-light text-accent-500/25 select-none">+</span>
        <span className="hidden md:block absolute top-44 right-[10%] text-xl font-light text-primary-600/25 select-none">+</span>
        <span className="hidden lg:block absolute bottom-32 left-[14%] text-xl font-light text-primary-600/25 select-none">+</span>
        <span className="hidden lg:block absolute bottom-20 right-[9%] text-2xl font-light text-accent-500/25 select-none">+</span>
        {/* Soft decorative geometric diamond frame behind first-visit steps */}
        <div className="hidden lg:block absolute bottom-24 left-1/2 -translate-x-1/2 h-64 w-64 rotate-45 rounded-[3rem] border border-primary-200/40" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <FadeIn className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-lg mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/rehabilitation.png"
                alt={t("facilities.img2")}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <FadeIn delay={0.18} y={14} className="absolute -bottom-6 right-2 sm:right-8 bg-accent-700 text-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
              <HeartHandshake size={34} aria-hidden="true" />
              <div>
                <p className="text-xl font-extrabold leading-tight">{t("about.badgeTitle")}</p>
                <p className="text-sm text-accent-50">{t("about.badgeText")}</p>
              </div>
            </FadeIn>
          </FadeIn>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SectionHeading id="about-title" align="left" eyebrow={t("about.subtitle")} title={t("about.title")} />
            <FadeIn delay={0.08}>
              <p className="-mt-6 text-lg text-slate-600 leading-relaxed mb-8">{t("about.description")}</p>
            </FadeIn>
            <StaggerGroup as="ul" stagger={0.06} className="grid sm:grid-cols-2 gap-4">
              {["p1", "p2", "p3", "p4"].map((k) => (
                <StaggerItem as="li" key={k} className="flex items-start gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-semibold text-slate-800">{t(`about.${k}`)}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>

        {/* First visit steps */}
        <div className="mt-24">
          <FadeIn>
            <h3 className="text-2xl md:text-3xl font-extrabold text-primary-950 text-center mb-10">{t("about.stepsTitle")}</h3>
          </FadeIn>
          <StaggerGroup as="ol" stagger={0.07} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["step1", "step2", "step3", "step4"].map((k, i) => (
              <StaggerItem as="li" hoverLift key={k} className="relative bg-primary-50/60 rounded-3xl p-6 border border-primary-100">
                <span className="flex w-11 h-11 rounded-full bg-primary-800 text-white font-extrabold items-center justify-center mb-4 shadow-md">
                  {i + 1}
                </span>
                <h4 className="text-lg font-bold text-primary-950 mb-1">{t(`about.${k}.title`)}</h4>
                <p className="text-slate-600">{t(`about.${k}.text`)}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
