"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Crown,
  Loader2,
} from "lucide-react";

// status: "processing" = Stripe verification running, "active" = Premium is live
export default function PaymentStatusCard({ status = "processing" }) {
  const params = useSearchParams();
  const ref = params.get("session_id") || params.get("ref") || "";
  const shortRef = ref.length > 18 ? `${ref.slice(0, 8)}…${ref.slice(-5)}` : ref;
  const active = status === "active";

  const steps = [
    { title: "Payment submitted", state: "done" },
    { title: "Verifying with Stripe", state: active ? "done" : "current" },
    { title: "Premium activated", state: active ? "done" : "todo" },
  ];

  return (
    <section className="mx-auto w-full max-w-sm rounded-3xl border border-line bg-card px-6 pb-6 pt-5 text-center shadow-sm">
      <div className="relative mx-auto mb-4 grid size-14 place-items-center rounded-full bg-[#dcf3e3] text-[#1f7a3d]">
        <CheckCircle2 size={28} />
        <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-tomato text-white shadow">
          <Crown size={12} />
        </span>
      </div>

      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-tomato">
        Premium subscription
      </p>
      <h1 className="mt-1 font-display text-3xl uppercase leading-none tracking-wide text-ink">
        {active ? "You're Premium" : "Payment received"}
      </h1>
      <p className="mx-auto mt-2.5 max-w-xs text-[13px] leading-relaxed text-ink-soft">
        {active
          ? "Thank you for joining PizzaHub Premium. Your membership is now active."
          : "Stripe is verifying your payment. Your membership will activate shortly."}
      </p>

      <ol className="mx-auto mt-5 max-w-[15rem] space-y-2.5 text-left">
        {steps.map((s) => (
          <li key={s.title} className="flex items-center gap-2.5">
            <span
              className={`grid size-5 shrink-0 place-items-center rounded-full ${
                s.state === "done"
                  ? "bg-[#1f7a3d] text-white"
                  : s.state === "current"
                    ? "bg-[#fdf0c9] text-[#b7791f]"
                    : "bg-line text-ink-soft"
              }`}
            >
              {s.state === "done" ? (
                <BadgeCheck size={12} />
              ) : s.state === "current" ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <span className="size-1 rounded-full bg-ink-soft" />
              )}
            </span>
            <p
              className={`text-[13px] font-semibold ${
                s.state === "todo" ? "text-ink-soft" : "text-ink"
              }`}
            >
              {s.title}
            </p>
          </li>
        ))}
      </ol>

      <Link
        href="/dashboard/vendor"
        className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full bg-tomato px-6 py-2.5 text-[13px] font-bold text-white shadow-md transition hover:brightness-110 active:scale-[0.98]"
      >
        Back to dashboard <ArrowRight size={14} />
      </Link>

      <p className="mt-4 text-[11px] text-ink-soft">
        Receipt will be emailed by Stripe
        {shortRef && (
          <>
            {" · "}
            <span className="font-mono">{shortRef}</span>
          </>
        )}
      </p>
    </section>
  );
}