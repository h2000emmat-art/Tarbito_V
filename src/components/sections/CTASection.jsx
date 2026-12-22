import { ArrowRight, Landmark } from "lucide-react";
import Button from "../ui/Button.jsx";
import Reveal from "../ui/Reveal.jsx";

export default function CTASection({
  title = "Ready to Find Your Perfect Property?",
  description = "Let our experts guide you to the right home or investment.",
}) {
  return (
    <section className="bg-white pb-20 md:pb-24">
      <div className="shell">
        <Reveal className="flex flex-col items-start gap-6 rounded-2xl bg-mist p-7 sm:p-9 md:flex-row md:items-center md:gap-8 md:p-10">
          <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy text-champagne">
            <Landmark size={26} strokeWidth={1.3} aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h2 className="display-3 text-navy">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
              {description}
            </p>
          </div>
          <Button
            to="/contact"
            variant="navy"
            size="lg"
            className="w-full sm:w-auto"
          >
            Get in Touch
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
