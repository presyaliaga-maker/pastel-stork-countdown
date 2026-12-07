import { useState } from "react";
import { Baby, Heart } from "lucide-react";
import { EVENT } from "@/config/event";
import { playOpeningSound } from "@/components/invite/openingSound";
import { Button } from "@/components/ui/button";
import { ParentsNames } from "@/components/invite/ParentsNames";
import { Bokeh } from "@/components/invite/Decor";

export function Envelope({ onOpen, guestName }: { onOpen: () => void; guestName: string }) {
  const [open, setOpen] = useState(false);

  const handle = () => {
    if (open) return;
    playOpeningSound();
    setOpen(true);
    onOpen();
  };

  const fading = `transition-opacity duration-700 ${open ? "opacity-0" : "opacity-100"}`;

  return (
    <div className="invitation-entry relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 py-10 text-center">
      <div className="entry-rule" aria-hidden="true" />
      <Bokeh />
      <p className={`${fading} relative z-10 mb-5 font-display text-3xl text-foreground sm:text-4xl`}><ParentsNames /></p>
      <div className={`${fading} relative z-10`}>
        <span className="mx-auto flex size-10 items-center justify-center text-blue-deep">
          <Baby className="size-6" strokeWidth={1.5} />
        </span>
        <p className="animate-rise mt-3 max-w-xl font-display text-4xl leading-tight text-foreground sm:text-5xl">
          {EVENT.openingText}
        </p>
      </div>

      <div className="relative z-10 mt-8 flex w-full items-center justify-center">
        <span aria-hidden className="env-halo absolute inset-[-20%] rounded-full" />
        <Button
          variant="ghost"
          type="button"
          onClick={handle}
          disabled={open}
          aria-label={guestName ? `Abrir la invitación para ${guestName}` : "Abrir la invitación"}
          className={`envelope group relative z-10 h-56 w-full max-w-[22rem] rounded-xl p-0 transition-transform duration-500 hover:-translate-y-2 hover:rotate-[-1deg] hover:bg-transparent active:scale-[0.98] sm:h-64 sm:max-w-[25rem] ${open ? "env-open" : "animate-float"}`}
        >
          <div className="env-letter absolute inset-x-5 top-3 z-[1] flex h-[86%] flex-col items-center justify-center rounded-md border border-pink-soft bg-card p-4 shadow-soft">
            <Baby className="size-7 text-blue-deep" strokeWidth={1.4} />
            <p className="text-reveal-gradient mt-1 font-display text-3xl font-semibold leading-none sm:text-4xl">{EVENT.envelopeTitle}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{EVENT.envelopeSubtitle}</p>
            <p className="mt-2 font-display text-base"><ParentsNames /></p>
          </div>

          <div className="env-front absolute inset-0 z-[2] overflow-hidden rounded-xl border border-input bg-card shadow-envelope">
            <span aria-hidden className="env-seam env-seam-left" />
            <span aria-hidden className="env-seam env-seam-right" />
          </div>
          <div className="env-flap env-flap-left absolute left-0 top-0 z-[3] h-[58%] w-1/2 border-l border-t border-pink-soft bg-card" />
          <div className="env-flap env-flap-right absolute right-0 top-0 z-[3] h-[58%] w-1/2 border-r border-t border-blue-soft bg-card" />

          {guestName && (
            <div className="env-recipient absolute inset-x-7 bottom-4 z-[4] rounded-md border border-pink-soft bg-card/95 px-3 py-2 shadow-soft sm:inset-x-10">
              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-blue-deep">{EVENT.guestLabel}</p>
              <p className="mt-0.5 truncate font-display text-2xl font-semibold leading-tight text-foreground">{guestName}</p>
            </div>
          )}

          <div className="env-seal animate-pulse-soft absolute left-1/2 top-[48%] z-[5] -ml-8 -mt-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-card bg-card text-foreground shadow-soft transition duration-500 group-hover:scale-110">
            <Heart className="size-7 text-pink-deep" strokeWidth={1.2} />
          </div>
        </Button>
      </div>

      <div className={`${fading} relative z-10`}>
        <p className="mt-8 text-base font-medium uppercase tracking-[0.18em] text-foreground sm:text-lg">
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
