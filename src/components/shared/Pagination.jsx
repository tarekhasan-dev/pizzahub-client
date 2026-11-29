import { ChevronLeft, ChevronRight } from "lucide-react";

function getPageList(page, total) {
  const wanted = [...new Set([1, page - 1, page, page + 1, total])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  const list = [];
  wanted.forEach((p, i) => {
    if (i > 0 && p - wanted[i - 1] > 1) list.push(`gap-${p}`);
    list.push(p);
  });
  return list;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const base =
    "focus-ring grid h-11 min-w-11 place-items-center rounded-full border px-3 text-sm font-bold transition";

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className={`${base} border-line bg-white text-ink hover:bg-sage disabled:pointer-events-none disabled:opacity-40`}
      >
        <ChevronLeft size={18} />
      </button>

      {getPageList(page, totalPages).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-ink-soft">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={`${base} ${
              item === page
                ? "border-tomato bg-tomato text-white"
                : "border-line bg-white text-ink hover:bg-sage"
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
        className={`${base} border-line bg-white text-ink hover:bg-sage disabled:pointer-events-none disabled:opacity-40`}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}