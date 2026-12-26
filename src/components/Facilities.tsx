"use client";

import Image from "next/image";
import { BedDouble, Zap, Dumbbell, Sparkles, Car, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const ITEMS = [
  { key: "rooms", Icon: BedDouble },
  { key: "electro", Icon: Zap },
  { key: "gym", Icon: Dumbbell },
  { key: "hygiene", Icon: Sparkles },
  { key: "home", Icon: Car },
  { key: "family", Icon: Users },
];

const GALLERY = [
  { src: "/images/therapy_session.png", alt: "facilities.img1", className: "sm:row-span-2 aspect-[4/5] sm:aspect-auto" },
  { src: "/images/rehabilitation.png", alt: "facilities.img2", className: "aspect-[4/3]" },
  { src: "/images/modern_equipment.jpg", alt: "facilities.img3", className: "aspect-[4/3]" },
];

export default function Facilities() {
  const { t } = useLanguage();

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="relative overflow-clip py-20 md:py-28 bg-gradient-to-b from-white via-accent-50/35 to-white"
    >
      {/* Unique organic dot-matrix & concentric arc background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft dot matrix fading gracefully from the sides */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(31, 68, 57, 0.13) 1.15px, transparent 1.15px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, #000 35%, transparent 100%)",
          }}
        />
        {/* Flowing concentric recovery arcs */}
        <svg
          viewBox="0 0 600 600"
          className="absolute -top-44 -left-44 w-[38rem] h-[38rem] text-primary-700/[0.08]"
          fill="none"
        >
          <circle cx="300" cy="300" r="120" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="300" cy="300" r="175" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="300" cy="300" r="230" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="300" cy="300" r="285" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          viewBox="0 0 600 600"
          className="absolute -bottom-52 -right-40 w-[40rem] h-[40rem] text-accent-600/[0.11]"
          fill="none"
        >
          <circle cx="300" cy="300" r="130" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        {/* Ambient sunlit glows */}
        <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-accent-200/25 blur-3xl" />
        <div className="absolute bottom-10 -left-24 w-96 h-96 rounded-full bg-primary-200/25 blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <SectionHeading
          id="facilities-title"
          eyebrow={t("facilities.subtitle")}
          title={t("facilities.title")}
          description={t("facilities.description")}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <StaggerGroup stagger={0.08} className="grid sm:grid-cols-2 sm:grid-rows-2 gap-4">
            {GALLERY.map((img) => (
              <StaggerItem key={img.src} className={`relative rounded-3xl overflow-hidden shadow-md ${img.className}`}>
                <Image
                  src={img.src}
                  alt={t(img.alt)}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup as="ul" stagger={0.06} className="grid sm:grid-cols-2 gap-5">
            {ITEMS.map(({ key, Icon }) => (
              <StaggerItem as="li" hoverLift key={key} className="flex gap-4 p-5 rounded-2xl border border-slate-200/70 bg-white/90 backdrop-blur-xs shadow-xs hover:border-primary-200 hover:bg-white transition-colors">
                <div className="w-12 h-12 rounded-xl bg-white text-primary-700 shadow-sm flex items-center justify-center shrink-0">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 mb-1">{t(`facilities.${key}.title`)}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{t(`facilities.${key}.text`)}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
