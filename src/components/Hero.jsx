import { Link } from "react-router-dom";

const FLOATERS = [
  {
    key: "a",
    cls: "fs-a fs-circle",
    img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "b",
    cls: "fs-b fs-rounded",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "c",
    cls: "fs-c fs-pill",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=240&q=70",
  },
  {
    key: "d",
    cls: "fs-d fs-circle",
    img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "e",
    cls: "fs-e fs-rounded",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "f",
    cls: "fs-f fs-circle",
    img: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "g",
    cls: "fs-g fs-pill",
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&h=240&q=70",
  },
  {
    key: "h",
    cls: "fs-h fs-rounded",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "i",
    cls: "fs-i fs-circle",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&h=300&q=70",
  },
  {
    key: "j",
    cls: "fs-j fs-rounded",
    img: "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=300&h=300&q=70",
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-floaters" aria-hidden="true">
        {FLOATERS.map((f) => (
          <div key={f.key} className={`float-shape ${f.cls}`}>
            <img src={f.img} alt="" loading="lazy" decoding="async" />
          </div>
        ))}
      </div>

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
