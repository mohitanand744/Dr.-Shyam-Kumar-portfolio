"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { X, PhoneCall, CheckCircle2, Phone, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { clinic } from "@/config/clinic";
import { submitBookingRequest } from "@/lib/booking";
import FormBackdrop from "@/components/FormBackdrop";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

const DELAY_AFTER_SCROLL_MS = 5000;
const SECTIONS_BEFORE_TRIGGER = 2;
const BUBBLE_DURATION_MS = 5000;

/**
 * Quick mobile-number callback popup.
 * Starts a 5-second timer after the visitor scrolls past 2 sections.
 * When closed, it docks into a floating Quick Callback icon above WhatsApp
 * and shows an animated 5-second speech bubble beside it.
 */
export default function CallbackPopup() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const { isConsultationOpen } = useModal();
  const [isOpen, setIsOpen] = useState(false);
  const [showFloatingIcon, setShowFloatingIcon] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const isConsultationOpenRef = useRef(isConsultationOpen);
  const hasTriggeredRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const autoCloseRef = useRef<number | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const bubbleShowRef = useRef<number | null>(null);
  const bubbleHideRef = useRef<number | null>(null);

  const clearBubbleTimers = useCallback(() => {
    if (bubbleShowRef.current) {
      window.clearTimeout(bubbleShowRef.current);
      bubbleShowRef.current = null;
    }
    if (bubbleHideRef.current) {
      window.clearTimeout(bubbleHideRef.current);
      bubbleHideRef.current = null;
    }
  }, []);

  const triggerBubble = useCallback(() => {
    clearBubbleTimers();
    bubbleShowRef.current = window.setTimeout(() => {
      setShowBubble(true);
      bubbleHideRef.current = window.setTimeout(() => setShowBubble(false), BUBBLE_DURATION_MS);
    }, 350);
  }, [clearBubbleTimers]);

  useEffect(() => {
    isConsultationOpenRef.current = isConsultationOpen;
    if (isConsultationOpen) {
      setIsOpen(false);
      setShowBubble(false);
      clearBubbleTimers();
    }
  }, [isConsultationOpen, clearBubbleTimers]);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const handleClose = useCallback(() => {
    if (autoCloseRef.current) {
      window.clearTimeout(autoCloseRef.current);
      autoCloseRef.current = null;
    }
    setIsOpen(false);
    setShowFloatingIcon(true);
    triggerBubble();
  }, [triggerBubble]);

  const handleReopen = useCallback(() => {
    clearOpenTimer();
    clearBubbleTimers();
    setShowBubble(false);
    setStatus("idle");
    setIsOpen(true);
  }, [clearOpenTimer, clearBubbleTimers]);

  const dismissBubble = useCallback(() => {
    clearBubbleTimers();
    setShowBubble(false);
  }, [clearBubbleTimers]);

  // Wait until the visitor scrolls past 2 sections, then start a 5-second timer.
  useEffect(() => {
    if (hasTriggeredRef.current) return;

    const onScroll = () => {
      if (hasTriggeredRef.current || window.scrollY <= 0) return;
      const sections = document.querySelectorAll("main section");
      const target = sections[SECTIONS_BEFORE_TRIGGER];
      if (!target) return;

      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY + window.innerHeight * 0.4 >= targetTop) {
        hasTriggeredRef.current = true;
        window.removeEventListener("scroll", onScroll);
        openTimerRef.current = window.setTimeout(() => {
          if (!isConsultationOpenRef.current) {
            setIsOpen(true);
          } else {
            setShowFloatingIcon(true);
          }
        }, DELAY_AFTER_SCROLL_MS);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const focusTarget = status === "success" ? closeBtnRef.current : inputRef.current;
    focusTarget?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose, status]);

  useEffect(() => {
    return () => {
      if (autoCloseRef.current) window.clearTimeout(autoCloseRef.current);
      clearOpenTimer();
      clearBubbleTimers();
    };
  }, [clearOpenTimer, clearBubbleTimers]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honey = (e.currentTarget.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honey) return;
    setStatus("sending");
    try {
      await submitBookingRequest({
        name: "Quick Callback Request",
        phone,
        visit: "Callback requested",
        issue: "Requested a quick callback via website popup.",
        subject: `Quick callback request: ${phone}`,
      });
      setStatus("success");
      setPhone("");
      autoCloseRef.current = window.setTimeout(() => handleClose(), 2500);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="callback-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            onClick={handleClose}
            className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-primary-950/60 backdrop-blur-sm overflow-hidden"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="callback-popup-title"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: "42vw",
                y: "38vh",
                scale: 0.12,
                transition: { duration: 0.45, ease: EASE_SMOOTH },
              }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl border border-slate-100"
            >
              <FormBackdrop />
              <div className="relative z-10">
                <div className="h-1.5 w-full bg-gradient-to-r from-primary-800 to-accent-500" aria-hidden="true" />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label={t("modal.close")}
                  className="absolute top-5 right-5 p-2 rounded-full bg-white/80 backdrop-blur-xs text-slate-500 hover:text-primary-800 hover:bg-primary-50 transition-colors"
                >
                  <X size={20} aria-hidden="true" />
                </button>

                <div className="p-6 sm:p-8">
                {status === "success" ? (
                  <div className="py-6 flex flex-col items-center text-center" role="status">
                    <div className="w-16 h-16 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                      <CheckCircle2 size={34} aria-hidden="true" />
                    </div>
                    <h2 id="callback-popup-title" className="text-2xl font-extrabold text-primary-950 mb-2">
                      {t("callback.successTitle")}
                    </h2>
                    <p className="text-slate-600 max-w-xs">{t("callback.successText")}</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-4 pr-8 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                        <PhoneCall size={22} aria-hidden="true" />
                      </div>
                      <div>
                        <h2 id="callback-popup-title" className="text-xl sm:text-2xl font-extrabold text-primary-950 tracking-tight leading-snug">
                          {t("callback.title")}
                        </h2>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{t("callback.subtitle")}</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                      <div>
                        <label htmlFor="callback-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          {t("callback.phoneLabel")} <span className="text-rose-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={inputRef}
                          id="callback-phone"
                          required
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          pattern="\+?[0-9 ]{10,15}"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t("callback.phonePlaceholder")}
                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-100 focus:border-accent-500 focus:bg-white outline-none transition-all text-slate-900 placeholder:text-slate-400 text-base"
                        />
                      </div>

                      {status === "error" && (
                        <p role="alert" className="text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-100 rounded-xl px-4 py-2.5">
                          {t("callback.error")}{" "}
                          <a href={`tel:${clinic.phoneRaw}`} className="underline">{clinic.phone}</a>
                          {" / "}
                          <a href={`tel:${clinic.phone2Raw}`} className="underline">{clinic.phone2}</a>
                        </p>
                      )}

                      <button
                        disabled={status === "sending"}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-accent-600 hover:bg-accent-700 text-white py-3.5 rounded-full font-bold text-base shadow-lg shadow-accent-600/20 transition-all disabled:opacity-70 active:scale-[0.98]"
                      >
                        {status === "sending" ? (
                          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <PhoneCall size={18} aria-hidden="true" />
                        )}
                        {status === "sending" ? t("callback.sending") : t("callback.submit")}
                      </button>

                      <p className="text-xs text-slate-500 text-center">{t("callback.privacy")}</p>
                    </form>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col items-center gap-2">
                      <p className="text-xs text-slate-500">
                        {t("callback.orCall")}{" "}
                      <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                        <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1 font-bold text-primary-800 hover:text-accent-700 whitespace-nowrap">
                          <Phone size={12} aria-hidden="true" />
                          {clinic.phone}
                        </a>
                        <span className="text-slate-300" aria-hidden="true">/</span>
                        <a href={`tel:${clinic.phone2Raw}`} className="inline-flex items-center gap-1 font-bold text-primary-800 hover:text-accent-700 whitespace-nowrap">
                          <Phone size={12} aria-hidden="true" />
                          {clinic.phone2}
                        </a>
                      </span>
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="text-xs font-semibold text-slate-500 hover:text-primary-800 transition-colors"
                      >
                        {t("callback.dismiss")}
                      </button>
                    </div>
                  </>
                )}
              </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Docked Quick Callback icon + 5-second speech bubble above the WhatsApp icon */}
      {showFloatingIcon && !isOpen && !isConsultationOpen && (
        <div className="pointer-events-none fixed right-4 bottom-[calc(8.75rem+env(safe-area-inset-bottom))] md:right-6 md:bottom-[5.75rem] z-40 flex items-center gap-3">
          <AnimatePresence>
            {showBubble && (
              <motion.div
                key="callback-bubble"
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
                {/* Arrow tail pointing to the Quick Callback icon */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-white border-t border-r border-slate-200/80 shadow-[2px_-2px_6px_rgba(0,0,0,0.04)] z-10"
                />
                <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-black/10">
                  <button
                    type="button"
                    onClick={handleReopen}
                    className="block w-full text-left pl-4 pr-9 py-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="flex items-center gap-2 text-xs font-extrabold text-primary-950 leading-tight">
                      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                        <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-600" />
                      </span>
                      {t("callback.bubbleTitle")}
                    </span>
                    <span className="block mt-0.5 text-xs text-slate-600 leading-snug">
                      {t("callback.bubbleText")}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={dismissBubble}
                    aria-label={t("callback.bubbleDismiss")}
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
                    className="block h-0.5 w-full origin-left bg-accent-600/80"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            key="callback-floating-btn"
            type="button"
            onClick={handleReopen}
            aria-label={t("callback.iconLabel")}
            title={t("callback.iconLabel")}
            initial={{ opacity: 0, scale: 0.4, y: -12 }}
            animate={{ opacity: 1, scale: [0.4, 1.12, 1], y: 0 }}
            transition={{ duration: 0.42, ease: EASE_SMOOTH }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-600 text-white shadow-lg shadow-black/20 hover:bg-accent-700 hover:shadow-xl transition-colors"
          >
            <PhoneCall size={24} aria-hidden="true" />
          </motion.button>
        </div>
      )}
    </>
  );
}
