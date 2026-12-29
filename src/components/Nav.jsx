import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CHURCH, NAV_LINKS } from "../content";
import Icon from "./Icon";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0d0c0b" : "#f2f1ee");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("lbf-theme", next);
      } catch {
        // Ignore storage failures (private mode, etc.)
      }
      return next;
    });
  };

  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  const themeIcon = theme === "dark" ? "sun" : "moon";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("locked", open);
    return () => document.body.classList.remove("locked");
  }, [open]);

  return (
    <>
      <header className={`nav-shell ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-bar">
          <Link
            to="/"
            className="nav-brand"
            aria-label={`${CHURCH.name} home`}
          >
            <span className="nav-logo">
              <img src="/profile.jpg" alt="" />
            </span>
            <span className="nav-brand-copy">
              <span className="nav-brand-name">Living by Faith</span>
              <span className="nav-brand-sub">Community Church &middot; Nagcarlan</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="nav-icon-btn"
              href={CHURCH.phoneHref}
              aria-label={`Call ${CHURCH.phone}`}
              title={CHURCH.phone}
            >
              <Icon name="phone" size={18} />
            </a>
            <a
              className="nav-icon-btn"
              href={CHURCH.directionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions"
              title="Get directions"
            >
              <Icon name="pin" size={18} />
            </a>
            <Link className="nav-cta" to="/contact">
              Plan a visit
              <Icon name="arrowUpRight" size={14} />
            </Link>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="mm-top">
            <Link to="/" className="mm-brand" onClick={() => setOpen(false)}>
              <span className="nav-logo">
                <img src="/profile.jpg" alt="" />
              </span>
              <span className="nav-brand-name">Living by Faith</span>
            </Link>
            <button
              className="mm-close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav className="mm-links" aria-label="Mobile primary">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `big ${isActive ? "active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mm-actions">
            <Link className="nav-cta mm-cta" to="/contact">
              Plan a visit
              <Icon name="arrowUpRight" size={14} />
            </Link>
            <a className="nav-icon-btn" href={CHURCH.phoneHref} aria-label={`Call ${CHURCH.phone}`}>
              <Icon name="phone" size={18} />
            </a>
            <a
              className="nav-icon-btn"
              href={CHURCH.directionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions"
            >
              <Icon name="pin" size={18} />
            </a>
          </div>

          <div className="mm-foot">
            <span>
              <b>{CHURCH.service}</b> &middot; {CHURCH.locality}
            </span>
            <span>{CHURCH.address}</span>
            <span>{CHURCH.phone}</span>
          </div>
        </div>
      )}

      <button
        type="button"
        className="theme-fab"
        onClick={toggleTheme}
        aria-label={themeLabel}
        title={themeLabel}
        aria-pressed={theme === "dark"}
      >
        <Icon name={themeIcon} size={18} />
        <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
      </button>
    </>
  );
}
