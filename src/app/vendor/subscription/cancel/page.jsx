import Link from "next/link";
import { ArrowLeft, RotateCcw, XCircle } from "lucide-react";

export const metadata = {
  title: "Payment Cancelled | PizzaHub Premium",
};

export default function SubscriptionCancelPage() {
  return (
    <main className="flex min-h-[70vh] items-center px-4 py-16">
      <section className="mx-auto w-full max-w-xl rounded-[28px] border border-line bg-card p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-[#fbdcdc] text-tomato">
          <XCircle size={38} />
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-tomato">
          Premium subscription
        </p>
        <h1 className="mt-2 font-display text-4xl uppercase leading-none tracking-wide text-ink sm:text-5xl">
          Payment cancelled
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
          You did not complete the Premium payment, so you have not been
          charged. Your current subscription plan is unchanged.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard/vendor"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-tomato px-7 py-3 text-[14px] font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]"
          >
            <RotateCcw size={16} /> Try again
          </Link>
          <Link
            href="/dashboard/vendor"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-3 text-[14px] font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-background"
          >
            <ArrowLeft size={16} /> Back to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}