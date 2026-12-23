"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ru } from "@/lib/ru";

export type Lang = "en" | "ru";

const STORAGE_KEY = "lang";

// English text is the key: t("Work") returns the Russian from ru.ts, or the
// English itself when there is no translation. New copy only needs a line in ru.ts.
export const translate = (lang: Lang, text: string) => (lang === "ru" ? ru[text] ?? text : text);

interface LangValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: string) => string;
}

// Default value keeps components usable (in English) without the provider, e.g. in tests
const LangContext = createContext<LangValue>({ lang: "en", setLang: () => {}, t: (text) => text });

export const useLang = () => useContext(LangContext);

// ?lang=ru in the link wins, then the visitor's last choice, then their browser language
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "ru" || fromUrl === "en") return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ru" || saved === "en") return saved;
  } catch {
    // Storage can be blocked; fall through to the browser language
  }
  return navigator.language?.toLowerCase().startsWith("ru") ? "ru" : "en";
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  // The server always renders English; the visitor's language is applied on mount
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => setLangState(initialLang()), []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not remembered, but the switch still works for this visit
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: (text: string) => translate(lang, text) }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language / Язык" className="flex items-center rounded-full border border-white/20 p-0.5">
      {(["en", "ru"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={code === "en" ? "English" : "Русский"}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold uppercase leading-none transition-colors ${
            lang === code ? "bg-white text-black" : "bg-transparent text-white/60 hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
