"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clinic } from "@/config/clinic";
import { submitBookingRequest } from "@/lib/booking";

const EMPTY = { name: "", phone: "", age: "", date: "", time: "", visit: "clinic", issue: "" };

const inputClass =
  "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-100 focus:border-accent-500 focus:bg-white outline-none transition-all text-slate-900 placeholder:text-slate-400";
const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

interface BookingFormProps {
  /** Prefix for input ids, so the form can appear twice on a page. */
  idPrefix: string;
  onSuccess?: () => void;
}

/** Appointment request form. Sends the request by email through FormSubmit (see clinic.bookingEndpoint). */
export default function BookingForm({ idPrefix, onSuccess }: BookingFormProps) {
  const { t } = useLanguage();
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [field]: e.target.value }));
  const id = (field: string) => `${idPrefix}-${field}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honey = (e.currentTarget.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honey) return;
    setStatus("sending");
    try {
      await submitBookingRequest({
        name: data.name,
        phone: data.phone,
        age: data.age,
        date: data.date,
        time: data.time ? t(`form.time${data.time}`) : "",
        visit: data.visit === "home" ? "Home visit" : "At the clinic",
        issue: data.issue,
      });
      setStatus("success");
      setData(EMPTY);
      onSuccess?.();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="py-10 flex flex-col items-center text-center" role="status">
        <div className="w-20 h-20 bg-accent-50 text-accent-600 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 size={40} aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-bold text-primary-950 mb-2">{t("form.successTitle")}</h3>
        <p className="text-slate-600 max-w-xs">{t("form.success")}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-primary-700 hover:text-accent-700">
          {t("form.title")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Spam trap, hidden from people */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor={id("name")} className={labelClass}>
          {t("form.nameLabel")} <span className="text-rose-600" aria-hidden="true">*</span>
        </label>
        <input id={id("name")} required type="text" autoComplete="name" value={data.name} onChange={set("name")} placeholder={t("form.namePlaceholder")} className={inputClass} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_9.25rem] gap-3">
        <div>
          <label htmlFor={id("phone")} className={labelClass}>
            {t("form.phoneLabel")} <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id={id("phone")}
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="\+?[0-9 ]{10,15}"
            value={data.phone}
            onChange={set("phone")}
            placeholder={t("form.phonePlaceholder")}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={id("age")} className={labelClass}>{t("form.ageLabel")}</label>
          <input id={id("age")} type="number" min={0} max={120} value={data.age} onChange={set("age")} placeholder={t("form.agePlaceholder")} className={inputClass} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={id("date")} className={labelClass}>{t("form.dateLabel")}</label>
          <input id={id("date")} type="date" min={todayISO()} value={data.date} onChange={set("date")} className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("time")} className={labelClass}>{t("form.timeLabel")}</label>
          <select id={id("time")} value={data.time} onChange={set("time")} className={inputClass}>
            <option value="">—</option>
            <option value="Morning">{t("form.timeMorning")}</option>
            <option value="Afternoon">{t("form.timeAfternoon")}</option>
            <option value="Evening">{t("form.timeEvening")}</option>
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>{t("form.visitLabel")}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["clinic", "home"] as const).map((v) => (
            <label
              key={v}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border cursor-pointer font-semibold text-sm transition-colors ${
                data.visit === v ? "border-accent-500 bg-accent-50 text-accent-800" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
              }`}
            >
              <input type="radio" name={id("visit")} value={v} checked={data.visit === v} onChange={set("visit")} className="sr-only" />
              {t(v === "clinic" ? "form.visitClinic" : "form.visitHome")}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={id("issue")} className={labelClass}>
          {t("form.issueLabel")} <span className="text-rose-600" aria-hidden="true">*</span>
        </label>
        <textarea id={id("issue")} required rows={3} value={data.issue} onChange={set("issue")} placeholder={t("form.issuePlaceholder")} className={`${inputClass} resize-none`} />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-100 rounded-xl px-4 py-3">
          {t("form.error")}{" "}
          <a href={`tel:${clinic.phoneRaw}`} className="underline">{clinic.phone}</a>
          {" / "}
          <a href={`tel:${clinic.phone2Raw}`} className="underline">{clinic.phone2}</a>
        </p>
      )}

      <button
        disabled={status === "sending"}
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-accent-600 hover:bg-accent-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-accent-600/20 transition-all disabled:opacity-70 active:scale-[0.99]"
      >
        {status === "sending" ? t("form.sending") : (
          <>
            {t("form.submit")}
            <Send size={18} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="text-xs text-slate-500 text-center">{t("form.privacy")}</p>

      <div className="pt-4 border-t border-slate-100 text-center">
        <p className="text-sm text-slate-500 mb-1">{t("form.orCall")}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1.5 text-lg font-extrabold text-primary-800 hover:text-accent-700 whitespace-nowrap">
            <Phone size={17} className="text-accent-600" aria-hidden="true" />
            {clinic.phone}
          </a>
          <a href={`tel:${clinic.phone2Raw}`} className="inline-flex items-center gap-1.5 text-lg font-extrabold text-primary-800 hover:text-accent-700 whitespace-nowrap">
            <Phone size={17} className="text-accent-600" aria-hidden="true" />
            {clinic.phone2}
          </a>
        </div>
      </div>
    </form>
  );
}
