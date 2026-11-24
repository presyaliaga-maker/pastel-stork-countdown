import { useState } from "react";
import { EVENT } from "@/config/event";
import { playOpeningSound } from "@/components/invite/openingSound";
import { Button } from "@/components/ui/button";

export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);

  const handle = () => {
    if (open) return;
    playOpeningSound();
    setOpen(true);
    onOpen();
  };

  const fading = `transition-opacity duration-700 ${open ? "opacity-0" : "opacity-100"}`;

  return (
    <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center bg-background px-6 py-10 text-center">
      <div className={fading}>
        <p className="animate-rise max-w-xl font-display text-3xl italic leading-snug text-foreground sm:text-4xl">
          {EVENT.openingText}
        </p>
      </div>

      {/* el sobre es el botón que abre la invitación */}
      <Button variant="ghost"
        type="button"
        onClick={handle}
        disabled={open}
        aria-label="Abrir la invitación"
        className={`envelope group relative mt-16 h-52 w-full max-w-80 p-0 hover:bg-transparent sm:h-60 sm:max-w-96 ${open ? "env-open" : "animate-float"}`}
      >
        {/* carta */}
        <div className="env-letter absolute inset-x-4 top-3 z-[1] flex h-[88%] flex-col items-center justify-center rounded-md border border-pink-soft bg-card p-4 shadow-soft">
          <span className="text-2xl">🧸</span>
          <p className="text-reveal-gradient font-script text-2xl">{EVENT.envelopeTitle}</p>
          <p className="mt-2 font-display text-xs text-muted-foreground">{EVENT.parents}</p>
        </div>
        {/* cuerpo */}
        <div className="absolute inset-0 z-[2] rounded-lg border border-input bg-card shadow-soft" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        <div className="absolute inset-0 z-[2] rounded-lg border border-blue-soft transition duration-500 group-hover:border-pink-deep" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        {/* solapa */}
        <div className="env-flap absolute inset-x-0 top-0 z-[3] h-[60%] bg-secondary" />
        {/* sello de corazón */}
        <div className="env-seal absolute left-1/2 top-[48%] -ml-8 -mt-8 z-[4] flex h-16 w-16 items-center justify-center rounded-full bg-reveal-gradient text-2xl text-primary-foreground shadow-soft transition duration-500 group-hover:scale-110">
          ♥
        </div>
      </Button>

      <div className={fading}>
        <p className="animate-float mt-9 text-xs font-semibold uppercase tracking-[0.18em] text-foreground" style={{ animationDelay: "1.2s" }}>
          {EVENT.openHint} 💗
        </p>
        <p className="animate-rise mt-4 text-2xl" style={{ animationDelay: ".5s" }}>💙</p>
      </div>
    </div>
  );
}
