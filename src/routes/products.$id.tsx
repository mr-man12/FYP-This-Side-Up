import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { Page } from "../components/SiteLayout";
import { useStore } from "../lib/store";
import { formatSGD, type Product } from "../lib/catalog";
import { fetchProductBySlug } from "../lib/api";

export const Route = (createFileRoute as any)("/products/$id")({
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const { products, addToCart, user } = useStore();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(() => {
    return products.find((p) => p.id === id) || null;
  });
  const [loading, setLoading] = useState(!product);
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const existing = products.find((p) => p.id === id);
    if (existing) {
      setProduct(existing);
      if (existing.sizes && existing.sizes.length > 0) {
        setSize(existing.sizes[0]);
      }
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchProductBySlug(id)
      .then((data) => {
        setProduct(data);
        if (data?.sizes && data.sizes.length > 0) {
          setSize(data.sizes[0]);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id, products]);

  if (loading) {
    return (
      <Page>
        <p className="py-20 text-center text-sm uppercase tracking-widest text-muted-foreground">
          Loading product from database...
        </p>
      </Page>
    );
  }

  if (!product) {
    return (
      <Page>
        <div className="py-20 text-center">
          <h2 className="text-4xl font-bold">Product not found</h2>
          <Link to="/products" className="mt-4 inline-block font-bold underline">
            Return to shop
          </Link>
        </div>
      </Page>
    );
  }

  const isOutOfStock = (product.stock ?? 0) === 0;

  const handleAdd = () => {
    if (!user) {
      navigate({ to: "/login" });
      return;
    }

    if (isOutOfStock) return;

    addToCart(product, size || undefined, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Page>
      <Link
        to="/products"
        className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      <div className="grid gap-12 lg:grid-cols-2 items-start">
        <div className="overflow-hidden rounded-2xl bg-white border border-[#e5dec9]">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-start">
          <p className="text-xs font-bold uppercase tracking-widest text-[#f07b2a]">
            {product.category}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight lg:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-3xl font-black text-[#001f27]">
            {formatSGD(product.price)}
          </p>

          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {product.blurb || "No description provided."}
          </p>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-8">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Select Size
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg border px-4 py-2 text-sm font-bold transition-all ${
                      size === s
                        ? "border-[#001f27] bg-[#001f27] text-white"
                        : "border-[#e5dec9] bg-white text-[#001f27] hover:border-[#001f27]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-md border border-[#dfd4be] bg-white">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-3 text-[#001f27]/70 hover:text-[#001f27]"
                disabled={isOutOfStock}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-semibold text-[#001f27]">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(Math.min(product.stock ?? 99, qty + 1))}
                className="px-3 py-3 text-[#001f27]/70 hover:text-[#001f27]"
                disabled={isOutOfStock || qty >= (product.stock ?? 99)}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={isOutOfStock}
              className={`flex-1 h-12 rounded-md font-display text-sm font-semibold uppercase tracking-wider transition-colors ${
                isOutOfStock
                  ? "cursor-not-allowed bg-black/10 text-[#001f27]/40"
                  : "bg-[#f07b2a] text-[#001f27] hover:brightness-105"
              }`}
            >
              {isOutOfStock ? "Sold out" : added ? "Added to cart" : "Add to cart"}
            </button>
          </div>

          <p className="mt-3 text-sm text-[#607274]">
            {(product.stock ?? 0) > 0 ? `${product.stock} in stock` : "Restocking soon"}
          </p>
        </div>
      </div>
    </Page>
  );
}
