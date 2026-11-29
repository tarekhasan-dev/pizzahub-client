"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getAllMenuItems,
  updateMenuStatus,
  deleteMenuItem,
} from "@/lib/adminMenuApi";

// enabled = false হলে (যেমন admin চেক চলছে) কোনো API কল হবে না
export default function useAdminMenu({ enabled = true } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await getAllMenuItems());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) load();
  }, [enabled, load]);

  const counts = useMemo(
    () => ({
      all: items.length,
      pending: items.filter((i) => i.status === "pending").length,
      approved: items.filter((i) => i.status === "approved").length,
      rejected: items.filter((i) => i.status === "rejected").length,
    }),
    [items]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (filter === "all" || i.status === filter) &&
        (!q || `${i.name} ${i.category} ${i.location}`.toLowerCase().includes(q))
    );
  }, [items, filter, query]);

  const setStatus = async (id, status) => {
    setBusyId(id);
    try {
      const result = await updateMenuStatus(id, status);
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
      return { ok: true, message: result.message };
    } catch (e) {
      return { ok: false, message: e.message };
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id) => {
    setBusyId(id);
    try {
      const result = await deleteMenuItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      return { ok: true, message: result.message };
    } catch (e) {
      return { ok: false, message: e.message };
    } finally {
      setBusyId(null);
    }
  };

  return {
    items, visible, counts, loading, error,
    filter, setFilter, query, setQuery,
    busyId, reload: load, setStatus, remove,
  };
}