"use client";

import { useCallback, useEffect, useState } from "react";
import { deleteItem, getMyItems, saveItem } from "@/lib/vendorItemsApi";

export default function useVendorItems(enabled) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await getMyItems());
    } catch (err) {
      setError(err.message || "Menu Items লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) load();
  }, [enabled, load]);

  const save = async (form, files, id) => {
    const result = await saveItem(form, files, id);
    await load();
    return result;
  };

  const remove = async (id) => {
    const result = await deleteItem(id);
    await load();
    return result;
  };

  return { items, loading, error, save, remove };
}