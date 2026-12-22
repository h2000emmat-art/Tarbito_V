import { useState } from "react";
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "../components/ui/PageHeader.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Select from "../components/ui/Select.jsx";
import { contact } from "../data/site.js";

const fieldClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 text-sm text-navy transition-colors placeholder:text-muted/60 hover:border-navy/30 focus:border-champagne focus:outline-none";

const interests = [
  { value: "buying", label: "Buying a home" },
  { value: "selling", label: "Selling a property" },
  { value: "investment", label: "Property investment" },
  { value: "valuation", label: "Valuation" },
  { value: "relocation", label: "Relocation" },
  { value: "general", label: "Something else" },
];

export default function Contact() {
  const [interest, setInterest] = useState("buying");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const key = "horizon:inquiries";
      const existing = JSON.parse(window.localStorage.getItem(key) ?? "[]");
      window.localStorage.setItem(
        key,
        JSON.stringify([
          ...(Array.isArray(existing) ? existing : []),
          { ...data, mode: "contact-page", createdAt: new Date().toISOString() },
        ]),
      );
    } catch {
      /* storage unavailable — confirmation still stands for this session */
    }

    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's talk about your next move"
        description="Call, write or visit the studio. A senior advisor replies to every enquiry within one business day."
      />

      <section className="bg-white py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_70px_-50px_rgba(10,17,40,0.45)] md:p-8">
              {submitted ? (
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne/15 text-champagne">
                    <Check size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h2 className="display-3 mt-4 text-navy">Thank you — message received</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    A senior advisor will be in touch within one business day. If it is
                    urgent, call us on{" "}
                    <a href={contact.phoneHref} className="text-navy underline">
                      {contact.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex h-11 items-center rounded-full border border-navy/20 px-6 text-sm text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="display-3 text-navy">Send a message</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-xs text-muted">
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        autoComplete="name"
                        className={fieldClass}
                        placeholder="Jordan Ellis"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-xs text-muted">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className={fieldClass}
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-xs text-muted">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={fieldClass}
                      placeholder="you@email.com"
                    />
                  </div>

                  <Select
                    id="contact-interest"
                    label="I am interested in"
                    value={interest}
                    onChange={setInterest}
                    options={interests}
                  />
                  <input type="hidden" name="interest" value={interest} />

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs text-muted"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      className="w-full rounded-lg border border-line bg-white px-3.5 py-3 text-sm leading-relaxed text-navy transition-colors placeholder:text-muted/60 hover:border-navy/30 focus:border-champagne focus:outline-none"
                      placeholder="Budget, locations, timing…"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-medium text-white transition-colors hover:bg-navy-700"
                  >
                    Send message
                    <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <p className="text-center text-[0.6875rem] leading-relaxed text-muted">
                    Your details are never shared. We reply within one business day.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-6">
            <div className="media-zoom overflow-hidden rounded-xl">
              <img
                src="/images/about-main.jpg"
                alt="The Horizon Properties studio, a contemporary glass residence"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="rounded-2xl bg-ivory p-6">
              <h2 className="font-display text-[1.0625rem] font-semibold text-navy">
                The studio
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-muted">
                <li>
                  <a
                    href={contact.phoneHref}
                    className="flex items-start gap-3 transition-colors hover:text-navy"
                  >
                    <Phone
                      size={15}
                      strokeWidth={1.6}
                      className="mt-0.5 shrink-0 text-champagne"
                      aria-hidden="true"
                    />
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-3 transition-colors hover:text-navy"
                  >
                    <Mail
                      size={15}
                      strokeWidth={1.6}
                      className="mt-0.5 shrink-0 text-champagne"
                      aria-hidden="true"
                    />
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    size={15}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-champagne"
                    aria-hidden="true"
                  />
                  <span>
                    {contact.address}
                    <br />
                    {contact.city}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    size={15}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-champagne"
                    aria-hidden="true"
                  />
                  {contact.hours}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
