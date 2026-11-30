import { Link } from "@tanstack/react-router";
import { formatSGD, type Product } from "../lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to="/products/$id" params={{ id: product.id }} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#e8dcc4]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.stock <= 5 && (
          <span className="absolute left-3 top-3 rounded-full bg-[#f07b2a] px-3 py-1 text-xs font-bold uppercase text-[#001f27]">
            {product.stock === 0 ? "Sold out" : `Only ${product.stock} left`}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#607274]">{product.category}</p>
          <p className="font-semibold leading-tight text-[#001f27]">{product.name}</p>
        </div>
        <p className="font-semibold text-[#001f27]">{formatSGD(product.price)}</p>
      </div>
    </Link>
  );
}
