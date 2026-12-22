import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/**
 * The circular arrow used on cards and image overlays.
 */
export default function ArrowCircle({
  to,
  href,
  label,
  size = "md",
  tone = "gold",
  className = "",
  ...rest
}) {
  const dimensions = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const tones = {
    gold: "border-champagne/70 text-champagne hover:bg-champagne hover:text-navy",
    navy: "border-navy/15 text-navy hover:bg-navy hover:text-white",
    light: "border-white/40 text-white hover:bg-white hover:text-navy",
    solidNavy: "border-navy bg-navy text-white hover:bg-champagne hover:border-champagne hover:text-navy",
  };

  const classes = `inline-flex ${dimensions} shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${tones[tone]} ${className}`;
  const icon = <ArrowUpRight size={size === "lg" ? 20 : 17} strokeWidth={1.6} aria-hidden="true" />;

  if (to) {
    return (
      <Link to={to} aria-label={label} className={classes} {...rest}>
        {icon}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} aria-label={label} className={classes} {...rest}>
        {icon}
      </a>
    );
  }

  return (
    <button type="button" aria-label={label} className={classes} {...rest}>
      {icon}
    </button>
  );
}
