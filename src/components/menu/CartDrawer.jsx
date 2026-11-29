"use client";

import React from "react";
import Link from "next/link";
import { X, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQty,
  onRemoveItem,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.unitPrice || item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#EAE3D5] flex flex-col justify-between p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE3D5]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C81E25]" />
            <h2 className="font-display text-2xl font-bold uppercase text-[#18181B]">
              YOUR BAG ({items.reduce((s, i) => s + (i.quantity || 1), 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full bg-white border border-[#E5E0D6] flex items-center justify-center text-[#57534E] hover:text-[#18181B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-3xl bg-white border border-[#EFE8DC]">
              <p className="font-display text-xl font-bold uppercase text-[#18181B]">
                YOUR BAG IS EMPTY
              </p>
              <p className="text-xs text-[#78716C] mt-1">
                Tap &ldquo;+ Add&rdquo; on any wood-fired pizza to start your order.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#EFE8DC]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-base font-bold uppercase text-[#18181B] truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#78716C]">
                    {item.selectedSize ? `${item.selectedSize} · ` : ""}৳
                    {Number(item.unitPrice || item.price).toLocaleString("en-IN")} each
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(item.id, (item.quantity || 1) - 1)
                      }
                      className="w-6 h-6 rounded-full bg-[#FAF7F2] border border-[#E5E0D6] text-xs font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold tabular-nums">
                      {item.quantity || 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(item.id, (item.quantity || 1) + 1)
                      }
                      className="w-6 h-6 rounded-full bg-[#FAF7F2] border border-[#E5E0D6] text-xs font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-base font-bold text-[#C81E25] tabular-nums">
                    ৳
                    {(
                      Number(item.unitPrice || item.price) * (item.quantity || 1)
                    ).toLocaleString("en-IN")}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="mt-1 text-xs text-[#78716C] hover:text-[#C81E25] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#EAE3D5] space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#57534E] font-medium">Subtotal</span>
            <span className="font-display text-2xl font-bold text-[#18181B] tabular-nums">
              ৳{subtotal.toLocaleString("en-IN")}
            </span>
          </div>
          <Link
            href="/cart"
            onClick={onClose}
            className="w-full h-12 rounded-full bg-[#C81E25] hover:bg-[#A6161C] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition"
          >
            Proceed to Cart &amp; Checkout
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}