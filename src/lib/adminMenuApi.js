import { authClient } from "@/lib/auth-client";

async function getToken() {
  const { data, error } = await authClient.token();
  if (error) throw new Error(error.message || "Failed to get JWT token.");
  if (!data?.token) throw new Error("JWT token not found.");
  return data.token;
}

// প্রতিবার নতুন token নেয়, তাই token expire হয়ে গেলেও সমস্যা হয় না
async function request(path, options = {}) {
  const token = await getToken();

  const res = await fetch(path, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* খালি response */
  }

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data || {};
}
function normalize(item) {
  const category = item.category || "Uncategorized";
  const name =
    item.name ||
    item.title ||
    item.itemName ||
    item.pizzaName ||
    item.menuName ||
    (category !== "Uncategorized" ? `${category} Pizza` : "Untitled item");

  return {
    id: item._id,
    name,
    category,
    price: Number(item.price) || 0,
    location: item.location || "—",
    vendorId: String(item.vendorId || "—"),
    description: item.description || "",
    image: item.images?.[0] || "",
    status: String(item.status || "pending").toLowerCase(),
    createdAt: item.createdAt || "",
  };
}

export async function getAllMenuItems() {
  const result = await request("/api/admin/menu");
  return (result.items || []).map(normalize);
}

export async function updateMenuStatus(id, status) {
  return request(`/api/admin/menu/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function deleteMenuItem(id) {
  return request(`/api/admin/menu/${id}`, { method: "DELETE" });
}