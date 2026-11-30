import React, { createContext, useContext, useEffect, useState } from "react";
import { type Product, MOCK_PRODUCTS } from "./catalog";
import {
  fetchProducts,
  apiLogin,
  apiRegister,
  apiGetMe,
  setAuthToken,
} from "./api";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  option?: string;
}

export interface User {
  id: string;
  name?: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  role?: string;
}

interface StoreContextType {
  user: User | null;
  loading: boolean;
  products: Product[];
  refreshProducts: () => Promise<void>;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, option?: string, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  login: (email: string, password: string) => Promise<{ error: any }>;
  register: (name: string, email: string, password: string) => Promise<{ error: any }>;
  logout: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);
const CART_STORAGE_KEY = "prototype_shopping_cart";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const refreshProducts = async () => {
    try {
      const liveList = await fetchProducts();
      if (liveList.length > 0) {
        setProducts(liveList);
      }
    } catch (err) {
      console.warn("Could not reach Render backend, using local catalog", err);
    }
  };

  useEffect(() => {
    refreshProducts();

    apiGetMe()
      .then((currUser) => {
        if (currUser) setUser(currUser);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const addToCart = (product: Product, option?: string, qty = 1) => {
    setCart((prev) => {
      const key = `${product.id}__${option ?? "standard"}`;
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          qty,
          image: product.image,
          option,
        },
      ];
    });
  };

  const updateQty = (key: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty } : item))
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
  };

    const login = async (email: string, password: string) => {
    try {
      const data = await apiLogin(email.trim(), password);
      setUser(data.user);
      return { error: null, user: data.user };
    } catch (err: any) {
      return { error: err.message || "Invalid email or password", user: null };
    }
  };

  const register = async (
    nameOrInput: any,
    maybeEmail?: string,
    maybePassword?: string
  ) => {
    try {
      const name = typeof nameOrInput === "object" ? nameOrInput.name : nameOrInput;
      const email = typeof nameOrInput === "object" ? nameOrInput.email : maybeEmail;
      const password = typeof nameOrInput === "object" ? nameOrInput.password : maybePassword;

      const data = await apiRegister(name, email.trim(), password);
      setUser(data.user);
      return { error: null, user: data.user };
    } catch (err: any) {
      return { error: err.message || "Registration failed", user: null };
    }
  };


  const logout = async () => {
    setAuthToken(null);
    setUser(null);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        user,
        loading,
        products,
        refreshProducts,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        login,
        register,
        logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export { StoreProvider as AuthProvider, useStore as useAuth };
