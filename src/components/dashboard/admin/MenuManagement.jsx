"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import useAdminMenu from "@/hooks/useAdminMenu";
import PageHeader from "./PageHeader";
import StatsGrid from "./StatsGrid";
import FilterBar from "./FilterBar";
import MenuItemGrid from "./MenuItemGrid";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function MenuManagement() {
  const router = useRouter();
  const { data: sessionData, isPending } = authClient.useSession();
  const user = sessionData?.user;
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/login");
    else if (user.role !== "admin") router.replace("/");
  }, [isPending, user, router]);

  const {
    visible, counts, loading, error, filter, setFilter,
    query, setQuery, busyId, reload, setStatus, remove,
  } = useAdminMenu({ enabled: isAdmin });

  const [toDelete, setToDelete] = useState(null);
  const [toast, setToast] = useState({ msg: "", ok: true });
  const timer = useRef(null);

  const showToast = (msg, ok = true) => {
    setToast({ msg, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, msg: "" })), 2400);
  };

  const handleStatus = async (item, status) => {
    const res = await setStatus(item.id, status);
    showToast(res.ok ? res.message || `Item ${status} successfully.` : res.message, res.ok);
  };

  const handleDelete = async () => {
    const res = await remove(toDelete.id);
    showToast(res.ok ? res.message || "Menu item deleted successfully." : res.message, res.ok);
    setToDelete(null);
  };

  if (isPending || !isAdmin) {
    return (
      <main className="grid min-h-[60vh] place-items-center text-sm text-[#6b6b63]">
        Checking admin access...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1000px] px-4 pb-20 pt-9">
      <PageHeader onRefresh={reload} refreshing={loading} />
      <StatsGrid counts={counts} />

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#fbdcdc] px-4 py-3 text-sm text-[#c8201e]">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <FilterBar
        filter={filter}
        onFilter={setFilter}
        query={query}
        onQuery={setQuery}
        counts={counts}
      />

      <MenuItemGrid
        items={visible}
        loading={loading}
        filter={filter}
        busyId={busyId}
        onStatus={handleStatus}
        onDelete={setToDelete}
      />

      <DeleteConfirmModal
        item={toDelete}
        busy={busyId === toDelete?.id}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />

      <div
        role="status"
        className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1a1a1a] px-5 py-3 text-[13px] font-semibold text-white shadow-2xl transition duration-300 ${
          toast.msg ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toast.ok ? (
          <CheckCircle2 size={16} className="text-[#6fd08c]" />
        ) : (
          <AlertCircle size={16} className="text-[#ff8a87]" />
        )}
        {toast.msg}
      </div>
    </main>
  );
}