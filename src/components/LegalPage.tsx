"use client";

import Link from "next/link";
import { ArrowLeft, CalendarCheck, Mail, Phone, ShieldCheck, FileText, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import type { LegalDocument } from "@/config/legal";
import { FadeIn } from "@/components/MotionPrimitives";

export default function LegalPage({ doc }: { doc: LegalDocument }) {
  const { language, t } = useLanguage();
  const { openConsultation } = useModal();
  const pick = (val: { en: string; hi: string }) => val[language];
  const isPrivacy = doc.slug === "privacy-policy";
  const HeaderIcon = isPrivacy ? ShieldCheck : FileText;

  return (
    <article className="bg-slate-50/60">
      {/* Header */}
      <section className="relative overflow-clip bg-gradient-to-br from-primary-50/90 via-white to-accent-50/40 pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-100">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(31, 68, 57, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 68, 57, 0.05) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse 75% 75% at 20% 30%, #000 30%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 20% 30%, #000 30%, transparent 100%)",
            }}
          />
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-100/55 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary-100/55 blur-3xl" />
        </div>

        <div className="relative z-10 container mx-auto max-w-5xl px-4">
          <FadeIn y={10}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary-800 shadow-xs hover:border-primary-300 hover:bg-primary-50 transition-colors mb-7"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {language === "hi" ? "होमपेज पर वापस जाएं" : "Back to home"}
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 border border-accent-100 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-accent-800 mb-4">
              <HeaderIcon size={15} className="text-accent-600" aria-hidden="true" />
              {pick(doc.eyebrow)}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-950 tracking-tight leading-tight mb-4">
              {pick(doc.title)}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-4">
              {pick(doc.subtitle)}
            </p>
            <p className="text-sm font-semibold text-primary-700">{pick(doc.lastUpdated)}</p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Quick jump sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-36 rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-accent-700 mb-4">
                {language === "hi" ? "इस पेज पर" : "On this page"}
              </h2>
              <nav aria-label={language === "hi" ? "अनुभाग सूची" : "Table of contents"}>
                <ul className="space-y-2">
                  {doc.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block text-sm font-medium text-slate-600 hover:text-primary-800 hover:translate-x-0.5 transition-all"
                      >
                        {pick(sec.heading)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">
                  {language === "hi" ? "अन्य कानूनी पेज" : "Related"}
                </p>
                <Link
                  href={isPrivacy ? "/terms-and-conditions" : "/privacy-policy"}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary-800 hover:text-accent-700 transition-colors"
                >
                  {isPrivacy ? <FileText size={15} aria-hidden="true" /> : <ShieldCheck size={15} aria-hidden="true" />}
                  {isPrivacy
                    ? language === "hi"
                      ? "नियम और शर्तें"
                      : "Terms & Conditions"
                    : language === "hi"
                      ? "गोपनीयता नीति"
                      : "Privacy Policy"}
                </Link>
              </div>
            </aside>

            {/* Legal body */}
            <div className="lg:col-span-8 space-y-6">
              {doc.sections.map((sec) => (
                <FadeIn
                  key={sec.id}
                  className="scroll-mt-36 rounded-3xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-8"
                >
                  <h2 id={sec.id} className="text-xl sm:text-2xl font-extrabold text-primary-950 tracking-tight mb-3">
                    {pick(sec.heading)}
                  </h2>
                  <div className="space-y-3 text-slate-600 leading-relaxed">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{pick(p)}</p>
                    ))}
                  </div>
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-600 shrink-0" aria-hidden="true" />
                          <span>{pick(b)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </FadeIn>
              ))}

              {/* Contact Card */}
              <FadeIn className="rounded-3xl bg-primary-900 text-white p-6 sm:p-8 shadow-xl">
                <h2 className="text-xl font-extrabold mb-2">
                  {language === "hi" ? "कोई प्रश्न है?" : "Questions about this page?"}
                </h2>
                <p className="text-primary-100/85 text-sm leading-relaxed mb-5">
                  {language === "hi"
                    ? "ऑर्थो न्यूरो फिजियोथेरेपी क्लिनिक एवं रिहैबिलिटेशन से सीधे संपर्क करें।"
                    : "Reach out directly to Ortho Neuro Physiotherapy Clinic & Rehabilitation."}
                </p>
                <div className="space-y-3 text-sm mb-6">
                  <p className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-accent-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t("common.address")}</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Phone size={16} className="text-accent-300 shrink-0" aria-hidden="true" />
                    <a href={`tel:${clinic.phoneRaw}`} className="font-semibold hover:text-accent-200 whitespace-nowrap">
                      {clinic.phone}
                    </a>
                    <span className="text-primary-400" aria-hidden="true">/</span>
                    <a href={`tel:${clinic.phone2Raw}`} className="font-semibold hover:text-accent-200 whitespace-nowrap">
                      {clinic.phone2}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail size={16} className="text-accent-300 shrink-0" aria-hidden="true" />
                    <a href={`mailto:${clinic.email}`} className="font-semibold hover:text-accent-200 break-all">
                      {clinic.email}
                    </a>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-6 py-3 font-bold text-sm shadow-md transition-colors"
                >
                  <CalendarCheck size={16} aria-hidden="true" />
                  {t("common.bookAppointment")}
                </button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
