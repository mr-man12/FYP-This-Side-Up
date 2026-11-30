import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Palette, ArrowRight } from "lucide-react";
import { Page } from "../components/SiteLayout";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../lib/store";
import { CATEGORIES, sortProducts, type ProductSort, type Category } from "../lib/catalog";

type SearchParams = { category?: Category };

export const Route = (createFileRoute as any)("/products/")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    category: (search["category"] as Category) || undefined,
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const { products } = useStore();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<ProductSort>("featured");

  const list = useMemo(() => {
    const isAll = !category || category.toLowerCase() === "all";
    const filtered = products.filter((p) => {
      const matchesCategory =
        isAll || (p.category && p.category.toLowerCase() === category.toLowerCase());
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    return sortProducts(filtered, sort);
  }, [products, category, search, sort]);

  const chipBase = "rounded-full border border-[#001f27]/20 px-4 py-2 text-sm font-semibold uppercase tracking-wider transition";
  const chipActive = "border-[#001f27] bg-[#001f27] text-[#faf3e5]";
  const chipInactive = "bg-transparent text-[#001f27] hover:bg-[#001f27]/5";

  return (
    <Page>
      <h1 className="text-6xl md:text-8xl font-display">{category ?? "All products"}</h1>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <Link to="/products" search={{}} className={`${chipBase} ${!category || category.toLowerCase() === "all" ? chipActive : chipInactive}`}>
            All
          </Link>
          {CATEGORIES.filter((c) => c !== "All").map((c) => (
            <Link key={c} to="/products" search={{ category: c }} className={`${chipBase} ${category?.toLowerCase() === c.toLowerCase() ? chipActive : chipInactive}`}>
              {c}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#607274]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
              className="h-10 w-full sm:w-48 rounded-md border border-[#dfd4be] bg-white pl-9 pr-3 text-sm text-[#001f27] outline-none"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as ProductSort)}
            className="h-10 rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none"
          >
            <option value="featured">Featured</option>
            <option value="az">Name: A–Z</option>
            <option value="za">Name: Z–A</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        <div className="group block cursor-pointer">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#001f27] p-6 text-[#faf3e5] flex flex-col justify-between">
            <Palette className="h-10 w-10 text-[#f07b2a]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#f07b2a]">Made to order</p>
              <h2 className="mt-1 font-display text-3xl">Custom Skimboard</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#faf3e5]/80">
                Create your design <ArrowRight className="h-4 w-4" />
              </p>
            </div>
          </div>
        </div>

        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {list.length === 0 && <p className="mt-10 text-[#607274]">No products match your search.</p>}
    </Page>
  );
}
