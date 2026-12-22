import { ChevronDown } from "lucide-react";

export default function Select({ id, label, value, onChange, options, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full appearance-none rounded-lg border border-line bg-white pl-3.5 pr-9 text-[0.8125rem] text-navy transition-colors hover:border-navy/30 focus:border-champagne focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          strokeWidth={1.8}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}
