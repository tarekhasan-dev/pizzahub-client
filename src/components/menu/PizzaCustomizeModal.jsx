"use client";

import React, { useState, useEffect } from "react";
import { X, Check, ShoppingBag } from "lucide-react";

const EXTRA_TOPPINGS = [
  { id: "mozzarella", name: "Extra Fior di Latte", price: 180 },
  { id: "pepperoni", name: "Crispy Beef Pepperoni", price: 220 },
  { id: "truffle-oil", name: "White Truffle Drizzle", price: 150 },
  { id: "chili-honey", name: "Hot Chili Honey", price: 120 },
];

export default function PizzaCustomizeModal({ item, onClose, onAddCustomized }) {
  const sizes = item?.prices ? Object.keys(item.prices) : ['12"'];
  const [size, setSize] = useState(item?.selectedSize || sizes[0]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (item) {
      const available = item.prices ? Object.keys(item.prices) : ['12"'];
      setSize(item.selectedSize || available[0]);
      setSelectedToppings([]);
      setNote("");
      setQty(1);
    }
  }, [item]);

  if (!item) return null;

  const basePrice = item.prices ? item.prices[size] : item.unitPrice || item.price;
  const toppingsTotal = selectedToppings.reduce((sum, id) => {
    const found = EXTRA_TOPPINGS.find((t) => t.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const perUnitTotal = Number(basePrice) + toppingsTotal;
  const grandTotal = perUnitTotal * qty;

  const toggleTopping = (id) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenToppingNames = EXTRA_TOPPINGS.filter((t) =>
      selectedToppings.includes(t.id)
    ).map((t) => t.name);

    onAddCustomized({
      ...item,
      id: `${item.id}-${size}-${selectedToppings.sort().join("-") || "std"}`,
      baseId: item.id,
      selectedSize: size,
      toppings: chosenToppingNames,
      chefNote: note.trim(),
      unitPrice: perUnitTotal,
      quantity: qty,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[#FAF7F2] border border-[#EAE3D5] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAE3D5]">
          <div className="flex items-center gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0"
            />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C81E25]">
                CUSTOMIZE ORDER
              </span>
              <h2 className="font-display text-2xl font-bold uppercase text-[#18181B]">
                {item.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white border border-[#E5E0D6] flex items-center justify-center text-[#57534E] hover:text-[#18181B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Size */}
          {sizes.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#57534E] mb-2">
                SELECT SIZE
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {sizes.map((sz) => {
                  const p = item.prices ? item.prices[sz] : basePrice;
                  const active = size === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSize(sz)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                        active
                          ? "bg-[#18181B] text-white border-[#18181B]"
                          : "bg-white text-[#18181B] border-[#E5E0D6] hover:border-[#18181B]/40"
                      }`}
                    >
                      <span className="block text-sm font-bold">{sz}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          active ? "text-stone-300" : "text-[#C81E25] font-semibold"
                        }`}
                      >
                        ৳{Number(p).toLocaleString("en-IN")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Extra Toppings */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#57534E] mb-2">
              EXTRA WOOD-FIRED TOPPINGS
            </p>
            <div className="space-y-2">
              {EXTRA_TOPPINGS.map((top) => {
                const checked = selectedToppings.includes(top.id);
                return (
                  <button
                    key={top.id}
                    type="button"
                    onClick={() => toggleTopping(top.id)}
                    className={`w-full px-3.5 py-2.5 rounded-2xl border flex items-center justify-between text-sm transition cursor-pointer ${
                      checked
                        ? "bg-[#EFF1EA] border-[#C81E25] text-[#18181B] font-semibold"
                        : "bg-white border-[#E5E0D6] text-[#292524] hover:bg-[#FFFDF9]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center border ${
                          checked
                            ? "bg-[#C81E25] border-[#C81E25] text-white"
                            : "border-[#A8A29E]"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      {top.name}
                    </span>
                    <span className="text-xs font-bold text-[#C81E25] tabular-nums">
                      +৳{top.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chef Note */}
          <div>
            <label
              htmlFor="custom-chef-note"
              className="block text-xs font-bold uppercase tracking-wider text-[#57534E] mb-1.5"
            >
              CHEF&apos;S NOTE (OPTIONAL)
            </label>
            <input
              id="custom-chef-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Extra charred crust, less chili..."
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E5E0D6] text-sm text-[#18181B] focus:outline-none focus:border-[#C81E25]"
            />
          </div>

          {/* Quantity & Submit */}
          <div className="pt-3 border-t border-[#EAE3D5] flex items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-full bg-white border border-[#E5E0D6] p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full font-bold text-[#18181B] hover:bg-[#FAF7F2] cursor-pointer"
              >
                -
              </button>
              <span className="px-3 text-sm font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-full font-bold text-[#18181B] hover:bg-[#FAF7F2] cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 h-12 px-5 rounded-full bg-[#C81E25] hover:bg-[#A6161C] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart · ৳{grandTotal.toLocaleString("en-IN")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}