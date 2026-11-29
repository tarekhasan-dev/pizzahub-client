"use client";

import React from "react";
import { Search, RotateCcw, ChevronDown } from "lucide-react";

export const MENU_CATEGORIES = [
  "All Items",
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export const MENU_LOCATIONS = [
  "All areas",
  "Gulshan & Banani",
  "Dhanmondi & Lalmatia",
  "Uttara & Banani DOHS",
  "Badda & Rampura",
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function MenuFilterBar({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  sortBy,
  onSortChange,
  selectedCategory,
  onCategoryChange,
  onReset,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedLocation !== "All areas" ||
    sortBy !== "featured" ||
    selectedCategory !== "All Items";

  return (
    <section
      aria-label="Browse Menu Filters"
      className="rounded-[28px] bg-[#EFF1EA] border border-[#E2E5DB] p-5 sm:p-7 md:p-8 shadow-[0_10px_30px_-12px_rgba(24,24,27,0.06)]"
    >
      {/* Top Heading */}
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C81E25] mb-1.5">
          FRESH FROM LOCAL KITCHENS
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold uppercase tracking-tight leading-[0.98] text-[#18181B]">
          BROWSE MENU
        </h1>
        <p className="mt-2 text-sm sm:text-[15px] text-[#57534E] max-w-2xl">
          Search, filter and sort pizzas, sides and desserts from approved local pizza shops.
        </p>
      </div>

      {/* Search, Location, Sort & Reset Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end pb-5 border-b border-[#DCE0D5]">
        {/* Search */}
        <div className="md:col-span-5">
          <label
            htmlFor="menu-search"
            className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#57534E] mb-1.5"
          >
            SEARCH
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#78716C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="menu-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search pizza, shop or area..."
              className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-[#E5E0D6] text-sm text-[#18181B] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C81E25] focus:ring-2 focus:ring-[#C81E25]/15 transition"
            />
          </div>
        </div>

        {/* Location */}
        <div className="md:col-span-3">
          <label
            htmlFor="menu-location"
            className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#57534E] mb-1.5"
          >
            LOCATION
          </label>
          <div className="relative">
            <select
              id="menu-location"
              value={selectedLocation}
              onChange={(e) => onLocationChange(e.target.value)}
              className="w-full h-11 appearance-none pl-4 pr-10 rounded-full bg-white border border-[#E5E0D6] text-sm font-medium text-[#18181B] focus:outline-none focus:border-[#C81E25] focus:ring-2 focus:ring-[#C81E25]/15 transition cursor-pointer"
            >
              {MENU_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#57534E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Sort By Price */}
        <div className="md:col-span-2">
          <label
            htmlFor="menu-sort"
            className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#57534E] mb-1.5"
          >
            SORT BY PRICE
          </label>
          <div className="relative">
            <select
              id="menu-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full h-11 appearance-none pl-4 pr-9 rounded-full bg-white border border-[#E5E0D6] text-sm font-medium text-[#18181B] focus:outline-none focus:border-[#C81E25] focus:ring-2 focus:ring-[#C81E25]/15 transition cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#57534E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Reset */}
        <div className="md:col-span-2 flex justify-start md:justify-end">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters}
            className={`h-11 px-4 rounded-full border text-sm font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
              hasActiveFilters
                ? "bg-white border-[#C81E25]/30 text-[#C81E25] hover:bg-[#C81E25] hover:text-white"
                : "bg-white/70 border-[#E5E0D6] text-[#A8A29E] cursor-not-allowed"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="pt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {MENU_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition cursor-pointer ${
                isActive
                  ? "bg-[#18181B] text-white shadow-sm"
                  : "bg-white text-[#292524] border border-[#E5E0D6] hover:border-[#18181B]/40 hover:bg-[#FAF7F2]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
}