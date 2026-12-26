"use client";

import { Phone, Mail, MapPin, Clock, Navigation } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic, mapEmbedUrl, directionsUrl } from "@/config/clinic";
import SectionHeading from "@/components/SectionHeading";
import BookingForm from "@/components/BookingForm";
import FormBackdrop from "@/components/FormBackdrop";
import { FadeIn } from "@/components/MotionPrimitives";

/** Appointment booking, contact details, opening hours and map. */
export default function Contact() {
  const { t } = useLanguage();

  const details = [
    { Icon: Mail, label: t("appointment.emailLabel"), value: clinic.email, href: `mailto:${clinic.email}` },
    { Icon: MapPin, label: t("appointment.addressLabel"), value: t("common.address") },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          id="contact-title"
          eyebrow={t("appointment.subtitle")}
          title={t("appointment.title")}
          description={t("appointment.description")}
        />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Booking form */}
          <FadeIn className="relative h-full overflow-hidden bg-white rounded-[2rem] shadow-xl border border-slate-100 p-6 sm:p-9">
            <FormBackdrop />
            <div id="appointment" className="relative z-10">
              <h3 className="text-2xl font-extrabold text-primary-950 mb-1">{t("form.title")}</h3>
              <p className="text-slate-500 mb-6">{t("form.subtitle")}</p>
              <BookingForm idPrefix="contact" />
            </div>
          </FadeIn>

          {/* Details + map */}
          <FadeIn delay={0.1} className="flex flex-col gap-6 h-full">
            <div className="bg-primary-900 text-white rounded-[2rem] p-7 sm:p-9 shadow-xl">
              <h3 className="text-xl font-bold mb-6">{t("appointment.contactTitle")}</h3>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-white/10 text-accent-300 flex items-center justify-center shrink-0">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-primary-200">{t("appointment.phoneLabel")}</span>
                    <span className="flex flex-col gap-0.5">
                      <a href={`tel:${clinic.phoneRaw}`} className="font-semibold text-white hover:text-accent-200">{clinic.phone}</a>
                      <a href={`tel:${clinic.phone2Raw}`} className="font-semibold text-white hover:text-accent-200">{clinic.phone2}</a>
                    </span>
                  </span>
                </li>
                {details.map(({ Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <span className="w-11 h-11 rounded-xl bg-white/10 text-accent-300 flex items-center justify-center shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-primary-200">{label}</span>
                      {href ? (
                        <a href={href} className="font-semibold text-white hover:text-accent-200 break-all">{value}</a>
                      ) : (
                        <span className="font-semibold">{value}</span>
                      )}
                    </span>
                  </li>
                ))}
                <li className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-white/10 text-accent-300 flex items-center justify-center shrink-0">
                    <Clock size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-primary-200">{t("appointment.hoursLabel")}</span>
                    <span className="block font-semibold">{t("common.hoursWeek")}</span>
                    <span className="block text-primary-100/80 text-sm">{t("common.hoursNote")}</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col flex-1 rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 bg-white">
              <iframe
                src={mapEmbedUrl}
                title={t("appointment.mapTitle")}
                className="w-full h-72 lg:h-full lg:min-h-72 flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="p-4 flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <MapPin size={16} className="text-accent-600" aria-hidden="true" />
                  {t("common.address")}
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-800 hover:bg-primary-900 text-white px-4 py-2 rounded-full text-sm font-bold shrink-0"
                >
                  <Navigation size={15} aria-hidden="true" />
                  {t("appointment.directions")}
                  <span className="sr-only"> {t("a11y.opensNewTab")}</span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
