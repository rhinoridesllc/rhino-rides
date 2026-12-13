import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GOOGLE_REVIEWS, WORK } from "@/lib/site";

export function WorkGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const slide = WORK[index];
  const hold = paused || hovering;

  useEffect(() => {
    if (hold) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % WORK.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [hold, index]);

  function step(direction: -1 | 1) {
    setIndex((current) => (current + direction + WORK.length) % WORK.length);
  }

  return (
    <section id="work" className="scroll-mt-20 border-b border-border py-16" aria-roledescription="carousel" aria-label="Previous work">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">The work</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Cars we have already finished</h2>
          </div>
          <a
            href={GOOGLE_REVIEWS}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold underline decoration-primary"
          >
            See them on Google
          </a>
        </div>
        <div
          className="relative mt-8 overflow-hidden rounded-[var(--radius-card)] border border-border"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <img src={slide.src} alt={slide.alt} className="aspect-[16/10] w-full object-cover" />
          <p className="absolute bottom-0 left-0 bg-bg/80 px-3 py-2 text-sm font-semibold">{slide.label}</p>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex gap-2" role="tablist" aria-label="Photos">
            {WORK.map((photo, photoIndex) => (
              <button
                key={photo.src}
                type="button"
                role="tab"
                aria-selected={photoIndex === index}
                aria-label={photo.label}
                onClick={() => setIndex(photoIndex)}
                className={
                  "size-2.5 rounded-full " + (photoIndex === index ? "bg-primary" : "bg-border")
                }
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="text-sm font-semibold text-muted"
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
