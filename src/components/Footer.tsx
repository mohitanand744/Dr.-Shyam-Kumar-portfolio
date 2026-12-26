"use client";

import Link from "next/link";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic } from "@/config/clinic";
import Logo from "@/components/Logo";
import { NAV_LINKS } from "@/components/Navbar";
import { SERVICE_KEYS } from "@/config/content";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-950 text-primary-100/80 pt-16 pb-28 md:pb-10">
      <div className="container mx-auto max-w-7xl px-4">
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
                <a href={`tel:${clinic.phoneRaw}`} className="font-semibold text-white hover:text-accent-300">{clinic.phone}</a>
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

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-sm text-primary-200/70">
          <p>{t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}</p>
          <p>{t("footer.disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
