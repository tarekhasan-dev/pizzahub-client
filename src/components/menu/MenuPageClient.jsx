"use client";

import React, { useState, useMemo } from "react";
import MenuFilterBar from "./MenuFilterBar";
import MenuPizzaCard from "./MenuPizzaCard";
import PizzaCustomizeModal from "./PizzaCustomizeModal";
import CartDrawer from "./CartDrawer";

const DEFAULT_MENU_ITEMS = [
  {
    id: "truffle-pepperoni-supreme",
    name: "TRUFFLE PEPPERONI SUPREME",
    category: "Meat Lovers",
    tag: "CHEF'S SIGNATURE #1",
    kitchen: "Gulshan Wood Oven",
    location: "Gulshan & Banani",
    description:
      "San Marzano crushed tomatoes, aged fior di latte mozzarella, crispy beef pepperoni, roasted wild mushrooms, and cold-pressed basil oil.",
    prices: { '10"': 980, '12"': 1250 },
    calloutTop: { label: "SAUCE", value: "100% Italian Tomatoes" },
    calloutBottom: { label: "DOUGH", value: "Handmade Sourdough" },
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cheese-feast",
    name: "CHEESE FEAST",
    category: "Vegetarian Pizzas",
    tag: "4-CHEESE BLEND",
    kitchen: "Dhanmondi Hearth",
    location: "Dhanmondi & Lalmatia",
    description:
      "Mozzarella, aged cheddar, provolone, and Parmigiano-Reggiano melted over a blistered 48-hour fermented wood-fired crust.",
    prices: { '10"': 760, '12"': 980 },
    calloutTop: { label: "CHEESE", value: "Four-Cheese Blend" },
    calloutBottom: { label: "CRUST", value: "48h Wood-Fired" },
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "smoked-diavola-honey",
    name: "SMOKED DIAVOLA & HONEY",
    category: "Specialty / Gourmet Pizzas",
    tag: "SPICY WOOD-FIRED",
    kitchen: "Banani Artisanal",
    location: "Gulshan & Banani",
    description:
      "Fiery Calabrian chili salami, charred red onions, fresh basil, and a warm drizzle of wildflower chili honey.",
    prices: { '10"': 940, '12"': 1190 },
    calloutTop: { label: "HEAT", value: "Calabrian Chili" },
    calloutBottom: { label: "FINISH", value: "Wildflower Honey" },
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "margherita-verace",
    name: "MARGHERITA VERACE",
    category: "Classic Pizzas",
    tag: "CLASSIC CRAFT",
    kitchen: "Uttara Bakehouse",
    location: "Uttara & Banani DOHS",
    description:
      "Sweet vine-ripened tomato passata, creamy buffalo mozzarella, garden sweet basil leaves, and extra-virgin olive oil.",
    prices: { '10"': 690, '12"': 890 },
    calloutTop: { label: "TOMATO", value: "Vine-Ripened" },
    calloutBottom: { label: "HERB", value: "Fresh Sweet Basil" },
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "garlic-herb-knots",
    name: "GARLIC HERB KNOTS",
    category: "Sides & Appetizers",
    tag: "OVEN SIDE",
    kitchen: "Gulshan Wood Oven",
    location: "Gulshan & Banani",
    description:
      "Hand-tied sourdough knots brushed with roasted garlic butter, rosemary, and grated parmesan served with marinara dip.",
    prices: { '6 PCS': 320, '12 PCS': 560 },
    calloutTop: { label: "BUTTER", value: "Roasted Garlic" },
    calloutBottom: { label: "DIP", value: "Warm Marinara" },
    image:
      "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tiramisu-espresso-cup",
    name: "CLASSIC TIRAMISU CUP",
    category: "Beverages & Desserts",
    tag: "HOUSE DESSERT",
    kitchen: "Dhanmondi Hearth",
    location: "Dhanmondi & Lalmatia",
    description:
      "Espresso-soaked savoiardi biscuits layered with whipped mascarpone cream and dusted with dark Dutch cocoa.",
    prices: { Regular: 340 },
    calloutTop: { label: "CREAM", value: "Mascarpone Whip" },
    calloutBottom: { label: "ROAST", value: "Dark Espresso" },
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
  },
];

export default function MenuPageClient({ initialItems = DEFAULT_MENU_ITEMS }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All areas");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategory, setSelectedCategory] = useState("All Items");

  const [customizingItem, setCustomizingItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [localCart, setLocalCart] = useState([]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedLocation("All areas");
    setSortBy("featured");
    setSelectedCategory("All Items");
  };

  const addItemToCart = (incoming) => {
    setLocalCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === incoming.id);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex] = {
          ...copy[existingIndex],
          quantity:
            (copy[existingIndex].quantity || 1) + (incoming.quantity || 1),
        };
        return copy;
      }
      return [...prev, { ...incoming, quantity: incoming.quantity || 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setLocalCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setLocalCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setLocalCart((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = initialItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All Items" || item.category === selectedCategory;

      const matchesLocation =
        selectedLocation === "All areas" || item.location === selectedLocation;

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.kitchen && item.kitchen.toLowerCase().includes(q)) ||
        (item.location && item.location.toLowerCase().includes(q));

      return matchesCategory && matchesLocation && matchesSearch;
    });

    const getSortPrice = (item) => {
      if (item.prices) {
        const vals = Object.values(item.prices).map(Number);
        return Math.min(...vals);
      }
      return Number(item.price || 0);
    };

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => getSortPrice(a) - getSortPrice(b));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => getSortPrice(b) - getSortPrice(a));
    }
    return list;
  }, [initialItems, searchQuery, selectedLocation, sortBy, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#18181B] pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {/* Filter Bar */}
        <MenuFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          sortBy={sortBy}
          onSortChange={setSortBy}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onReset={handleReset}
        />

        {/* Collection Header & Count */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C81E25]">
              HANDCRAFTED IN DHAKA &bull; 48-HR FERMENTED DOUGH
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181B]">
              WOOD-FIRED COLLECTION
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#57534E] tabular-nums">
            Showing <span className="font-bold text-[#18181B]">{filteredItems.length}</span>{" "}
            items
          </p>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-[#EFF1EA] border border-[#E2E5DB] p-12 text-center">
            <p className="font-display text-2xl font-bold uppercase text-[#18181B]">
              NO ITEMS MATCH YOUR FILTER
            </p>
            <p className="text-sm text-[#57534E] mt-1.5 mb-5">
              Try clearing your search or switching back to All Items.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-full bg-[#18181B] text-white text-sm font-semibold hover:bg-[#C81E25] transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <MenuPizzaCard
                key={item.id}
                item={item}
                onQuickAdd={addItemToCart}
                onCustomize={(pizza) => setCustomizingItem(pizza)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Customize Modal */}
      <PizzaCustomizeModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddCustomized={addItemToCart}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={localCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}