"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic } from "@/config/clinic";
import SectionHeading from "@/components/SectionHeading";
import { FAQ_COUNT } from "@/config/content";

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = Array.from({ length: FAQ_COUNT }, (_, i) => ({
    question: t(`faq.q${i + 1}`),
    answer: t(`faq.a${i + 1}`),
  }));

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" align="left" eyebrow={t("faq.subtitle")} title={t("faq.title")} description={t("faq.description")} />
            <a
              href={`tel:${clinic.phoneRaw}`}
              className="-mt-4 inline-flex items-center gap-3 bg-primary-50 hover:bg-primary-100 text-primary-900 px-5 py-3 rounded-full font-bold transition-colors"
            >
              <Phone size={18} className="text-accent-600" aria-hidden="true" />
              {clinic.phone}
            </a>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl border transition-all ${open ? "border-accent-200 bg-accent-50/40 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"}`}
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
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
