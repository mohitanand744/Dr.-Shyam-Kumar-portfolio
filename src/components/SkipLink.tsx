"use client";

import { useLanguage } from "@/context/LanguageContext";

/** First focusable element on the page: lets keyboard and screen-reader users jump past the header. */
export default function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-5 focus:py-3 focus:rounded-full focus:bg-primary-900 focus:text-white focus:font-bold focus:shadow-xl"
    >
      {t("a11y.skipToContent")}
    </a>
  );
}
