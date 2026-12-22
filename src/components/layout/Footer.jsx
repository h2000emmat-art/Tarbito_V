import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "../brand/Logo.jsx";
import { contact, navLinks } from "../../data/site.js";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-navy text-white/70">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:gap-10 lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            A private real estate practice representing architecturally significant homes
            and considered investments in prime locations.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-champagne">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-champagne">
            Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a
                href={contact.phoneHref}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Phone size={15} strokeWidth={1.6} className="mt-0.5 shrink-0" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Mail size={15} strokeWidth={1.6} className="mt-0.5 shrink-0" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={15} strokeWidth={1.6} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {contact.address}
                <br />
                {contact.city}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-champagne">
            Newsletter
          </h2>
          <p className="mt-5 text-sm leading-relaxed">
            New listings, off-market opportunities and market notes — once a month.
          </p>
          <form onSubmit={handleSubscribe} className="mt-5">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex items-center gap-2 border-b border-white/20 pb-2 transition-colors focus-within:border-champagne">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="h-9 w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to the newsletter"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-champagne hover:text-champagne"
              >
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <p aria-live="polite" className="mt-3 min-h-5 text-xs text-champagne">
              {subscribed ? "Thank you — you're on the list." : ""}
            </p>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Terms
            </Link>
            <span className="hidden sm:inline">Austin · Malibu · Miami</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
