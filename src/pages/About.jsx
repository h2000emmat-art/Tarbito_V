import PageHeader from "../components/ui/PageHeader.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import WhoWeAre from "../components/sections/WhoWeAre.jsx";
import WhyChoose from "../components/sections/WhyChoose.jsx";
import TeamSection from "../components/sections/TeamSection.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { values, whyChoose } from "../data/site.js";

export default function About() {
  return (
    <>
      <PageHeader
        label="About us"
        title="A practice built on architecture and trust"
        description="Horizon Properties was founded in Austin in 2004 with a simple conviction: the best property advice is personal, patient and free of theatre."
      />

      <WhoWeAre />

      <section className="bg-ivory py-20 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="label">Our approach</p>
            <h2 className="display-2 mt-3 text-navy">
              Three principles, applied to every instruction
            </h2>
            <p className="lede mt-5 max-w-md">
              We are deliberately small. A senior advisor stays with a client from the first
              conversation to the final signature, and we take on a limited number of
              instructions each year so that standard holds.
            </p>
          </Reveal>

          <Reveal delay={100} className="grid gap-6 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t border-champagne/50 pt-5">
                <h3 className="font-display text-[1.0625rem] font-semibold text-navy">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="shell mt-16">
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((item) => (
              <p
                key={item}
                className="rounded-xl border border-navy/10 bg-white px-5 py-4 text-sm leading-relaxed text-muted"
              >
                {item}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <WhyChoose />
      <TeamSection />
      <CTASection
        title="Start with a conversation"
        description="Tell us how you would like to live, and we will show you what is possible."
      />
    </>
  );
}
