"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  Flame,
  MapPin,
  Pizza,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import useCart from "@/hooks/useCart";
import useToast from "@/hooks/useToast";
import { calcTotals, getItemName } from "@/lib/cartUtils";
import { createBulkOrder } from "@/lib/orderApi";
import DeliveryProgress from "./DeliveryProgress";
import CartItemCard from "./CartItemCard";
import UpsellStrip from "./UpsellStrip";
import OrderSummary from "./OrderSummary";
import CheckoutModal from "./CheckoutModal";
import EmptyCart from "./EmptyCart";

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;
const PLACED_KEY = "pizzahub:orderPlaced";

const STEPS = [
  { icon: ShoppingBag, title: "Cart", hint: "Review your items" },
  { icon: MapPin, title: "Details", hint: "Address & delivery time" },
  { icon: CreditCard, title: "Payment", hint: "Pay securely" },
  { icon: Pizza, title: "Enjoy", hint: "Hot pizza at your door" },
];

const TRUST = [
  {
    icon: Flame,
    title: "Baked fresh",
    text: "Made in the wood oven after you order",
  },
  {
    icon: Truck,
    title: "Free delivery",
    text: "On orders over ৳1,500",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Prices are verified again",
  },
];

function getMongoId(item) {
  return [item._id, item.itemId, item.id].find(
    (value) => typeof value === "string" && OBJECT_ID_REGEX.test(value)
  );
}

