import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { IconClose } from "./icons.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/repairs", label: "Repairs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      className={`mobile-menu${open ? " open" : ""}`}
      onClick={onClose}
      aria-hidden={!open}
    >
      <aside className="mobile-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close menu">
          <IconClose />
        </button>
        <nav>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={onClose}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="meta">
          <span>Madina, Accra</span>
          <a href="tel:0592856575">0592856575</a>
          <a href="https://wa.me/233592856575" target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </aside>
    </div>
  );
}
