import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
      if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, images.length]);

  const go = (direction) =>
    setIndex((i) => (i + direction + images.length) % images.length);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-[1fr_7rem] lg:grid-cols-[1fr_8.5rem]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="media-zoom group relative overflow-hidden rounded-xl bg-ivory"
          aria-label={`Open full-screen gallery of ${title}`}
        >
          <img
            src={images[index]}
            alt={`${title} — photograph ${index + 1}`}
            className="aspect-[16/11] w-full object-cover"
            decoding="async"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-navy/70 px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors group-hover:bg-navy">
            <Expand size={13} strokeWidth={1.7} aria-hidden="true" />
            View all photos
          </span>
        </button>

        <div className="no-scrollbar flex gap-3 overflow-x-auto md:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photograph ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={`shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                i === index ? "border-champagne" : "border-transparent hover:border-navy/20"
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-16 w-24 object-cover md:h-[4.5rem] md:w-full"
              />
            </button>
          ))}
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-navy/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="font-display text-[0.6875rem] uppercase tracking-[0.2em] text-champagne">
              {index + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-champagne hover:text-champagne"
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center px-3 pb-4 sm:px-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photograph"
              className="mr-2 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-champagne hover:text-champagne sm:mr-4"
            >
              <ChevronLeft size={22} strokeWidth={1.5} />
            </button>
            <img
              src={images[index]}
              alt={`${title} — photograph ${index + 1}`}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photograph"
              className="ml-2 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-champagne hover:text-champagne sm:ml-4"
            >
              <ChevronRight size={22} strokeWidth={1.5} />
            </button>
          </div>

          <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-4 pb-6">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photograph ${i + 1}`}
                className={`overflow-hidden rounded border-2 transition-opacity ${
                  i === index ? "border-champagne" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" className="h-14 w-20 object-cover" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
