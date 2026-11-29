
import { authClient } from "./auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;

function resolveItemId(item) {
  return [item._id, item.itemId, item.id, item.menuItemId].find(
    (value) => typeof value === "string" && OBJECT_ID_REGEX.test(value)
  );
}

async function getAuthToken() {
  const { data: tokenData, error: tokenError } =
    await authClient.token();

  if (tokenError) {
    throw new Error(
      tokenError.message || "Unable to authenticate your account."
    );
  }

  const token = tokenData?.token;

  if (!token) {
    throw new Error("Authentication token was not found.");
  }

  return token;
}

export async function createBulkOrder(cartItems, deliveryInfo) {
  try {
    const token = await getAuthToken();

    const invalidItems = cartItems.filter((item) => !resolveItemId(item));

    if (invalidItems.length > 0) {
      throw new Error(
        `Invalid items in cart: ${invalidItems
          .map((item) => item.name || item.id || "Unknown")
          .join(", ")}`
      );
    }

    const items = cartItems.map((item) => ({
      itemId: resolveItemId(item),
      quantity: item.quantity,
    }));

    const response = await fetch(`${API_URL}/api/orders/bulk`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        items,
        deliveryDate: deliveryInfo.deliveryDate,
        deliveryAddress: deliveryInfo.deliveryAddress,
        message: deliveryInfo.message || "",
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to place order.");
    }

    return result;
  } catch (error) {
    console.error("Create Bulk Order Error:", error);
    throw error;
  }
}

export async function getMyOrders() {
  try {
    const token = await getAuthToken();

    const response = await fetch(`${API_URL}/api/orders/customer`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to load your orders.");
    }

    return result.orders || [];
  } catch (error) {
    console.error("Get My Orders Error:", error);
    throw error;
  }
}

export async function cancelMyOrder(orderId) {
  try {
    if (!OBJECT_ID_REGEX.test(orderId || "")) {
      throw new Error("Invalid order ID.");
    }

    const token = await getAuthToken();

    const response = await fetch(
      `${API_URL}/api/orders/${orderId}/cancel`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to cancel this order.");
    }

    return result;
  } catch (error) {
    console.error("Cancel Order Error:", error);
    throw error;
  }
}
