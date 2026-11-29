"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle({ compact = false }) {
  const { lang, setLang } = useLanguage();

  const base = `rounded-full font-bold transition-colors ${
    compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
  }`;
  const on = "bg-tomato text-white shadow-sm";
  const off = "text-muted-foreground hover:text-foreground";

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-border bg-secondary p-0.5"
    >
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={`${base} ${lang === "bn" ? on : off}`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${lang === "en" ? on : off}`}
      >
        EN
      </button>
    </div>
  );
}