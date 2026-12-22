import { Mail, Phone } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import { agents } from "../../data/properties.js";

export default function TeamSection() {
  return (
    <section id="team" className="bg-white pb-20 pt-4 md:pb-28">
      <div className="shell">
        <SectionHeading
          label="Our team"
          title="Advisors, not agents"
          description="A small senior team. You will work with the person whose name is on the door."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 70}>
              <article className="group">
                <div className="media-zoom relative overflow-hidden rounded-xl bg-ivory">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[1.0625rem] font-semibold text-navy">
                      {agent.name}
                    </h3>
                    <p className="mt-1 text-[0.8125rem] text-muted">{agent.role}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <a
                      href={`mailto:${agent.email}`}
                      aria-label={`Email ${agent.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 text-navy/70 transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${agent.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 text-navy/70 transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
