import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { EVENT } from "@/config/event";

export type MusicHandle = { start: () => void };

type YTPlayer = { playVideo: () => void; pauseVideo: () => void; setVolume: (v: number) => void; getPlayerState: () => number };
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer; PlayerState: { PLAYING: number } };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const MusicPlayer = forwardRef<MusicHandle, { visible: boolean }>(function MusicPlayer({ visible }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const wantPlay = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const create = () => {
      if (!host.current || !window.YT || player.current) return;
      player.current = new window.YT.Player(host.current, {
        videoId: EVENT.youtubeMusicId,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: EVENT.youtubeMusicId, playsinline: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            e.target.setVolume(35);
            if (wantPlay.current) e.target.playVideo();
          },
          onStateChange: (e: { data: number }) => setPlaying(e.data === 1),
        },
      });
    };
    if (window.YT?.Player) create();
    else {
      window.onYouTubeIframeAPIReady = create;
      if (!document.getElementById("yt-api")) {
        const s = document.createElement("script");
        s.id = "yt-api";
        s.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(s);
      }
    }
  }, []);

  const play = () => {
    wantPlay.current = true;
    player.current?.setVolume(35);
    player.current?.playVideo();
  };

  useImperativeHandle(ref, () => ({ start: play }));

  const toggle = () => {
    if (playing) {
      wantPlay.current = false;
      player.current?.pauseVideo();
    } else play();
  };

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden">
        <div ref={host} />
      </div>
      {visible && (
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar música" : "Reproducir música"}
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-pink-soft bg-card/90 shadow-soft backdrop-blur transition hover:scale-105"
        >
          {playing ? (
            <span className="flex h-5 items-end gap-[3px]">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`eq-bar w-[3px] rounded-full ${i % 2 ? "bg-blue-deep" : "bg-pink-deep"}`}
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          ) : (
            <span className="text-lg text-blue-deep">♪</span>
          )}
        </button>
      )}
    </>
  );
});
