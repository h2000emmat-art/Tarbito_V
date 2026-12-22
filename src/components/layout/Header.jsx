import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import Logo from "../brand/Logo.jsx";
import { contact, navLinks } from "../../data/site.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const solid = scrolled || !isHome || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid
            ? "bg-navy/95 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.09)]"
            : "bg-gradient-to-b from-navy/70 via-navy/25 to-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-[0.8125rem] transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/75 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-champagne transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={contact.phoneHref}
              className="hidden h-10 items-center gap-2 rounded-full border border-white/30 px-5 text-[0.8125rem] text-white transition-colors duration-300 hover:border-champagne hover:text-champagne md:inline-flex"
            >
              <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
              {contact.phone}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-champagne lg:hidden"
            >
              {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-navy transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex h-full flex-col pb-10 pt-24">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                tabIndex={open ? 0 : -1}
                className="border-b border-white/10 py-4 font-display text-2xl font-medium text-white transition-colors hover:text-champagne"
                style={open ? { animation: `menuIn 0.5s ${index * 55}ms both` } : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-3 pt-10">
            <a
              href={contact.phoneHref}
              tabIndex={open ? 0 : -1}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-champagne-soft text-sm font-medium text-navy"
            >
              <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
              {contact.phone}
            </a>
            <Link
              to="/contact"
              tabIndex={open ? 0 : -1}
              className="flex h-12 items-center justify-center rounded-full border border-white/30 text-sm text-white"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
