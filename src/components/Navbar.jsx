import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { IconBag, IconHeart, IconMenu, IconSearch } from "./icons.jsx";
import MobileMenu from "./MobileMenu.jsx";

const LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/repairs", label: "Repairs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Free delivery in Accra on orders over GHS 1,000</span>
          <div className="topbar-right">
            <a href="tel:0592856575" className="hide-sm">
              0592856575
            </a>
            <a
              href="https://www.tiktok.com/@zelvixtech"
              target="_blank"
              rel="noreferrer"
            >
              TikTok
            </a>
            <a
              href="https://www.instagram.com/zelvix_luxe_tech"
              target="_blank"
              rel="noreferrer"
              className="hide-sm"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <Link to="/" className="logo" aria-label="ZELVIX home">
            <span>
              ZELV<span className="gold">IX</span>
            </span>
            <small>Edi&apos;s Luxe Tech</small>
          </Link>

          <nav className="nav" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/shop" className="icon-btn" aria-label="Search products">
              <IconSearch />
            </Link>
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <IconHeart />
              <span className="badge">0</span>
            </Link>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <IconBag />
              <span className="badge">0</span>
            </Link>
            <Link to="/login" className="nav-login">
              Log in
            </Link>
            <button
              className="burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
