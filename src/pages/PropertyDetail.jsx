import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  Heart,
  MapPin,
  Maximize,
  Phone,
  Share2,
  Trees,
} from "lucide-react";
import Gallery from "../components/property/Gallery.jsx";
import PropertyCard from "../components/property/PropertyCard.jsx";
import InquiryDialog from "../components/contact/InquiryDialog.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import NotFound from "./NotFound.jsx";
import {
  getAgent,
  getProperty,
  similarProperties,
} from "../data/properties.js";
import { formatNumber, formatPrice } from "../lib/format.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = getProperty(slug);
  const [dialog, setDialog] = useState(null);
  const [shareNote, setShareNote] = useState("");
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!property) return <NotFound />;

  const agent = getAgent(property.agentId);
  const similar = similarProperties(property);
  const saved = isFavorite(property.slug);

  const specs = [
    { label: "Bedrooms", value: property.beds, Icon: BedDouble },
    { label: "Bathrooms", value: property.baths, Icon: Bath },
    { label: "Interior", value: `${formatNumber(property.sqft)} sq ft`, Icon: Maximize },
    { label: "Type", value: property.type, Icon: Building2 },
    { label: "Plot", value: property.lot, Icon: Trees },
    { label: "Built", value: property.year, Icon: CalendarDays },
  ];

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: property.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareNote("Link copied");
      window.setTimeout(() => setShareNote(""), 2500);
    } catch {
      setShareNote("Copy the address bar to share");
      window.setTimeout(() => setShareNote(""), 3000);
    }
  };

  return (
    <>
      <div className="bg-white pb-20 md:pb-0">
        <div className="shell pt-28 md:pt-32">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-navy"
          >
            <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
            All properties
          </Link>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <h1 className="display-2 max-w-2xl text-navy">{property.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                {property.city}, {property.state}, {property.country}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-display text-2xl font-semibold text-navy md:text-[1.9rem]">
                {formatPrice(property.price)}
              </p>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share this property"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-navy/30 hover:text-navy"
              >
                <Share2 size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
          <p aria-live="polite" className="mt-2 h-4 text-xs text-champagne">
            {shareNote}
          </p>
        </div>

        <div className="shell mt-4">
          <Gallery images={property.images} title={property.name} />
        </div>

        <div className="shell mt-12 grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl border border-line px-5 py-6 sm:grid-cols-3">
              {specs.map(({ label, value, Icon }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon
                    size={17}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-champagne"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                      {label}
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-navy">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-12">
              <h2 className="display-3 text-navy">About this home</h2>
              <p className="mt-4 text-[0.9375rem] leading-[1.8] text-muted">
                {property.description}
              </p>
            </div>

            <div className="mt-12">
              <h2 className="display-3 text-navy">Key features</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check
                      size={15}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-champagne"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <h2 className="display-3 text-navy">Amenities</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-line px-3.5 py-1.5 text-[0.75rem] text-muted"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 rounded-2xl bg-ivory p-6">
              <h2 className="font-display text-[1.0625rem] font-semibold text-navy">
                The location
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {property.city}, {property.state} — {property.summary}
              </p>
              <p className="mt-3 flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.14em] text-muted">
                <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
                Exact address shared on request
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_70px_-50px_rgba(10,17,40,0.5)]">
              <p className="label">Listing advisor</p>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={agent.image}
                  alt={`Portrait of ${agent.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-[0.9375rem] font-semibold text-navy">
                    {agent.name}
                  </p>
                  <p className="mt-0.5 text-[0.75rem] text-muted">{agent.role}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button
                  variant="navy"
                  className="w-full"
                  onClick={() => setDialog("contact")}
                >
                  Contact agent
                </Button>
                <Button
                  variant="outlineNavy"
                  className="w-full"
                  onClick={() => setDialog("viewing")}
                >
                  Schedule a viewing
                </Button>
                <a
                  href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                  className="flex h-11 items-center justify-center gap-2 rounded-full text-sm text-navy transition-colors hover:text-champagne"
                >
                  <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                  {agent.phone}
                </a>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(property.slug)}
                aria-pressed={saved}
                className="mt-2 flex w-full items-center justify-center gap-2 border-t border-line pt-4 text-[0.8125rem] text-muted transition-colors hover:text-navy"
              >
                <Heart
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={saved ? "fill-champagne text-champagne" : ""}
                />
                {saved ? "Saved to your shortlist" : "Save to shortlist"}
              </button>
            </div>

            <p className="mt-4 px-2 text-center text-[0.6875rem] leading-relaxed text-muted">
              Private viewings are arranged by appointment. Reference{" "}
              <span className="text-navy">HP-{property.slug.slice(0, 6).toUpperCase()}</span>.
            </p>
          </aside>
        </div>

        <section className="shell mt-20 border-t border-line pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">You may also like</p>
              <h2 className="display-2 mt-3 text-navy">Similar properties</h2>
            </div>
            <Link
              to="/properties"
              className="font-display text-[0.8125rem] font-medium text-navy underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-champagne"
            >
              View the collection
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.slug} property={item} />
            ))}
          </div>
        </section>

        <div className="shell">
          <Reveal className="mt-16 rounded-2xl bg-mist p-7 text-center md:p-10">
            <h2 className="display-3 text-navy">Prefer to see it in person?</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Our advisors arrange private viewings seven days a week, including evenings.
            </p>
            <Button
              variant="navy"
              size="lg"
              className="mt-6"
              onClick={() => setDialog("viewing")}
            >
              Schedule a viewing
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-base font-semibold text-navy">
              {formatPrice(property.price)}
            </p>
            <p className="text-[0.6875rem] text-muted">
              {property.beds} bd · {property.baths} ba · {formatNumber(property.sqft)} sq ft
            </p>
          </div>
          <Button variant="navy" size="sm" onClick={() => setDialog("contact")}>
            Contact agent
          </Button>
        </div>
      </div>

      <InquiryDialog
        open={dialog !== null}
        mode={dialog ?? "contact"}
        property={property}
        onClose={() => setDialog(null)}
      />
    </>
  );
}
