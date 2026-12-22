import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Heart, Search, X } from "lucide-react";
import PageHeader from "../components/ui/PageHeader.jsx";
import Select from "../components/ui/Select.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import PropertyCard from "../components/property/PropertyCard.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { properties, propertyCities, propertyTypes } from "../data/properties.js";
import { priceBands, sortOptions } from "../lib/format.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

const ANY = "any";

const cityOptions = [
  { value: ANY, label: "All locations" },
  ...propertyCities.map((city) => ({ value: city, label: city })),
];

const typeOptions = [
  { value: ANY, label: "All types" },
  ...propertyTypes.map((type) => ({ value: type, label: type })),
];

const priceOptions = priceBands.map((band) => ({ value: band.id, label: band.label }));

const bedOptions = [
  { value: ANY, label: "Any" },
  ...[2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+ bedrooms` })),
];

const bathOptions = [
  { value: ANY, label: "Any" },
  ...[2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+ bathrooms` })),
];

const sortChoices = sortOptions.map((option) => ({ value: option.id, label: option.label }));

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const { favorites, isFavorite } = useFavorites();

  const query = params.get("q") ?? "";
  const city = params.get("city") ?? ANY;
  const type = params.get("type") ?? ANY;
  const price = params.get("price") ?? ANY;
  const beds = params.get("beds") ?? ANY;
  const baths = params.get("baths") ?? ANY;
  const sort = params.get("sort") ?? "featured";
  const savedOnly = params.get("saved") === "1";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    // "any" is the empty choice for the dropdowns; the search box may contain it.
    const isEmpty = !value || (key !== "q" && value === ANY);
    if (isEmpty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const activeCount = ["q", "city", "type", "price", "beds", "baths", "saved"].filter((key) =>
    params.get(key),
  ).length;

  const results = useMemo(() => {
    const band = priceBands.find((entry) => entry.id === price) ?? priceBands[0];
    const needle = query.trim().toLowerCase();

    const filtered = properties.filter((property) => {
      const haystack = `${property.name} ${property.city} ${property.state} ${property.type}`.toLowerCase();
      if (needle && !haystack.includes(needle)) return false;
      if (city !== ANY && property.city !== city) return false;
      if (type !== ANY && property.type !== type) return false;
      if (property.price < band.min || property.price >= band.max) return false;
      if (beds !== ANY && property.beds < Number(beds)) return false;
      if (baths !== ANY && property.baths < Number(baths)) return false;
      if (savedOnly && !favorites.includes(property.slug)) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "beds-desc":
        return [...filtered].sort((a, b) => b.beds - a.beds);
      case "size-desc":
        return [...filtered].sort((a, b) => b.sqft - a.sqft);
      default:
        return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [query, city, type, price, beds, baths, sort, savedOnly, favorites]);

  const resetAll = () => setParams(new URLSearchParams(), { replace: true });

  return (
    <>
      <PageHeader
        label="Properties"
        title="The Collection"
        description="Eight homes chosen for their architecture, setting and long-term value. Filter the collection, or tell an advisor what you are looking for."
      />

      <div className="shell -mt-12 md:-mt-14">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_30px_70px_-45px_rgba(10,17,40,0.45)] md:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <label
                htmlFor="property-search"
                className="mb-2 block font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted"
              >
                Search
              </label>
              <div className="relative">
                <Search
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="property-search"
                  type="search"
                  value={query}
                  onChange={(event) => setParam("q", event.target.value)}
                  placeholder="Villa, city or keyword"
                  className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-sm text-navy transition-colors placeholder:text-muted/60 hover:border-navy/30 focus:border-champagne focus:outline-none"
                />
              </div>
            </div>

            <Select
              id="filter-city"
              label="Location"
              value={city}
              onChange={(value) => setParam("city", value)}
              options={cityOptions}
            />
            <Select
              id="filter-type"
              label="Property type"
              value={type}
              onChange={(value) => setParam("type", value)}
              options={typeOptions}
            />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Select
              id="filter-price"
              label="Price range"
              value={price}
              onChange={(value) => setParam("price", value)}
              options={priceOptions}
            />
            <Select
              id="filter-beds"
              label="Bedrooms"
              value={beds}
              onChange={(value) => setParam("beds", value)}
              options={bedOptions}
            />
            <Select
              id="filter-baths"
              label="Bathrooms"
              value={baths}
              onChange={(value) => setParam("baths", value)}
              options={bathOptions}
            />
            <Select
              id="filter-sort"
              label="Sort by"
              value={sort}
              onChange={(value) => setParam("sort", value)}
              options={sortChoices}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setParam("saved", savedOnly ? "" : "1")}
                aria-pressed={savedOnly}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[0.8125rem] transition-colors ${
                  savedOnly
                    ? "border-champagne bg-champagne/10 text-navy"
                    : "border-line text-muted hover:border-navy/30 hover:text-navy"
                }`}
              >
                <Heart
                  size={14}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={savedOnly ? "fill-champagne text-champagne" : ""}
                />
                Saved
                {favorites.length > 0 ? (
                  <span className="text-[0.6875rem] text-muted">({favorites.length})</span>
                ) : null}
              </button>

              {activeCount > 0 ? (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] text-muted transition-colors hover:text-navy"
                >
                  <X size={14} strokeWidth={1.8} aria-hidden="true" />
                  Clear filters
                </button>
              ) : null}
            </div>

            <p aria-live="polite" className="text-[0.75rem] uppercase tracking-[0.16em] text-muted">
              {results.length} of {properties.length} properties
            </p>
          </div>
        </div>
      </div>

      <section className="shell py-12 md:py-16">
        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((property, index) => (
              <Reveal key={property.slug} delay={Math.min(index, 4) * 60}>
                <PropertyCard property={property} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-2xl border border-line bg-ivory px-6 py-14 text-center">
            <h2 className="display-3 text-navy">
              {savedOnly && favorites.length === 0
                ? "No saved properties yet"
                : "No properties match those filters"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {savedOnly && favorites.length === 0
                ? "Tap the heart on any property to keep it here for later."
                : "Try widening the price range or choosing a different location."}
            </p>
            <Button variant="navy" className="mt-6" onClick={resetAll}>
              Reset filters
            </Button>
          </div>
        )}
      </section>

      <CTASection
        title="Not seeing the right home?"
        description="Around a third of our sales never reach the public market. Tell us what you are looking for."
      />
    </>
  );
}
