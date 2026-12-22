import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import { services } from "../../data/site.js";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-ivory py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            label="Services"
            title="Advisory across the entire property journey"
            description="Six disciplines, one accountable advisor — from the first valuation to the day you move in."
          />
          <Reveal delay={100}>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 border-b border-champagne/40 pb-1 font-display text-[0.8125rem] font-medium tracking-wide text-navy transition-colors hover:border-champagne hover:text-champagne"
            >
              Explore all services
              <ArrowRight
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 40}>
              <Link
                to="/services"
                className="group grid items-center gap-3 border-t border-navy/10 py-6 transition-colors md:grid-cols-[auto_1fr_1.15fr_auto] md:gap-8 md:py-7"
              >
                <span className="font-display text-[0.6875rem] font-semibold tracking-[0.2em] text-champagne">
                  0{index + 1}
                </span>
                <h3 className="display-3 text-navy transition-colors duration-300 group-hover:text-champagne">
                  {service.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>
                <div className="flex items-center gap-4 md:justify-end">
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="hidden h-16 w-24 rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.04] md:block"
                  />
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-hover:border-champagne group-hover:text-champagne"
                  >
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-navy/10" />
        </div>
      </div>
    </section>
  );
}
