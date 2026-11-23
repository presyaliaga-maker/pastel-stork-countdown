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
    }, 1900);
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
          <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center bg-soft-gradient px-6 py-20 text-center">
            <div className="mb-6 flex gap-4 text-3xl">
              <span className="animate-float">🎈</span>
              <span className="animate-float" style={{ animationDelay: "1s" }}>🧸</span>
              <span className="animate-float" style={{ animationDelay: "2s" }}>🎈</span>
            </div>
            <p className="font-script text-4xl text-gold sm:text-5xl">{EVENT.parents}</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-foreground sm:text-7xl">
              ¡Un pequeño milagro está en camino!
            </h1>
            <Divider />
            <p className="max-w-xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
              Queremos compartir contigo uno de los momentos más especiales de nuestras vidas: celebrar la llegada de nuestro bebé y descubrir juntos si será niño o niña.
            </p>
            <div className="mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
              {[["Fecha", EVENT.dateLabel], ["Hora", EVENT.timeLabel], ["Lugar", EVENT.venue]].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-gold-soft/60 bg-card/80 p-4 shadow-soft">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{k}</p>
                  <p className="mt-1 font-display text-lg text-foreground">{v}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cuenta regresiva */}
          <section className="relative z-10 px-6 py-20">
            <Reveal>
              <SectionTitle kicker="Falta muy poco" title="Cuenta regresiva" />
              <Countdown />
            </Reveal>
          </section>

          {/* Cronograma */}
          <section className="relative z-10 bg-secondary/50 px-6 py-20">
            <Reveal><SectionTitle kicker="Nuestro día" title="Cronograma" /></Reveal>
            <ol className="relative mx-auto max-w-xl border-l border-gold-soft pl-8">
              {EVENT.schedule.map((s, i) => (
                <Reveal key={s.title} delay={i * 90}>
                  <li className="relative mb-8">
                    <span className="absolute -left-[3.05rem] flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft bg-card text-lg shadow-soft">{s.icon}</span>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold">{s.time}</p>
                    <p className="font-display text-xl text-foreground sm:text-2xl">{s.title}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </section>

          {/* Dress code */}
          <section className="relative z-10 px-6 py-20">
            <Reveal className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
              <img src={dressImg} alt="Inspiración de vestimenta blanca" width={1024} height={1280} loading="lazy" className="w-full rounded-[2rem] object-cover shadow-soft" />
              <div className="text-center md:text-left">
                <p className="font-script text-4xl text-gold">Dress code</p>
                <h2 className="mt-2 font-display text-4xl font-medium tracking-wide text-foreground sm:text-5xl">EL DRESS CODE ES BLANCO</h2>
                <p className="mt-5 text-lg font-light text-muted-foreground">Queremos que todos formen parte de esta celebración vistiendo de blanco.</p>
                <p className="mt-6 text-3xl">🤍 ☁️ 🤍</p>
              </div>
            </Reveal>
          </section>

          {/* Juegos */}
          <section className="relative z-10 bg-secondary/50 px-6 py-20">
            <Reveal><SectionTitle kicker="Diversión" title="¡A jugar!" /></Reveal>
            <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
              {EVENT.games.map((g, i) => (
                <Reveal key={g.title} delay={i * 100}>
                  <div className="group h-full rounded-3xl border border-gold-soft/60 bg-card p-6 text-center shadow-soft transition duration-500 hover:-translate-y-2">
                    <div className="text-4xl transition duration-500 group-hover:scale-125">{g.icon}</div>
                    <h3 className="mt-3 font-display text-2xl text-foreground">{g.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{g.text}</p>
                    {g.predict && (
                      <div className="mt-5 flex gap-3">
                        <button onClick={() => setPrediction("nino")} className={`flex-1 rounded-full border py-2 text-sm transition ${prediction === "nino" ? "border-blue bg-blue-soft scale-105" : "border-input hover:border-blue"}`}>NIÑO 💙</button>
                        <button onClick={() => setPrediction("nina")} className={`flex-1 rounded-full border py-2 text-sm transition ${prediction === "nina" ? "border-pink bg-pink-soft scale-105" : "border-input hover:border-pink"}`}>NIÑA 💗</button>
                      </div>
                    )}
                    {g.predict && prediction && <p className="animate-rise mt-3 font-script text-2xl text-gold">¡Predicción guardada en tu RSVP!</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Regalos */}
          <section className="relative z-10 px-6 py-20">
            <Reveal>
              <SectionTitle kicker="Con cariño" title="Un regalito lleno de amor" />
              <p className="mx-auto max-w-xl text-center font-light text-muted-foreground">
                Tu compañía es nuestro mejor regalo, pero si deseas tener un detalle con nuestro bebé, aquí te dejamos algunas sugerencias.
              </p>
              <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
                {EVENT.gifts.map((g) => (
                  <div key={g.label} className="rounded-3xl border border-gold-soft/60 bg-card p-6 text-center shadow-soft">
                    <div className="text-3xl">🎁</div>
                    <p className="mt-2 font-display text-xl text-foreground">{g.label}</p>
                    {g.href ? (
                      <a href={g.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm uppercase tracking-widest text-gold underline-offset-4 hover:underline">{g.detail}</a>
                    ) : (
                      <p className="mt-2 text-sm text-muted-foreground">{g.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* RSVP */}
          <section id="rsvp" className="relative z-10 bg-secondary/50 px-6 py-20">
            <Reveal>
              <SectionTitle kicker="Te esperamos" title="Confirma tu asistencia" />
              <Rsvp prediction={prediction} setPrediction={setPrediction} />
            </Reveal>
          </section>

          {/* Ubicación */}
          <section className="relative z-10 px-6 py-20">
            <Reveal>
              <SectionTitle kicker="¿Dónde?" title="Ubicación" />
              <p className="text-center font-display text-2xl text-foreground">{EVENT.venue}</p>
              <p className="text-center text-muted-foreground">{EVENT.address}</p>
              <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl border border-gold-soft shadow-soft">
                <iframe title="Mapa del evento" src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} className="h-80 w-full" loading="lazy" />
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noreferrer" className="rounded-full bg-gold-gradient px-8 py-3 text-sm uppercase tracking-[0.3em] text-primary-foreground shadow-soft transition hover:scale-105">Cómo llegar</a>
                <a href={`https://wa.me/${EVENT.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer" className="rounded-full border border-gold px-8 py-3 text-sm uppercase tracking-[0.3em] text-foreground transition hover:bg-secondary">WhatsApp</a>
              </div>
            </Reveal>
          </section>

          {/* Cierre */}
          <section className="relative z-10 overflow-hidden bg-soft-gradient px-6 py-28 text-center">
            {["⭐", "🤍", "✨", "🤍", "⭐"].map((e, i) => (
              <span key={i} className="animate-twinkle absolute text-2xl" style={{ left: `${10 + i * 20}%`, top: `${15 + (i % 2) * 60}%`, animationDelay: `${i * 0.5}s` }}>{e}</span>
            ))}
            <Reveal>
              <p className="mx-auto max-w-2xl font-display text-3xl italic leading-snug text-foreground sm:text-4xl">
                “Sea niño o niña, ya es el amor más grande de nuestras vidas. ¡Gracias por acompañarnos en esta aventura!”
              </p>
              <p className="mt-8 font-script text-4xl text-gold">{EVENT.parents}</p>
            </Reveal>
          </section>
        </div>
      )}
    </main>
  );
}
