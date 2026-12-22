import { ArrowRight } from "lucide-react";
import Button from "../ui/Button.jsx";
import Reveal from "../ui/Reveal.jsx";
import ArrowCircle from "../ui/ArrowCircle.jsx";

export default function WhoWeAre() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal>
          <p className="label">About us</p>
          <h2 className="display-2 mt-3 text-navy">Who We Are</h2>
          <p className="lede mt-5 max-w-lg">
            At Horizon Properties, we connect people with extraordinary homes and smart
            investments. Integrity, transparency, and client satisfaction are at the heart of
            everything we do.
          </p>
          <Button to="/about" variant="outlineNavy" size="md" className="mt-8">
            Learn More
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Button>

          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-8">
            <div>
              <dt className="font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Founded
              </dt>
              <dd className="mt-2 font-display text-2xl font-semibold text-navy">2004</dd>
            </div>
            <div>
              <dt className="font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Homes placed
              </dt>
              <dd className="mt-2 font-display text-2xl font-semibold text-navy">1,240+</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="grid h-[380px] grid-cols-[1.55fr_1fr] gap-3 sm:h-[480px] sm:gap-4 lg:h-[540px]">
            <div className="media-zoom h-full overflow-hidden rounded-xl">
              <img
                src="/images/about-main.jpg"
                alt="A contemporary white residence with a pool terrace at golden hour"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="media-zoom h-full overflow-hidden rounded-xl">
              <img
                src="/images/about-side.jpg"
                alt="Warm minimalist interior with a sculptural staircase and oak flooring"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <ArrowCircle
            to="/about"
            tone="solidNavy"
            size="lg"
            label="More about Horizon Properties"
            className="absolute -bottom-6 left-6 shadow-[0_18px_40px_-18px_rgba(10,17,40,0.8)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
