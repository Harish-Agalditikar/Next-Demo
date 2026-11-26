import Link from "next/link";
import ProductList from "../components/ProductList";
import SearchBox from "../components/SearchBox";
import { getProducts } from "../lib/products";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category: categoryParam } = await searchParams;
  const query = q?.trim().slice(0, 50) ?? "";
  const category = categoryParam?.trim().slice(0, 50) ?? "";

  const firstPage = await getProducts({ query, category });

  return (
    <section className="content-card">
      <h1>{category ? category.replace(/-/g, " ") : "Our Products"}</h1>
      <p>
        {category ? `${firstPage.total} products in this category. ` : `Explore ${firstPage.total} products at ShopNest. `}
        {category && <Link href="/products">View all products</Link>}
      </p>

      <SearchBox initialQuery={query} />

      <ProductList key={`${query}|${category}`} query={query} category={category} firstPage={firstPage} />
    </section>
  );
}
