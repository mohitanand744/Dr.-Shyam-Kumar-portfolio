"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { whatsappUrl } from "@/config/clinic";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

const BUBBLE_DURATION_MS = 5000;

/** Floating WhatsApp button with a brief "We're available" greeting bubble on load. */
export default function WhatsAppButton() {
  const { t } = useLanguage();
  const label = t("whatsapp.label");
  const href = whatsappUrl(t("whatsapp.message"));
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setShowBubble(true), 600);
    const hideTimer = window.setTimeout(() => setShowBubble(false), 600 + BUBBLE_DURATION_MS);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] md:right-6 md:bottom-6 z-40 flex items-center gap-3">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, x: 18, scale: 0.94 }}
            animate={{
              opacity: 1,
              x: [0, -4, 0],
              scale: 1,
            }}
            exit={{ opacity: 0, x: 12, scale: 0.95, transition: { duration: 0.25, ease: EASE_SMOOTH } }}
            transition={{
              opacity: { duration: 0.35, ease: EASE_SMOOTH },
              scale: { duration: 0.35, ease: EASE_SMOOTH },
              x: { duration: 0.7, ease: EASE_SMOOTH },
            }}
            className="pointer-events-auto relative max-w-[calc(100vw-6.5rem)] sm:max-w-[265px]"
          >
            {/* Arrow tail pointing to the WhatsApp icon */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-white border-t border-r border-slate-200/80 shadow-[2px_-2px_6px_rgba(0,0,0,0.04)] z-10"
            />
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-black/10">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block pl-4 pr-9 py-3 hover:bg-slate-50/70 transition-colors"
              >
                <span className="flex items-center gap-2 text-xs font-extrabold text-primary-950 leading-tight">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
                  </span>
                  {t("whatsapp.bubbleTitle")}
                </span>
                <span className="block mt-0.5 text-xs text-slate-600 leading-snug">
                  {t("whatsapp.bubbleText")}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setShowBubble(false)}
                aria-label={t("whatsapp.dismiss")}
                className="absolute top-2 right-2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X size={14} aria-hidden="true" />
              </button>
              {/* Subtle 5-second progress bar */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: BUBBLE_DURATION_MS / 1000, ease: "linear" }}
                className="block h-0.5 w-full origin-left bg-[#25D366]/80"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} ${t("a11y.opensNewTab")}`}
        title={label}
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.35, type: "spring", stiffness: 280, damping: 22 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:bg-[#20BA5A] hover:shadow-xl transition-colors"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.257.59 4.46 1.71 6.4L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.66h.005c7.068 0 12.8-5.732 12.8-12.8 0-3.42-1.332-6.635-3.75-9.054A12.715 12.715 0 0 0 16.004 3.2Zm0 23.368h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.904 1.024 1.042-3.806-.252-.4a10.6 10.6 0 0 1-1.628-5.676c0-5.854 4.764-10.618 10.622-10.618 2.835 0 5.5 1.105 7.504 3.11a10.55 10.55 0 0 1 3.106 7.51c0 5.856-4.764 10.566-10.683 10.566Zm5.826-7.953c-.32-.16-1.89-.932-2.182-1.04-.293-.106-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.253-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.847-1.592-1.894-1.778-2.214-.186-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.186.212-.32.32-.532.106-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.523-.538-.72-.548l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.444 5.466 4.83.763.33 1.36.527 1.825.675.766.244 1.464.21 2.016.127.615-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.612-.372Z" />
        </svg>
      </motion.a>
    </div>
  );
}
