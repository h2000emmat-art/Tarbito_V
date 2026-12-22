import { useEffect, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";

const fieldClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 text-sm text-navy transition-colors placeholder:text-muted/60 hover:border-navy/30 focus:border-champagne focus:outline-none";

/**
 * Contact / viewing request. Inquiries are stored locally so the flow is
 * complete without a backend; the record shape is ready to POST to an API.
 */
export default function InquiryDialog({ open, onClose, mode = "contact", property }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const isViewing = mode === "viewing";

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
          {
            ...data,
            mode,
            propertySlug: property?.slug ?? null,
            createdAt: new Date().toISOString(),
          },
        ]),
      );
    } catch {
      /* storage unavailable — the confirmation still stands for this session */
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label">{isViewing ? "Schedule a viewing" : "Contact an advisor"}</p>
            <h2 id="inquiry-title" className="mt-2 font-display text-2xl font-semibold text-navy">
              {submitted
                ? "Thank you"
                : isViewing
                  ? "Choose a time that suits you"
                  : "Tell us what you are looking for"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-navy/30 hover:text-navy"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne/15 text-champagne">
              <Check size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Your request has been received
              {property ? ` for ${property.name}` : ""}. A senior advisor will be in touch
              within one business day.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-navy px-6 text-sm font-medium text-white transition-colors hover:bg-navy-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {property ? (
              <p className="rounded-lg bg-ivory px-4 py-3 text-[0.8125rem] text-muted">
                {property.name} · {property.city}, {property.state}
              </p>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiry-name" className="mb-2 block text-xs text-muted">
                  Full name
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  required
                  autoFocus
                  autoComplete="name"
                  className={fieldClass}
                  placeholder="Jordan Ellis"
                />
              </div>
              <div>
                <label htmlFor="inquiry-phone" className="mb-2 block text-xs text-muted">
                  Phone
                </label>
                <input
                  id="inquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className={fieldClass}
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-email" className="mb-2 block text-xs text-muted">
                Email
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={fieldClass}
                placeholder="you@email.com"
              />
            </div>

            {isViewing ? (
              <div>
                <label htmlFor="inquiry-date" className="mb-2 block text-xs text-muted">
                  Preferred date
                </label>
                <input
                  id="inquiry-date"
                  name="preferredDate"
                  type="date"
                  required
                  className={fieldClass}
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="inquiry-message" className="mb-2 block text-xs text-muted">
                {isViewing ? "Anything we should know?" : "Message"}
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                defaultValue={
                  property
                    ? isViewing
                      ? `I would like to arrange a private viewing of ${property.name}.`
                      : `I am interested in ${property.name}. Please contact me.`
                    : ""
                }
                className="w-full rounded-lg border border-line bg-white px-3.5 py-3 text-sm leading-relaxed text-navy transition-colors placeholder:text-muted/60 hover:border-navy/30 focus:border-champagne focus:outline-none"
                placeholder="Budget, locations, timing…"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-medium text-white transition-colors hover:bg-navy-700"
            >
              {isViewing ? "Request viewing" : "Send request"}
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <p className="text-center text-[0.6875rem] leading-relaxed text-muted">
              We reply within one business day. Your details are never shared.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
