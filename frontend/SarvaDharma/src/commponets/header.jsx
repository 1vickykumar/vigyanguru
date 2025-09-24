import { useState } from "react";
import "./header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">SarvaDharma</div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/categories">Categories</a></li>
          <li><a href="/shop">Shop</a></li>
          <li><a href="/guides">Guides</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hamburger Menu */}
      <div
        className={`hamburger ${menuOpen ? "toggle" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
    </header>
  );
}
