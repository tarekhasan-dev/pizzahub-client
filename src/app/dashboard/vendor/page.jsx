"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { createSubscriptionCheckout } from "@/lib/subscriptionApi";
import useVendorItems from "@/hooks/useVendorItems";
import useVendorFilters from "@/hooks/useVendorFilters";
import VendorPlanBanner from "@/components/vendor/VendorPlanBanner";
import VendorDashboardHeader from "@/components/vendor/VendorDashboardHeader";
import VendorStatsRow from "@/components/vendor/VendorStatsRow";
import VendorFilterSidebar from "@/components/vendor/VendorFilterSidebar";
import VendorItemCard from "@/components/vendor/VendorItemCard";
import VendorItemList from "@/components/vendor/VendorItemList";
import ViewToggle from "@/components/vendor/ViewToggle";
import VendorItemFormModal from "@/components/vendor/VendorItemFormModal";
import DeleteConfirmModal from "@/components/vendor/DeleteConfirmModal";
import EmptyVendorState from "@/components/vendor/EmptyVendorState";

export default function VendorDashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const isLoggedIn = Boolean(session?.user);
  const isVendor = session?.user?.role === "vendor";
  const isPremium = session?.user?.subscriptionPlan === "premium";

  const { items, loading, error, save, remove } = useVendorItems(
    !isPending && isLoggedIn && isVendor
  );

  const {
    filters,
    setFilter,
    toggleFilter,
    reset,
    filtered,
    statuses,
    hasFilters,
    view,
    setView,
  } = useVendorFilters(items);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [upgradeBusy, setUpgradeBusy] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (isPending) return;
    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }
    if (!isVendor) {
      router.replace("/");
    }
  }, [isPending, isLoggedIn, isVendor, router]);

  const handleUpgrade = async () => {
    setUpgradeBusy(true);
    setMessage(null);
    try {
      await createSubscriptionCheckout();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Premium Checkout চালু করা যায়নি।",
      });
    } finally {
      setUpgradeBusy(false);
    }
  };

  const openAdd = () => {
    setMessage(null);
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (item) => {
    setMessage(null);
    setEditing(item);
    setFormOpen(true);
  };

  const handleSubmit = async (form, files, id) => {
    const result = await save(form, files, id);
    setMessage({
      type: "success",
      text: result?.message || (id ? "Menu Item আপডেট হয়েছে।" : "Menu Item জমা হয়েছে।"),
    });
  };

  const confirmDelete = async () => {
    setDeleteBusy(true);
    try {
      const result = await remove(deleting._id);
      setMessage({ type: "success", text: result?.message || "Menu Item Delete হয়েছে।" });
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Menu Item Delete করা যায়নি।" });
    }
    setDeleting(null);
    setDeleteBusy(false);
  };

  if (isPending || !isLoggedIn || !isVendor) {
    return (
      <div className="px-6 py-16">
        <p>Loading...</p>
      </div>
    );
  }

  const approved = items.filter((item) => item.status === "approved").length;
  const pending = items.filter((item) => (item.status || "pending") === "pending").length;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-10 sm:px-6">
      <VendorPlanBanner
        name={session.user.name}
        business={session.user.businessName}
        isPremium={isPremium}
        loading={upgradeBusy}
        onUpgrade={handleUpgrade}
      />

      <VendorDashboardHeader
        search={filters.search}
        category={filters.category}
        onSearch={(value) => setFilter("search", value)}
        onCategory={(value) => setFilter("category", value)}
        onAdd={openAdd}
      />

      <VendorStatsRow
        total={items.length}
        approved={approved}
        pending={pending}
        isPremium={isPremium}
      />

      {message && (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-semibold ${
            message.type === "success"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-tomato/10 text-tomato"
          }`}
        >
          {message.text}
        </p>
      )}

      {error && <p className="text-sm font-semibold text-tomato">{error}</p>}

      <div className="flex items-center justify-between text-[13px] tracking-[0.08em] text-ink-soft">
        <span>{filtered.length} ITEMS FOUND</span>
        <ViewToggle view={view} onChange={setView} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[250px_1fr]">
        <VendorFilterSidebar
          filters={filters}
          statuses={statuses}
          hasFilters={hasFilters}
          onSet={setFilter}
          onToggle={toggleFilter}
          onReset={reset}
        />

        <div>
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="h-72 animate-pulse rounded-[1.4rem] bg-cream-deep" />
              <div className="h-72 animate-pulse rounded-[1.4rem] bg-cream-deep" />
              <div className="hidden h-72 animate-pulse rounded-[1.4rem] bg-cream-deep xl:block" />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyVendorState hasItems={items.length > 0} onAdd={openAdd} onReset={reset} />
          ) : view === "cards" ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((item) => (
                <VendorItemCard
                  key={item._id}
                  item={item}
                  onEdit={openEdit}
                  onDelete={setDeleting}
                />
              ))}
              <button
                type="button"
                onClick={openAdd}
                className="focus-ring flex min-h-64 flex-col items-center justify-center gap-2 rounded-[1.4rem] border-2 border-dashed border-tomato bg-card text-lg font-bold text-tomato transition hover:bg-tomato/5"
              >
                <Plus size={28} aria-hidden="true" />
                Add new pizza
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <VendorItemList items={filtered} onEdit={openEdit} onDelete={setDeleting} />
              <button
                type="button"
                onClick={openAdd}
                className="focus-ring inline-flex w-fit items-center gap-2 rounded-full bg-tomato px-6 py-2.5 text-sm font-bold text-white transition hover:bg-tomato-dark"
              >
                <Plus size={16} aria-hidden="true" />
                Add new pizza
              </button>
            </div>
          )}
        </div>
      </div>

      <VendorItemFormModal
        open={formOpen}
        item={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        onUpgrade={handleUpgrade}
      />

      <DeleteConfirmModal
        item={deleting}
        busy={deleteBusy}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}