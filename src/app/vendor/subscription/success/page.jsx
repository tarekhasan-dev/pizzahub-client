import { Suspense } from "react";
import PaymentStatusCard from "@/components/payment/PaymentStatusCard";

export const metadata = {
  title: "Payment Status | PizzaHub Premium",
};

export default function SubscriptionSuccessPage() {
  return (
    <main className="flex items-start px-4 pb-10 pt-0 sm:pt-10">
      <Suspense fallback={null}>
        <PaymentStatusCard status="processing" />
      </Suspense>
    </main>
  );
}