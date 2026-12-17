"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { Quote, ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination, Navigation } from "swiper/modules";
import SectionHeading from "@/components/SectionHeading";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const REVIEW_KEYS = ["rev1", "rev2", "rev3", "rev4"];

export default function Testimonials() {
  const { t, language } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-20 md:py-28 relative overflow-clip bg-gradient-to-b from-primary-50 to-white">
      <div className="container mx-auto max-w-7xl px-4 relative">
        <SectionHeading
          id="testimonials-title"
          eyebrow={t("testimonials.subtitle")}
          title={t("testimonials.title")}
          description={t("testimonials.description")}
        />

        <div className="relative sm:px-14">
          {/* No autoplay: moving content without a pause control fails WCAG 2.2.2, and patients read at their own pace. */}
          <Swiper
            key={language}
            modules={[A11y, Keyboard, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            keyboard={{ enabled: true, onlyInViewport: true }}
            a11y={{
              prevSlideMessage: t("a11y.prevReview"),
              nextSlideMessage: t("a11y.nextReview"),
              paginationBulletMessage: t("a11y.goToReview"),
              slideLabelMessage: t("a11y.reviewSlide"),
            }}
            pagination={{ clickable: true, el: ".testimonials-pagination" }}
            navigation={{ nextEl: ".testimonials-next", prevEl: ".testimonials-prev" }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            className="!pb-4"
          >
            {REVIEW_KEYS.map((key) => {
              const name = t(`testimonials.${key}.name`);
              return (
                <SwiperSlide key={key} className="!h-auto">
                  <figure className="h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-lg flex flex-col">
                    <Quote size={36} className="text-accent-200 mb-4" aria-hidden="true" />
                    <blockquote className="flex-grow text-slate-700 text-lg leading-relaxed mb-6">
                      “{t(`testimonials.${key}.comment`)}”
                    </blockquote>
                    <figcaption className="flex items-center gap-4 border-t border-slate-100 pt-5">
                      <span className="w-12 h-12 rounded-full bg-primary-800 text-white font-bold text-lg flex items-center justify-center" aria-hidden="true">
                        {name.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-bold text-primary-950">{name}</span>
                        <span className="block text-sm font-medium text-accent-700">{t(`testimonials.${key}.condition`)}</span>
                      </span>
                    </figcaption>
                  </figure>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <button
            type="button"
            aria-label={t("a11y.prevReview")}
            className="testimonials-prev hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-slate-100 items-center justify-center text-primary-800 hover:bg-primary-800 hover:text-white transition-colors z-10"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={t("a11y.nextReview")}
            className="testimonials-next hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-slate-100 items-center justify-center text-primary-800 hover:bg-primary-800 hover:text-white transition-colors z-10"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
          <div className="testimonials-pagination flex justify-center mt-6" />
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={openConsultation}
            className="inline-flex items-center gap-2 bg-accent-600 hover:bg-accent-700 text-white px-7 py-3.5 rounded-full font-bold shadow-md transition-colors"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            {t("common.bookAppointment")}
          </button>
        </div>
      </div>

      <style jsx global>{`
        /* 8px dot inside a 24px tap target (WCAG 2.5.8) */
        .testimonials-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          padding: 8px;
          margin: 0 !important;
          box-sizing: content-box;
          background: #4f9580;
          background-clip: content-box;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .testimonials-pagination .swiper-pagination-bullet-active {
          background: #9a6a36;
          background-clip: content-box;
          width: 22px;
          border-radius: 12px;
        }
      `}</style>
    </section>
  );
}
