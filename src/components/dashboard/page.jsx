
export const metadata = {
  title: "Vendor Dashboard | PizzaHub",
};

export default function VendorDashboard() {
  return (
    <main className="min-h-screen bg-[#fbf8f3] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#e8590c]">
          PizzaHub Vendor
        </p>

        <h1 className="mt-3 text-4xl font-bold text-[#252525]">
          Welcome to your Dashboard
        </h1>

        <p className="mt-3 text-gray-600">
          Manage your pizza business from one place.
        </p>
      </div>
    </main>
  );
}
