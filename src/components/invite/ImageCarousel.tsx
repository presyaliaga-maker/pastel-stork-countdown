import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type CarouselImage = { src: string; alt: string };

export function ImageCarousel({
  images,
  label,
  className = "",
}: {
  images: CarouselImage[];
  label: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % images.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [images.length, paused]);

  const current = images[active] ?? images[0];
  if (!current) return null;

  const move = (direction: number) => {
    setActive((index) => (index + direction + images.length) % images.length);
  };

  return (
    <figure
      className={`gallery-frame border border-border/70 bg-card p-3 ${className}`}
      aria-label={label}
      aria-roledescription="carrusel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-[10rem] bg-background">
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="animate-rise h-full w-full object-contain"
          loading="lazy"
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
        <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={() => move(-1)} aria-label="Imagen anterior">
          <ArrowLeft />
        </Button>
        <div className="flex items-center gap-2" aria-label={`Imagen ${active + 1} de ${images.length}`}>
          {images.map((image, index) => (
            <Button
              key={image.src}
              type="button"
              aria-label={`Ver imagen ${index + 1}: ${image.alt}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
              variant="ghost"
              className={`h-2 min-w-0 rounded-full p-0 transition-all duration-300 ${
                index === active
                  ? "w-6 bg-reveal-gradient"
                  : `w-2 ${index % 2 ? "bg-blue" : "bg-pink"} hover:scale-125`
              }`}
            />
          ))}
        </div>
        <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={() => move(1)} aria-label="Imagen siguiente">
          <ArrowRight />
        </Button>
      </figcaption>
      <p aria-live="polite" className="sr-only">{current.alt}</p>
    </figure>
  );
}
