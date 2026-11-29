"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Laptop, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const options = [
  { value: "light", icon: Sun, label: ["Light", "লাইট"] },
  { value: "dark", icon: Moon, label: ["Dark", "ডার্ক"] },
  { value: "system", icon: Laptop, label: ["System", "সিস্টেম"] },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div
      role="group"
      aria-label="Appearance"
      className="grid grid-cols-3 gap-1 rounded-2xl border border-border bg-secondary p-1"
    >
      {options.map(({ value, icon: Icon, label }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-1.5 text-[11.5px] transition-all ${
              active
                ? "bg-card font-bold text-foreground shadow-sm"
                : "font-semibold text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon size={14} />
            <span>{t(...label)}</span>
          </button>
        );
      })}
    </div>
  );
}