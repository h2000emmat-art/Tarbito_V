import { Link } from "react-router-dom";
import { ArrowRight, Building2, Compass, Gem, KeyRound } from "lucide-react";
import Button from "../ui/Button.jsx";

const highlights = [
  { label: "Luxury Home Sales", Icon: Gem, offset: 0 },
  { label: "Investment Advisory", Icon: Building2, offset: 44 },
  { label: "Prime Locations", Icon: Compass, offset: 12 },
  { label: "Private Client Service", Icon: KeyRound, offset: 56 },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="A modern glass villa at blue hour, its infinity pool reflecting the evening sky"
          width="2000"
          height="1333"
          fetchPriority="high"
          decoding="async"
          className="hero-zoom h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-navy/35" />
      </div>

      <div className="shell relative flex min-h-[640px] flex-col justify-center pb-24 pt-32 md:min-h-[86vh] md:pb-28 md:pt-36">
        <div className="max-w-2xl">
          <p className="hero-rise label" style={{ animationDelay: "80ms" }}>
            Luxury real estate · Est. 2004
          </p>
          <h1
            className="display-1 hero-rise mt-5 text-white"
            style={{ animationDelay: "160ms" }}
          >
            Discover Exceptional
            <br className="hidden sm:block" /> Homes &amp; Investments
          </h1>
          <p
            className="hero-rise mt-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg"
            style={{ animationDelay: "270ms" }}
          >
            Premium properties in prime locations. Find your dream home or the perfect
            investment with confidence.
          </p>
          <div
            className="hero-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "380ms" }}
          >
            <Button to="/properties" variant="gold" size="lg">
              Explore Properties
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="outlineLight" size="lg">
              Speak to an advisor
            </Button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex">
        {highlights.map(({ label, Icon, offset }, index) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-full border border-white/15 bg-navy/40 px-5 py-3 backdrop-blur-sm"
            style={{
              marginRight: offset,
              animation: `heroRise 0.9s cubic-bezier(0.16,1,0.3,1) ${0.55 + index * 0.12}s both`,
            }}
          >
            <Icon size={18} strokeWidth={1.5} className="text-champagne" aria-hidden="true" />
            <span className="whitespace-nowrap text-[0.8125rem] font-medium text-white">
              {label}
            </span>
          </div>
        ))}
      </div>

      <Link
        to="/properties"
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-6 focus:left-6 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:text-navy"
      >
        Skip to the property collection
      </Link>
    </section>
  );
}
