import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Mail,
  Sparkles,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/catalog";
import { getProducts } from "../services/productApi";

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-brand-border bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-secondary">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <span className="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-brand-text">
          {product.isNew ? "NEW" : "BEST SELLER"}
        </span>

        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute end-3 top-3 rounded-full bg-white/90 p-2 text-brand-text-muted transition hover:text-rose-600"
        >
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-3.5 w-3.5 fill-current" />
          ))}

          <span className="ms-1 text-xs text-brand-text-muted">
            ({product.reviewsCount} reviews)
          </span>
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-brand-text hover:text-brand-primary">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-brand-text-muted">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-semibold text-brand-primary">
            ${product.price}
          </span>

          <Link
            to={`/products/${product.id}`}
            className="rounded-lg bg-brand-secondary px-3 py-2 text-xs font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleSubscribe(event) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  }

  return (
    <main className="space-y-14 pb-16 sm:space-y-16">
      <section
        id="home"
        className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8"
      >
        <div className="grid overflow-hidden rounded-2xl border border-brand-border bg-brand-primary text-white shadow-sm lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Heritage Whole-Leaf Artisans
            </span>

            <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              The Art of Timeless Brewing
            </h1>

            <p className="mb-8 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              Hand-plucked single-estate leaves crafted for depth, aroma, and
              quiet ritual.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-text transition hover:opacity-95"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#categories"
                className="rounded-lg border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Explore Categories
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden bg-black/20 sm:min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1400&q=80"
              alt="Premium Nawab Tea"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-brand-text sm:text-2xl">
            Featured Categories
          </h2>

          <a
            href="#products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href="#products"
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-brand-border bg-brand-secondary"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4">
                <span className="text-sm font-semibold text-white sm:text-base">
                  {category.name}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-brand-text sm:text-2xl">
            Best Sellers
          </h2>

          <a
            href="#categories"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {loading && (
          <div className="py-12 text-center text-brand-text-muted">
            Loading products...
          </div>
        )}

        {error && (
          <div className="py-12 text-center">
            <p className="text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-brand-primary px-5 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="py-12 text-center text-brand-text-muted">
            No products found.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-border bg-brand-primary p-8 text-white sm:p-10 md:flex-row md:items-center lg:p-12">
          <div className="max-w-2xl">
            <h2 className="mb-2 text-xl font-bold sm:text-2xl">
              Seasonal Harvest: Royal Saffron Kahwa
            </h2>

            <p className="text-sm text-white/80 sm:text-base">
              Complimentary brass tea infuser on orders above $50.
            </p>
          </div>

          <a
            href="#products"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-text transition hover:opacity-95"
          >
            Shop Now
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-border bg-white p-8 text-center sm:p-12">
          <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand-secondary text-brand-primary">
            <Mail className="h-5 w-5" />
          </span>

          <h2 className="mb-2 text-xl font-bold text-brand-text sm:text-2xl">
            Subscribe to Our Newsletter
          </h2>

          <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-brand-text-muted">
            Get the latest products, exclusive offers, and updates delivered
            straight to your inbox.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Successfully subscribed!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-lg border border-brand-border bg-brand-secondary px-4 py-2.5 text-sm outline-none focus:border-brand-primary"
              />

              <button
                type="submit"
                className="rounded-lg bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-primary-hover"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8"
      >
        <h2 className="text-2xl font-bold text-brand-text">
          Contact Nawab Tea
        </h2>

        <p className="mt-2 text-sm text-brand-text-muted">
          Have questions? We'd love to hear from you.
        </p>

        <a
          href="mailto:info@nawabtea.com"
          className="mt-4 inline-block font-semibold text-brand-primary hover:underline"
        >
          info@nawabtea.com
        </a>
      </section>
    </main>
  );
}
