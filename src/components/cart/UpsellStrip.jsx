
"use client";

import { Plus } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import useCart from "@/hooks/useCart";
import useToast from "@/hooks/useToast";
import { CART_UPSELLS } from "@/data/cartUpsells";
import { formatTaka } from "@/lib/cartUtils";

export default function UpsellStrip() {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const add = (item) => {
    addToCart(
      {
        ...item,
        isDemo: true,
      },
      1
    );

    showToast({
      type: "success",
      title: `${item.name} added`,
      subtitle: `+${formatTaka(item.price)}`,
    });
  };

  return (
    <section className="pt-4">
      <div className="mb-3.5 px-1">
        <h2 className="flex items-center gap-2 font-display text-xl uppercase tracking-wide text-ink">
          Complete your meal
          <span className="rounded-full bg-amber-100 px-2 py-0.5 font-sans text-[10px] font-bold tracking-widest text-amber-800">
            CHEF&apos;S PAIRINGS
          </span>
        </h2>

        <p className="text-xs text-ink-soft">
          Freshly baked sides and signature dips from our wood oven.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {CART_UPSELLS.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-3.5 transition-shadow hover:shadow-md"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-line bg-cream-deep">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="56px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <h4 className="truncate text-[13px] font-bold text-ink">
                  {item.name}
                </h4>

                <p className="truncate text-[10.5px] text-ink-soft">
                  {item.meta}
                </p>

                <p className="mt-1 font-display text-sm tracking-wide text-tomato tabular-nums">
                  {formatTaka(item.price)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => add(item)}
              className="flex w-full items-center justify-center gap-1 rounded-xl bg-cream-deep py-1.5 text-[11px] font-bold text-ink transition hover:bg-ink hover:text-background active:scale-95"
            >
              <Plus size={14} /> Add to order
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
