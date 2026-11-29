"use client";

import { Crown, Store } from "lucide-react";
import { PREMIUM_PRICE_LABEL } from "@/constants/vendorUi";

export default function VendorPlanBanner({ name, business, isPremium, loading, onUpgrade }) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-[1.6rem] bg-[#1c1915] p-6 text-[#fbf8f3]">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8b04a]">
          <Store size={14} aria-hidden="true" />
          Vendor Dashboard
        </span>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Welcome, {name || "Vendor"}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[13px]">
            Business: {business || "—"}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-[13px] font-bold ${
              isPremium ? "bg-[#e8b04a] text-[#1c1915]" : "bg-tomato text-white"
            }`}
          >
            Plan: {isPremium ? "Premium" : "Free"}
          </span>
        </div>
      </div>

      {isPremium ? (
        <div className="flex items-center gap-3 rounded-[1.6rem] border border-[#e8b04a] bg-card p-6">
          <Crown size={26} className="shrink-0 text-[#b7791f]" aria-hidden="true" />
          <div>
            <p className="font-bold text-foreground">Premium Membership Active</p>
            <p className="text-sm text-ink-soft">Unlimited Menu Items চালু আছে।</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2 rounded-[1.6rem] border border-[#e8b04a] bg-card p-5">
          <p className="flex items-center gap-2 font-bold text-[#b7791f]">
            <Crown size={18} aria-hidden="true" />
            Go Premium
          </p>
          <p className="text-sm text-ink-soft">Unlock unlimited Menu Items with Premium.</p>
          <p className="text-2xl font-bold text-foreground">{PREMIUM_PRICE_LABEL}</p>
          <button
            type="button"
            onClick={onUpgrade}
            disabled={loading}
            className="focus-ring mt-1 rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white transition hover:bg-tomato-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "অপেক্ষা করো..." : "Upgrade to Premium"}
          </button>
        </div>
      )}
    </section>
  );
}