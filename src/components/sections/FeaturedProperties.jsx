import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import PropertyCarousel from "../property/PropertyCarousel.jsx";
import { featuredProperties } from "../../data/properties.js";

export default function FeaturedProperties() {
  return (
    <section id="featured" className="bg-white pb-20 pt-4 md:pb-28">
      <div className="shell">
        <SectionHeading
          label="Featured"
          title="Featured Properties"
          description="A short list of homes we consider exceptional — chosen for architecture, setting and long-term value."
        />
      </div>

      <div className="shell mt-12">
        <Reveal delay={80}>
          <PropertyCarousel properties={featuredProperties} />
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <Link
            to="/properties"
            className="group inline-flex items-center gap-2 border-b border-champagne/40 pb-1 font-display text-[0.8125rem] font-medium tracking-wide text-navy transition-colors hover:border-champagne hover:text-champagne"
          >
            View all properties
            <ArrowRight
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
