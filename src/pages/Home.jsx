import Hero from "../components/Hero.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS } from "../data/products.js";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="wrap sec">
        <span className="eyebrow">Preview</span>
        <h2>Product card test</h2>
        <p style={{ marginBottom: 24 }}>
          Card preview remains until 1.7 — then replaced by real sections.
        </p>
        <div className="grid">
          {PRODUCTS.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
