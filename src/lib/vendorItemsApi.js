import { authClient } from "@/lib/auth-client";

async function getToken() {
  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new Error("Token পাওয়া যায়নি। আবার Login করো।");
  }
  return data.token;
}

async function request(path, options = {}) {
  const token = await getToken();

  const response = await fetch(path, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }
  return data || {};
}

export async function getMyItems() {
  const result = await request("/api/vendor/menu");
  if (Array.isArray(result.items)) return result.items;
  if (Array.isArray(result.menuItems)) return result.menuItems;
  return [];
}

export function saveItem(form, files, id) {
  const body = new FormData();
  body.append("itemName", form.itemName);
  body.append("category", form.category);
  body.append("description", form.description);
  body.append("price", form.price);
  body.append("location", form.location);
  files.forEach((file) => body.append("images", file));

  return request(id ? `/api/vendor/menu/${id}` : "/api/vendor/menu", {
    method: id ? "PATCH" : "POST",
    body,
  });
}

export function deleteItem(id) {
  return request(`/api/vendor/menu/${id}`, { method: "DELETE" });
}