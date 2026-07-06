import { Link } from "@tanstack/react-router";
import logo from "../assets/logo.png";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <img src={logo} alt="Verona Evans" style={{ height: 56 }} />
        </Link>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about-author">About the Author</Link>
          <Link to="/about-book">About the Book</Link>
          <Link to="/characters">Characters</Link>
          <Link to="/read-sample">Read a Sample</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div style={{ textAlign: "center" }}>
          <a
            href="https://www.facebook.com/verona.evans.35"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="Facebook"
          >
            f
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Verona Evans. The Secret of Larkin Lake. Adventures of Darby Duck and Friends. All rights reserved.
        <div className="footer-credit">Website designed and developed by Chicagowrite</div>
      </div>
    </footer>
  );
}