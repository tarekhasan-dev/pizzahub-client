"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { PROMOS } from "@/lib/cartUtils";

export default function PromoCodeBox({ appliedCode, onApply, onRemove }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const apply = (raw) => {
    const code = raw.trim().toUpperCase();
    if (!code) return setError("Please enter a promo code.");
    if (!PROMOS[code]) return setError(`"${code}" is not a valid code.`);
    setError("");
    setValue("");
    onApply(code);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label
          htmlFor="promo-input"
          className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft"
        >
          Promo code
        </label>
        <div className="flex gap-1.5">
          {["PIZZA10", "HUB200"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => apply(c)}
              className="rounded-md border border-line bg-cream-deep px-2 py-0.5 text-[10px] font-bold text-ink-soft transition-colors hover:bg-tomato/10 hover:text-tomato"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {appliedCode ? (
        <div className="flex items-center justify-between rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700">
          <span>
            {appliedCode} applied — {PROMOS[appliedCode].label}
          </span>
          <button type="button" aria-label="Remove promo" onClick={onRemove}>
            <X size={14} />
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <input
              id="promo-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && apply(value)}
              placeholder="Enter code"
              className="w-full rounded-full border border-transparent bg-cream-deep px-4 py-3 text-[13px] font-medium uppercase text-ink placeholder:text-ink-soft/70 focus:border-ink/30 focus:bg-card focus:outline-none"
            />
            <button
              type="button"
              onClick={() => apply(value)}
              className="shrink-0 rounded-full bg-ink px-5 py-3 text-[13px] font-bold text-background transition active:scale-95"
            >
              Apply
            </button>
          </div>
          {error && (
            <p className="mt-2 pl-2 text-[11px] font-semibold text-tomato">{error}</p>
          )}
        </>
      )}
    </div>
  );
}