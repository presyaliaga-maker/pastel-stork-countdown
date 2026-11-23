import { useEffect, useRef } from "react";

const ITEMS = ["🎈", "💗", "☁️", "💙", "🧸", "✨", "🎈", "💙", "⭐", "☁️", "💗", "💙"];

export function FloatingDecor({ dense = false }: { dense?: boolean }) {
  const items = dense ? [...ITEMS, ...ITEMS] : ITEMS;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((e, i) => (
        <span
          key={i}
          className="drift absolute text-2xl opacity-0 sm:text-3xl"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${18 + ((i * 7) % 14)}s`,
            animationDelay: `${(i * 2.3) % 18}s`,
            filter: "saturate(0.7)",
          }}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Divider() {
  return (
    <div className="mx-auto my-6 flex items-center justify-center gap-3 text-pink-deep">
      <span className="h-px w-12 bg-pink-soft" />
      <span className="animate-twinkle">✦</span>
      <span className="h-px w-12 bg-blue-soft" />
    </div>
  );
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-reveal-gradient font-script text-3xl sm:text-4xl">{kicker}</p>
      <h2 className="mt-1 font-display text-3xl font-medium tracking-wide text-foreground sm:text-5xl">{title}</h2>
      <Divider />
    </div>
  );
}
