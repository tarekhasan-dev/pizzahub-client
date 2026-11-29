
"use client";

import Link from "next/link";
import { ArrowRight, Clock, Plus, Star } from "lucide-react";
import "./PopularPizzas.css";

const FALLBACK_IMG = "https://placehold.co/600x400/E6E9DF/1D1B18?text=Pizza";

const INGREDIENTS = [
  { re: /tomato|marinara|pomodoro/, icon: "🍅", label: "Tomato" },
  {
    re: /mozzarella|cheese|gouda|burrata|parmesan|provolone|fontina|gorgonzola/,
    icon: "🧀",
    label: "Cheese",
  },
  { re: /pepperoni|salami|beef/, icon: "🥩", label: "Meat" },
  { re: /chicken/, icon: "🍗", label: "Chicken" },
  { re: /mushroom/, icon: "🍄", label: "Mushroom" },
  {
    re: /basil|cilantro|oregano|rosemary|herb/,
    icon: "🌿",
    label: "Fresh herbs",
  },
  { re: /chili|chilli|calabrian|spicy/, icon: "🌶️", label: "Chili" },
  { re: /honey/, icon: "🍯", label: "Honey" },
  { re: /olive/, icon: "🫒", label: "Olives" },
  { re: /onion/, icon: "🧅", label: "Onion" },
  { re: /garlic/, icon: "🧄", label: "Garlic" },
];

function getIngredients(item) {
  const text = `${item.name} ${item.description}`.toLowerCase();
  const found = INGREDIENTS.filter((i) => i.re.test(text)).slice(0, 3);

  if (found.length > 0) return found;

  return [
    { icon: "🍕", label: "Dough" },
    { icon: "🧀", label: "Cheese" },
    { icon: "🌿", label: "Herbs" },
  ];
}

const onImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMG;
};

export default function PopularPizzas({ items = [], onAdd }) {
  return (
    <div className="pc-wrap">
      <div className="pc-head">
        <div>
          <span className="pc-eyebrow">All-Day Oven Favorites</span>
          <h2 className="pc-title">Popular Signature Pizzas</h2>
          <p className="pc-sub">
            Baked at 485°C for 90 seconds for that leopard-spotted, airy
            sourdough crust.
          </p>
        </div>

        <Link href="/menu" className="pc-viewall">
          View Full Menu <ArrowRight size={15} />
        </Link>
      </div>

      <div className="pc-grid">
        {items.map((pizza) => {
          const ingredients = getIngredients(pizza);
          const points = Math.max(1, Math.round(Number(pizza.price) / 10));
          const isSide = pizza.category?.toLowerCase() === "sides";

          return (
            <article key={pizza.id} className="pc-card">
              <div
                className="pc-price"
                aria-label={`Price ${pizza.price} taka`}
              >
                <span className="pc-price-coin">৳</span>
                <span className="pc-price-num">
                  {Number(pizza.price).toLocaleString()}
                </span>
              </div>

              <div className="pc-scene">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="pc-scene-img"
                  onError={onImgError}
                />
                <span className="pc-scene-shade" />
                <h3 className="pc-name">{pizza.name}</h3>
                <span className="pc-tag">{pizza.category}</span>
              </div>

              <p className="pc-label">Ingredients</p>

              <div className="pc-slots">
                {ingredients.map((ing) => (
                  <span key={ing.label} className="pc-slot" title={ing.label}>
                    {ing.icon}
                  </span>
                ))}
              </div>

              <p className="pc-desc">{pizza.description}</p>

              <div className="pc-rewards">
                <span className="pc-reward">
                  <span className="pc-reward-icon pc-reward-icon--star">
                    <Star size={16} />
                  </span>
                  +{points} pts
                </span>

                <span className="pc-reward">
                  <span className="pc-reward-icon pc-reward-icon--time">
                    <Clock size={16} />
                  </span>
                  {isSide ? "Free dip" : "30 min"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onAdd?.(pizza)}
                aria-label={`Add ${pizza.name} to box`}
                className="pc-btn"
              >
                <Plus size={17} strokeWidth={3} /> Add to Box
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
