import Link from "next/link";
import { Flame, Leaf, Pizza, UtensilsCrossed } from "lucide-react";
import PageHero from "@/components/shared/PageHero";

export const metadata = { title: "Categories | PizzaHub" };

const categories = [
  { name: "Classic Pizzas", icon: Pizza, text: "Margherita, four cheese and timeless favorites." },
  { name: "Spicy & Meat", icon: Flame, text: "Pepperoni, salami and chili-kissed specials." },
  { name: "Veggie", icon: Leaf, text: "Garden-fresh toppings on hand-stretched dough." },
  { name: "Sides & Drinks", icon: UtensilsCrossed, text: "Garlic knots, dips and cold beverages." },
];

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Browse by craving"
        title="Categories"
        text="Pick a category and jump straight to what you feel like eating."
      />
      <section className="mx-auto grid max-w-[1216px] gap-5 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ name, icon: Icon, text }) => (
          <Link
            key={name}
            href="/menu"
            className="group rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-deep text-tomato transition group-hover:bg-tomato group-hover:text-white">
              <Icon size={24} />
            </span>
            <h2 className="font-display mt-5 text-[24px] text-ink">{name}</h2>
            <p className="mt-2 text-[14px] leading-6 text-ink-soft">{text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}