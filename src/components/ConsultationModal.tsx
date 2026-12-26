"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import BookingForm from "@/components/BookingForm";
import { LogoMark } from "@/components/Logo";
import FormBackdrop from "@/components/FormBackdrop";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

/** Appointment booking popup, opened from any "Book Appointment" button. */
export default function ConsultationModal() {
  const { t } = useLanguage();
  const { isConsultationOpen, closeConsultation } = useModal();
  const dialogRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isConsultationOpen) return;
    const dialog = dialogRef.current;
    const overlay = overlayRef.current;
    // Remember what opened the popup, so focus goes back there when it closes.
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Everything behind the popup becomes unreachable for keyboard and screen readers.
    const background = overlay?.parentElement
      ? Array.from(overlay.parentElement.children).filter((el): el is HTMLElement => el !== overlay && el instanceof HTMLElement && !el.inert)
      : [];
    background.forEach((el) => (el.inert = true));

    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select, textarea, [tabindex="0"]') ?? [],
      ).filter((el) => el.offsetParent !== null);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeConsultation();
        return;
      }
      // Keep Tab / Shift+Tab inside the popup.
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialog?.querySelector<HTMLInputElement>("input:not([tabindex='-1'])")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      background.forEach((el) => (el.inert = false));
      opener?.focus();
    };
  }, [isConsultationOpen, closeConsultation]);

  return (
    <AnimatePresence>
      {isConsultationOpen && (
        <motion.div
          key="consultation-overlay"
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6 bg-primary-950/60 backdrop-blur-sm"
          onClick={closeConsultation}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.26, ease: EASE_SMOOTH }}
            className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto overscroll-contain bg-white rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="relative overflow-hidden min-h-full">
          <FormBackdrop />
          <div className="relative z-10">
            <div className="h-1.5 w-full bg-gradient-to-r from-primary-800 to-accent-500" aria-hidden="true" />
            <button
              type="button"
              onClick={closeConsultation}
              aria-label={t("modal.close")}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/80 backdrop-blur-xs text-slate-500 hover:text-primary-800 hover:bg-primary-50 transition-colors"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-9">
              <div className="flex items-center gap-3 mb-6 pr-10">
                <LogoMark className="w-11 h-11 shrink-0" />
                <div>
                  <h2 id="booking-modal-title" className="text-2xl font-extrabold text-primary-950 tracking-tight">
                    {t("form.title")}
                  </h2>
                  <p className="text-slate-500 text-sm">{t("form.subtitle")}</p>
                </div>
              </div>
              <BookingForm idPrefix="modal" />
            </div>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
