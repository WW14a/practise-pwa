import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#categories", label: "Categories" },
    { href: "#products", label: "Products" },
    { href: "#about", label: "About Us" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-white border-brand-border bg-brand-surface text-brand-text shadow-sm">
      <div className="bg-brand-primary text-white">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-4 text-center text-xs sm:text-sm">
          Free Shipping on Orders Above $50 | Shop Premium Tea
        </div>
      </div>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-20 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-brand-border p-2 hover:bg-brand-secondary lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-sm font-bold text-white">
              NT
            </span>

            <span>
              <span className="block text-lg font-bold leading-none sm:text-xl">
                Nawab Tea
              </span>

              <span className="mt-1 block text-[11px] text-brand-text-muted">
                Heritage Whole-Leaf Artisans
              </span>
            </span>
          </a>
        </div>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent py-2 text-sm font-medium text-brand-text-muted transition hover:border-brand-primary hover:text-brand-text"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <form action="#products" className="relative hidden sm:block">
            <input
              type="search"
              placeholder="Search products..."
              className="h-10 w-40 rounded-xl border border-brand-border bg-brand-secondary py-2 ps-9 pe-3 text-sm outline-none focus:border-brand-primary xl:w-52"
            />

            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          </form>

          <a
            href="#wishlist"
            aria-label="Wishlist"
            className="rounded-xl border border-brand-border p-2.5 hover:bg-brand-secondary"
          >
            <Heart className="h-5 w-5" />
          </a>
          <a
            href="#cart"
            aria-label="Shopping cart"
            className="flex items-center gap-2 rounded-xl bg-brand-primary px-3 py-2.5 text-white transition hover:bg-brand-primary-hover"
          >
            <ShoppingBag className="h-5 w-5" />

            <span className="hidden text-sm font-medium md:inline">Cart</span>

            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-neutral-900">
              0
            </span>
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-brand-border px-4 py-2 lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-brand-secondary"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
