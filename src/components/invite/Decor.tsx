import { useEffect, useRef } from "react";
import { Cloud, Heart, Sparkles, Star } from "lucide-react";

const ITEMS = [Heart, Cloud, Star, Sparkles, Heart, Cloud];

export function FloatingDecor({ dense = false }: { dense?: boolean }) {
  const items = dense ? [...ITEMS, ...ITEMS] : ITEMS;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((DecorIcon, i) => (
        <DecorIcon
          key={i}
          className={`drift absolute size-5 opacity-0 ${i % 2 ? "text-blue" : "text-pink"}`}
          strokeWidth={1}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${18 + ((i * 7) % 14)}s`,
            animationDelay: `${(i * 2.3) % 18}s`,
          }}
        />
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

export function SectionTitle({ kicker, title, prominent = false, subtitle }: { kicker: string; title: string; prominent?: boolean; subtitle?: string }) {
  return (
    <div className="text-center">
      <p className={prominent ? "font-display text-3xl font-semibold text-blue-deep sm:text-4xl" : "text-muted-foreground text-[10px] font-medium uppercase tracking-[0.22em]"}>{kicker}</p>
      {subtitle && <p className="mt-1 text-base text-muted-foreground">{subtitle}</p>}
      <h2 className="mt-3 font-display text-4xl font-medium text-foreground sm:text-5xl">{title}</h2>
      <Divider />
    </div>
  );
}
