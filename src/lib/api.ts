export const API_BASE_URL = "https://skimboard-shop-backend.onrender.com/api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80";

export function getAuthToken(): string | null {
  return localStorage.getItem("token");
}

export function setAuthToken(token: string | null) {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
}

export function normalizeProduct(raw: any) {
  return {
    id: raw.slug || raw._id,
    name: raw.title || raw.name || "Untitled Product",
    category: raw.category || "Skimboards",
    price: typeof raw.priceCents === "number" ? raw.priceCents / 100 : Number(raw.price) || 0,
    stock: raw.stockCount ?? raw.stock ?? 0,
    image: (Array.isArray(raw.images) && raw.images[0]) || raw.imageUrl || FALLBACK_IMAGE,
    blurb: raw.description || "",
    sizes: raw.sizes && raw.sizes.length > 0 ? raw.sizes : undefined,
  };
}

export async function fetchProducts(category?: string, search?: string) {
  const url = new URL(`${API_BASE_URL}/products`);
  if (category && category !== "All") {
    url.searchParams.set("category", category.toLowerCase());
  }
  if (search && search.trim()) {
    url.searchParams.set("search", search.trim());
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }
  const data = await response.json();
  const list = Array.isArray(data.items) ? data.items : [];
  return list.map(normalizeProduct);
}

export async function fetchProductBySlug(slugOrId: string) {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(slugOrId)}`);
  if (!response.ok) {
    throw new Error(`Product not found: ${response.status}`);
  }
  const data = await response.json();
  return normalizeProduct(data.product);
}

export async function apiLogin(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Login failed");
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function apiRegister(name: string, email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Registration failed");
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function apiGetMe() {
  const token = getAuthToken();
  if (!token) return null;

  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    setAuthToken(null);
    return null;
  }
  const data = await response.json();
  return data.user;
}

export async function apiCreateAdminProduct(productData: {
  title: string;
  category: string;
  priceCents: number;
  stockCount: number;
  description?: string;
  images?: string[];
}) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/admin/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Failed to create product");
  }
  return data;
}
