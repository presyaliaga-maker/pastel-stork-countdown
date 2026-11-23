import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { EVENT } from "@/config/event";

export type MusicHandle = { start: () => void };

export const MusicPlayer = forwardRef<MusicHandle, { visible: boolean }>(function MusicPlayer({ visible }, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = async () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.35;
    try {
      await a.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useImperativeHandle(ref, () => ({ start: play }));

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) void play();
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audio} src={EVENT.musicSrc} loop preload="auto" playsInline />
      {visible && (
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar música" : "Reproducir música"}
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold-soft bg-card/90 shadow-soft backdrop-blur transition hover:scale-105"
        >
          {playing ? (
            <span className="flex h-5 items-end gap-[3px]">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="eq-bar w-[3px] rounded-full bg-gold" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
          ) : (
            <span className="text-lg text-gold">♪</span>
          )}
        </button>
      )}
    </>
  );
});
