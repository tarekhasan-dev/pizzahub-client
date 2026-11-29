
"use client";

import { useEffect, useState } from "react";
import { getMyOrders } from "@/lib/orderApi";

export default function OrdersPageClient() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message || "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  if (loading) {
    return <main className="min-h-screen p-10">Loading orders...</main>;
  }

  if (error) {
    return <main className="min-h-screen p-10">{error}</main>;
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold text-foreground">
          My Orders
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          You have {orders.length} orders.
        </p>
      </div>
    </main>
  );
}
