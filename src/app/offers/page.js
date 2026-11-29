import Link from "next/link";
import { BadgePercent } from "lucide-react";
import PageHero from "@/components/shared/PageHero";

export const metadata = { title: "Offers | PizzaHub" };

const offers = [
  { code: "FIRST20", title: "20% off your first order", text: "New here? Enjoy 20% off any large pizza." },
  { code: "COMBO2", title: "2 Pizza Combo", text: "Any two medium pizzas with a free garlic knots side." },
  { code: "WEEKEND10", title: "Weekend special", text: "Flat 10% off every Friday and Saturday." },
];

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Hot deals"
        title="Offers"
        text="Fresh from the oven: current deals and promo codes."
      />
      <section className="mx-auto grid max-w-[1216px] gap-5 px-5 py-14 md:grid-cols-3">
        {offers.map((o) => (
          <div key={o.code} className="rounded-3xl border border-line bg-white p-7">
            <BadgePercent className="text-tomato" size={28} />
            <h2 className="font-display mt-4 text-[26px] leading-tight text-ink">
              {o.title}
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-ink-soft">{o.text}</p>
            <span className="mt-5 inline-block rounded-full border border-dashed border-tomato px-4 py-1.5 text-[13px] font-bold tracking-wider text-tomato">
              {o.code}
            </span>
          </div>
        ))}
      </section>
      <div className="pb-16 text-center">
        <Link href="/menu" className="btn-dark focus-ring">
          Order now
        </Link>
      </div>
    </>
  );
}