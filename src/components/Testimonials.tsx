"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { Quote, ChevronLeft, ChevronRight, CalendarCheck, Star, BadgeCheck } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination, Navigation } from "swiper/modules";
import SectionHeading from "@/components/SectionHeading";
import { FadeIn } from "@/components/MotionPrimitives";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const REVIEW_KEYS = ["rev1", "rev2", "rev3", "rev4", "rev5", "rev6", "rev7", "rev8"];

export default function Testimonials() {
  const { t, language } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="pt-20 md:pt-24 pb-12 md:pb-14 relative overflow-clip bg-gradient-to-b from-primary-50 to-white">
      {/* Modern architectural grid boxes background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, #000 45%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, #000 45%, transparent 100%)",
          }}
        >
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2496px]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(31, 68, 57, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 68, 57, 0.08) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
              }}
            />
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(184, 134, 74, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 134, 74, 0.07) 1px, transparent 1px)",
                backgroundSize: "208px 208px",
              }}
            />
            {/* Tinted cells snapped to the shared 52px grid origin */}
            <div className="relative h-full w-[1248px] mx-auto">
              <span className="absolute top-[104px] left-[104px] w-[52px] h-[52px] bg-primary-200/35" />
              <span className="absolute top-[156px] left-[156px] w-[52px] h-[52px] bg-accent-200/30" />
              <span className="absolute top-[104px] left-[988px] w-[52px] h-[52px] bg-accent-200/35" />
              <span className="absolute top-[520px] left-[1040px] w-[52px] h-[52px] bg-primary-200/35" />
              <span className="absolute top-[572px] left-[208px] w-[52px] h-[52px] bg-primary-200/25" />
            </div>
          </div>
        </div>
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-accent-200/25 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        <SectionHeading
          id="testimonials-title"
          eyebrow={t("testimonials.subtitle")}
          title={t("testimonials.title")}
          description={t("testimonials.description")}
        />

        <FadeIn delay={0.08} className="relative sm:px-14">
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
            className="!pt-2 !pb-6"
          >
            {REVIEW_KEYS.map((key) => {
              const name = t(`testimonials.${key}.name`);
              return (
                <SwiperSlide key={key} className="!h-auto">
                  <figure className="group relative h-full overflow-hidden rounded-3xl bg-white/95 backdrop-blur-xs border border-slate-200/70 shadow-md hover:shadow-xl hover:border-accent-200 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    {/* Subtle top brand accent bar */}
                    <span
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-primary-700 via-primary-500 to-accent-500 opacity-75 group-hover:opacity-100 transition-opacity"
                    />
                    {/* Faint oversized quote watermark */}
                    <Quote
                      size={72}
                      className="pointer-events-none absolute top-5 right-5 text-primary-900/[0.045] group-hover:text-accent-500/[0.09] transition-colors"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex flex-col flex-grow p-7">
                      {/* 5-star rating row */}
                      <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            size={16}
                            className="text-amber-400 fill-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <blockquote className="flex-grow text-slate-700 text-[1.02rem] leading-relaxed mb-7">
                        “{t(`testimonials.${key}.comment`)}”
                      </blockquote>

                      <figcaption className="flex items-center gap-3.5 border-t border-slate-100 pt-5 mt-auto">
                        <span
                          className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-800 to-primary-600 text-white font-extrabold text-lg flex items-center justify-center shrink-0 ring-2 ring-accent-100 shadow-sm"
                          aria-hidden="true"
                        >
                          {name.charAt(0)}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 font-bold text-primary-950 leading-snug">
                            <span className="truncate">{name}</span>
                            <BadgeCheck size={15} className="text-primary-600 shrink-0" aria-hidden="true" />
                          </span>
                          <span className="inline-block mt-1 rounded-full bg-accent-50 border border-accent-100 px-2.5 py-0.5 text-xs font-semibold text-accent-800">
                            {t(`testimonials.${key}.condition`)}
                          </span>
                        </span>
                      </figcaption>
                    </div>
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
        </FadeIn>

        <FadeIn delay={0.14} className="mt-10 text-center">
          <button
            type="button"
            onClick={openConsultation}
            className="inline-flex items-center gap-2 bg-accent-600 hover:bg-accent-700 text-white px-7 py-3.5 rounded-full font-bold shadow-md transition-colors"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            {t("common.bookAppointment")}
          </button>
        </FadeIn>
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
