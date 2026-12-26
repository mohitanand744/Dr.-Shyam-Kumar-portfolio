"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import {
  GraduationCap,
  Hospital,
  HeartPulse,
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Phone,
  CalendarDays,
  Award,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { VISIBLE_DOCTORS as DOCTORS, type Doctor } from "@/config/content";
import SectionHeading from "@/components/SectionHeading";
import { LogoMark } from "@/components/Logo";

import "swiper/css";

const HIGHLIGHT_ICONS = [GraduationCap, Hospital, HeartPulse];
type Tab = "about" | "experience" | "quals";

function DoctorPhoto({ doctor, alt, className }: { doctor: Doctor; alt: string; className?: string }) {
  return (
    <div className={`bg-gradient-to-br from-primary-700 to-primary-950 ${className ?? "relative"}`}>
      {doctor.photo ? (
        <Image src={doctor.photo} alt={alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_22%]" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <LogoMark className="w-28 h-28" />
        </div>
      )}
    </div>
  );
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const { t } = useLanguage();
  const { openConsultation } = useModal();
  const k = (field: string) => t(`team.doctors.${doctor.id}.${field}`);

  const tabs: { id: Tab; label: string }[] = [
    { id: "about", label: t("team.tabAbout") },
    ...(doctor.experience.length ? [{ id: "experience" as Tab, label: t("team.tabExperience") }] : []),
    ...(doctor.quals.length ? [{ id: "quals" as Tab, label: t("team.tabQualifications") }] : []),
  ];
  const [tab, setTab] = useState<Tab>("about");
  const panelId = (id: Tab) => `${doctor.id}-panel-${id}`;
  const tabId = (id: Tab) => `${doctor.id}-tab-${id}`;

  // ARIA tabs pattern: arrow keys / Home / End move between tabs; only the selected tab is in the Tab order.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = tabs.findIndex((tb) => tb.id === tab);
    const next =
      e.key === "ArrowRight" ? (i + 1) % tabs.length
      : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(tabs[next].id);
    document.getElementById(tabId(tabs[next].id))?.focus();
  };

  return (
    <article className="bg-white rounded-[2rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:h-[600px]">
      {/* Photo */}
      <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-0">
        <DoctorPhoto doctor={doctor} alt={`${k("name")} – ${k("role")}`} className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent" aria-hidden="true" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/90 backdrop-blur text-primary-900 text-xs font-bold px-3 py-1.5 rounded-full shadow">
          <BadgeCheck size={15} className="text-accent-600" aria-hidden="true" />
          {k("badge")}
        </span>
        {doctor.highlights.length > 0 && (
          <ul className="absolute inset-x-4 bottom-4 flex flex-col gap-2">
            {doctor.highlights.map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
              return (
                <li
                  key={h}
                  className="inline-flex items-center gap-2 self-start bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full"
                >
                  <Icon size={15} className="text-accent-300 shrink-0" aria-hidden="true" />
                  {k(h)}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Details */}
      <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10 flex flex-col min-h-0">
        {/* Modern architectural grid boxes background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              maskImage: "radial-gradient(ellipse 90% 90% at 85% 25%, #000 35%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 85% 25%, #000 35%, transparent 100%)",
            }}
          >
            <div className="absolute inset-y-0 right-0 w-[1056px]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to left, rgba(31, 68, 57, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 68, 57, 0.06) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                  backgroundPosition: "right top",
                }}
              />
              <div
                className="absolute inset-0 opacity-75"
                style={{
                  backgroundImage:
                    "linear-gradient(to left, rgba(184, 134, 74, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 134, 74, 0.065) 1px, transparent 1px)",
                  backgroundSize: "176px 176px",
                  backgroundPosition: "right top",
                }}
              />
              {/* Tinted cells snapped to the 44px right-top grid */}
              <span className="absolute top-[44px] right-[44px] w-[44px] h-[44px] bg-primary-100/65" />
              <span className="absolute top-[88px] right-[132px] w-[44px] h-[44px] bg-accent-100/75" />
              <span className="absolute top-[396px] right-[88px] w-[44px] h-[44px] bg-primary-100/55" />
              <span className="absolute top-[440px] right-[176px] w-[44px] h-[44px] bg-accent-100/60" />
            </div>
          </div>
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent-100/45 blur-3xl" />
          <div className="absolute -bottom-24 right-10 w-64 h-64 rounded-full bg-primary-100/40 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col flex-1 min-h-0">
          <h3 className="text-2xl md:text-3xl font-extrabold text-primary-950 tracking-tight">{k("name")}</h3>
        <p className="text-accent-700 font-semibold mt-1 mb-5">{k("role")}</p>

        {/* Tabs */}
        {tabs.length > 1 && (
          <div role="tablist" aria-label={k("name")} className="flex gap-1 p-1 bg-slate-100 rounded-full mb-5 overflow-x-auto">
            {tabs.map((tb) => (
              <button
                key={tb.id}
                type="button"
                role="tab"
                id={tabId(tb.id)}
                aria-selected={tab === tb.id}
                aria-controls={panelId(tb.id)}
                tabIndex={tab === tb.id ? 0 : -1}
                onClick={() => setTab(tb.id)}
                onKeyDown={onTabKey}
                className={`flex-1 whitespace-nowrap px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  tab === tb.id ? "bg-white text-primary-900 shadow" : "text-slate-600 hover:text-primary-800"
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>
        )}

        <div
          role="tabpanel"
          id={panelId(tab)}
          aria-labelledby={tabs.length > 1 ? tabId(tab) : undefined}
          tabIndex={0}
          className="flex-1 min-h-0 lg:overflow-y-auto lg:pr-2"
        >
          {tab === "about" && (
            <div>
              <p className="text-slate-600 leading-relaxed mb-5">{k("bio")}</p>
              {doctor.placeholder && <p className="text-sm font-semibold text-accent-700">{t("team.comingSoon")}</p>}
              {doctor.interests.length > 0 && (
                <>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-3">{t("team.interestsTitle")}</h4>
                  <ul className="flex flex-wrap gap-2">
                    {doctor.interests.map((i) => (
                      <li key={i} className="px-3 py-1.5 rounded-full bg-primary-50 text-primary-800 text-sm font-semibold border border-primary-100">
                        {k(i)}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {tab === "experience" && (
            <ol className="relative border-l-2 border-accent-200 ml-2 space-y-6">
              {doctor.experience.map((e, idx) => (
                <li key={e.key} className="relative pl-6">
                  <span
                    className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow ${idx === 0 ? "bg-accent-500" : "bg-primary-400"}`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-bold text-primary-950">{k(e.key)}</h4>
                    {e.hasPeriod && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-accent-800 bg-accent-50 border border-accent-100 px-2 py-0.5 rounded-full">
                        <CalendarDays size={12} aria-hidden="true" />
                        {k(`${e.key}Period`)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-primary-600 mt-0.5">{k(`${e.key}Place`)}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{k(`${e.key}Text`)}</p>
                  {e.tags && (
                    <ul className="flex flex-wrap gap-1.5 mt-3">
                      {e.tags.map((tag) => (
                        <li key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                          {k(tag)}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          )}

          {tab === "quals" && (
            <ul className="space-y-4">
              {doctor.quals.map((q, i) => {
                const Icon = i === 0 ? GraduationCap : Award;
                return (
                  <li key={q} className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-11 h-11 rounded-xl bg-primary-800 text-accent-300 flex items-center justify-center shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-primary-950">{k(q)}</p>
                      <p className="text-sm text-slate-500">{k(`${q}Detail`)}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-6 mt-auto">
          <button
            type="button"
            onClick={openConsultation}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white rounded-full font-bold shadow-md transition-colors"
          >
            {t("team.button")}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
          <a
            href={`tel:${doctor.phoneRaw ?? clinic.phoneRaw}`}
            aria-label={`${t("common.callNow")} ${doctor.phone ?? clinic.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-primary-200 text-primary-800 font-bold hover:border-primary-400 transition-colors"
          >
            <Phone size={16} aria-hidden="true" />
            {t("common.callNow")}
          </a>
        </div>
        </div>
      </div>
    </article>
  );
}

/** The clinic's doctors, one per slide. Add or edit doctors in DOCTORS (src/config/content.ts) and `team.doctors` in the locale files. */
export default function Doctors() {
  const { t } = useLanguage();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const count = DOCTORS.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  const arrowClass =
    "w-12 h-12 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-accent-500 hover:border-accent-500 transition-colors disabled:opacity-30 disabled:pointer-events-none";

  return (
    <section id="team" aria-labelledby="team-title" className="relative py-20 md:py-28 overflow-clip bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800">
      {/* Decoration */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-accent-500/15 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary-400/15 blur-3xl pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        aria-hidden="true"
      />

      <div className="relative container mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeading id="team-title" tone="dark" align="left" eyebrow={t("team.subtitle")} title={t("team.title")} description={t("team.description")} />
          </div>
          {count > 1 && (
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-primary-100 font-bold tabular-nums">
                <span className="text-accent-300 text-2xl">{pad(active + 1)}</span> / {pad(count)}
              </span>
              <button type="button" aria-label={t("team.prev")} className={arrowClass} onClick={() => swiper?.slidePrev()}>
                <ChevronLeft size={22} />
              </button>
              <button type="button" aria-label={t("team.next")} className={arrowClass} onClick={() => swiper?.slideNext()}>
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>

        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          slidesPerView={1}
          spaceBetween={32}
          loop={count > 1}
          autoplay={count > 1 ? { delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false } : false}
          keyboard={{ enabled: true, onlyInViewport: true }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActive(s.realIndex)}
          className="!overflow-clip !pb-8 !-mb-8"
        >
          {DOCTORS.map((d) => (
            <SwiperSlide key={d.id} className="!h-auto">
              <DoctorCard doctor={d} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Doctor picker */}
        {count > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3" role="group" aria-label={t("team.subtitle")}>
            {DOCTORS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => (count > 1 ? swiper?.slideToLoop(i) : swiper?.slideTo(i))}
                aria-current={active === i}
                className={`flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full border transition-all ${
                  active === i ? "bg-white border-white text-primary-950 shadow-lg" : "border-white/20 text-primary-100 hover:border-white/50"
                }`}
              >
                <DoctorPhoto doctor={d} alt="" className="relative w-10 h-10 rounded-full overflow-hidden shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-sm font-bold">{t(`team.doctors.${d.id}.name`)}</span>
                  <span className={`block text-xs ${active === i ? "text-accent-700" : "text-primary-200"}`}>{t(`team.doctors.${d.id}.role`)}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
