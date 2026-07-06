import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const LINKS: Array<{ to: string; label: string }> = [
  { to: "/", label: "Home" },
  { to: "/about-author", label: "About the Author" },
  { to: "/about-book", label: "About the Book" },
  { to: "/characters", label: "Meet the Characters" },
  { to: "/read-sample", label: "Read a Sample" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <nav className={"nav" + (scrolled ? " scrolled" : "")}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Verona Evans home">
            <img src={logo} alt="Verona Evans logo" />
          </Link>
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={"nav-link" + (location.pathname === l.to ? " active" : "")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            className="nav-hamburger"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <span />
          </button>
        </div>
      </nav>
      <div className={"nav-mobile" + (open ? " open" : "")}>
        <button className="nav-mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          ×
        </button>
        {LINKS.map((l, i) => (
          <Link
            key={l.to}
            to={l.to}
            className="nav-mobile-link"
            style={{ animationDelay: `${100 + i * 80}ms` }}
          >
            <span className="leaf">🍃</span> {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}