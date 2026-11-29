"use client";

import { useState } from "react";
import { BadgePercent, Loader2, ShieldCheck, Tag, Truck, X } from "lucide-react";

const money = (n) => `৳${Math.round(Number(n) || 0).toLocaleString()}`;

export default function OrderSummary({
  itemCount = 0,
  totals = {},
  promoCode = null,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: "", ok: true });

  const subtotal = totals.subtotal ?? 0;
  const delivery = totals.delivery ?? totals.deliveryFee ?? totals.shipping ?? 0;
  const discount = totals.discount ?? 0;
  const total = totals.total ?? subtotal + delivery - discount;
  const appliedLabel =
    typeof promoCode === "string" ? promoCode : promoCode?.code || "";

  const apply = async () => {
    const value = code.trim();
    if (!value || !onApplyPromo) return;
    setBusy(true);
    setMsg({ text: "", ok: true });
    try {
      const result = await onApplyPromo(value);
      if (result === false || result?.ok === false || result?.success === false) {
        setMsg({ text: result?.message || "This promo code is not valid.", ok: false });
      } else {
        setMsg({ text: result?.message || "Promo code applied.", ok: true });
        setCode("");
      }
    } catch (e) {
      setMsg({ text: e?.message || "Could not apply this code.", ok: false });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-6 shadow-2xs">
      <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
        Order summary
      </h2>
      <p className="mt-0.5 text-[12px] text-ink-soft">
        {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
      </p>

      <div className="mt-5">
        {appliedLabel ? (
          <div className="flex items-center justify-between rounded-xl bg-[#dcf3e3] px-4 py-3 text-[13px] font-semibold text-[#1f7a3d]">
            <span className="flex items-center gap-2">
              <BadgePercent size={16} /> {appliedLabel} applied
            </span>
            <button
              onClick={onRemovePromo}
              aria-label="Remove promo code"
              className="rounded-full p-1 transition hover:bg-white/60"
            >
              <X size={15} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
                />
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && apply()}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  className="w-full rounded-xl border border-line bg-background py-2.5 pl-9 pr-3 text-[13px] uppercase outline-none transition focus:border-tomato"
                />
              </div>
              <button
                onClick={apply}
                disabled={busy || !code.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-[13px] font-semibold text-background transition hover:opacity-90 disabled:opacity-50"
              >
                {busy && <Loader2 size={14} className="animate-spin" />}
                Apply
              </button>
            </div>
            {msg.text && (
              <p className={`mt-2 text-[12px] ${msg.ok ? "text-[#1f7a3d]" : "text-tomato"}`}>
                {msg.text}
              </p>
            )}
          </>
        )}
      </div>

      <dl className="mt-5 space-y-3 border-t border-dashed border-line pt-5 text-[14px]">
        <div className="flex justify-between">
          <dt className="text-ink-soft">Subtotal</dt>
          <dd className="font-semibold text-ink">{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="flex items-center gap-1.5 text-ink-soft">
            <Truck size={14} /> Delivery
          </dt>
          <dd className="font-semibold text-ink">
            {delivery > 0 ? money(delivery) : <span className="text-[#1f7a3d]">Free</span>}
          </dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <dt className="text-ink-soft">Discount</dt>
            <dd className="font-semibold text-[#1f7a3d]">−{money(discount)}</dd>
          </div>
        )}
      </dl>

      <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
        <span className="text-[13px] font-bold uppercase tracking-wider text-ink">
          Total
        </span>
        <span className="font-display text-4xl leading-none text-tomato">
          {money(total)}
        </span>
      </div>

      <button
        onClick={onCheckout}
        disabled={itemCount === 0}
        className="mt-6 w-full rounded-full bg-tomato py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
      >
        Proceed to checkout
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11.5px] text-ink-soft">
        <ShieldCheck size={13} /> Secure checkout · prices are verified again
      </p>
    </section>
  );
}