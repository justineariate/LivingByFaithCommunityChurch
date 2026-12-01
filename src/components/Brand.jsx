import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

const brandHref = "https://www.facebook.com/LivingbyFaithNagcarlan";

export default function Brand({ size = "md", as: Tag = "span" }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <span className="brand-text-placeholder" aria-hidden="true" />

  return (
    <Tag className={`brand ${size === "sm" ? "brand-sm" : ""}`} aria-label="Living by Faith Community Church">
      <span className="brand-mark" aria-hidden="true">
        <img src="/profile.jpg" alt="" className="brand-logo" />
      </span>
      <span className="brand-text">
        <span className="brand-name">Living by Faith</span>
        <span className="brand-sub">Community Church · Nagcarlan</span>
      </span>
    </Tag>
  );
}
