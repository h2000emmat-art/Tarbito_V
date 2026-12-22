import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-medium leading-none transition-all duration-300 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  gold: "bg-champagne-soft text-navy hover:bg-champagne hover:shadow-[0_14px_34px_-16px_rgba(197,160,89,0.85)]",
  navy: "bg-navy text-white hover:bg-navy-700 hover:shadow-[0_16px_34px_-18px_rgba(10,17,40,0.9)]",
  outlineLight:
    "border border-white/35 text-white hover:border-champagne hover:text-champagne",
  outlineNavy:
    "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  outlineGold:
    "border border-champagne/60 text-champagne hover:bg-champagne hover:text-navy",
};

const sizes = {
  sm: "h-10 px-5 text-[0.8125rem]",
  md: "h-12 px-6 text-[0.875rem]",
  lg: "h-[3.35rem] px-7 text-[0.9375rem]",
};

export default function Button({
  to,
  href,
  children,
  variant = "gold",
  size = "md",
  className = "",
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
