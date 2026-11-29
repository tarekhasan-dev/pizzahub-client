import Link from "next/link";
import { Pizza } from "lucide-react";
export default function EmptyCart() {
  return (
    <div className="rounded-3xl border border-line bg-card px-6 py-12 text-center shadow-[0_12px_32px_-8px_rgba(24,24,27,0.08)] sm:px-10">
      <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-tomato/10 text-tomato">
        <Pizza size={32} />
      </div>
      <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
        Your oven box is empty
      </h2>
      <p className="mx-auto mb-7 mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
        Pick a wood-fired pizza from the menu, or start with one of the sides below.
      </p>
      <Link
        href="/menu"
        className="inline-flex items-center rounded-full bg-tomato px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-tomato-dark active:scale-95"
      >
        Browse menu
      </Link>
    </div>
  );
}