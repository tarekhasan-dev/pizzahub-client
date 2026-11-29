
import { authClient } from "./auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000";

export async function createSubscriptionCheckout() {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Token পাওয়া যায়নি। আবার Login করো।");
  }

  const response = await fetch(`${API_URL}/api/payments/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
    },
    body: JSON.stringify({
      plan: "premium",
      billingCycle: "yearly",
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.checkoutUrl) {
    throw new Error(result.message || "Checkout failed");
  }

  window.location.href = result.checkoutUrl;
}
