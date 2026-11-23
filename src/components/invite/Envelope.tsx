import { useState } from "react";

export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const handle = () => {
    setOpen(true);
    onOpen();
  };
  return (
    <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center bg-soft-gradient px-6 py-10 text-center">
      <p className="animate-rise font-script text-4xl text-gold sm:text-5xl">¡Tenemos una sorpresa para ti!</p>
      <p className="animate-rise mt-3 max-w-sm font-display text-lg italic text-muted-foreground sm:text-xl" style={{ animationDelay: ".2s" }}>
        Una pequeña personita está por cambiar nuestras vidas...
      </p>

      <div className={`envelope animate-float relative mt-14 h-52 w-80 sm:h-60 sm:w-96 ${open ? "env-open" : ""}`}>
        {/* carta */}
        <div className="env-letter absolute inset-x-4 top-3 z-[1] flex h-[88%] flex-col items-center justify-center rounded-md bg-card p-4 shadow-soft">
          <span className="text-2xl">🧸</span>
          <p className="font-script text-2xl text-gold">Baby Shower</p>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">& revelación</p>
        </div>
        {/* cuerpo */}
        <div className="absolute inset-0 z-[2] rounded-lg bg-cream shadow-soft" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        <div className="absolute inset-0 z-[2] rounded-lg border border-gold-soft/60" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        {/* solapa */}
        <div className="env-flap absolute inset-x-0 top-0 z-[3] h-[60%] bg-secondary" />
        {/* sello */}
        <div className="env-seal absolute left-1/2 top-[48%] z-[4] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient text-2xl text-primary-foreground shadow-soft">
          ♥
        </div>
      </div>

      <button
        onClick={handle}
        disabled={open}
        className="animate-pulse-soft mt-16 rounded-full bg-gold-gradient px-10 py-4 font-sans text-sm font-medium uppercase tracking-[0.3em] text-primary-foreground shadow-soft transition hover:scale-105 disabled:opacity-60"
      >
        Abrir invitación
      </button>
    </div>
  );
}
