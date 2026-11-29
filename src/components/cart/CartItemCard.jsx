"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, PencilLine, ChefHat } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import {
  formatTaka,
  getItemImage,
  getItemName,
  getItemPrice,
} from "@/lib/cartUtils";

const FALLBACK_PIZZA_PHOTO =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80";

export default function CartItemCard({ item, onQuantity, onRemove }) {
  const [note, setNote] = useState(item.chefNote || "");
  const [editing, setEditing] = useState(false);

  const name = getItemName(item);
  const price = getItemPrice(item);
  const tag = item.meta ?? item.category;
  const variantLabel = item.size || item.selectedSize;
  const imageSrc = getItemImage(item) || FALLBACK_PIZZA_PHOTO;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -28, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className="group rounded-[26px] border border-line bg-card p-4 shadow-[0_12px_32px_-10px_rgba(24,24,27,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-12px_rgba(24,24,27,0.14)] sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        <div className="relative size-28 shrink-0 rounded-2xl border border-line bg-cream-deep p-2 shadow-inner">
          <div className="relative size-full overflow-hidden rounded-full shadow-[0_10px_20px_-6px_rgba(24,24,27,0.28)] ring-2 ring-card">
            <SafeImage
              src={imageSrc}
              alt={name}
              fill
              sizes="112px"
              className="object-cover transition duration-500 group-hover:rotate-6 group-hover:scale-110"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                {tag && (
                  <span className="inline-block rounded-md bg-tomato/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-tomato">
                    {tag}
                  </span>
                )}
                {variantLabel && (
                  <span className="inline-block rounded-md border border-line bg-cream-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
                    {variantLabel}
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-ink sm:text-[22px]">
                {name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onRemove(item.cartKey)}
              aria-label={`Remove ${name}`}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-semibold text-ink-soft transition-colors hover:bg-tomato/10 hover:text-tomato"
            >
              <Trash2 size={14} /> Remove
            </button>
          </div>

          {item.description && (
            <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">
              {item.description}
            </p>
          )}

          {Array.isArray(item.toppings) && item.toppings.length > 0 && (
            <p className="mt-1.5 text-[11.5px] font-medium text-ink/80">
              + {item.toppings.join(", ")}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center rounded-full border border-line bg-cream-deep p-1">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => onQuantity(item.cartKey, item.quantity - 1)}
                  className="grid size-8 cursor-pointer place-items-center rounded-full bg-card text-ink transition hover:bg-ink hover:text-background active:scale-90"
                >
                  <Minus size={14} />
                </button>
                <span className="w-9 select-none text-center text-[13px] font-bold tabular-nums text-ink">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => onQuantity(item.cartKey, item.quantity + 1)}
                  className="grid size-8 cursor-pointer place-items-center rounded-full bg-card text-ink transition hover:bg-tomato hover:text-white active:scale-90"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEditing((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-ink-soft transition-colors hover:bg-cream-deep hover:text-ink"
              >
                <PencilLine size={12} /> {note ? "Edit Note" : "Chef's Note"}
              </button>
            </div>

            <div className="ml-auto text-right">
              <span className="block text-[11px] font-medium tabular-nums text-ink-soft">
                {formatTaka(price)} each
              </span>
              <span className="mt-0.5 block font-display text-2xl leading-none tracking-wide text-tomato tabular-nums">
                {formatTaka(price * item.quantity)}
              </span>
            </div>
          </div>

          {editing ? (
            <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Extra charred crust, chili flakes on side"
                className="w-full rounded-xl border border-line bg-cream px-3 py-2 text-xs text-ink placeholder:text-ink-soft/70 focus:border-tomato focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="shrink-0 cursor-pointer rounded-xl bg-ink px-3.5 py-2 text-[11px] font-bold text-background transition hover:bg-tomato hover:text-white"
              >
                Done
              </button>
            </div>
          ) : (
            note && (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-amber-200/80 bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-900">
                <ChefHat size={12} className="text-amber-700" /> “{note}”
              </div>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}