// current: 0 = Cart, 1 = Details, 2 = Payment, 3 = Enjoy
function CheckoutSteps({ current = 0 }) {
  return (
    <ol
      aria-label="Checkout progress"
      className="mb-6 flex items-start rounded-[20px] border border-line bg-card/85 px-1.5 py-3 shadow-[0_12px_30px_-14px_rgba(24,24,27,0.12)] backdrop-blur-md sm:mb-8 sm:rounded-[24px] sm:px-6 sm:py-4"
    >
      {STEPS.map(({ icon: Icon, title, hint }, i) => {
        const active = i === current;
        const done = i < current;

        return (
          <li
            key={title}
            aria-current={active ? "step" : undefined}
            className="relative flex min-w-0 flex-1 flex-col items-center text-center"
          >
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[18px] h-0.5 w-full bg-line sm:top-5"
              >
                <span
                  className="block h-full bg-tomato transition-all duration-500"
                  style={{ width: done ? "100%" : "0%" }}
                />
              </span>
            )}

            <span
              className={`relative z-10 grid size-9 place-items-center rounded-full border-2 transition-all duration-300 sm:size-10 ${
                active
                  ? "border-tomato bg-tomato text-white shadow-[0_8px_20px_-6px_rgba(200,31,31,0.65)] ring-4 ring-tomato/15"
                  : done
                    ? "border-tomato bg-tomato text-white"
                    : "border-line bg-card text-ink-soft"
              }`}
            >
              {done ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} />}
            </span>

            <span
              className={`mt-1.5 truncate text-[11px] font-bold tracking-tight sm:mt-2 sm:text-[13px] ${
                active ? "text-tomato" : "text-ink"
              }`}
            >
              {title}
            </span>

            <span className="mt-0.5 hidden px-1 text-[11px] leading-tight text-ink-soft sm:block">
              {hint}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function CartPageClient() {
  const {
    items,
    ready,
    totalCartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const { showToast } = useToast();

  const [promoCode, setPromoCode] = useState(null);
  // null = মোডাল বন্ধ | "details" | "payment" | "done"
  const [phase, setPhase] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const isEmpty = items.length === 0;

  // রিলোড করলেও "Enjoy" ধাপ মনে রাখে
  useEffect(() => {
    try {
      if (sessionStorage.getItem(PLACED_KEY) === "1") {
        setOrderPlaced(true);
      }
    } catch {}
  }, []);

  // কার্টে নতুন আইটেম এলে আবার "Cart" ধাপ থেকে শুরু
  useEffect(() => {
    if (!isEmpty) {
      setOrderPlaced(false);
      try {
        sessionStorage.removeItem(PLACED_KEY);
      } catch {}
    }
  }, [isEmpty]);

  // স্টেপার আসল অবস্থা দেখে নিজে বদলায়
  const step =
    orderPlaced && isEmpty
      ? 3
      : phase === "payment"
        ? 2
        : phase === "details"
          ? 1
          : 0;

  const totals = useMemo(
    () => calcTotals(items, promoCode),
    [items, promoCode]
  );

  const handleRemove = (cartKey) => {
    const item = items.find((i) => i.cartKey === cartKey);

    removeFromCart(cartKey);

    if (item) {
      showToast({
        type: "success",
        title: `Removed ${getItemName(item)}`,
      });
    }
  };

  const handleApplyPromo = (code) => {
    setPromoCode(code);

    showToast({
      type: "success",
      title: `Promo ${code} applied`,
    });
  };

  const handleCheckout = () => {
    if (isSubmitting) return;

    const demoItems = items.filter((item) => item.isDemo);

    if (demoItems.length > 0) {
      showToast({
        type: "error",
        title: "Demo items can't be ordered",
        subtitle: `Remove: ${demoItems
          .map((item) => getItemName(item))
          .join(", ")}`,
      });
      return;
    }

    const invalidItems = items.filter((item) => !getMongoId(item));

    if (invalidItems.length > 0) {
      showToast({
        type: "error",
        title: "Invalid items in cart",
        subtitle: `Remove: ${invalidItems
          .map((item) => getItemName(item))
          .join(", ")}`,
      });
      return;
    }

    setOrderPlaced(false);
    try {
      sessionStorage.removeItem(PLACED_KEY);
    } catch {}
    setPhase("details");
  };

  const handleConfirm = async (deliveryInfo) => {
    if (isSubmitting) return;

    const hasDemo = items.some((item) => item.isDemo);
    const hasInvalid = items.some((item) => !getMongoId(item));

    if (hasDemo || hasInvalid) {
      setPhase(null);
      showToast({
        type: "error",
        title: "Order blocked",
        subtitle: "Cart has demo or invalid items.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = items.map((item) => {
        const mongoId = getMongoId(item);

        return {
          ...item,
          _id: mongoId,
          id: mongoId,
          itemId: mongoId,
        };
      });

      await createBulkOrder(orderItems, deliveryInfo);

      clearCart();
      setPromoCode(null);
      setOrderPlaced(true);
      try {
        sessionStorage.setItem(PLACED_KEY, "1");
      } catch {}
      setPhase("done");

      showToast({
        type: "success",
        title: "Order placed!",
        subtitle: "Our wood-fired kitchen is on it.",
      });
    } catch (error) {
      showToast({
        type: "error",
        title: "Order failed",
        subtitle: error.message || "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageStyle = {
    background:
      "radial-gradient(circle at 12% 8%, rgba(200,30,37,.07) 0%, transparent 42%), radial-gradient(circle at 88% 18%, rgba(217,119,6,.06) 0%, transparent 40%), var(--background)",
  };

  if (!ready) {
    return (
      <main
        className="min-h-screen px-4 pb-24 pt-12 sm:px-6 sm:pt-12"
        style={pageStyle}
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="h-20 animate-pulse rounded-3xl bg-cream-deep" />

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="h-96 animate-pulse rounded-3xl bg-cream-deep lg:col-span-7" />
            <div className="h-80 animate-pulse rounded-3xl bg-cream-deep lg:col-span-5" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen px-4 pb-24 pt-12 sm:px-6 sm:pt-12"
      style={pageStyle}
    >
      <div className="mx-auto max-w-6xl">
        <CheckoutSteps current={step} />

        {orderPlaced && isEmpty && (
          <div
            role="status"
            className="mb-6 flex items-center gap-3 rounded-2xl border border-[#1f7a3d]/25 bg-[#dcf3e3] px-4 py-3 text-[#1f7a3d]"
          >
            <CheckCircle2 size={20} className="shrink-0" />
            <div>
              <p className="text-[14px] font-bold">Order confirmed</p>
              <p className="text-[12.5px]">
                Our wood-fired kitchen is preparing your pizza.
              </p>
            </div>
          </div>
        )}

        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-2xs">
              <ShoppingBag size={13} className="text-tomato" />
              {totalCartItems} {totalCartItems === 1 ? "item" : "items"}
            </span>

            <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink lg:text-[56px]">
              Your <span className="text-tomato">cart</span>
            </h1>

            <p className="mt-2 text-[15px] font-medium text-ink-soft">
              Your favorite pizzas, ready to be delivered fresh from our
              wood-fired hearth.
            </p>
          </div>

          <Link
            href="/menu"
            className="group inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-card px-5 py-2.5 text-[13px] font-semibold text-ink shadow-2xs transition hover:border-ink hover:bg-ink hover:text-background sm:self-end"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Continue shopping
          </Link>
        </header>

        {isEmpty ? (
          <>
            <div className="mx-auto max-w-2xl">
              <EmptyCart />
            </div>

            <div className="mt-10">
              <UpsellStrip />
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-5 lg:col-span-7">
              <DeliveryProgress subtotal={totals.subtotal} />

              <div className="space-y-4">
                <AnimatePresence initial={false} mode="popLayout">
                  {items.map((item) => (
                    <CartItemCard
                      key={item.cartKey}
                      item={item}
                      onQuantity={updateQuantity}
                      onRemove={handleRemove}
                    />
                  ))}
                </AnimatePresence>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TRUST.map(({ icon: Icon, title, text }) => (
                  <li
                    key={title}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-card/80 p-3.5 shadow-2xs transition hover:border-line hover:bg-card"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tomato/10 text-tomato">
                      <Icon size={17} />
                    </span>

                    <div>
                      <p className="text-[13px] font-bold text-ink">{title}</p>
                      <p className="text-[11.5px] leading-snug text-ink-soft">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <UpsellStrip />
            </div>

            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <OrderSummary
                itemCount={totalCartItems}
                totals={totals}
                promoCode={promoCode}
                onApplyPromo={handleApplyPromo}
                onRemovePromo={() => setPromoCode(null)}
                onCheckout={handleCheckout}
              />
            </aside>
          </div>
        )}
      </div>

      <CheckoutModal
        open={phase !== null}
        phase={phase}
        onPhase={setPhase}
        total={totals.total}
        itemCount={totalCartItems}
        onClose={() => {
          if (!isSubmitting) setPhase(null);
        }}
        onConfirm={handleConfirm}
        loading={isSubmitting}
      />
    </main>
  );
}