import { Search } from "lucide-react";

const TABS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function FilterBar({ filter, onFilter, query, onQuery, counts }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold">All menu items</h2>
      <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
        <div className="relative w-full sm:w-56">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9a978c]" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search by name or location"
            aria-label="Search menu items"
            className="w-full rounded-full border border-[#e6e2d8] bg-white py-2.5 pl-9 pr-4 text-[13px] outline-none transition focus:border-[#c8201e] focus:ring-2 focus:ring-[#c8201e]/20"
          />
        </div>
        <div className="flex rounded-full bg-[#f0ece3] p-1">
          {TABS.map((t) => {
            const on = filter === t.key;
            return (
              <button
                key={t.key}
                onClick={() => onFilter(t.key)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  on ? "bg-white text-[#1a1a1a] shadow" : "text-[#6b6b63] hover:text-[#1a1a1a]"
                }`}
              >
                {t.label}
                <span
                  className={`rounded-full px-1.5 py-px text-[10px] ${
                    on ? "bg-[#c8201e] text-white" : "bg-[#e3dfd4] text-[#6b6b63]"
                  }`}
                >
                  {counts[t.key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}