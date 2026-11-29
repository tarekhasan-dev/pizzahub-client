"use client";

import { motion } from "framer-motion";
import { Truck, Sparkles } from "lucide-react";
import { FREE_DELIVERY_THRESHOLD, formatTaka } from "@/lib/cartUtils";

export default function DeliveryProgress({ subtotal }) {
  const unlocked = subtotal >= FREE_DELIVERY_THRESHOLD;
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <div className="rounded-2xl border border-line bg-cream-deep/80 p-4 sm:px-5">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-tomato/10 text-tomato">
            <Truck size={15} />
          </span>
          <p className="text-[13px] font-bold text-ink">
            {unlocked
              ? "You unlocked free delivery!"
              : `Add ${formatTaka(remaining)} more to unlock free delivery`}
          </p>
        </div>
        {unlocked && (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            <Sparkles size={12} /> FREE EXPRESS
          </span>
        )}
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-tomato via-red-500 to-emerald-500"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}