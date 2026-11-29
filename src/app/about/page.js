import PageHero from "@/components/shared/PageHero";

export const metadata = { title: "About | PizzaHub" };

const stats = [
  { value: "48 hr", label: "Dough fermentation" },
  { value: "485°C", label: "Wood-fired oven" },
  { value: "30 min", label: "Hot delivery" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="About PizzaHub"
        text="Handcrafted in Dhaka with wild yeast starter, organic produce and a lot of obsession."
      />
      <section className="mx-auto max-w-[1216px] px-5 py-14">
        <div className="mx-auto max-w-2xl space-y-5 text-[17px] leading-8 text-ink-soft">
          <p>
            PizzaHub started with one idea: a pizza should taste like it was
            made by someone who cares. Every dough is fermented for 48 hours
            and hand-stretched, never rolled.
          </p>
          <p>
            We bake in a volcanic stone oven fired with seasoned oak, so every
            crust comes out airy, blistered and full of flavor.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-line bg-white p-8 text-center"
            >
              <p className="font-display text-[48px] leading-none text-tomato">
                {s.value}
              </p>
              <p className="mt-2 text-[13px] font-bold uppercase tracking-wide text-ink-soft">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}