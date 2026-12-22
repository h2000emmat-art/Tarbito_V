import { Mail, Phone } from "lucide-react";
import PageHeader from "../components/ui/PageHeader.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { agents } from "../data/properties.js";

export default function Team() {
  return (
    <>
      <PageHeader
        label="Our team"
        title="Advisors, not agents"
        description="Four senior specialists, each with a different market focus. You will always know who is working for you."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="shell grid gap-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 60}>
              <article className="group grid gap-5 sm:grid-cols-[9rem_1fr] sm:items-start">
                <div className="media-zoom overflow-hidden rounded-xl bg-ivory">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-navy">
                    {agent.name}
                  </h2>
                  <p className="mt-1 text-[0.75rem] uppercase tracking-[0.16em] text-champagne">
                    {agent.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{agent.bio}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${agent.email}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[0.75rem] text-navy transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                      Email
                    </a>
                    <a
                      href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[0.75rem] text-navy transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
                      {agent.phone}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Would you like to speak with a specialist?"
        description="Tell us your plans and we will connect you with the right advisor."
      />
    </>
  );
}
