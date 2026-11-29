"use client";

import { PRICE_TIERS, VENDOR_LOCATIONS } from "@/constants/vendorUi";

const chip = (active) =>
  `focus-ring rounded-lg border px-3 py-1.5 text-[13px] font-semibold capitalize transition ${
    active
      ? "border-tomato bg-card text-tomato"
      : "border-line bg-transparent text-foreground hover:border-ink/40"
  }`;

const numberClass =
  "w-full min-w-0 rounded-lg border border-line bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-tomato";

function Group({ title, children }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-bold text-foreground">{title}</h4>
      {children}
    </div>
  );
}

export default function VendorFilterSidebar({
  filters,
  statuses,
  hasFilters,
  onSet,
  onToggle,
  onReset,
}) {
  return (
    <aside className="flex flex-col gap-5 rounded-[1.4rem] border border-line bg-cream-deep p-5 lg:self-start">
      <Group title="Price range">
        <div className="flex flex-wrap gap-2">
          {PRICE_TIERS.map((tier) => (
            <button
              key={tier.value}
              type="button"
              aria-pressed={filters.tier === tier.value}
              className={chip(filters.tier === tier.value)}
              onClick={() => onToggle("tier", tier.value)}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Base price">
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(event) => onSet("minPrice", event.target.value)}
            className={numberClass}
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(event) => onSet("maxPrice", event.target.value)}
            className={numberClass}
          />
        </div>
      </Group>

      <Group title="Location">
        <div className="flex flex-wrap gap-2">
          {VENDOR_LOCATIONS.map((location) => (
            <button
              key={location}
              type="button"
              aria-pressed={filters.location === location}
              className={chip(filters.location === location)}
              onClick={() => onToggle("location", location)}
            >
              {location}
            </button>
          ))}
        </div>
      </Group>

      {statuses.length > 0 && (
        <Group title="Status">
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={filters.status === status}
                className={chip(filters.status === status)}
                onClick={() => onToggle("status", status)}
              >
                {status}
              </button>
            ))}
          </div>
        </Group>
      )}

      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className="focus-ring text-left text-sm font-bold text-tomato transition disabled:pointer-events-none disabled:opacity-40"
      >
        Clear filters
      </button>
    </aside>
  );
}