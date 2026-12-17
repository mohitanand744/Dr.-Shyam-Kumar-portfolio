"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import en from "@/locales/en.json";
import hi from "@/locales/hi.json";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const STORAGE_KEY = "language";
const dictionaries: Record<Language, unknown> = { en, hi };
const listeners = new Set<() => void>();

function readLanguage(): Language {
  return localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function lookup(dict: unknown, key: string): string | undefined {
  let value: unknown = dict;
  for (const k of key.split(".")) {
    if (value === null || typeof value !== "object" || !(k in value)) return undefined;
    value = (value as Record<string, unknown>)[k];
  }
  return typeof value === "string" ? value : undefined;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The server (and hydration) render English; a saved Hindi preference is applied right after hydration.
  const language = useSyncExternalStore(subscribe, readLanguage, () => "en" as Language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, language === "en" ? "hi" : "en");
    listeners.forEach((l) => l());
  }, [language]);

  const t = useCallback(
    (key: string) => lookup(dictionaries[language], key) ?? lookup(dictionaries.en, key) ?? key,
    [language],
  );

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
