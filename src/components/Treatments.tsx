"use client";

import Image from "next/image";
import { Hand, Zap, Dumbbell, Bandage, Footprints, PersonStanding, Waves, ClipboardCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const ITEMS = [
  { key: "assessment", Icon: ClipboardCheck },
  { key: "manual", Icon: Hand },
  { key: "electro", Icon: Zap },
  { key: "exercise", Icon: Dumbbell },
  { key: "taping", Icon: Bandage },
  { key: "gait", Icon: Footprints },
  { key: "posture", Icon: PersonStanding },
  { key: "myofascial", Icon: Waves },
];

export default function Treatments() {
  const { t } = useLanguage();

  return (
    <section id="treatments" aria-labelledby="treatments-title" className="relative py-20 md:py-28 bg-primary-900 overflow-clip">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent-500/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="relative container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionHeading
              id="treatments-title"
              tone="dark"
              align="left"
              eyebrow={t("treatments.subtitle")}
              title={t("treatments.title")}
              description={t("treatments.description")}
            />
            <FadeIn delay={0.1} className="relative aspect-square max-w-md rounded-[2rem] overflow-hidden border-4 border-primary-700 shadow-2xl">
              <Image
                src="/images/therapy_session.png"
                alt={t("facilities.img1")}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </FadeIn>
          </div>

          <StaggerGroup as="ul" stagger={0.05} className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {ITEMS.map(({ key, Icon }) => (
              <StaggerItem
                as="li"
                hoverLift
                key={key}
                className="group rounded-3xl p-6 bg-primary-800/60 border border-primary-700 hover:bg-primary-800 hover:border-accent-400/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-500/15 text-accent-300 flex items-center justify-center mb-4 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">{t(`treatments.${key}.title`)}</h3>
                <p className="text-primary-100/80 text-[0.95rem] leading-relaxed">{t(`treatments.${key}.text`)}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
