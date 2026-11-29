export const FREE_DELIVERY_THRESHOLD = 1500;
export const DELIVERY_FEE = 120;

export const PROMOS = {
  PIZZA10: { type: "percent", value: 10, label: "10% off" },
  CRAFT10: { type: "percent", value: 10, label: "10% off" },
  HUB200: { type: "flat", value: 200, label: "৳200 off" },
  DHAKA200: { type: "flat", value: 200, label: "৳200 off" },
};

export const formatTaka = (n) => "৳" + Math.round(n || 0).toLocaleString("en-US");

export const getItemName = (item) => item?.name ?? item?.title ?? "Pizza";
export const getItemImage = (item) =>
  item?.image ?? item?.imageUrl ?? item?.img ?? null;
export const getItemPrice = (item) => Number(item?.price) || 0;

export function calcTotals(items, promoCode) {
  const subtotal = items.reduce(
    (sum, i) => sum + getItemPrice(i) * i.quantity,
    0
  );
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = subtotal === 0 || freeDelivery ? 0 : DELIVERY_FEE;

  const promo = promoCode ? PROMOS[promoCode] : null;
  let discount = 0;
  if (promo && subtotal > 0) {
    discount =
      promo.type === "percent"
        ? Math.round((subtotal * promo.value) / 100)
        : Math.min(subtotal, promo.value);
  }
  const total = Math.max(0, subtotal + deliveryFee - discount);
  return { subtotal, freeDelivery, deliveryFee, discount, total };
}