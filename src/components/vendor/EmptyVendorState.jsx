import { Plus } from "lucide-react";

export default function EmptyVendorState({ hasItems, onAdd, onReset }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-[1.4rem] border border-dashed border-line bg-card px-6 py-14 text-center">
      <h3 className="text-xl font-bold text-foreground">
        {hasItems ? "কোনো item মেলেনি" : "Start your first pizza"}
      </h3>
      <p className="text-sm text-ink-soft">
        {hasItems
          ? "অন্যভাবে search করো অথবা filter মুছে দাও।"
          : "একটা Menu Item জমা দিলে অ্যাডমিন approve করার পর পাবলিক মেনুতে দেখা যাবে।"}
      </p>
      {hasItems ? (
        <button
          type="button"
          onClick={onReset}
          className="focus-ring mt-2 rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-background transition hover:opacity-90"
        >
          Clear filters
        </button>
      ) : (
        <button
          type="button"
          onClick={onAdd}
          className="focus-ring mt-2 inline-flex items-center gap-2 rounded-full bg-tomato px-6 py-2.5 text-sm font-bold text-white transition hover:bg-tomato-dark"
        >
          <Plus size={16} aria-hidden="true" />
          Add new pizza
        </button>
      )}
    </div>
  );
}