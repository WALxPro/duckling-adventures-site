import { Link } from "@tanstack/react-router";
import logo from "../assets/logo.png";

export function Footer() {
  return (
    <footer className="footer">

      <div className="footer-inner">

        {/* Logo Section */}
        <div className="footer-brand">
          <Link to="/">
            <img 
              src={logo} 
              alt="Verona Evans"
              className="footer-logo"
            />
          </Link>

          <p>
            Discover the magical adventures of Darby Duck,
            Carl the Cat, and Melvin the Monkey.
          </p>
        </div>


        {/* Navigation */}
        <div className="footer-links">

          <h4>Explore</h4>

          <Link to="/">Home</Link>
          <Link to="/about-author">About the Author</Link>
          <Link to="/about-book">About the Book</Link>
          <Link to="/characters">Meet Characters</Link>

        </div>


        <div className="footer-links">

          <h4>More</h4>

          <Link to="/read-sample">
            Read a Sample
          </Link>

          <Link to="/faq">
            FAQ
          </Link>

          <Link to="/contact">
            Contact
          </Link>

        </div>


        {/* Social */}
        <div className="footer-social">

          <h4>Follow Verona</h4>

          <a
            href="https://www.facebook.com/verona.evans.35"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            f
          </a>

        </div>


      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Verona Evans. 
          <br />
          The Secret of Larkin Lake —
          Adventures of Darby Duck and Friends.
          All rights reserved.
        </p>

        <div className="footer-credit">
          Website designed and developed by Chicagowrite
        </div>

      </div>


    </footer>
  );
}