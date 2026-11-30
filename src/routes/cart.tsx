import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Page } from "../components/SiteLayout";
import { useStore } from "../lib/store";
import { formatSGD } from "../lib/catalog";

export const Route = (createFileRoute as any)("/cart")({
  component: CartPage,
});

function CartPage() {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart } = useStore();
  const deliveryFee = cartTotal >= 150 || cartTotal === 0 ? 0 : 8;

  if (cart.length === 0) {
    return (
      <Page>
        <h1 className="text-6xl md:text-8xl font-display">Your cart is empty</h1>
        <Link
          to="/products"
          className="mt-8 inline-block rounded-md bg-[#f07b2a] px-8 py-3.5 font-display text-lg uppercase tracking-wider text-[#001f27] hover:brightness-105"
        >
          Start shopping
        </Link>
      </Page>
    );
  }

  return (
    <Page>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-6xl md:text-8xl font-display">Cart</h1>
        <button
          onClick={() => {
            if (confirm("Remove all items from your cart?")) clearCart();
          }}
          className="flex items-center gap-1.5 rounded-md border border-[#dfd4be] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#001f27] hover:bg-[#001f27]/5"
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-[#dfd4be] border-y border-[#dfd4be]">
          {cart.map((item) => (
            <li key={item.key} className="flex gap-4 py-5">
              <div className="flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#e8dcc4]">
                {item.image && <img src={item.image} alt={item.name} className="h-full w-full object-cover" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                  <div>
                    {item.productId ? (
                      <Link to="/products/$id" params={{ id: item.productId }} className="font-semibold text-[#001f27] hover:underline">
                        {item.name}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[#001f27]">{item.name}</span>
                    )}
                    {item.option && <p className="text-sm text-[#607274]">Size: {item.option}</p>}
                  </div>
                  <p className="font-semibold text-[#001f27]">{formatSGD(item.price * item.qty)}</p>
                </div>
                <div className="mt-auto flex items-center gap-4">
                  <div className="flex h-9 items-center rounded-md border border-[#dfd4be] bg-white">
                    <button
                      className="px-2.5 text-[#001f27] hover:opacity-75"
                      onClick={() => updateQty(item.key, item.qty - 1)}
                      aria-label="Decrease"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold text-[#001f27]">{item.qty}</span>
                    <button
                      className="px-2.5 text-[#001f27] hover:opacity-75"
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      aria-label="Increase"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.key)}
                    className="text-[#607274] hover:text-red-600"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-lg border border-[#dfd4be] bg-white p-6">
          <p className="font-display text-3xl">Summary</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-[#607274]">
              <span>Subtotal</span>
              <span className="text-[#001f27] font-medium">{formatSGD(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-[#607274]">
              <span>Delivery</span>
              <span className="text-[#001f27] font-medium">{deliveryFee === 0 ? "Free (over S$150)" : formatSGD(deliveryFee)}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-[#dfd4be] pt-4 text-lg font-semibold text-[#001f27]">
            <span>Total</span>
            <span>{formatSGD(cartTotal + deliveryFee)}</span>
          </div>
          <button
            className="mt-6 w-full h-12 rounded-md bg-[#f07b2a] font-display text-lg uppercase tracking-wider text-[#001f27] transition hover:brightness-105"
          >
            Checkout
          </button>
        </aside>
      </div>
    </Page>
  );
}
