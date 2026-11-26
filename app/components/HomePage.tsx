
import Link from "next/link";
import { Suspense } from "react";
import FeaturedProducts from "./FeaturedProducts";

const categories = [
  { icon: "🎧", name: "Electronics", id: "electronics", description: "Phones, laptops and more", color: "home-purple" },
  { icon: "✨", name: "Beauty", id: "beauty", description: "Your daily essentials", color: "home-pink" },
  { icon: "👕", name: "Clothing", id: "clothing", description: "Find your own style", color: "home-blue" },
  { icon: "🍳", name: "Kitchen", id: "kitchen", description: "Make cooking a joy", color: "home-peach" },
];

export default function HomePage() {
  return (
    <main className="shop-home">
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-eyebrow">
            ✦ WELCOME TO SHOPNEST
          </span>

          <h1>
            Your next
            <br />
            favorite <span>find.</span>
          </h1>

          <p>
            Discover everyday essentials, explore fresh styles,
            and find little things that make life better.
          </p>

          <div className="shop-hero-actions">
            <Link href="/products" className="shop-primary-btn">
              Explore products <span>↗</span>
            </Link>
            <a href="#featured" className="shop-secondary-btn">
              See featured items
            </a>
          </div>

          <div className="shop-hero-trust">
            <span>✓</span> Thoughtful picks for everyday living
          </div>
        </div>

        <div className="shop-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
            alt="Stylish shopping boutique"
          />

          <div className="shop-floating-card shop-floating-one">
            <span className="shop-floating-icon">✦</span>
            <div>
              <strong>Fresh finds</strong>
              <small>Picked for you</small>
            </div>
          </div>

          <div className="shop-floating-card shop-floating-two">
            <span className="shop-floating-icon">♡</span>
            <div>
              <strong>Love your picks</strong>
              <small>Discover your style</small>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-benefits">
        <div><span>✦</span><p><strong>Curated finds</strong><small>Everyday favorites</small></p></div>
        <div><span>♡</span><p><strong>Fresh styles</strong><small>Something for everyone</small></p></div>
        <div><span>✓</span><p><strong>Easy discovery</strong><small>Browse with ease</small></p></div>
        <div><span>↗</span><p><strong>Great inspiration</strong><small>Find your next favorite</small></p></div>
      </section>

      <section className="shop-section" id="categories">
        <div className="shop-section-heading">
          <div>
            <span className="shop-section-label">EXPLORE THE COLLECTION</span>
            <h2>Shop by category<span>.</span></h2>
            <p>Discover something for every part of your life.</p>
          </div>
          <Link href="/products" className="shop-view-link">
            View all ↗
          </Link>
        </div>

        <div className="shop-category-grid">
          {categories.map((category) => (
            <Link
              href={`/products?category=${category.id}`}
              className={`shop-category-card ${category.color}`}
              key={category.name}
            >
              <span className="shop-category-icon">{category.icon}</span>
              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
              <span className="shop-category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shop-section" id="featured">
        <div className="shop-section-heading">
          <div>
            <span className="shop-section-label">HANDPICKED FOR YOU</span>
            <h2>Featured finds<span>.</span></h2>
            <p>Popular picks to brighten up your everyday.</p>
          </div>
          <Link href="/products" className="shop-view-link">
            All products ↗
          </Link>
        </div>

        {/* Data is fetched on the server; the rest of the page shows right away */}
        <Suspense fallback={<p>Loading featured products…</p>}>
          <FeaturedProducts />
        </Suspense>
      </section>

      <section className="shop-promo">
        <div>
          <span>YOUR NEXT GREAT FIND AWAITS</span>
          <h2>Little things.<br />Big happy moments.</h2>
          <p>Explore everyday essentials and discover something you love.</p>
          <Link href="/products" className="shop-promo-btn">
            Explore ShopNest ↗
          </Link>
        </div>
        <div className="shop-promo-art" aria-hidden="true">
          <span>✦</span><span>✧</span><span>✳</span>
          <div className="shop-promo-orbit" />
        </div>
      </section>

      <section className="shop-section shop-last-section">
        <div className="shop-section-heading">
          <div>
            <span className="shop-section-label">MORE TO DISCOVER</span>
            <h2>Trending now<span>.</span></h2>
            <p>More inspiration for your next shopping trip.</p>
          </div>
          <Link href="/products" className="shop-view-link">
            Discover more ↗
          </Link>
        </div>

        <div className="shop-mini-grid">
          <div><span>⌚</span><p><strong>Everyday accessories</strong><small>Finishing touches that matter</small></p></div>
          <div><span>🎒</span><p><strong>Daily essentials</strong><small>Practical picks for your routine</small></p></div>
          <div><span>🪴</span><p><strong>Home favorites</strong><small>Make your space your own</small></p></div>
        </div>
      </section>
    </main>
  );
}
