import { useEffect, useState } from "react";
import { EVENT } from "@/config/event";
import { ensureBabyLine, replayBabyLine, speakBabyLine } from "@/components/invite/babyVoice";

export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // La voz intenta decir la frase al entrar; si el navegador la frena, la dice al primer toque.
    speakBabyLine(EVENT.babyLine);
    const unlock = () => ensureBabyLine(EVENT.babyLine);
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const handle = () => {
    if (open) return;
    setOpen(true);
    onOpen();
  };

  const fading = `transition-opacity duration-700 ${open ? "opacity-0" : "opacity-100"}`;

  return (
    <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center bg-blush-gradient px-6 py-10 text-center">
      {/* burbuja del bebé: la frase, escrita y escuchable */}
      <div className={fading}>
        <button
          type="button"
          onClick={() => replayBabyLine(EVENT.babyLine)}
          aria-label="Escuchar la voz del bebé"
          className="animate-rise group mx-auto flex max-w-md items-center gap-3 rounded-full border border-pink-soft bg-card/80 px-5 py-3 shadow-soft backdrop-blur transition hover:border-blue-soft"
        >
          <span className="text-xl">👶</span>
          <span className="text-reveal-gradient font-script text-2xl leading-snug sm:text-3xl">“{EVENT.babyLine}”</span>
          <span className="text-base text-blue-deep transition duration-300 group-hover:scale-125">🔊</span>
        </button>

        <p className="animate-rise mt-4 max-w-sm font-display text-base italic text-muted-foreground sm:text-lg" style={{ animationDelay: ".2s" }}>
          Una pequeña personita está por cambiar nuestras vidas...
        </p>
      </div>

      {/* el sobre es el botón que abre la invitación */}
      <button
        type="button"
        onClick={handle}
        disabled={open}
        aria-label="Abrir la invitación"
        className={`envelope group relative mt-10 h-52 w-80 cursor-pointer sm:h-60 sm:w-96 ${open ? "env-open" : "animate-float"}`}
      >
        {/* carta */}
        <div className="env-letter absolute inset-x-4 top-3 z-[1] flex h-[88%] flex-col items-center justify-center rounded-md border border-pink-soft bg-card p-4 shadow-soft">
          <span className="text-2xl">🧸</span>
          <p className="text-reveal-gradient font-script text-2xl">Baby Shower</p>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">& revelación</p>
        </div>
        {/* cuerpo */}
        <div className="absolute inset-0 z-[2] rounded-lg bg-blush-gradient shadow-soft" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        <div className="absolute inset-0 z-[2] rounded-lg border border-blue-soft transition duration-500 group-hover:border-pink-deep" style={{ clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)" }} />
        {/* solapa */}
        <div className="env-flap absolute inset-x-0 top-0 z-[3] h-[60%] bg-blue-soft" />
        {/* sello de corazón */}
        <div className="env-seal absolute left-1/2 top-[48%] -ml-8 -mt-8 z-[4] flex h-16 w-16 items-center justify-center rounded-full bg-reveal-gradient text-2xl text-primary-foreground shadow-soft transition duration-500 group-hover:scale-110">
          ♥
        </div>
      </button>

      <div className={fading}>
        <p className="animate-float mt-9 text-[11px] uppercase tracking-[0.3em] text-pink-deep" style={{ animationDelay: "1.2s" }}>
          {EVENT.openHint} 💗
        </p>
        <p className="animate-rise mt-4 text-2xl" style={{ animationDelay: ".5s" }}>💙</p>
      </div>
    </div>
  );
}
