"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic } from "@/config/clinic";
import SectionHeading from "@/components/SectionHeading";
import { EASE_SMOOTH, FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { FAQ_COUNT } from "@/config/content";

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = Array.from({ length: FAQ_COUNT }, (_, i) => ({
    question: t(`faq.q${i + 1}`),
    answer: t(`faq.a${i + 1}`),
  }));

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-clip pt-12 md:pt-14 pb-20 md:pb-24 bg-gradient-to-b from-white via-primary-50/25 to-slate-50"
    >
      {/* Unique subtle crosshair pattern + faint '?' editorial watermark */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 16v8M16 20h8' stroke='%231f4439' stroke-opacity='0.12' stroke-width='1.25' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`,
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 80% 75% at 25% 50%, #000 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 25% 50%, #000 30%, transparent 100%)",
          }}
        />
        <span className="hidden lg:block absolute -bottom-16 left-[5%] text-[18rem] font-extrabold leading-none text-accent-500/[0.07] select-none -rotate-12">
          ?
        </span>
        <div className="absolute top-10 -left-24 h-72 w-72 rounded-full bg-accent-100/45 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary-100/35 blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" align="left" eyebrow={t("faq.subtitle")} title={t("faq.title")} description={t("faq.description")} />
            <FadeIn delay={0.1} className="-mt-4 flex flex-col items-start gap-2.5">
              <a
                href={`tel:${clinic.phoneRaw}`}
                className="inline-flex items-center gap-3 bg-primary-50 hover:bg-primary-100 text-primary-900 px-5 py-3 rounded-full font-bold transition-colors whitespace-nowrap"
              >
                <Phone size={18} className="text-accent-600" aria-hidden="true" />
                {clinic.phone}
              </a>
              <a
                href={`tel:${clinic.phone2Raw}`}
                className="inline-flex items-center gap-3 bg-primary-50 hover:bg-primary-100 text-primary-900 px-5 py-3 rounded-full font-bold transition-colors whitespace-nowrap"
              >
                <Phone size={18} className="text-accent-600" aria-hidden="true" />
                {clinic.phone2}
              </a>
            </FadeIn>
          </div>

          <StaggerGroup stagger={0.05} className="lg:col-span-8 space-y-3">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <StaggerItem
                  key={index}
                  className={`rounded-2xl border transition-colors ${open ? "border-accent-200 bg-accent-50/40 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"}`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="w-full text-left px-6 py-5 flex justify-between items-center gap-4"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                    >
                      <span className={`text-base md:text-lg font-bold ${open ? "text-primary-900" : "text-slate-800"}`}>{faq.question}</span>
                      <ChevronDown
                        size={22}
                        className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-accent-600" : "text-slate-400"}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-slate-600 leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
