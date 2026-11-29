const PHOTO = {
  pepperoni: "1513104890138-7c749659a591",
  bbq: "1565299624946-b28f40a0ae38",
  margherita: "1604382354936-07c5d9983bd3",
  cheese: "1571407970349-bc81e7e96d47",
  diavola: "1628840042765-356cda07504e",
  knots: "1573140247632-f8fd74997d5c",
  classic: "1574071318508-1cdbab80d002",
  sides: "1627308595229-7830a5c91f9f",
};

const img = (key) =>
  `https://images.unsplash.com/photo-${PHOTO[key]}?auto=format&fit=crop&w=900&q=80`;

const VENDORS = {
  napoli: { _id: "v1", businessName: "Napoli Oven", isPremium: true },
  crust: { _id: "v2", businessName: "Crust & Co", isPremium: false },
  slice: { _id: "v3", businessName: "Slice Station", isPremium: false },
  dough: { _id: "v4", businessName: "Dhaka Dough Lab", isPremium: false },
};

export const SAMPLE_ITEMS = [
  {
    _id: "p1",
    itemName: "Truffle Pepperoni Supreme",
    category: "Meat Lovers",
    description:
      "San Marzano tomatoes, fior di latte mozzarella, crispy beef pepperoni and roasted wild mushrooms finished with basil oil.",
    price: 1250,
    location: "Banani",
    images: [img("pepperoni"), img("diavola"), img("classic")],
    vendor: VENDORS.napoli,
    status: "approved",
  },
  {
    _id: "p2",
    itemName: "Smoky BBQ Chicken Feast",
    category: "Meat Lovers",
    description:
      "Char-grilled chicken tikka, caramelized onions, smoked gouda and a tangy house BBQ drizzle.",
    price: 1180,
    location: "Gulshan",
    images: [img("bbq"), img("pepperoni")],
    vendor: VENDORS.crust,
    status: "approved",
  },
  {
    _id: "p3",
    itemName: "Burrata & Basil Margherita",
    category: "Classic Pizzas",
    description:
      "Creamy burrata over crushed plum tomatoes, sweet basil leaves and extra virgin olive oil.",
    price: 990,
    location: "Dhanmondi",
    images: [img("margherita"), img("classic"), img("cheese")],
    vendor: VENDORS.slice,
    status: "approved",
  },
  {
    _id: "p4",
    itemName: "Four Cheese & Hot Honey",
    category: "Classic Pizzas",
    description:
      "Mozzarella, gorgonzola, parmesan and fontina finished with chili-infused wildflower honey.",
    price: 1320,
    location: "Banani",
    images: [img("cheese"), img("margherita")],
    vendor: VENDORS.napoli,
    status: "approved",
  },
  {
    _id: "p5",
    itemName: "Garden Veggie Delight",
    category: "Vegetarian Pizzas",
    description:
      "Bell peppers, olives, mushrooms, red onions and fresh basil on a light tomato base.",
    price: 780,
    location: "Uttara",
    images: [img("bbq"), img("classic")],
    vendor: VENDORS.dough,
    status: "approved",
  },
  {
    _id: "p6",
    itemName: "Spinach & Sweet Corn",
    category: "Vegetarian Pizzas",
    description:
      "Creamy spinach, sweet corn, mozzarella and a sprinkle of toasted garlic.",
    price: 720,
    location: "Mirpur",
    images: [img("margherita"), img("cheese")],
    vendor: VENDORS.dough,
    status: "approved",
  },
  {
    _id: "p7",
    itemName: "Roasted Mushroom Bianca",
    category: "Specialty / Gourmet Pizzas",
    description:
      "White truffle cream, roasted wild mushrooms, fior di latte and fresh thyme.",
    price: 1350,
    location: "Gulshan",
    images: [img("pepperoni"), img("classic")],
    vendor: VENDORS.napoli,
    status: "approved",
  },
  {
    _id: "p8",
    itemName: "Smoked Beef & Truffle",
    category: "Specialty / Gourmet Pizzas",
    description:
      "Slow-smoked beef, truffle paste, caramelized shallots and aged provolone.",
    price: 1480,
    location: "Banani",
    images: [img("diavola"), img("pepperoni")],
    vendor: VENDORS.crust,
    status: "approved",
  },
  {
    _id: "p9",
    itemName: "Diavola Spicy Salami",
    category: "Meat Lovers",
    description:
      "Calabrian chili paste, spicy beef salami, black olives and melted provolone.",
    price: 1290,
    location: "Dhanmondi",
    images: [img("diavola"), img("bbq")],
    vendor: VENDORS.slice,
    status: "approved",
  },
  {
    _id: "p10",
    itemName: "Rosemary Garlic Knots",
    category: "Sides & Appetizers",
    description:
      "Warm sourdough knots brushed with roasted garlic herb butter, served with marinara.",
    price: 420,
    location: "Uttara",
    images: [img("knots"), img("sides")],
    vendor: VENDORS.crust,
    status: "approved",
  },
  {
    _id: "p11",
    itemName: "Crispy Chicken Wings",
    category: "Sides & Appetizers",
    description:
      "Six double-fried wings tossed in smoky chili glaze with a cool ranch dip.",
    price: 540,
    location: "Gulshan",
    images: [img("sides"), img("knots")],
    vendor: VENDORS.slice,
    status: "approved",
  },
  {
    _id: "p12",
    itemName: "Tiramisu Cup",
    category: "Beverages & Desserts",
    description:
      "Espresso-soaked sponge layered with mascarpone cream and dusted cocoa.",
    price: 380,
    location: "Dhanmondi",
    images: [img("sides"), img("knots")],
    vendor: VENDORS.napoli,
    status: "approved",
  },
];