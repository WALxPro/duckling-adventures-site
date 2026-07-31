import { Link } from "@tanstack/react-router";
import logo from "../assets/logo.png";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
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

         <div className="social-row">
                          <a href="https://www.facebook.com/profile.php?id=61592760565895" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaFacebookF /></a>
                          <a href="https://www.instagram.com/veronaevanslibrary/" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaInstagram /></a>
                          <a href="https://x.com/veronaslibrary" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Twitter"><FaXTwitter /></a>
                        </div>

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