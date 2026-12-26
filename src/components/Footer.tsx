"use client";

import Link from "next/link";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic } from "@/config/clinic";
import Logo, { LogoMark } from "@/components/Logo";
import { NAV_LINKS } from "@/components/Navbar";
import { SERVICE_KEYS } from "@/config/content";

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-950 to-[#0a1814] text-primary-100/80 pt-16 pb-28 md:pb-10">
      {/* Subtle top brand gradient bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-800 via-accent-500 to-primary-800"
      />
      {/* Architectural dark-mode background design */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(221, 187, 134, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(221, 187, 134, 0.055) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 70% at 85% 20%, #000 25%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 85% 20%, #000 25%, transparent 100%)",
          }}
        />
        <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-accent-500/[0.12] blur-3xl" />
        <div className="absolute -bottom-32 right-[15%] h-96 w-96 rounded-full bg-primary-500/[0.14] blur-3xl" />
        <div className="hidden sm:block absolute -right-14 -bottom-16 opacity-[0.06]">
          <LogoMark className="w-80 h-80" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Logo title={t("common.clinicName")} subtitle={t("common.clinicType")} variant="dark" />
            <p className="mt-5 leading-relaxed">{t("footer.description")}</p>
          </div>

          <nav aria-label={t("footer.quickLinks")}>
            <h3 className="text-white font-bold mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent-300 transition-colors">{t(l.key)}</Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" className="hover:text-accent-300 transition-colors">{t("faq.subtitle")}</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-white font-bold mb-4">{t("footer.servicesTitle")}</h3>
            <ul className="space-y-2.5">
              {SERVICE_KEYS.slice(0, 6).map((k) => (
                <li key={k}>
                  <Link href={`/services/${k}`} className="hover:text-accent-300 transition-colors">{t(`services.${k}.title`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">{t("footer.contactTitle")}</h3>
            <address className="not-italic space-y-4">
              <p className="flex gap-3">
                <MapPin size={18} className="text-accent-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t("common.address")}</span>
              </p>
              <p className="flex gap-3">
                <Phone size={18} className="text-accent-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <a href={`tel:${clinic.phoneRaw}`} className="font-semibold text-white hover:text-accent-300">{clinic.phone}</a>
                  <a href={`tel:${clinic.phone2Raw}`} className="font-semibold text-white hover:text-accent-300">{clinic.phone2}</a>
                </span>
              </p>
              <p className="flex gap-3">
                <Mail size={18} className="text-accent-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${clinic.email}`} className="hover:text-accent-300 break-all">{clinic.email}</a>
              </p>
              <p className="flex gap-3">
                <Clock size={18} className="text-accent-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {t("common.hoursWeek")}
                  <br />
                  <span className="text-sm text-primary-200/70">{t("common.hoursNote")}</span>
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-primary-200/70">
          <div className="space-y-1">
            <p>{t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}</p>
            <p>{t("footer.disclaimer")}</p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
            <Link href="/privacy-policy" className="hover:text-accent-300 transition-colors whitespace-nowrap">
              {language === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-accent-300 transition-colors whitespace-nowrap">
              {language === "hi" ? "नियम और शर्तें" : "Terms & Conditions"}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
