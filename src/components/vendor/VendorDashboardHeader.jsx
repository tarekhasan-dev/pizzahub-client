"use client";

import { ChevronDown, Plus, Search } from "lucide-react";
import { VENDOR_CATEGORIES } from "@/constants/vendorUi";

const fieldClass =
  "h-11 w-full rounded-full border border-line bg-card text-[13px] font-semibold text-foreground outline-none transition placeholder:font-medium placeholder:text-ink-soft focus:border-tomato focus:ring-2 focus:ring-tomato/20";

const labelClass =
  "mb-1.5 block pl-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-soft";

export default function VendorDashboardHeader({ search, category, onSearch, onCategory, onAdd }) {
  return (
    <section className="rounded-[1.8rem] border border-line bg-cream-deep p-5 sm:p-7">
      <h1 className="font-display text-4xl uppercase leading-none tracking-tight text-foreground sm:text-5xl">
        My Menu
      </h1>
      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <div>
          <label htmlFor="vd-category" className={labelClass}>
            Category
          </label>
          <div className="relative">
            <select
              id="vd-category"
              value={category}
              onChange={(event) => onCategory(event.target.value)}
              className={`${fieldClass} appearance-none pl-5 pr-10`}
            >
              <option value="all">All items</option>
              {VENDOR_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
            />
          </div>
        </div>

        <div>
          <label htmlFor="vd-search" className={labelClass}>
            Search by name
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
            />
            <input
              id="vd-search"
              type="text"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Search item, category or area..."
              className={`${fieldClass} pl-11 pr-4`}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full bg-tomato px-6 text-sm font-bold text-white transition hover:bg-tomato-dark"
        >
          <Plus size={16} aria-hidden="true" />
          New item
        </button>
      </div>
    </section>
  );
}