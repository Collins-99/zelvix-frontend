import { useState } from "react";
import { Link } from "react-router-dom";
import { IconHeart } from "./icons.jsx";
import { money } from "../utils/format.js";

export default function ProductCard({ product }) {
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const onHeart = (e) => {
    e.preventDefault();
    setSaved((v) => !v);
  };

  const onAdd = (e) => {
    e.preventDefault();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="pc-media"
        aria-label={product.name}
      >
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          decoding="async"
        />
        {product.tag && (
          <span
            className={`pill pc-tag${product.tag === "Bestseller" ? " gold" : ""}`}
          >
            {product.tag}
          </span>
        )}
      </Link>

      <button
        className={`pc-heart${saved ? " on" : ""}`}
        onClick={onHeart}
        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
        aria-pressed={saved}
      >
        <IconHeart filled={saved} size={18} />
      </button>

      <div className="pc-body">
        <span className="pc-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="pc-name">
          {product.name}
        </Link>
        <div className="pc-foot">
          <span className="pc-price">{money(product.price)}</span>
          <button className="btn pc-add" onClick={onAdd}>
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
