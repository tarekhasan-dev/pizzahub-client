"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, ReceiptText, ShieldCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getMyOrders } from "@/lib/orderApi";
import { useLanguage } from "@/context/LanguageContext";
import useLocalProfile from "@/hooks/useLocalProfile";
import ProfileHeader from "@/components/profile/ProfileHeader";
import OrdersTab from "@/components/profile/OrdersTab";
import AddressesTab from "@/components/profile/AddressesTab";
import SettingsTab from "@/components/profile/SettingsTab";

const TABS = [
  { id: "orders", icon: ReceiptText, label: ["My Orders", "আমার অর্ডার"] },
  { id: "addresses", icon: MapPin, label: ["Addresses", "ঠিকানা"] },
  {
    id: "settings",
    icon: ShieldCheck,
    label: ["Profile & Security", "প্রোফাইল ও সিকিউরিটি"],
  },
];

function ProfileContent() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const tab = TABS.some((x) => x.id === params.get("tab"))
    ? params.get("tab")
    : "settings";

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const profile = useLocalProfile(user?.email);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOrders(await getMyOrders());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending && !user) router.replace("/login");
  }, [isPending, user, router]);

  useEffect(() => {
    if (user) loadOrders();
  }, [user, loadOrders]);

  if (isPending || !user) {
    return <div className="py-32 text-center text-muted-foreground">…</div>;
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-5 px-4 py-8 sm:px-6">
      <ProfileHeader user={user} profile={profile.data} orders={orders} />

      <nav className="flex flex-wrap gap-2" aria-label="Profile sections">
        {TABS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => router.replace(`/profile?tab=${id}`, { scroll: false })}
            className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors ${
              tab === id
                ? "bg-tomato text-white"
                : "bg-card text-foreground hover:bg-secondary"
            }`}
          >
            <Icon size={16} />
            {t(...label)}
          </button>
        ))}
      </nav>

      {tab === "orders" && (
        <OrdersTab
          orders={orders}
          loading={loading}
          error={error}
          reload={loadOrders}
        />
      )}
      {tab === "addresses" && <AddressesTab profile={profile} />}
      {tab === "settings" && <SettingsTab user={user} profile={profile} />}
    </main>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfileContent />
    </Suspense>
  );
}