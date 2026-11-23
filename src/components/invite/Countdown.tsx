import { useEffect, useState } from "react";
import { EVENT } from "@/config/event";

function diff() {
  const ms = Math.max(0, new Date(EVENT.dateISO).getTime() - Date.now());
  return {
    Días: Math.floor(ms / 86400000),
    Horas: Math.floor((ms / 3600000) % 24),
    Minutos: Math.floor((ms / 60000) % 60),
    Segundos: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown() {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => {
    setT(diff());
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="mx-auto grid max-w-xl grid-cols-4 gap-2 sm:gap-4">
      {Object.entries(t ?? { Días: 0, Horas: 0, Minutos: 0, Segundos: 0 }).map(([k, v]) => (
        <div key={k} className="rounded-2xl border border-gold-soft/60 bg-card px-2 py-4 text-center shadow-soft">
          <div className="font-display text-3xl font-medium text-foreground tabular-nums sm:text-5xl">{String(v).padStart(2, "0")}</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">{k}</div>
        </div>
      ))}
    </div>
  );
}
