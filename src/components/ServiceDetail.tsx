"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Phone,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  Bone,
  Activity,
  Trophy,
  Brain,
  Stethoscope,
  Accessibility,
  Baby,
  Home,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic, whatsappUrl } from "@/config/clinic";
import { SERVICE_DETAILS, type ServiceKey } from "@/config/services";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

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

export default function ServiceDetail({ serviceKey }: { serviceKey: ServiceKey }) {
  const { language, t } = useLanguage();
  const { openConsultation } = useModal();
  const service = SERVICE_DETAILS[serviceKey];
  const Icon = ICONS[serviceKey];
  const pick = (text: { en: string; hi: string }) => text[language];
  const title = t(`services.${serviceKey}.title`);

  const waMessage =
    language === "hi"
      ? `नमस्ते, मुझे "${title}" सेवा के बारे में जानकारी और अपॉइंटमेंट चाहिए।`
      : `Hello, I would like to know more and book an appointment for "${title}".`;

  return (
    <article className="bg-white">
      {/* Hero Header */}
      <section className="relative overflow-clip bg-gradient-to-br from-primary-50/90 via-white to-accent-50/45 pt-10 pb-14 md:pt-14 md:pb-20">
        {/* Layered architectural grid, concentric rings & service icon watermark */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(31, 68, 57, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 68, 57, 0.055) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse 80% 75% at 25% 35%, #000 30%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 25% 35%, #000 30%, transparent 100%)",
            }}
          />
          <svg
            viewBox="0 0 500 500"
            className="absolute -top-36 -right-28 h-[32rem] w-[32rem] text-accent-500/[0.12]"
            fill="none"
          >
            <circle cx="250" cy="250" r="120" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="250" cy="250" r="175" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="250" cy="250" r="230" stroke="currentColor" strokeWidth="1" />
          </svg>
          <Icon
            size={260}
            strokeWidth={0.9}
            className="hidden md:block absolute -bottom-16 -left-14 text-primary-800/[0.045] -rotate-12"
          />
          <div className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent-100/60 blur-3xl" />
          <div className="absolute top-24 -left-32 h-[24rem] w-[24rem] rounded-full bg-primary-100/60 blur-3xl" />
          <span className="hidden lg:block absolute top-16 left-[46%] h-px w-28 -rotate-45 bg-gradient-to-r from-transparent via-accent-400/40 to-transparent" />
          <span className="hidden lg:block absolute bottom-12 right-[44%] h-px w-24 -rotate-45 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto max-w-7xl px-4">
          <FadeIn y={10}>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary-800 shadow-xs hover:border-primary-300 hover:bg-primary-50 transition-colors mb-8"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {language === "hi" ? "सभी सेवाओं पर वापस जाएं" : "Back to all services"}
            </Link>
          </FadeIn>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <FadeIn delay={0.05}>
                <div className="inline-flex items-center gap-2.5 rounded-full bg-accent-50 border border-accent-100 px-3.5 py-1.5 text-sm font-bold text-accent-800 mb-5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-600 text-white">
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  {t("services.subtitle")}
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-950 tracking-tight leading-[1.1] mb-5">
                  {title}
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {pick(service.overview)}
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={openConsultation}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-7 py-3.5 font-bold shadow-lg shadow-accent-600/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <CalendarCheck size={18} aria-hidden="true" />
                    {t("common.bookAppointment")}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </button>
                  <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-primary-200 bg-white hover:border-primary-400 text-primary-900 px-5 py-3.5 font-bold shadow-xs transition-colors">
                    <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-accent-700 whitespace-nowrap">
                      <Phone size={17} className="text-accent-600" aria-hidden="true" />
                      {clinic.phone}
                    </a>
                    <span className="text-slate-300" aria-hidden="true">/</span>
                    <a href={`tel:${clinic.phone2Raw}`} className="hover:text-accent-700 whitespace-nowrap">
                      {clinic.phone2}
                    </a>
                  </div>
                  <a
                    href={whatsappUrl(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-primary-900 px-5 py-3.5 font-bold transition-colors"
                  >
                    {language === "hi" ? "व्हाट्सएप पर पूछें" : "Ask on WhatsApp"}
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* 3-image gallery */}
            <div className="lg:col-span-6">
              <StaggerGroup stagger={0.08} className="grid grid-cols-2 gap-4">
                {service.images.map((img, idx) => (
                  <StaggerItem
                    key={`${img.src}-${idx}`}
                    className={`group relative overflow-hidden rounded-3xl shadow-lg border-4 border-white bg-slate-100 ${
                      idx === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={pick(img.alt)}
                      fill
                      priority={idx === 0}
                      sizes={idx === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                      className={`object-cover ${img.position ?? "object-center"} group-hover:scale-105 transition-transform duration-700`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-primary-950/75 via-primary-950/25 to-transparent"
                    />
                    <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-bold text-white drop-shadow-sm">
                      {pick(img.caption)}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* Issues We Resolve & Why They Happen */}
      <section className="py-16 md:py-24 bg-slate-50/80 border-y border-slate-100">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Issues */}
            <FadeIn className="rounded-[2rem] bg-white p-7 sm:p-9 border border-slate-100 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-50 text-accent-600 shrink-0">
                  <CheckCircle2 size={24} aria-hidden="true" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-950 tracking-tight">
                  {pick(service.issuesTitle)}
                </h2>
              </div>
              <ul className="space-y-3.5">
                {service.issues.map((issue, idx) => (
                  <li key={idx} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 border border-slate-100">
                    <CheckCircle2 size={18} className="text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-slate-700 font-medium leading-relaxed">{pick(issue)}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Causes */}
            <FadeIn delay={0.08} className="rounded-[2rem] bg-primary-900 p-7 sm:p-9 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-accent-300 shrink-0">
                  <AlertCircle size={24} aria-hidden="true" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {pick(service.causesTitle)}
                </h2>
              </div>
              <p className="text-primary-100/90 leading-relaxed mb-6">{pick(service.causesIntro)}</p>
              <ul className="space-y-3">
                {service.causes.map((cause, idx) => (
                  <li key={idx} className="flex items-start gap-3 rounded-2xl bg-white/5 border border-white/10 px-4 py-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent-300 shrink-0" aria-hidden="true" />
                    <span className="text-primary-50 leading-relaxed">{pick(cause)}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Choose This Service */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-accent-700 mb-3">
              <Sparkles size={16} aria-hidden="true" />
              {language === "hi" ? "मुख्य लाभ" : "Key benefits"}
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary-950 tracking-tight">
              {pick(service.whyTitle)}
            </h2>
          </FadeIn>

          <StaggerGroup stagger={0.07} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.whyPoints.map((point, idx) => (
              <StaggerItem
                hoverLift
                key={idx}
                className="rounded-3xl bg-primary-50/60 border border-primary-100 p-6 flex flex-col"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-800 text-accent-300 font-extrabold text-sm mb-4 shadow-sm">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-primary-950 mb-2">{pick(point.title)}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pick(point.text)}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* When To Take This Service */}
      <section className="py-16 md:py-20 bg-accent-50/50 border-y border-accent-100">
        <div className="container mx-auto max-w-5xl px-4">
          <FadeIn className="rounded-[2.5rem] bg-white p-7 sm:p-10 md:p-12 shadow-xl border border-accent-100">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-600 text-white shrink-0 shadow-md">
                <Clock size={26} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-950 tracking-tight">
                  {pick(service.whenTitle)}
                </h2>
                <p className="text-slate-600 mt-1 leading-relaxed">{pick(service.whenIntro)}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {service.whenPoints.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-3 rounded-2xl bg-accent-50/70 border border-accent-100 p-4">
                  <ArrowRight size={18} className="text-accent-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-800 font-semibold leading-relaxed">{pick(pt)}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-600">
                {language === "hi"
                  ? "सही सलाह के लिए आज ही अपना असेसमेंट बुक करें।"
                  : "Book a one-to-one assessment today for a personalised recovery plan."}
              </p>
              <button
                type="button"
                onClick={openConsultation}
                className="inline-flex items-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-7 py-3.5 font-bold shadow-md transition-all active:scale-[0.98]"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                {t("common.bookAppointment")}
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-accent-700 mb-2">
                {language === "hi" ? "अन्य सेवाएं" : "Explore more"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-950 tracking-tight">
                {language === "hi" ? "संबंधित फिजियोथेरेपी सेवाएं" : "Related physiotherapy services"}
              </h2>
            </div>
            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-800 hover:text-accent-700 transition-colors"
            >
              {language === "hi" ? "सभी सेवाएं देखें" : "View all services"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </FadeIn>

          <StaggerGroup stagger={0.07} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.related.map((relKey) => {
              const RelIcon = ICONS[relKey];
              return (
                <StaggerItem hoverLift key={relKey}>
                  <Link
                    href={`/services/${relKey}`}
                    className="group flex flex-col h-full rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-accent-200 hover:shadow-xl p-6 transition-[background-color,border-color,box-shadow] duration-300"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-accent-600 text-accent-600 group-hover:text-white shadow-sm flex items-center justify-center mb-4 transition-colors">
                      <RelIcon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-primary-950 mb-1.5">{t(`services.${relKey}.title`)}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-grow">{t(`services.${relKey}.text`)}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary-700 group-hover:text-accent-700">
                      {t("common.readMore")}
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </article>
  );
}
