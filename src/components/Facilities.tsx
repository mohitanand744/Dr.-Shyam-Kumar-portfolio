"use client";

import Image from "next/image";
import { BedDouble, Zap, Dumbbell, Sparkles, Car, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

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
    <section id="facilities" aria-labelledby="facilities-title" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          id="facilities-title"
          eyebrow={t("facilities.subtitle")}
          title={t("facilities.title")}
          description={t("facilities.description")}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="grid sm:grid-cols-2 sm:grid-rows-2 gap-4">
            {GALLERY.map((img) => (
              <div key={img.src} className={`relative rounded-3xl overflow-hidden shadow-md ${img.className}`}>
                <Image
                  src={img.src}
                  alt={t(img.alt)}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>

          <ul className="grid sm:grid-cols-2 gap-5">
            {ITEMS.map(({ key, Icon }) => (
              <li key={key} className="flex gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:border-primary-200 hover:bg-primary-50/50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-white text-primary-700 shadow-sm flex items-center justify-center shrink-0">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 mb-1">{t(`facilities.${key}.title`)}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{t(`facilities.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
