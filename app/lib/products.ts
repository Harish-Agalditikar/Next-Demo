import { cacheLife } from "next/cache";

export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  rating: number;
};

export type ProductDetail = Product & {
  brand?: string;
  description: string;
  stock: number;
  discountPercentage: number;
  availabilityStatus: string;
  shippingInformation: string;
  warrantyInformation: string;
  returnPolicy: string;
  images: string[];
  reviews: { rating: number; comment: string; date: string; reviewerName: string }[];
};

export const PAGE_SIZE = 12;

export const categoryGroups: Record<string, string[]> = {
  electronics: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  beauty: ["beauty", "skin-care", "fragrances"],
  clothing: ["mens-shirts", "womens-dresses", "tops", "mens-shoes", "womens-shoes"],
  kitchen: ["kitchen-accessories"],
};

export async function getProducts({ query = "", category = "", page = 1, limit = PAGE_SIZE } = {}) {
  const skip = (page - 1) * limit;

  const categoryNames = categoryGroups[category];
  if (categoryNames) {
    // get all products of these categories, then take the page we need
    const results = await Promise.all(categoryNames.map((name) => fetchProducts(`/category/${name}?limit=0`)));
    const all = results.flatMap((result) => result.products);
    return { products: all.slice(skip, skip + limit), total: all.length };
  }

  const paging = `limit=${limit}&skip=${skip}`;
  if (query) return fetchProducts(`/search?q=${encodeURIComponent(query)}&${paging}`);
  return fetchProducts(`?${paging}`);
}

// cached for 1 hour, so the api is not called every time
async function fetchProducts(path: string) {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`https://dummyjson.com/products${path}`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  return { products: data.products as Product[], total: data.total as number };
}

export async function getProduct(id: number): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`https://dummyjson.com/products/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Failed to fetch product");

  return response.json();
}
