import Reveal from "../ui/Reveal.jsx";
import { reasons, stats } from "../../data/site.js";

export default function WhyChoose() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="shell">
        <Reveal className="overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="label">Why Horizon</p>
              <h2 className="display-2 mt-3 text-white">
                Considered advice, from first viewing to keys
              </h2>

              <ul className="mt-9 space-y-7">
                {reasons.map((reason) => (
                  <li key={reason.title} className="border-t border-white/10 pt-5">
                    <h3 className="font-display text-[1.0625rem] font-semibold text-white">
                      {reason.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
                      {reason.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 self-center">
              {stats.map((stat) => (
                <div key={stat.label} className="border-t border-champagne/30 pt-5">
                  <p className="font-display text-3xl font-semibold text-white md:text-4xl">
                    {stat.value}
                    <span className="ml-1 text-lg text-champagne">{stat.suffix}</span>
                  </p>
                  <p className="mt-2 text-[0.75rem] uppercase tracking-[0.16em] text-white/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
