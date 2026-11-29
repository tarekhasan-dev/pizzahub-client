"use client";

import { useState } from "react";
import { cancelMyOrder } from "@/lib/orderApi";
import { useLanguage } from "@/context/LanguageContext";
import useCart from "@/hooks/useCart";

const STATUS_STYLE = {
  pending: "bg-amber-100 text-amber-800",
  deliver: "bg-blue-100 text-blue-800",
  confirm: "bg-blue-100 text-blue-800",
  complete: "bg-emerald-100 text-emerald-800",
  cancel: "bg-red-100 text-red-700",
};

function statusClass(status = "") {
  const s = String(status).toLowerCase();
  const key = Object.keys(STATUS_STYLE).find((k) => s.includes(k));
  return STATUS_STYLE[key] || "bg-secondary text-foreground";
}

const money = (n) => `৳${Number(n || 0).toLocaleString()}`;

export default function OrdersTab({ orders, loading, error, reload }) {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");

  const reorder = (order) => {
    (order.items || []).forEach((item) =>
      addToCart({ ...item, _id: item.itemId?._id || item.itemId || item._id }, item.quantity)
    );
    setNote(t("Items added to your cart.", "আইটেমগুলো কার্টে যোগ হয়েছে।"));
  };

  const cancel = async (id) => {
    setBusy(id);
    try {
      await cancelMyOrder(id);
      await reload();
    } catch (e) {
      setNote(e.message);
    } finally {
      setBusy("");
    }
  };

  if (loading)
    return <p className="py-10 text-center text-muted-foreground">…</p>;

  if (error)
    return (
      <div className="rounded-3xl bg-card p-6 text-center">
        <p className="text-sm text-tomato">{error}</p>
        <button onClick={reload} className="mt-3 text-sm font-bold underline">
          {t("Try again", "আবার চেষ্টা করুন")}
        </button>
      </div>
    );

  if (!orders.length)
    return (
      <p className="rounded-3xl bg-card p-10 text-center text-muted-foreground">
        {t("No orders yet. Your first pizza is waiting!", "এখনো কোনো অর্ডার নেই।")}
      </p>
    );

  return (
    <section className="space-y-3">
      {note && <p className="px-2 text-sm font-semibold text-foreground">{note}</p>}
      {orders.map((order) => {
        const id = order._id;
        const items = order.items || [];
        const isPending = String(order.status).toLowerCase() === "pending";
        return (
          <article
            key={id}
            className="flex flex-col gap-4 rounded-3xl bg-card p-5 shadow-sm md:flex-row md:items-center"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${statusClass(order.status)}`}
                >
                  {order.status}
                </span>
                <span className="text-xs text-muted-foreground">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </div>
              <p className="mt-2 truncate text-lg font-black uppercase text-foreground">
                {items
                  .map((i) => `${i.name || i.itemId?.name || "Pizza"} × ${i.quantity}`)
                  .join(", ")}
              </p>
            </div>
            <p className="text-2xl font-black text-tomato">
              {money(order.totalAmount ?? order.total)}
            </p>
            <div className="flex gap-2">
              {isPending && (
                <button
                  disabled={busy === id}
                  onClick={() => cancel(id)}
                  className="min-h-11 rounded-full border border-border px-5 text-sm font-bold text-foreground hover:bg-secondary disabled:opacity-50"
                >
                  {t("Cancel", "বাতিল")}
                </button>
              )}
              <button
                onClick={() => reorder(order)}
                className="min-h-11 rounded-full bg-tomato px-5 text-sm font-bold text-white hover:opacity-90"
              >
                {t("Reorder", "আবার অর্ডার")}
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}