"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Flame, MapPin, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { formatTaka } from "@/lib/cartUtils";

const PAYMENTS = [
  ["cod", "Cash on Delivery"],
  ["bkash", "bKash (pay on delivery)"],
  ["nagad", "Nagad (pay on delivery)"],
];

const input =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-tomato";
const label =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-ink-soft";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatAddress(a) {
  return [
    a.street,
    a.floor && `Floor ${a.floor}`,
    a.area,
    a.landmark && `Landmark: ${a.landmark}`,
    a.note,
  ]
    .filter(Boolean)
    .join(", ");
}

// phase: "details" | "payment" | "done"
export default function CheckoutModal({
  open,
  phase,
  onPhase,
  total,
  itemCount,
  onClose,
  onConfirm,
  loading = false,
}) {
  const { data: session } = authClient.useSession();
  const email = session?.user?.email;

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [payment, setPayment] = useState("cod");
  const [saved, setSaved] = useState([]);

  // মোডাল খুললে প্রোফাইল থেকে সেভ করা ঠিকানা ও ডিফল্ট পেমেন্ট নেওয়া
  useEffect(() => {
    if (!open || phase !== "details" || !email) return;
    try {
      const raw = localStorage.getItem(`pizzahub:profile:${email}`);
      const profile = raw ? JSON.parse(raw) : {};
      const list = profile.addresses || [];
      setSaved(list);
      if (profile.payment) setPayment(profile.payment);
      const def = list.find((a) => a.isDefault);
      if (def) setDeliveryAddress((cur) => cur || formatAddress(def));
    } catch {}
  }, [open, phase, email]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !loading) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, loading]);

  const goPayment = (e) => {
    e.preventDefault();
    onPhase("payment");
  };

  const placeOrder = () => {
    if (loading) return;
    const paymentLabel = PAYMENTS.find(([id]) => id === payment)?.[1] || "";
    const note = message.trim();
    onConfirm({
      deliveryDate,
      deliveryAddress: deliveryAddress.trim(),
      message: `${note ? note + " | " : ""}Payment: ${paymentLabel}`,
    });
  };

  const stepNo = phase === "payment" ? 2 : 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && !loading && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Checkout"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-line bg-card p-6 shadow-2xl sm:p-7"
          >
            {phase === "done" ? (
              <div className="py-4 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#dcf3e3] text-[#1f7a3d]">
                  <CheckCircle2 size={34} />
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase text-ink">
                  Enjoy your pizza!
                </h3>
                <p className="mt-2 text-sm text-ink-soft">
                  Our wood-fired kitchen is preparing your order.
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  <Link
                    href="/profile?tab=orders"
                    className="rounded-full bg-tomato py-3 text-sm font-bold text-white"
                  >
                    Track my order
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-line py-3 text-sm font-bold text-ink"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-xl bg-tomato text-white">
                      <Flame size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl uppercase leading-none tracking-wide text-ink">
                        {phase === "payment" ? "Payment" : "Delivery details"}
                      </h3>
                      <p className="mt-1 text-[11px] font-semibold text-ink-soft">
                        Step {stepNo} of 2
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={onClose}
                    disabled={loading}
                    className="grid size-8 place-items-center rounded-full bg-cream-deep text-ink-soft transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="mb-6 flex items-center justify-between rounded-2xl border border-line bg-cream p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                    {itemCount} {itemCount === 1 ? "item" : "items"} • Payable total
                  </span>
                  <span className="font-display text-2xl tabular-nums text-tomato">
                    {formatTaka(total)}
                  </span>
                </div>

                {phase === "details" && (
                  <form onSubmit={goPayment} className="space-y-4">
                    <div>
                      <label htmlFor="deliveryDate" className={label}>
                        Delivery Date
                      </label>
                      <input
                        id="deliveryDate"
                        type="date"
                        value={deliveryDate}
                        min={getTodayDate()}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        required
                        className={input}
                      />
                    </div>

                    {saved.length > 0 && (
                      <div>
                        <span className={label}>Saved addresses</span>
                        <div className="flex flex-wrap gap-2">
                          {saved.map((a) => (
                            <button
                              type="button"
                              key={a.id}
                              onClick={() => setDeliveryAddress(formatAddress(a))}
                              className="flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-cream px-3 text-xs font-bold text-ink hover:border-tomato"
                            >
                              <MapPin size={13} className="text-tomato" />
                              {a.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="deliveryAddress" className={label}>
                        Delivery Address
                      </label>
                      <textarea
                        id="deliveryAddress"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Enter your complete delivery address"
                        minLength={5}
                        maxLength={300}
                        required
                        rows={3}
                        className={`${input} resize-none`}
                      />
                    </div>

                    <div>
                      <label htmlFor="orderMessage" className={label}>
                        Message (Optional)
                      </label>
                      <textarea
                        id="orderMessage"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Any special instructions?"
                        maxLength={900}
                        rows={2}
                        className={`${input} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-tomato py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-tomato-dark active:scale-[0.98]"
                    >
                      Continue to payment
                    </button>
                  </form>
                )}

                {phase === "payment" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-line bg-cream p-4 text-sm text-ink-soft">
                      <p className="font-bold text-ink">{deliveryDate}</p>
                      <p className="mt-1">{deliveryAddress}</p>
                    </div>

                    <div className="space-y-2">
                      {PAYMENTS.map(([id, text]) => (
                        <label
                          key={id}
                          className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 text-sm font-semibold text-ink ${
                            payment === id ? "border-tomato bg-tomato/5" : "border-line"
                          }`}
                        >
                          <input
                            type="radio"
                            name="checkout-pay"
                            checked={payment === id}
                            onChange={() => setPayment(id)}
                            className="accent-red-600"
                          />
                          {text}
                        </label>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onPhase("details")}
                        disabled={loading}
                        className="flex min-h-12 items-center gap-1.5 rounded-full border border-line px-5 text-sm font-bold text-ink disabled:opacity-50"
                      >
                        <ArrowLeft size={16} /> Back
                      </button>
                      <button
                        type="button"
                        onClick={placeOrder}
                        disabled={loading}
                        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tomato text-sm font-bold text-white shadow-lg transition hover:bg-tomato-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <CheckCircle2 size={16} />
                        {loading ? "Placing order..." : "Place order"}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}