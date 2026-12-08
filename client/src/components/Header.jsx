import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" to="/">
          <img src="/images/logo.svg" alt="" width="34" height="34" />
          <span>Alvin Mawlue</span>
        </Link>
        <div className="header-actions">
          <nav className={`main-nav${open ? " is-open" : ""}`} id="primary-nav" aria-label="Main">
            <ul>
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><Link to={{ pathname: "/", hash: "#about" }}>About</Link></li>
              <li><NavLink to="/projects">Projects</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </nav>
          <ThemeToggle />
          <button
            className="icon-btn nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true">&#9776;</span> Menu
          </button>
        </div>
      </div>
    </header>
  );
}