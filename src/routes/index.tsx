import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { EVENT } from "@/config/event";
import { Envelope } from "@/components/invite/Envelope";
import { MusicPlayer, type MusicHandle } from "@/components/invite/MusicPlayer";
import { Countdown } from "@/components/invite/Countdown";
import { Rsvp } from "@/components/invite/Rsvp";
import { FloatingDecor, Reveal, SectionTitle, Divider } from "@/components/invite/Decor";
import { Button } from "@/components/ui/button";
import { Copy, Check, Heart } from "lucide-react";
import scene0 from "@/assets/celebration-0.webp.asset.json";
import scene1 from "@/assets/celebration-1.webp.asset.json";
import scene2 from "@/assets/celebration-2.webp.asset.json";
import scene3 from "@/assets/celebration-3.webp.asset.json";
import scene4 from "@/assets/celebration-4.webp.asset.json";
import scene5 from "@/assets/celebration-5.webp.asset.json";
import outfit0 from "@/assets/white-outfit-0.webp.asset.json";
import outfit1 from "@/assets/white-outfit-1.webp.asset.json";
import outfit2 from "@/assets/white-outfit-2.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "¡Un pequeño milagro está en camino! · Carla y Julián" },
      { name: "description", content: "Revelación de género y baby shower de Carla y Julián. Confirma tu asistencia." },
      { property: "og:title", content: "¡Un pequeño milagro está en camino!" },
      { property: "og:description", content: "Revelación de género y baby shower de Carla y Julián." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SCENES = [scene0, scene1, scene2, scene3, scene4, scene5];
const OUTFITS = [outfit0, outfit1, outfit2];

const MARQUEE = ["¿Niño o niña?", "9 de enero de 2027", "Bienvenidos", "Revelación de género", EVENT.parents];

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
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const music = useRef<MusicHandle>(null);
  const mapsQuery = encodeURIComponent(`${EVENT.venue}, ${EVENT.address}`);
  const waText = encodeURIComponent(`¡Hola ${EVENT.parents}! Recibí la invitación a la revelación de género 🤍`);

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
            <span aria-hidden className="animate-sway absolute left-[8%] top-[18%] text-4xl sm:text-5xl">🎈</span>
            <span aria-hidden className="animate-sway absolute right-[10%] top-[24%] text-4xl sm:text-5xl" style={{ animationDelay: "1.4s" }}>☁️</span>
            <span aria-hidden className="animate-twinkle absolute bottom-[20%] left-[14%] text-3xl">✨</span>
            <span aria-hidden className="animate-twinkle absolute bottom-[28%] right-[16%] text-3xl" style={{ animationDelay: ".8s" }}>⭐</span>

            <p className="animate-rise rounded-full border border-pink-soft bg-card/70 px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-pink-deep shadow-soft backdrop-blur sm:text-xs">
              Revelación de género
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
              <p className="mb-8 text-center font-display text-xl text-foreground">{EVENT.dateLabel} · {EVENT.timeLabel}</p>
              <Countdown />
            </Reveal>
          </section>

          {/* Cronograma ilustrado */}
          <section className="relative z-10 border-y border-border/50 bg-background px-6 py-20">
            <Reveal><SectionTitle kicker="Nuestro día" title="Cronograma" />
              <p className="mb-12 text-center font-display text-2xl text-foreground">{EVENT.welcomeTitle}</p>
            </Reveal>
            <ol className="mx-auto grid max-w-5xl gap-x-12 gap-y-14 md:grid-cols-2">
              {EVENT.schedule.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={i * 70} className="flex items-start gap-4 sm:gap-6">
                    <img src={SCENES[i]?.url} alt={item.title} className="h-40 w-28 shrink-0 object-contain sm:h-48 sm:w-40" loading="lazy" />
                    <div className="pt-5">
                      <p className={`mb-2 text-xs font-medium ${i % 2 ? "text-blue-deep" : "text-pink-deep"}`}>{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="font-display text-2xl leading-tight text-foreground">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>

          {/* Dress code */}
          <section className="relative z-10 px-6 py-20 text-center">
            <Reveal>
              <SectionTitle kicker="Dress code" title="El dress code es blanco" />
              <p className="mx-auto max-w-xl text-muted-foreground">Queremos que todos formen parte de esta celebración vistiendo de blanco.</p>
              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 sm:gap-8">
                {OUTFITS.map((image, i) => (
                  <figure key={image.asset_id}>
                    <img src={image.url} alt={EVENT.outfitStyles[i]} className="aspect-[408/1285] w-full object-contain" loading="lazy" />
                    <figcaption className="mt-4 font-display text-base text-foreground sm:text-xl">{EVENT.outfitStyles[i]}</figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </section>

          <Marquee />

          {/* Deseos y predicción */}
          <section className="relative z-10 bg-powder-gradient px-6 py-20">
            <Reveal>
              <SectionTitle kicker="Con mucho cariño" title={EVENT.wishesTitle} />
              <p className="mx-auto max-w-xl text-center text-muted-foreground">{EVENT.wishesText}</p>
              <div className="mx-auto mt-8 max-w-xl">
                <label htmlFor="parents-message" className="mb-3 block font-display text-xl text-foreground">{EVENT.wishesLabel}</label>
                <textarea id="parents-message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={4} className="w-full rounded-lg border border-input bg-card p-4 text-foreground outline-none focus:ring-2 focus:ring-blue-soft" />
              </div>
              <h3 className="mt-12 text-center font-display text-3xl text-foreground">{EVENT.predictionTitle}</h3>
              <div className="mx-auto mt-6 flex max-w-sm gap-4">
                <Button variant="outline" onClick={() => setPrediction("nino")} aria-pressed={prediction === "nino"} className={`h-12 flex-1 ${prediction === "nino" ? "border-blue-deep bg-blue-soft text-blue-deep" : "border-blue-soft"}`}>NIÑO 💙</Button>
                <Button variant="outline" onClick={() => setPrediction("nina")} aria-pressed={prediction === "nina"} className={`h-12 flex-1 ${prediction === "nina" ? "border-pink-deep bg-pink-soft text-pink-deep" : "border-pink-soft"}`}>NIÑA 💗</Button>
              </div>
            </Reveal>
          </section>

          {/* Primera propina */}
          <section className="relative z-10 px-6 py-20 text-center">
            <Reveal>
              <SectionTitle kicker="Con amor" title="Un regalito lleno de amor" />
              <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground">{EVENT.tipText}</p>
              <div className="mx-auto mt-10 max-w-sm border-y border-border py-8">
                <Heart className="mx-auto size-7 text-pink-deep" />
                <h3 className="mt-4 font-script text-4xl text-foreground">{EVENT.tipTitle}</h3>
                <p className="mt-5 text-sm font-medium text-blue-deep">Yape</p>
                <p className="mt-2 font-display text-3xl text-foreground">{EVENT.yapeNumber}</p>
                <Button variant="outline" className="mt-5" onClick={async () => {
                  try { await navigator.clipboard.writeText(EVENT.yapeNumber); setCopied(true); window.setTimeout(() => setCopied(false), 2500); }
                  catch { setCopied(false); }
                }}>{copied ? <Check /> : <Copy />}{copied ? "Número copiado" : "Copiar número"}</Button>
              </div>
            </Reveal>
          </section>

          {/* RSVP */}
          <section id="rsvp" className="relative z-10 bg-powder-gradient px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Te esperamos" title="Confirma tu asistencia" />
              <Rsvp prediction={prediction} setPrediction={setPrediction} message={message} />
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
