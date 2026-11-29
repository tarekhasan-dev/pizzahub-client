export const VENDOR_CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export const VENDOR_LOCATIONS = [
  "Gulshan & Banani",
  "Dhanmondi & Lalmatia",
  "Uttara & Banani DOHS",
  "Badda & Rampura",
];

export const PRICE_TIERS = [
  { value: 1, label: "৳", max: 700 },
  { value: 2, label: "৳৳", max: 1300 },
  { value: 3, label: "৳৳৳", max: Infinity },
];

export const PREMIUM_PRICE_LABEL = "৳২,৯৯০ / ১ বছর";

export const MAX_IMAGES = 5;

export const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  location: "",
  tier: 0,
  minPrice: "",
  maxPrice: "",
  status: "",
};

export const emptyItemForm = {
  itemName: "",
  category: VENDOR_CATEGORIES[0],
  description: "",
  price: "",
  location: VENDOR_LOCATIONS[0],
};

export const tierOf = (price) => {
  const value = Number(price) || 0;
  const found = PRICE_TIERS.find((tier) => value < tier.max);
  return found ? found.value : 3;
};

export const formatPrice = (value) =>
  "৳" + (Number(value) || 0).toLocaleString("en-US");

const STATUS_STYLES = {
  approved: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  rejected: "bg-red-100 text-red-800",
};

export const statusClass = (status) =>
  STATUS_STYLES[status] || "bg-cream-deep text-ink-soft";