import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { EVENT } from "@/config/event";
import { Envelope } from "@/components/invite/Envelope";
import { MusicPlayer, type MusicHandle } from "@/components/invite/MusicPlayer";
import { Countdown } from "@/components/invite/Countdown";
import { Rsvp } from "@/components/invite/Rsvp";
import { FloatingDecor, Reveal, SectionTitle, Divider } from "@/components/invite/Decor";
import dressImg from "@/assets/dress-code-white.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "¡Un pequeño milagro está en camino! · Karolhay & Julián" },
      { name: "description", content: "Revelación de género y baby shower de Karolhay & Julián. Confirma tu asistencia." },
      { property: "og:title", content: "¡Un pequeño milagro está en camino!" },
      { property: "og:description", content: "Revelación de género y baby shower de Karolhay & Julián." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MARQUEE = ["¿Niño o niña?", "9 de enero de 2027", "Baby Shower", "Revelación de género", EVENT.parents];

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative z-20 -my-6 -rotate-2 overflow-hidden bg-reveal-gradient py-3 shadow-soft">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap pr-8">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-xs font-medium uppercase tracking-[0.35em] text-primary-foreground sm:text-sm">
            {t} <span className="text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);
  const [prediction, setPrediction] = useState<"nino" | "nina" | null>(null);
  const music = useRef<MusicHandle>(null);
  const mapsQuery = encodeURIComponent(`${EVENT.venue}, ${EVENT.address}`);
  const waText = encodeURIComponent(`¡Hola ${EVENT.parents}! Recibí la invitación al baby shower 🤍`);

  const open = () => {
    music.current?.start();
    setTimeout(() => {
      setOpened(true);
      window.scrollTo({ top: 0 });
    }, 2600);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <MusicPlayer ref={music} visible={opened} />
      {!opened ? (
        <Envelope onOpen={open} />
      ) : (
        <div className="animate-rise">
          <FloatingDecor />

          {/* Presentación */}
          <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-blush-gradient px-6 py-20 text-center">
            {/* manchas de color de fondo */}
            <div aria-hidden className="animate-float absolute -left-24 top-16 h-72 w-72 rounded-full bg-pink-soft opacity-70 blur-3xl" />
            <div aria-hidden className="animate-float absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-blue-soft opacity-70 blur-3xl" style={{ animationDelay: "2s" }} />
            <span aria-hidden className="animate-sway absolute left-[8%] top-[18%] text-4xl sm:text-5xl">🎈</span>
            <span aria-hidden className="animate-sway absolute right-[10%] top-[24%] text-4xl sm:text-5xl" style={{ animationDelay: "1.4s" }}>☁️</span>
            <span aria-hidden className="animate-twinkle absolute bottom-[20%] left-[14%] text-3xl">✨</span>
            <span aria-hidden className="animate-twinkle absolute bottom-[28%] right-[16%] text-3xl" style={{ animationDelay: ".8s" }}>⭐</span>

            <p className="animate-rise rounded-full border border-pink-soft bg-card/70 px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-pink-deep shadow-soft backdrop-blur sm:text-xs">
              Revelación de género · Baby Shower
            </p>

            <p className="text-reveal-gradient animate-rise mt-8 font-script text-5xl leading-none sm:text-7xl" style={{ animationDelay: ".15s" }}>
              {EVENT.parents}
            </p>

            <h1 className="animate-rise mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.05] text-foreground sm:text-8xl" style={{ animationDelay: ".3s" }}>
              ¡Un pequeño <em className="text-reveal-gradient font-script not-italic">milagro</em>
              <br />
              está en camino!
            </h1>

            <div className="animate-rise mt-8 flex items-center gap-3" style={{ animationDelay: ".45s" }}>
              <span className="rounded-full bg-blue-soft px-6 py-2 font-display text-lg tracking-wide text-blue-deep shadow-soft transition duration-300 hover:-rotate-3 hover:scale-105">NIÑO 💙</span>
              <span className="text-reveal-gradient font-script text-3xl">o</span>
              <span className="rounded-full bg-pink-soft px-6 py-2 font-display text-lg tracking-wide text-pink-deep shadow-soft transition duration-300 hover:rotate-3 hover:scale-105">NIÑA 💗</span>
            </div>

            <p className="animate-rise mt-8 max-w-xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: ".6s" }}>
              Queremos compartir contigo uno de los momentos más especiales de nuestras vidas: celebrar la llegada de nuestro bebé y descubrir juntos si será niño o niña.
            </p>

            {/* tarjetas de datos, inclinadas */}
            <div className="animate-rise mt-12 grid w-full max-w-3xl gap-4 sm:grid-cols-3" style={{ animationDelay: ".75s" }}>
              {[
                ["Fecha", EVENT.dateLabel, "border-pink-soft text-pink-deep", "-rotate-2"],
                ["Hora", EVENT.timeLabel, "border-blue-soft text-blue-deep", "rotate-1 sm:translate-y-3"],
                ["Lugar", EVENT.venue, "border-pink-soft text-pink-deep", "-rotate-1"],
              ].map(([k, v, tone, tilt]) => (
                <div
                  key={k}
                  className={`rounded-2xl border bg-card/85 p-5 shadow-soft backdrop-blur transition duration-500 hover:rotate-0 hover:scale-105 ${tone} ${tilt}`}
                >
                  <p className="text-[10px] uppercase tracking-[0.3em]">{k}</p>
                  <p className="mt-1 font-display text-lg text-foreground">{v}</p>
                </div>
              ))}
            </div>

            <a href="#cuenta" aria-label="Bajar a la cuenta regresiva" className="animate-bounce-soft mt-14 text-3xl text-pink-deep transition hover:text-blue-deep">
              ⌄
            </a>
          </section>

          <Marquee />

          {/* Cuenta regresiva */}
          <section id="cuenta" className="relative z-10 scroll-mt-10 px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Falta muy poco" title="Cuenta regresiva" />
              <Countdown />
            </Reveal>
          </section>

          {/* Cronograma en zigzag */}
          <section className="relative z-10 bg-powder-gradient px-6 py-24">
            <Reveal><SectionTitle kicker="Nuestro día" title="Cronograma" /></Reveal>
            <ol className="relative mx-auto max-w-3xl">
              <span aria-hidden className="absolute left-5 top-0 h-full w-px bg-blue-soft sm:left-1/2" />
              {EVENT.schedule.map((s, i) => {
                const left = i % 2 === 0;
                return (
                  <Reveal key={s.title} delay={i * 90}>
                    <li className={`relative mb-10 pl-16 sm:w-1/2 sm:pl-0 ${left ? "sm:pr-14 sm:text-right" : "sm:ml-auto sm:pl-14"}`}>
                      <span
                        className={`absolute left-5 top-0 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border bg-card text-lg shadow-soft sm:left-auto ${
                          left ? "border-pink-soft sm:right-0 sm:translate-x-1/2" : "border-blue-soft sm:left-0 sm:-translate-x-1/2"
                        }`}
                      >
                        {s.icon}
                      </span>
                      <p className={`text-xs uppercase tracking-[0.25em] ${left ? "text-pink-deep" : "text-blue-deep"}`}>{s.time}</p>
                      <p className="font-display text-xl text-foreground sm:text-2xl">{s.title}</p>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </section>

          {/* Dress code */}
          <section className="relative z-10 overflow-hidden px-6 py-24">
            <div aria-hidden className="animate-float absolute -right-20 top-10 h-64 w-64 rounded-full bg-pink-soft opacity-60 blur-3xl" />
            <Reveal className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
              <div className="relative mx-auto w-full max-w-sm -rotate-3 transition duration-500 hover:rotate-0">
                <div className="rounded-[1.5rem] border border-pink-soft bg-card p-3 pb-10 shadow-soft">
                  <img src={dressImg} alt="Inspiración de vestimenta blanca" width={1024} height={1280} loading="lazy" className="w-full rounded-[1rem] object-cover" />
                  <p className="text-reveal-gradient mt-3 text-center font-script text-3xl">blanco total</p>
                </div>
                <span className="animate-spin-slow absolute -right-6 -top-6 flex h-20 w-20 items-center justify-center rounded-full bg-reveal-gradient text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-soft">
                  dress code
                </span>
              </div>
              <div className="text-center md:text-left">
                <p className="text-reveal-gradient font-script text-4xl sm:text-5xl">Dress code</p>
                <h2 className="mt-2 font-display text-4xl font-medium tracking-wide text-foreground sm:text-6xl">
                  EL DRESS CODE
                  <br />
                  ES <span className="text-reveal-gradient">BLANCO</span>
                </h2>
                <p className="mt-5 text-lg font-light text-muted-foreground">Queremos que todos formen parte de esta celebración vistiendo de blanco.</p>
                <p className="mt-6 text-3xl">🤍 💗 💙</p>
              </div>
            </Reveal>
          </section>

          <Marquee />

          {/* Juegos */}
          <section className="relative z-10 bg-blush-gradient px-6 py-24">
            <Reveal><SectionTitle kicker="Diversión" title="¡A jugar!" /></Reveal>
            <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
              {EVENT.games.map((g, i) => (
                <Reveal key={g.title} delay={i * 100}>
                  <div
                    className={`group h-full rounded-3xl border bg-card p-6 text-center shadow-soft transition duration-500 hover:-translate-y-2 hover:rotate-1 ${
                      i % 2 ? "border-blue-soft" : "border-pink-soft"
                    }`}
                  >
                    <div className="text-4xl transition duration-500 group-hover:scale-125 group-hover:-rotate-12">{g.icon}</div>
                    <h3 className="mt-3 font-display text-2xl text-foreground">{g.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{g.text}</p>
                    {g.predict && (
                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => setPrediction("nino")}
                          className={`flex-1 rounded-full border py-2 text-sm transition ${
                            prediction === "nino" ? "scale-105 border-blue-deep bg-blue-soft text-blue-deep" : "border-input hover:border-blue-deep"
                          }`}
                        >
                          NIÑO 💙
                        </button>
                        <button
                          onClick={() => setPrediction("nina")}
                          className={`flex-1 rounded-full border py-2 text-sm transition ${
                            prediction === "nina" ? "scale-105 border-pink-deep bg-pink-soft text-pink-deep" : "border-input hover:border-pink-deep"
                          }`}
                        >
                          NIÑA 💗
                        </button>
                      </div>
                    )}
                    {g.predict && prediction && <p className="text-reveal-gradient animate-rise mt-3 font-script text-2xl">¡Predicción guardada en tu RSVP!</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Regalos */}
          <section className="relative z-10 px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Con cariño" title="Un regalito lleno de amor" />
              <p className="mx-auto max-w-xl text-center font-light text-muted-foreground">
                Tu compañía es nuestro mejor regalo, pero si deseas tener un detalle con nuestro bebé, aquí te dejamos algunas sugerencias.
              </p>
              <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
                {EVENT.gifts.map((g, i) => (
                  <div
                    key={g.label}
                    className={`rounded-3xl border bg-card p-6 text-center shadow-soft transition duration-500 hover:-translate-y-2 ${i % 2 ? "-rotate-1 border-blue-soft hover:rotate-0" : "rotate-1 border-pink-soft hover:rotate-0"}`}
                  >
                    <div className="text-3xl">🎁</div>
                    <p className="mt-2 font-display text-xl text-foreground">{g.label}</p>
                    {g.href ? (
                      <a
                        href={g.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`mt-3 inline-block text-sm uppercase tracking-widest underline-offset-4 hover:underline ${
                          i % 2 ? "text-blue-deep" : "text-pink-deep"
                        }`}
                      >
                        {g.detail}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm text-muted-foreground">{g.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* RSVP */}
          <section id="rsvp" className="relative z-10 bg-powder-gradient px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Te esperamos" title="Confirma tu asistencia" />
              <Rsvp prediction={prediction} setPrediction={setPrediction} />
            </Reveal>
          </section>

          {/* Ubicación */}
          <section className="relative z-10 px-6 py-24">
            <Reveal>
              <SectionTitle kicker="¿Dónde?" title="Ubicación" />
              <p className="text-center font-display text-2xl text-foreground">{EVENT.venue}</p>
              <p className="text-center text-muted-foreground">{EVENT.address}</p>
              <div className="mx-auto mt-8 max-w-3xl -rotate-1 overflow-hidden rounded-3xl border border-pink-soft shadow-soft transition duration-500 hover:rotate-0">
                <iframe title="Mapa del evento" src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} className="h-80 w-full" loading="lazy" />
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noreferrer" className="rounded-full bg-reveal-gradient px-8 py-3 text-sm uppercase tracking-[0.3em] text-primary-foreground shadow-soft transition hover:scale-105">Cómo llegar</a>
                <a href={`https://wa.me/${EVENT.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer" className="rounded-full border border-blue-deep px-8 py-3 text-sm uppercase tracking-[0.3em] text-blue-deep transition hover:bg-blue-soft">WhatsApp</a>
              </div>
            </Reveal>
          </section>

          {/* Cierre */}
          <section className="relative z-10 overflow-hidden bg-blush-gradient px-6 py-28 text-center">
            <div aria-hidden className="animate-float absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-soft opacity-60 blur-3xl" />
            {["💗", "⭐", "✨", "💙", "⭐"].map((e, i) => (
              <span key={i} className="animate-twinkle absolute text-2xl" style={{ left: `${10 + i * 20}%`, top: `${15 + (i % 2) * 60}%`, animationDelay: `${i * 0.5}s` }}>{e}</span>
            ))}
            <Reveal>
              <p className="text-reveal-gradient font-script text-4xl sm:text-5xl">{EVENT.parents}</p>
              <Divider />
              <p className="mx-auto max-w-2xl font-display text-3xl italic leading-snug text-foreground sm:text-4xl">
                “Sea niño o niña, ya es el amor más grande de nuestras vidas. ¡Gracias por acompañarnos en esta aventura!”
              </p>
              <a href="#rsvp" className="mt-10 inline-block rounded-full bg-reveal-gradient px-10 py-4 text-sm uppercase tracking-[0.3em] text-primary-foreground shadow-soft transition hover:scale-105">
                Confirmar asistencia
              </a>
            </Reveal>
          </section>
        </div>
      )}
    </main>
  );
}
