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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-white via-primary-50/45 to-accent-50/40 border border-primary-100/80 shadow-xl shadow-primary-950/[0.06]">
          {/* Subtle top brand gradient strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none h-1 w-full bg-gradient-to-r from-primary-700 via-accent-500 to-primary-700"
          />
          {/* Subtle decorative backdrop pattern & ambient glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(rgba(31, 68, 57, 0.1) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
              }}
            />
            <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-primary-100/60 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-accent-100/70 blur-3xl" />
          </div>

          <StaggerGroup
            as="ul"
            stagger={0.07}
            className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-primary-100/70"
          >
            {ITEMS.map(({ key, Icon }, index) => (
              <StaggerItem
                as="li"
                key={key}
                className="group relative flex gap-4 p-6 transition-colors duration-300 hover:bg-white/80"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-4 text-2xl font-extrabold leading-none text-primary-900/[0.06] group-hover:text-accent-600/15 transition-colors select-none"
                >
                  0{index + 1}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-white text-primary-700 ring-1 ring-primary-100 shadow-sm flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-accent-600 group-hover:text-white group-hover:ring-accent-600 group-hover:shadow-md">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div className="pr-5">
                  <h3 className="font-bold text-primary-950 mb-1">{t(`highlights.${key}Title`)}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{t(`highlights.${key}Text`)}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
