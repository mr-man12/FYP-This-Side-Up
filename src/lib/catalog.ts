export type Category = "Skimboards" | "T-Shirts" | "Jackets" | "Boardshorts" | "Accessories" | "skimboards";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  blurb: string;
  sizes?: string[];
}

export const CATEGORIES: string[] = [
  "All",
  "Skimboards",
  "T-Shirts",
  "Jackets",
  "Boardshorts",
  "Accessories",
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "carbon-pro-skimboard",
    name: "Carbon Pro Skimboard",
    category: "skimboards",
    price: 349,
    stock: 14,
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80",
    blurb: "High performance skimboard connected from live Render backend.",
    sizes: ['48"', '50"', '52"'],
  },
];

export type ProductSort = "featured" | "az" | "za" | "low" | "high";

export function formatSGD(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function sortProducts(list: Product[], sort: ProductSort): Product[] {
  const copy = [...list];
  if (sort === "az") return copy.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") return copy.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "low") return copy.sort((a, b) => a.price - b.price);
  if (sort === "high") return copy.sort((a, b) => b.price - a.price);
  return copy;
}
