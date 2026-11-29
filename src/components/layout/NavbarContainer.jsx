"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import useCart from "@/hooks/useCart";
import useToast from "@/hooks/useToast";
import Navbar from "./Navbar";

export default function NavbarContainer() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = authClient.useSession();
  const { totalCartItems } = useCart();

  const isLoggedIn = !!session?.user;

  const user = isLoggedIn
    ? {
        isLoggedIn: true,
        name: session.user.name || "User",
        email: session.user.email || "",
        image: session.user.profileImage ?? session.user.image ?? null,
        role: session.user.role || "customer",
      }
    : {
        isLoggedIn: false,
        name: "",
        email: "",
        image: null,
        role: "customer",
      };

  const handleCartClick = () => {
    if (isPending) return;

    if (!isLoggedIn) {
   toast.showToast({
  type: "error",
  title: "Please sign in to view your cart",
  duration: 2500,
  action: {
    label: "Sign In",
    onClick: () => router.push("/login"),
  },
});

      return;
    }

    router.push("/cart");
  };

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.signOutError(error.message || "Logout failed.");
      return;
    }

    toast.signOutSuccess();
    router.push("/");
    router.refresh();
  };

  return (
    <Navbar
      user={user}
      totalCartItems={isLoggedIn ? totalCartItems : 0}
      onSearchClick={() => router.push("/menu")}
      onCartClick={handleCartClick}
      onSignInClick={() => router.push("/login")}
      onLogout={handleLogout}
    />
  );
}