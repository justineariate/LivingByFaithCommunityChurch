import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CHURCH, NAV_LINKS } from "../content";
import Brand from "./Brand";
import Icon from "./Icon";

export default function Nav({ promoVisible }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
      <div
        className={`nav-shell ${scrolled ? "scrolled" : ""}`}
        style={{ top: promoVisible && !scrolled ? 56 : 12 }}
      >
        <div className="nav-pill left">
          <Link to="/" className="nav-brand" aria-label={`${CHURCH.name} home`}>
            <Brand />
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
        </div>

        <div className="nav-pill nav-right">
          <a className="nav-phone" href={CHURCH.phoneHref}>
            {CHURCH.phone}
          </a>
          <Link className="key sm" to="/contact">
            Plan a visit
            <Icon name="arrowUpRight" size={14} />
          </Link>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="mm-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <Icon name="close" size={20} />
          </button>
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
          <div className="mm-foot">
            <span>
              <b>{CHURCH.service}</b> · {CHURCH.locality}
            </span>
            <span>{CHURCH.address}</span>
            <span>{CHURCH.phone}</span>
          </div>
        </div>
      )}
    </>
  );
}
