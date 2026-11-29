export default function ViewToggle({ view, onChange }) {
  const tab = (value, label) => (
    <button
      type="button"
      onClick={() => onChange(value)}
      aria-pressed={view === value}
      className={`text-[13px] tracking-[0.08em] transition ${
        view === value ? "font-bold text-tomato" : "text-ink-soft hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex items-center gap-4">
      {tab("cards", "CARDS")}
      {tab("list", "LIST")}
    </div>
  );
}