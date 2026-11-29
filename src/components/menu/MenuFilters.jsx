"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, RotateCcw, Search, X } from "lucide-react";
import { CATEGORIES, SORT_OPTIONS } from "@/constants/menu";

const fieldClass =
  "h-11 w-full rounded-full border border-line bg-white text-[13px] font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-ink-soft focus:border-tomato focus:ring-2 focus:ring-tomato/20";

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block pl-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-soft"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function SelectField({ id, value, onChange, children }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${fieldClass} appearance-none pl-5 pr-10`}
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
      />
    </div>
  );
}

// 400ms থামলে তবেই URL আপডেট হয় (প্রতি key তে API call হয় না)
function SearchInput({ initialValue, onSearch }) {
  const [value, setValue] = useState(initialValue);
  const timer = useRef(null);
  const latestOnSearch = useRef(onSearch);

  useEffect(() => {
    latestOnSearch.current = onSearch;
  });

  useEffect(() => () => clearTimeout(timer.current), []);

  const schedule = (next) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => latestOnSearch.current(next.trim()), 400);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    schedule(e.target.value);
  };

  const handleClear = () => {
    clearTimeout(timer.current);
    setValue("");
    latestOnSearch.current("");
  };

  return (
    <div className="relative">
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
      />
      <input
        id="menu-search"
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search pizza, shop or area..."
        className={`${fieldClass} pl-11 pr-11`}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="focus-ring absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-ink-soft transition hover:bg-sage"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}

export default function MenuFilters({
  values,
  locations,
  resetKey,
  onSearch,
  onChange,
  onReset,
}) {
  const hasFilters = Boolean(
    values.q || values.category || values.location || values.sort
  );

  const chip = (active) =>
    `focus-ring h-9 shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-bold transition ${
      active
        ? "bg-ink text-white shadow-[0_8px_16px_-10px_rgba(0,0,0,0.6)]"
        : "border border-line bg-white text-ink hover:border-ink/40"
    }`;

  return (
    <div className="mt-7 space-y-5">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end">
        <Field label="Search" htmlFor="menu-search">
          <SearchInput
            key={resetKey}
            initialValue={values.q}
            onSearch={onSearch}
          />
        </Field>

        <Field label="Location" htmlFor="menu-location">
          <SelectField
            id="menu-location"
            value={values.location}
            onChange={(v) => onChange("location", v)}
          >
            <option value="">All areas</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </SelectField>
        </Field>

        <Field label="Sort by price" htmlFor="menu-sort">
          <SelectField
            id="menu-sort"
            value={values.sort}
            onChange={(v) => onChange("sort", v)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </SelectField>
        </Field>

        <button
          type="button"
          onClick={onReset}
          disabled={!hasFilters}
          className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-xs font-bold text-tomato transition hover:bg-tomato hover:text-white disabled:pointer-events-none disabled:opacity-40"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset
        </button>
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="-mx-1 flex gap-2 overflow-x-auto border-t border-dashed border-ink/15 px-1 pb-1 pt-5"
      >
        <button
          type="button"
          aria-pressed={!values.category}
          onClick={() => onChange("category", "")}
          className={chip(!values.category)}
        >
          All Items
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={values.category === cat}
            onClick={() => onChange("category", cat)}
            className={chip(values.category === cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}