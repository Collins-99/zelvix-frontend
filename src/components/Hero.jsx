import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy stagger">
          <span className="hero-eyebrow">Madina · Accra</span>
          <h1>
            Luxe tech, <span className="accent">honest prices.</span>
          </h1>
          <p className="hero-sub">
            Premium smartphones, accessories and everyday gadgets — chosen for
            reliability, priced for everyday budgets.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/shop">
              Shop now
            </Link>
            <Link className="btn ghost-light" to="/shop?cat=Smartphones">
              Explore phones
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <strong>Genuine</strong> products
            </span>
            <span>
              <i className="dot" />
              <strong>MoMo</strong> accepted
            </span>
            <span>
              <strong>WhatsApp</strong> support
            </span>
          </div>
        </div>

        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&h=1100&q=70"
            alt="Modern smartphone on a dark surface"
            loading="eager"
            decoding="async"
          />
          <div className="hero-float">
            <strong>From GHS 1,250</strong>
            <span>Smartphones</span>
          </div>
        </div>
      </div>
    </section>
  );
}
