import { Link } from "react-router-dom";
import { ArrowUpRight, Heart } from "lucide-react";
import { formatPrice, formatNumber } from "../../lib/format.js";
import { useFavorites } from "../../context/FavoritesContext.jsx";

export default function PropertyCard({ property, priority = false, className = "" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.slug);
  const href = `/properties/${property.slug}`;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[14px] bg-ivory transition-shadow duration-500 hover:shadow-[0_26px_50px_-30px_rgba(10,17,40,0.45)] ${className}`}
    >
      <div className="media-zoom relative overflow-hidden">
        <img
          src={property.images[0]}
          alt={`${property.name} in ${property.city}, ${property.state}`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy/70 px-3 py-1 font-display text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {property.type}
        </span>
      </div>

      <button
        type="button"
        onClick={() => toggleFavorite(property.slug)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${property.name} from saved` : `Save ${property.name}`}
        className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-navy backdrop-blur transition-all duration-300 hover:bg-white"
      >
        <Heart
          size={15}
          strokeWidth={1.7}
          aria-hidden="true"
          className={saved ? "fill-champagne text-champagne" : ""}
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.0625rem] font-semibold leading-snug text-navy">
          <Link
            to={href}
            className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-navy-700"
          >
            {property.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[0.8125rem] text-muted">
          {property.city}, {property.state}, {property.country}
        </p>
        <p className="mt-3 text-[0.75rem] tracking-wide text-muted/90">
          {property.beds} bd · {property.baths} ba · {formatNumber(property.sqft)} sq ft
        </p>

        <div className="mt-auto flex items-end justify-between pt-5">
          <p className="font-display text-[0.9375rem] font-semibold text-navy transition-colors duration-300 group-hover:text-champagne">
            {formatPrice(property.price)}
          </p>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/60 text-champagne transition-all duration-300 group-hover:bg-champagne group-hover:text-navy"
          >
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </span>
        </div>
      </div>
    </article>
  );
}
