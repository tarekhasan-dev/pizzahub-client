
"use client";

import { useContext } from "react";
import { Plus, Check, SlidersHorizontal } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import PremiumBadge from "@/components/shared/PremiumBadge";
import { CartContext } from "@/context/CartContext";

export default function MenuPizzaCard({
  item,
  onQuickAdd,
  onCustomize,
}) {
  const cart = useContext(CartContext);

  const cartItems = cart?.items || [];
  const cartReady = cart?.ready ?? true;

  const itemName = item.itemName || "Untitled Item";
  const image = item.images?.[0] || "/images/pizza-2.jpg";
  const price = Number(item.price) || 0;
  const category = item.category || "";

  const isDemo = item.isDemo === true;

  const vendorName =
    item.vendor?.businessName ||
    item.kitchenName ||
    (isDemo ? "PizzaHub Demo Kitchen" : "Local Kitchen");

  const location = item.location || "Dhaka";
  const rating = item.rating;
  const isPremium = item.vendor?.isPremium === true;

  const productKey = String(item._id ?? item.id ?? itemName);

  const isInCart =
    cartReady &&
    cartItems.some(
      (cartItem) =>
        String(cartItem.cartKey ?? cartItem.id ?? cartItem._id) ===
        productKey
    );

  const isPizza =
    category.toLowerCase().includes("pizza") ||
    itemName.toLowerCase().includes("pizza");

  const hasCustomization =
    Array.isArray(item.customizationOptions) &&
    item.customizationOptions.length > 0;

  const handleQuick = () => {
    if (!cartReady || isInCart) return;

    onQuickAdd?.({
      ...item,
      id: item._id,
      name: itemName,
      image,
      unitPrice: price,
      price,
      selectedSize: "Regular",
      quantity: 1,
      isDemo,
    });
  };

  const handleCustomize = () => {
    if (!isPizza || !hasCustomization) return;

    onCustomize?.({
      ...item,
      id: item._id,
      name: itemName,
      image,
      unitPrice: price,
      selectedSize: "Regular",
    });
  };

  return (
    <article className="group relative flex flex-col rounded-[30px] border border-[#E5DED2] bg-white p-5 shadow-[0_12px_35px_-20px_rgba(24,24,27,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-16px_rgba(24,24,27,0.18)]">

      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-[#E8E3D9] bg-white px-3 py-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E25]" />

          <span className="truncate text-[10px] font-semibold text-[#44403C] sm:text-[11px]">
            {vendorName} • {location}
          </span>
        </div>

        {typeof rating === "number" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E8E3D9] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#292524]">
            <span className="text-[#F59E0B]">★</span>
            {rating.toFixed(1)}
          </span>
        )}
      </div>

      <div className="relative my-5 flex min-h-[205px] items-center justify-center">

        <div className="relative h-40 w-40 rounded-full bg-white p-1.5 shadow-[0_16px_30px_-8px_rgba(24,24,27,0.25)] ring-1 ring-[#E8E1D6] sm:h-44 sm:w-44">
          <SafeImage
            src={image}
            alt={itemName}
            fill
            sizes="(max-width: 640px) 160px, 176px"
            className="rounded-full object-cover transition duration-500 group-hover:scale-105 group-hover:rotate-2"
          />
        </div>

        <button
          type="button"
          onClick={handleQuick}
          disabled={!cartReady || isInCart}
          aria-label={
            isInCart
              ? `${itemName} is in cart`
              : `Add ${itemName} to cart`
          }
          className={`absolute right-0 top-2 z-10 flex h-[66px] w-[66px] flex-col items-center justify-center rounded-full border-[5px] border-white text-white shadow-[0_10px_22px_-6px_rgba(200,30,37,0.45)] transition ${
            isInCart
              ? "cursor-default bg-[#16A34A] shadow-[0_10px_22px_-6px_rgba(22,163,74,0.40)]"
              : !cartReady
                ? "cursor-wait bg-[#A8A29E]"
                : "bg-[#C81E25] hover:bg-[#A6161C] hover:scale-105 active:scale-95"
          }`}
        >
          {isInCart ? (
            <Check className="h-4 w-4 stroke-[3]" />
          ) : (
            <Plus className="h-4 w-4 stroke-[2.5]" />
          )}

          <span className="mt-0.5 text-[9px] font-extrabold uppercase leading-none">
            {isInCart ? "Added" : cartReady ? "Add" : "Loading"}
          </span>

          <span className="text-[8px] font-semibold leading-none">
            {isInCart ? "In Cart" : "+ Quick"}
          </span>
        </button>

        {isDemo && (
          <span className="absolute bottom-0 left-0 rounded-full border border-[#E8E3D9] bg-white px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#C81E25] shadow-sm">
            Demo Item
          </span>
        )}

        {isPremium && (
          <div className="absolute bottom-0 right-0">
            <PremiumBadge />
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#E8E3D9] bg-[#FAF8F4] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#C81E25]">
            {category}
          </span>
        </div>

        <h3 className="font-display text-[22px] font-bold uppercase leading-tight tracking-tight text-[#18181B]">
          {itemName}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-relaxed text-[#78716C] sm:text-[13px]">
          {item.description || "Freshly prepared with quality ingredients."}
        </p>
      </div>

      <div className="mt-5 border-t border-dashed border-[#DCD7CC] pt-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#78716C]">
              Regular Price
            </span>

            <span className="font-display text-[26px] font-bold leading-tight text-[#C81E25]">
              ৳{price.toLocaleString("en-IN")}
            </span>
          </div>

          {isPizza && (
            <button
              type="button"
              onClick={handleCustomize}
              disabled={!hasCustomization}
              title={
                hasCustomization
                  ? "Customize your pizza"
                  : "Customization options are not available yet."
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DED5] bg-white px-3 py-2 text-[11px] font-bold text-[#292524] transition hover:bg-[#F8F6F1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
