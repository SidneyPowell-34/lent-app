export interface ShopProduct {
  id: string;
  title: string;
  description: string;
  category: "study" | "journal" | "devotional" | "gift";
  imageUrl: string;
  externalUrl: string;
  price?: string;
  featured?: boolean;
}

/**
 * Curated external product links for the shop.
 * These are external links only — no payment processing in the app.
 */
export const SHOP_PRODUCTS: ShopProduct[] = [
  // Placeholder products — replace with actual links
  {
    id: "lent-journal-2026",
    title: "Lenten Journey Journal 2026",
    description:
      "A 46-day guided journal with daily prompts for Prayer, Fasting, and Almsgiving reflection.",
    category: "journal",
    imageUrl: "/images/shop/lent-journal.jpg",
    externalUrl: "#", // Replace with actual URL
    price: "$14.99",
    featured: true,
  },
  {
    id: "lent-study-guide",
    title: "Walking with Christ: A Lenten Study",
    description:
      "A six-week group study guide perfect for community groups during Lent.",
    category: "study",
    imageUrl: "/images/shop/lent-study.jpg",
    externalUrl: "#",
    price: "$12.99",
    featured: true,
  },
  {
    id: "stations-of-the-cross",
    title: "Stations of the Cross Devotional",
    description:
      "A beautifully illustrated guide to praying the Stations of the Cross.",
    category: "devotional",
    imageUrl: "/images/shop/stations.jpg",
    externalUrl: "#",
    price: "$9.99",
  },
  {
    id: "lenten-prayer-cards",
    title: "Lenten Prayer Cards Set",
    description:
      "A set of 40 prayer cards, one for each weekday of Lent, featuring saints and scripture.",
    category: "gift",
    imageUrl: "/images/shop/prayer-cards.jpg",
    externalUrl: "#",
    price: "$8.99",
  },
];
