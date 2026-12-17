"use client";

import Image from "next/image";
import { CheckCircle2, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-lg mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/rehabilitation.png"
                alt={t("facilities.img2")}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-2 sm:right-8 bg-accent-700 text-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
              <HeartHandshake size={34} aria-hidden="true" />
              <div>
                <p className="text-xl font-extrabold leading-tight">{t("about.badgeTitle")}</p>
                <p className="text-sm text-accent-50">{t("about.badgeText")}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SectionHeading id="about-title" align="left" eyebrow={t("about.subtitle")} title={t("about.title")} />
            <p className="-mt-6 text-lg text-slate-600 leading-relaxed mb-8">{t("about.description")}</p>
            <ul className="grid sm:grid-cols-2 gap-4">
              {["p1", "p2", "p3", "p4"].map((k) => (
                <li key={k} className="flex items-start gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-semibold text-slate-800">{t(`about.${k}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* First visit steps */}
        <div className="mt-24">
          <h3 className="text-2xl md:text-3xl font-extrabold text-primary-950 text-center mb-10">{t("about.stepsTitle")}</h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["step1", "step2", "step3", "step4"].map((k, i) => (
              <li key={k} className="relative bg-primary-50/60 rounded-3xl p-6 border border-primary-100">
                <span className="flex w-11 h-11 rounded-full bg-primary-800 text-white font-extrabold items-center justify-center mb-4 shadow-md">
                  {i + 1}
                </span>
                <h4 className="text-lg font-bold text-primary-950 mb-1">{t(`about.${k}.title`)}</h4>
                <p className="text-slate-600">{t(`about.${k}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
