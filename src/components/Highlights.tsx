"use client";

import { Search, ClipboardList, ShieldCheck, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const ITEMS = [
  { key: "h1", Icon: Search },
  { key: "h2", Icon: ClipboardList },
  { key: "h3", Icon: ShieldCheck },
  { key: "h4", Icon: Home },
];

export default function Highlights() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="highlights-title" className="relative z-10 -mt-4 md:-mt-8 mb-8 md:mb-12">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 id="highlights-title" className="sr-only">{t("highlights.title")}</h2>
        <StaggerGroup
          as="ul"
          stagger={0.07}
          className="grid sm:grid-cols-2 lg:grid-cols-4 bg-white rounded-3xl shadow-xl border border-slate-100 divide-y sm:divide-y-0 lg:divide-x divide-slate-100 overflow-hidden"
        >
          {ITEMS.map(({ key, Icon }) => (
            <StaggerItem as="li" key={key} className="flex gap-4 p-6">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                <Icon size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-primary-950 mb-1">{t(`highlights.${key}Title`)}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{t(`highlights.${key}Text`)}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
