"use client";

import { Phone, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";

/** Sticky Call / Book bar on small screens, so booking is always one tap away. */
export default function MobileActionBar() {
  const { t } = useLanguage();
  const { openConsultation } = useModal();

  return (
    <aside aria-label={t("a11y.quickActions")} className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-[auto_1fr] gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <a
        href={`tel:${clinic.phoneRaw}`}
        aria-label={`${t("mobileBar.call")} ${clinic.phone}`}
        className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-primary-200 text-primary-800 text-sm font-bold whitespace-nowrap"
      >
        <Phone size={16} className="shrink-0" aria-hidden="true" />
        {t("mobileBar.call")}
      </a>
      <button
        type="button"
        onClick={openConsultation}
        className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-accent-600 text-white text-sm font-bold shadow-md whitespace-nowrap"
      >
        <CalendarCheck size={16} className="shrink-0" aria-hidden="true" />
        {t("mobileBar.book")}
      </button>
    </aside>
  );
}
