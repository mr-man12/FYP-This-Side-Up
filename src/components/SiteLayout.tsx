import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "../lib/store";

export function SiteHeader() {
  const { cartCount, user } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#001f27]/10 bg-[#faf3e5]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="shrink-0 flex items-center" aria-label="This Side Up home">
          <img src="/this-side-up-logo-app.png" alt="This Side Up" className="h-7 w-auto md:h-8 object-contain" />
        </Link>
        <nav className="ml-auto mr-6 hidden items-center gap-8 md:flex">
          <Link to="/products" className="text-sm font-semibold uppercase tracking-wider text-[#001f27]/70 hover:text-[#001f27]">
            Products
          </Link>
          <a href="/#about" className="text-sm font-semibold uppercase tracking-wider text-[#001f27]/70 hover:text-[#001f27]">
            About
          </a>
          <a href="/#faq" className="text-sm font-semibold uppercase tracking-wider text-[#001f27]/70 hover:text-[#001f27]">
            FAQ
          </a>
          <a href="/#contact" className="text-sm font-semibold uppercase tracking-wider text-[#001f27]/70 hover:text-[#001f27]">
            Contact
          </a>
          {(user?.role === "admin" || (user as any)?.isAdmin) && (
            <Link to="/admin" className="text-sm font-semibold uppercase tracking-wider text-[#f07b2a] hover:text-[#001f27]">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link to={user ? "/dashboard" : "/login"} className="rounded-full p-2 hover:bg-[#001f27]/5" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative rounded-full p-2 hover:bg-[#001f27]/5" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#f07b2a] text-xs font-bold text-[#001f27]">
                {cartCount}
              </span>
            )}
          </Link>
          <button className="rounded-full p-1.5 hover:bg-[#001f27]/5 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-b border-[#001f27]/10 bg-[#faf3e5] px-4 py-4 md:hidden flex flex-col gap-3">
          <Link to="/products" onClick={() => setOpen(false)} className="text-sm font-semibold uppercase tracking-wider">
            Products
          </Link>
          <a href="/#about" onClick={() => setOpen(false)} className="text-sm font-semibold uppercase tracking-wider">
            About
          </a>
          <a href="/#faq" onClick={() => setOpen(false)} className="text-sm font-semibold uppercase tracking-wider">
            FAQ
          </a>
          <a href="/#contact" onClick={() => setOpen(false)} className="text-sm font-semibold uppercase tracking-wider">
            Contact
          </a>
          {(user?.role === "admin" || (user as any)?.isAdmin) && (
            <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-semibold uppercase tracking-wider text-[#f07b2a]">
              Admin
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-[#001f27] text-[#faf3e5]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
        <div>
          <span className="font-display text-3xl font-bold tracking-wider">THIS SIDE UP</span>
          <p className="mt-3 max-w-xs text-sm text-[#faf3e5]/70">Custom skimboards, made for Singapore's shoreline. By LITTLE.HD.</p>
        </div>
        <div className="text-sm text-[#faf3e5]/80">
          <p className="mb-2 font-semibold uppercase tracking-wider text-[#faf3e5]">Visit</p>
          <p>321C Anchorvale Drive</p>
          <p>Singapore 543321</p>
        </div>
        <div className="text-sm text-[#faf3e5]/80">
          <p className="mb-2 font-semibold uppercase tracking-wider text-[#faf3e5]">Follow the crew</p>
          <p>Instagram: @thissideup_sg</p>
          <p className="mt-4 text-xs text-[#faf3e5]/50">© {new Date().getFullYear()} This Side Up. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <main className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14 min-h-[70vh]">{children}</main>;
}
