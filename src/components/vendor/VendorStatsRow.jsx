export default function VendorStatsRow({ total, approved, pending, isPremium }) {
  const cards = [
    { label: "Total items", value: total },
    { label: "Approved", value: approved },
    { label: "Pending", value: pending },
    { label: "Plan", value: isPremium ? "Premium" : "Free" },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-line bg-card px-5 py-4"
        >
          <p className="text-sm text-ink-soft">{card.label}</p>
          <p className="mt-0.5 text-3xl font-bold text-foreground">{card.value}</p>
        </div>
      ))}
    </section>
  );
}