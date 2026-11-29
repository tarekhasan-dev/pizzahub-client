import MenuManagement from "@/components/dashboard/admin/MenuManagement";
export const metadata = {
  title: "Menu Management | PizzaHub Admin",
  description: "Review and manage menu items submitted by vendors.",
};
export default function AdminDashboardPage() {
  return <MenuManagement />;
}
