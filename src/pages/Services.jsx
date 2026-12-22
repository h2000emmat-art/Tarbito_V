import { Check } from "lucide-react";
import PageHeader from "../components/ui/PageHeader.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { services } from "../data/site.js";

export default function Services() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Six disciplines, one accountable advisor"
        description="Whether you are buying a first home or restructuring a property portfolio, the same team stays with you throughout."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="shell space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-display text-[0.6875rem] font-semibold tracking-[0.2em] text-champagne">
                  0{index + 1}
                </p>
                <h2 className="display-2 mt-3 text-navy">{service.title}</h2>
                <p className="lede mt-4 max-w-md">{service.detail}</p>
                <ul className="mt-6 space-y-2.5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check
                        size={15}
                        strokeWidth={2}
                        className="mt-0.5 shrink-0 text-champagne"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`media-zoom overflow-hidden rounded-xl ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <img
                  src={service.image}
                  alt={`${service.title} — architectural detail`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Not sure which service you need?"
        description="Describe the situation and we will point you in the right direction — even if that is not us."
      />
    </>
  );
}
