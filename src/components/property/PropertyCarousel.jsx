import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PropertyCard from "./PropertyCard.jsx";

const DRAG_THRESHOLD = 8;

export default function PropertyCarousel({ properties }) {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const didDrag = useRef(false);
  const [dragging, setDragging] = useState(false);

  const step = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]");
    const amount = card
      ? card.getBoundingClientRect().width + 20
      : Math.round(track.clientWidth * 0.8);
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse") return;
    const track = trackRef.current;
    drag.current = { active: true, startX: event.clientX, scrollLeft: track.scrollLeft };
    didDrag.current = false;
    setDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!drag.current.active) return;
    const distance = event.clientX - drag.current.startX;
    if (Math.abs(distance) > DRAG_THRESHOLD) didDrag.current = true;
    trackRef.current.scrollLeft = drag.current.scrollLeft - distance;
  };

  const endDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };

  const handleClickCapture = (event) => {
    if (didDrag.current) {
      event.preventDefault();
      event.stopPropagation();
      didDrag.current = false;
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured properties"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={handleKeyDown}
        onClickCapture={handleClickCapture}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 xl:-mx-10 xl:px-10 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {properties.map((property, index) => (
          <div
            key={property.slug}
            data-card
            className="w-[78vw] max-w-[350px] shrink-0 snap-start sm:w-[330px] lg:w-[355px]"
          >
            <PropertyCard property={property} priority={index < 2} />
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] text-muted">
          Drag, swipe or use the arrows to explore the collection.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous properties"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white"
          >
            <ArrowLeft size={17} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next properties"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white"
          >
            <ArrowRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
