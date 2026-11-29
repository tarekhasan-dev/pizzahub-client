"use client";

import { useMemo, useState } from "react";
import { DEFAULT_FILTERS, tierOf } from "@/constants/vendorUi";

export default function useVendorFilters(items) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [view, setView] = useState("cards");

  const setFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const toggleFilter = (key, value) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? DEFAULT_FILTERS[key] : value,
    }));

  const reset = () => setFilters(DEFAULT_FILTERS);

  const statuses = useMemo(
    () => [...new Set(items.map((item) => item.status || "pending"))],
    [items]
  );

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const min = filters.minPrice === "" ? null : Number(filters.minPrice);
    const max = filters.maxPrice === "" ? null : Number(filters.maxPrice);

    return items.filter((item) => {
      const price = Number(item.price) || 0;
      const haystack = `${item.itemName} ${item.category} ${item.location}`.toLowerCase();

      if (query && !haystack.includes(query)) return false;
      if (filters.category !== "all" && item.category !== filters.category) return false;
      if (filters.location && item.location !== filters.location) return false;
      if (filters.tier && tierOf(price) !== filters.tier) return false;
      if (filters.status && (item.status || "pending") !== filters.status) return false;
      if (min !== null && price < min) return false;
      if (max !== null && price > max) return false;
      return true;
    });
  }, [items, filters]);

  const hasFilters = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return { filters, setFilter, toggleFilter, reset, filtered, statuses, hasFilters, view, setView };
}