import ProductCard from "../components/ProductCard.jsx";
import ProductCardSkeleton from "../components/ProductCardSkeleton.jsx";
import { PRODUCTS } from "../data/products.js";

export default function Home() {
  return (
    <div className="wrap sec">
      <span className="eyebrow">Preview</span>
      <h1>Product card test</h1>
      <p style={{ marginBottom: 24 }}>
        Layer 1.2 — cards below use real product data. Will be replaced in 1.7.
      </p>

      <div className="grid" style={{ marginBottom: 48 }}>
        {PRODUCTS.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="grid">
        {[0, 1, 2, 3].map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
