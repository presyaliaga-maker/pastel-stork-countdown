import { useState } from "react";
import { Baby, Heart } from "lucide-react";
import { EVENT } from "@/config/event";
import { playOpeningSound } from "@/components/invite/openingSound";
import { Button } from "@/components/ui/button";
import { ParentsNames } from "@/components/invite/ParentsNames";
import { Bokeh } from "@/components/invite/Decor";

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
    <div className="invitation-entry relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="entry-rule" aria-hidden="true" />
      <Bokeh />
      <p className={`${fading} mb-7 font-display text-3xl text-foreground sm:text-4xl`}><ParentsNames /></p>
      <div className={fading}>
        <span className="mx-auto flex size-10 items-center justify-center text-blue-deep">
          <Baby className="size-6" strokeWidth={1.5} />
        </span>
        <p className="animate-rise mt-4 max-w-xl font-display text-4xl leading-tight text-foreground sm:text-5xl">
          {EVENT.openingText}
        </p>
      </div>

      <div className="relative z-10 mt-10 flex w-full items-center justify-center">
        <span aria-hidden className="env-halo absolute inset-[-24%] rounded-full" />
        <Button
          variant="ghost"
          type="button"
          onClick={handle}
          disabled={open}
          aria-label="Abrir la invitación"
          className={`envelope stationery-envelope group relative z-10 h-52 w-full max-w-80 p-0 hover:bg-transparent sm:h-60 sm:max-w-96 transition-transform duration-500 hover:-translate-y-2 hover:rotate-[-1.5deg] active:scale-95 ${open ? "env-open" : "animate-float"}`}
        >
          <div className="env-letter absolute inset-x-4 top-3 z-[1] flex h-[88%] flex-col items-center justify-center rounded-md border border-pink-soft bg-card p-4 shadow-soft">
            <Baby className="size-7 text-blue-deep" strokeWidth={1.4} />
            <p className="text-reveal-gradient mt-1 font-display text-3xl font-semibold leading-none sm:text-4xl">{EVENT.envelopeTitle}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{EVENT.envelopeSubtitle}</p>
            <p className="mt-2 font-display text-base"><ParentsNames /></p>
          </div>
          <div className="absolute inset-0 z-[2] rounded-lg border border-input bg-card shadow-soft" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
          <div className="absolute inset-0 z-[2] rounded-lg border border-blue-soft transition duration-500 group-hover:border-pink-deep" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
          <div className="env-flap env-flap-left absolute left-0 top-0 z-[3] h-[60%] w-1/2 border-l border-t border-pink bg-card shadow-soft" />
          <div className="env-flap env-flap-right absolute right-0 top-0 z-[3] h-[60%] w-1/2 border-r border-t border-blue bg-card shadow-soft" />
          <div className="env-seal animate-pulse-soft absolute left-1/2 top-[48%] z-[4] -ml-8 -mt-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-card bg-card text-foreground shadow-soft transition duration-500 group-hover:scale-110">
            <Heart className="size-7 text-pink-deep" strokeWidth={1.2} />
          </div>
        </Button>
      </div>

      <div className={fading}>
        <p className="mt-9 text-sm font-medium uppercase tracking-[0.18em] text-foreground">
          {EVENT.openHint}
        </p>
        <div className="mx-auto mt-4 flex items-center justify-center gap-2">
          <span className="h-px w-12 bg-pink" />
          <Heart className="size-3 text-blue-deep" />
          <span className="h-px w-12 bg-blue" />
        </div>
      </div>
      <Bokeh front />
    </div>
  );
}
