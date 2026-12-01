import { Link } from "react-router-dom";
import Icon from "./Icon";
import Reveal from "./Reveal";

export function PageTop({ crumb, title, lead, children }) {
  return (
    <header className="page-top">
      <div className="container">
        <div className="breadcrumb bf">
          <Link to="/">Home</Link>
          <span>/</span>
          {crumb}
        </div>
        <h1 className="bf" style={{ "--d": "60ms" }}>
          {title}
        </h1>
        {lead && (
          <p className="page-lead bf" style={{ "--d": "120ms" }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="page-actions bf" style={{ "--d": "180ms" }}>
            {children}
          </div>
        )}
        <div className="page-rule" />
      </div>
    </header>
  );
}

export function SectionHead({ eyebrow, title, text, link, linkLabel, children }) {
  return (
    <Reveal className="section-head">
      <div className="head-copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 style={{ marginTop: eyebrow ? 10 : 0 }}>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {link && (
        <Link className="link-arrow" to={link}>
          {linkLabel || "See all"}
          <Icon name="arrow" size={15} />
        </Link>
      )}
      {children}
    </Reveal>
  );
}
