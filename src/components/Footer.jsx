import { Link } from "react-router-dom";
import { IconInstagram, IconTikTok, IconWhatsApp } from "./icons.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <div className="brand">
            ZELV<span className="gold">IX</span>
          </div>
          <p className="tagline">
            Phones, gadgets and accessories ~"quality products at affordable
            prices, from Madina, Accra."
          </p>
          <div className="socials">
            <a
              href="https://www.tiktok.com/@zelvixtech"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <IconTikTok />
            </a>
            <a
              href="https://www.instagram.com/zelvix_luxe_tech"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <IconInstagram />
            </a>
            <a
              href="https://wa.me/233592856575"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <IconWhatsApp />
            </a>
          </div>
        </div>

        <div>
          <h4>Shop</h4>
          <Link to="/shop">All products</Link>
          <Link to="/shop?cat=Smartphones">Smartphones</Link>
          <Link to="/shop?cat=Accessories">Accessories</Link>
          <Link to="/shop?cat=Smart Watches">Smart Watches</Link>
        </div>

        <div>
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/repairs">Phone repairs</Link>
          <Link to="/contact">Contact us</Link>
        </div>

        <div>
          <h4>Reach us</h4>
          <a href="tel:0592856575">0592856575</a>
          <a href="https://wa.me/233592856575" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <span>Nii Klu Osae Avenue,</span>
          <span>Adjiringanor, Madina</span>
        </div>

        <div className="copy">
          <span>
            © {new Date().getFullYear()} ZELVIX — Edi&apos;s Luxe Tech
          </span>
          <span>Built in Madina, Accra</span>
        </div>
      </div>
    </footer>
  );
}
