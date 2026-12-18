import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getProductById, getProducts } from "../services/productApi";

function ProductDetails({ product, allProducts }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(
    product.options?.[0] ?? "",
  );
  const [added, setAdded] = useState(false);

  const images = product.images?.length ? product.images : [];

  const relatedProducts = allProducts
    .filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    .slice(0, 4);

  const formatPrice = (price) =>
    `$${new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    }).format(price)}`;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 text-brand-text sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/#products"
        className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-brand-text-muted transition-colors hover:text-brand-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to shop
      </Link>

      <section className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-brand-secondary">
            {images[activeImage] ? (
              <img
                src={images[activeImage]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center text-brand-text-muted">
                {product.name}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Product image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`overflow-hidden rounded-xl border-2 transition-colors ${
                    activeImage === index
                      ? "border-brand-primary"
                      : "border-transparent hover:border-brand-border"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col py-1 lg:py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  className={`h-4 w-4 ${
                    index < Math.round(product.rating ?? 0)
                      ? "fill-current"
                      : ""
                  }`}
                />
              ))}
            </div>

            <span className="text-sm text-brand-text-muted">
              {product.rating ?? 0} rating · {product.reviewsCount} reviews
            </span>

            {product.isNew && (
              <span className="rounded-full bg-brand-secondary px-2.5 py-1 text-[10px] font-bold tracking-wide text-brand-primary">
                NEW
              </span>
            )}
          </div>

          <p className="mt-6 text-2xl font-bold text-brand-primary">
            {formatPrice(product.price)}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-7 text-brand-text-muted">
            {product.description}
          </p>

          {product.options?.length > 0 && (
            <div className="mt-7">
              <label
                htmlFor="product-option"
                className="mb-2 block text-sm font-semibold"
              >
                Select Option
              </label>

              <select
                id="product-option"
                value={selectedOption}
                onChange={(event) => {
                  setSelectedOption(event.target.value);
                  setAdded(false);
                }}
                className="w-full max-w-sm rounded-xl border border-brand-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-primary"
              >
                {product.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-xl border border-brand-border bg-white">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-11 items-center justify-center rounded-s-xl text-brand-text-muted hover:bg-brand-secondary"
              >
                <Minus className="h-4 w-4" />
              </button>

              <span
                className="min-w-10 text-center text-sm font-semibold"
                aria-live="polite"
              >
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((value) => value + 1)}
                aria-label="Increase quantity"
                className="flex h-full w-11 items-center justify-center rounded-e-xl text-brand-text-muted hover:bg-brand-secondary"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAdded(true)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 text-sm font-semibold text-white hover:bg-brand-primary-hover sm:flex-none"
            >
              {added ? (
                <Check className="h-4 w-4" />
              ) : (
                <ShoppingBag className="h-4 w-4" />
              )}

              {added ? "Added" : "Add to Cart"}
            </button>

            <button
              type="button"
              aria-label="Add to wishlist"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-border text-brand-text hover:bg-brand-secondary hover:text-rose-600"
            >
              <Heart className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 border-t border-brand-border pt-6">
            <h2 className="text-base font-bold">Product Details</h2>

            <ul className="mt-4 space-y-3">
              {product.specs?.map((specification, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-brand-text-muted"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" />
                  <span>{specification}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-brand-border pt-10">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            Related Products
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {relatedProducts.map((related) => (
              <Link
                key={related.id}
                to={`/products/${related.id}`}
                className="group overflow-hidden rounded-2xl border border-brand-border bg-white transition-shadow hover:shadow-md"
              >
                <img
                  src={related.images?.[0]}
                  alt={related.name}
                  className="aspect-square w-full bg-brand-secondary object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="p-3 sm:p-4">
                  <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-brand-text">
                    {related.name}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-brand-primary">
                    {formatPrice(related.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const [productData, productsData] = await Promise.all([
          getProductById(id),
          getProducts(),
        ]);

        if (isMounted) {
          setProduct(productData);
          setAllProducts(productsData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load product");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="p-16 text-center text-brand-text-muted">
        Loading product...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="p-16 text-center">
        <h1 className="text-2xl font-bold">Product Not Found</h1>

        <p className="mt-2 text-sm text-brand-text-muted">
          {error || "This product could not be found."}
        </p>

        <Link
          to="/"
          className="mt-5 inline-block text-brand-primary hover:underline"
        >
          Back to Shop
        </Link>
      </main>
    );
  }

  return (
    <ProductDetails
      key={product.id}
      product={product}
      allProducts={allProducts}
    />
  );
}
