
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path) {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}

export async function fetchMenuItems(params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== ""
    )
  ).toString();

  return request(`/api/menu${query ? `?${query}` : ""}`);
}

export async function fetchMenuItemById(id) {
  if (!id) {
    throw new Error("Menu item ID is required.");
  }

  const data = await request(`/api/menu/${id}`);

  return data.item;
}

export async function getLocations() {
  try {
    const data = await request("/api/locations");

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.locations)) return data.locations;

    return [];
  } catch {
    return [];
  }
}
