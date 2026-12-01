import { Link } from "react-router-dom";
import { CHURCH, NAV_LINKS, SERVICE_TIMES } from "../content";
import Brand from "./Brand";
import Icon from "./Icon";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand" aria-label={`${CHURCH.name} home`}>
              <Brand />
            </Link>
            <p className="footer-blurb">
              A church family in Nagcarlan learning to walk by faith, love our neighbors,
              and make room for grace.
            </p>
            <div className="footer-socials">
              {CHURCH.socials.map((social) => (
                <a
                  key={social.label}
                  className="social-btn"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5>Visit</h5>
            <p className="footer-address">
              {CHURCH.address}
              <br />
              {CHURCH.locality}
            </p>
            <div className="footer-links" style={{ marginTop: 10 }}>
              <a href={CHURCH.directionsUrl} target="_blank" rel="noreferrer">
                Get directions ↗
              </a>
            </div>
            <div className="footer-links" style={{ marginTop: 12 }}>
              <a href={CHURCH.phoneHref}>{CHURCH.phone}</a>
              <a href={`mailto:${CHURCH.email}`}>{CHURCH.email}</a>
            </div>
          </div>

          <div>
            <h5>Gather</h5>
            <div className="footer-links">
              {SERVICE_TIMES.map((service) => (
                <span key={service.label}>
                  {service.label}
                  <br />
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {service.time}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <h5>Explore</h5>
            <nav className="footer-links" aria-label="Footer">
              {NAV_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="footer-note">
          <span>© {year} {CHURCH.name}. All rights reserved.</span>
          <span className="mono" style={{ letterSpacing: "0.05em" }}>
            {CHURCH.tagline}
          </span>
        </div>

        <div className="footer-word" aria-hidden="true">
          Living by Faith
        </div>
      </div>
    </footer>
  );
}
