const API_URL = "https://dummyjson.com/products";

function formatProduct(product) {
  return {
    id: String(product.id),
    slug: String(product.id),
    name: product.title,
    brand: "dummy-store",
    category: product.category,
    description: product.description,
    price: product.price,
    rating: product.rating,
    reviewsCount: product.reviews?.length ?? 0,
    isNew: false,
    images: product.images ?? [],
    options: ["Standard"],
    specs: [
      `Category: ${product.category}`,
      `Brand: ${product.brand ?? "General"}`,
      `Availability: ${product.availabilityStatus ?? "Unknown"}`,
    ],
  };
}

export async function getProducts() {
  const response = await fetch(`${API_URL}?limit=12`);

  if (!response.ok) {
    throw new Error("Unable to fetch products");
  }

  const data = await response.json();

  return data.products.map(formatProduct);
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Product not found");
  }

  const data = await response.json();

  return formatProduct(data);
}
