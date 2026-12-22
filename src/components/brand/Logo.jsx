import { Link } from "react-router-dom";

export default function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      aria-label="Horizon Properties — home"
      className={`group flex items-center gap-3 ${className}`}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 shrink-0 text-champagne transition-transform duration-500 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.5 25.5h23" />
        <path d="M7.5 25.5V14.8L16 8.2l8.5 6.6v10.7" />
        <circle cx="16" cy="17.6" r="3.1" />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-[0.95rem] font-semibold leading-none tracking-[0.16em] text-white">
          HORIZON
        </span>
        <span className="mt-1.5 text-[0.5rem] font-medium leading-none tracking-[0.4em] text-champagne">
          PROPERTIES
        </span>
      </span>
    </Link>
  );
}
