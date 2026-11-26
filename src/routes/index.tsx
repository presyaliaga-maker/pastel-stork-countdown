import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type ComponentType } from "react";
import {
  ArrowDown,
  Baby,
  CalendarDays,
  Check,
  Clapperboard,
  Clock3,
  Cloud,
  Copy,
  Gift,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  PartyPopper,
  Sparkles,
  Star,
  UsersRound,
  Utensils,
} from "lucide-react";
import { EVENT } from "@/config/event";
import { Envelope } from "@/components/invite/Envelope";
import { MusicPlayer, type MusicHandle } from "@/components/invite/MusicPlayer";
import { Countdown } from "@/components/invite/Countdown";
import { Rsvp } from "@/components/invite/Rsvp";
import { ImageCarousel } from "@/components/invite/ImageCarousel";
import { FloatingDecor, Reveal, SectionTitle, Divider } from "@/components/invite/Decor";
import { Button } from "@/components/ui/button";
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
      { title: `¡Un pequeño milagro está en camino! · ${EVENT.parents}` },
      { name: "description", content: `Revelación de género y baby shower de ${EVENT.parents}. Confirma tu asistencia.` },
      { property: "og:title", content: "¡Un pequeño milagro está en camino!" },
      { property: "og:description", content: `Revelación de género y baby shower de ${EVENT.parents}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SCENES = [scene0, scene1, scene2, scene3, scene4, scene5];
const OUTFITS = [outfit0, outfit1, outfit2];
const MARQUEE = ["¿Niño o niña?", "9 de enero de 2027", "Bienvenidos", "Revelación de género", EVENT.parents];
const SCHEDULE_ICONS = [UsersRound, Heart, Clapperboard, Sparkles, Gift, Utensils];

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

function IconBadge({ icon: IconComponent, tone = "pink", className = "" }: { icon: Icon; tone?: "pink" | "blue"; className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full border ${tone === "pink" ? "border-pink-soft bg-pink-soft text-pink-deep" : "border-blue-soft bg-blue-soft text-blue-deep"} ${className}`}>
      <IconComponent className="size-5" strokeWidth={1.5} />
    </span>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative z-20 -my-5 -rotate-1 overflow-hidden border-y border-border/50 bg-reveal-gradient py-3 shadow-soft">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap pr-8">
        {[...row, ...row].map((text, index) => (
          <span key={index} className="flex items-center gap-8 text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground sm:text-sm">
            {text} <Sparkles className="size-4" strokeWidth={1.4} />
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
    window.setTimeout(() => {
      setOpened(true);
      window.scrollTo({ top: 0 });
    }, 2600);
  };

  const details: { label: string; value: string; icon: Icon; tone: "pink" | "blue" }[] = [
    { label: "Fecha", value: EVENT.dateLabel, icon: CalendarDays, tone: "pink" },
    { label: "Hora", value: EVENT.timeLabel, icon: Clock3, tone: "blue" },
    { label: "Lugar", value: EVENT.venue, icon: MapPin, tone: "pink" },
  ];

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <MusicPlayer ref={music} visible={opened} />
      {!opened ? (
        <Envelope onOpen={open} />
      ) : (
        <div className="animate-rise">
          <FloatingDecor />

          <section className="bg-balanced relative z-10 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
            <Cloud className="animate-sway absolute left-[6%] top-[16%] size-12 text-pink-deep/50 sm:size-16" strokeWidth={1} />
            <Star className="animate-twinkle absolute right-[8%] top-[20%] size-10 text-blue-deep/50 sm:size-14" strokeWidth={1} />
            <Heart className="animate-twinkle absolute bottom-[18%] left-[10%] size-8 text-pink-deep/40" strokeWidth={1} />
            <Sparkles className="animate-twinkle absolute bottom-[24%] right-[12%] size-9 text-blue-deep/40" strokeWidth={1} />

            <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-pink-soft bg-card px-5 py-2 text-[10px] uppercase tracking-[0.3em] text-pink-deep shadow-soft sm:text-xs">
              <Baby className="size-4" strokeWidth={1.5} /> Revelación de género
            </p>
            <p className="text-reveal-gradient animate-rise mt-8 font-script text-5xl leading-none sm:text-7xl" style={{ animationDelay: ".15s" }}>
              {EVENT.parents}
            </p>
            <h1 className="animate-rise mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.05] text-foreground sm:text-8xl" style={{ animationDelay: ".3s" }}>
              ¡Un pequeño <em className="text-reveal-gradient font-script not-italic">milagro</em><br />está en camino!
            </h1>
            <div className="animate-rise mt-8 flex items-center gap-3" style={{ animationDelay: ".45s" }}>
              <span className="rounded-full border border-blue-soft bg-blue-soft px-6 py-2 font-display text-lg tracking-wide text-blue-deep shadow-soft transition duration-300 hover:-rotate-3 hover:scale-105">NIÑO 💙</span>
              <span className="text-reveal-gradient font-script text-3xl">o</span>
              <span className="rounded-full border border-pink-soft bg-pink-soft px-6 py-2 font-display text-lg tracking-wide text-pink-deep shadow-soft transition duration-300 hover:rotate-3 hover:scale-105">NIÑA 💗</span>
            </div>
            <p className="animate-rise mt-8 max-w-xl rounded-2xl bg-card/80 p-4 text-base font-light leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: ".6s" }}>
              Queremos compartir contigo uno de los momentos más especiales de nuestras vidas: celebrar la llegada de nuestro bebé y descubrir juntos si será niño o niña.
            </p>

            <div className="animate-rise mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-3" style={{ animationDelay: ".75s" }}>
              {details.map(({ label, value, icon, tone }, index) => (
                <div key={label} className={`rounded-2xl border bg-card p-5 text-left shadow-soft transition duration-500 hover:rotate-0 hover:scale-105 ${tone === "pink" ? "border-pink-soft" : "border-blue-soft"} ${index === 0 ? "-rotate-2" : index === 1 ? "rotate-1 sm:translate-y-3" : "-rotate-1"}`}>
                  <div className="flex items-center gap-3">
                    <IconBadge icon={icon} tone={tone} className="size-10" />
                    <p className={`text-[10px] uppercase tracking-[0.25em] ${tone === "pink" ? "text-pink-deep" : "text-blue-deep"}`}>{label}</p>
                  </div>
                  <p className="mt-3 font-display text-lg leading-tight text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <a href="#cuenta" aria-label="Bajar a la cuenta regresiva" className="animate-bounce-soft mt-12 rounded-full border border-pink-soft bg-card p-3 text-pink-deep shadow-soft transition hover:text-blue-deep">
              <ArrowDown className="size-5" />
            </a>
          </section>

          <Marquee />

          <section id="cuenta" className="relative z-10 scroll-mt-10 bg-background px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Falta muy poco" title="Cuenta regresiva" />
              <p className="mb-8 text-center font-display text-xl text-foreground">{EVENT.dateLabel} · {EVENT.timeLabel}</p>
              <Countdown />
            </Reveal>
          </section>

          <section className="relative z-10 border-y border-pink-soft/60 bg-pink-soft/45 px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Nuestro día" title="Cronograma" />
              <p className="text-center font-display text-2xl text-foreground">{EVENT.welcomeTitle}</p>
            </Reveal>
            <div className="mx-auto mt-12 grid max-w-6xl items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <Reveal className="lg:sticky lg:top-8">
                <ImageCarousel
                  label="Momentos del cronograma"
                  images={EVENT.schedule.map((item, index) => ({ src: SCENES[index]?.url ?? "", alt: item.title }))}
                />
                <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">Las imágenes cambian en un mismo marco</p>
              </Reveal>
              <ol className="relative space-y-5 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-blue-soft">
                {EVENT.schedule.map((item, index) => {
                  const ScheduleIcon = SCHEDULE_ICONS[index] ?? PartyPopper;
                  const tone = index % 2 ? "blue" : "pink";
                  return (
                    <li key={item.title}>
                      <Reveal delay={index * 60}>
                        <article className="relative flex gap-4 rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-1 sm:gap-5 sm:p-6">
                          <IconBadge icon={ScheduleIcon} tone={tone} className="relative z-10 size-12 border-4 border-card" />
                          <div>
                            <p className={`text-[10px] font-medium uppercase tracking-[0.2em] ${tone === "pink" ? "text-pink-deep" : "text-blue-deep"}`}>Momento {String(index + 1).padStart(2, "0")}</p>
                            <h3 className="mt-1 font-display text-2xl leading-tight text-foreground">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                          </div>
                        </article>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          <section className="relative z-10 border-b border-blue-soft/60 bg-blue-soft/40 px-6 py-24">
            <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
              <Reveal className="text-center md:text-left">
                <SectionTitle kicker="Dress code" title="El dress code es blanco" />
                <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground md:mx-0">Queremos que todos formen parte de esta celebración vistiendo de blanco.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                  {EVENT.outfitStyles.map((style, index) => (
                    <span key={style} className={`rounded-full border bg-card px-4 py-2 font-display text-base ${index % 2 ? "border-blue-soft text-blue-deep" : "border-pink-soft text-pink-deep"}`}>{style}</span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={120}>
                <ImageCarousel
                  label="Ideas de vestimenta blanca"
                  images={OUTFITS.map((image, index) => ({ src: image.url, alt: EVENT.outfitStyles[index] ?? "Vestimenta blanca" }))}
                  className="mx-auto max-w-md -rotate-1 transition duration-500 hover:rotate-0"
                />
              </Reveal>
            </div>
          </section>

          <Marquee />

          <section className="relative z-10 bg-background px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Con mucho cariño" title={EVENT.wishesTitle} />
              <p className="mx-auto max-w-xl text-center text-muted-foreground">{EVENT.wishesText}</p>
              <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-pink-soft bg-pink-soft/30 p-5 sm:p-7">
                <label htmlFor="parents-message" className="mb-3 flex items-center gap-2 font-display text-xl text-foreground">
                  <MessageCircle className="size-5 text-pink-deep" strokeWidth={1.5} /> {EVENT.wishesLabel}
                </label>
                <textarea id="parents-message" value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1000} rows={4} className="w-full rounded-xl border border-input bg-card p-4 text-foreground outline-none focus:ring-2 focus:ring-blue-soft" />
              </div>
              <h3 className="mt-12 text-center font-display text-3xl text-foreground">{EVENT.predictionTitle}</h3>
              <div className="mx-auto mt-6 flex max-w-sm gap-4">
                <Button variant="outline" onClick={() => setPrediction("nino")} aria-pressed={prediction === "nino"} className={`h-12 flex-1 ${prediction === "nino" ? "border-blue-deep bg-blue-soft text-blue-deep" : "border-blue-soft"}`}>NIÑO 💙</Button>
                <Button variant="outline" onClick={() => setPrediction("nina")} aria-pressed={prediction === "nina"} className={`h-12 flex-1 ${prediction === "nina" ? "border-pink-deep bg-pink-soft text-pink-deep" : "border-pink-soft"}`}>NIÑA 💗</Button>
              </div>
            </Reveal>
          </section>

          <section className="relative z-10 border-y border-pink-soft/60 bg-pink-soft/40 px-6 py-24 text-center">
            <Reveal>
              <SectionTitle kicker="Con amor" title="Un regalito lleno de amor" />
              <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground">{EVENT.tipText}</p>
              <div className="mx-auto mt-10 max-w-sm rounded-3xl border border-blue-soft bg-card px-8 py-9 shadow-soft">
                <IconBadge icon={Heart} tone="pink" className="mx-auto size-14" />
                <h3 className="mt-4 font-script text-4xl text-foreground">{EVENT.tipTitle}</h3>
                <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-blue-deep">Yape</p>
                <p className="mt-2 font-display text-3xl text-foreground">{EVENT.yapeNumber}</p>
                <Button variant="outline" className="mt-5 rounded-full" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(EVENT.yapeNumber);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2500);
                  } catch {
                    setCopied(false);
                  }
                }}>
                  {copied ? <Check /> : <Copy />}{copied ? "Número copiado" : "Copiar número"}
                </Button>
              </div>
            </Reveal>
          </section>

          <section id="rsvp" className="relative z-10 bg-blue-soft/40 px-6 py-24">
            <Reveal>
              <SectionTitle kicker="Te esperamos" title="Confirma tu asistencia" />
              <Rsvp prediction={prediction} setPrediction={setPrediction} message={message} />
            </Reveal>
          </section>

          <section className="relative z-10 bg-background px-6 py-24">
            <Reveal>
              <SectionTitle kicker="¿Dónde?" title="Ubicación" />
              <div className="flex items-center justify-center gap-3">
                <IconBadge icon={MapPin} tone="blue" className="size-11" />
                <div className="text-left">
                  <p className="font-display text-2xl text-foreground">{EVENT.venue}</p>
                  <p className="text-muted-foreground">{EVENT.address}</p>
                </div>
              </div>
              <div className="mx-auto mt-8 max-w-3xl -rotate-1 overflow-hidden rounded-3xl border border-blue-soft bg-card p-2 shadow-soft transition duration-500 hover:rotate-0">
                <iframe title="Mapa del evento" src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} className="h-80 w-full rounded-2xl" loading="lazy" />
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-reveal-gradient px-8 py-3 text-sm uppercase tracking-[0.25em] text-primary-foreground shadow-soft transition hover:scale-105">
                  <Navigation className="size-4" /> Cómo llegar
                </a>
                <a href={`https://wa.me/${EVENT.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-blue-deep bg-card px-8 py-3 text-sm uppercase tracking-[0.25em] text-blue-deep transition hover:bg-blue-soft">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </section>

          <section className="bg-balanced relative z-10 overflow-hidden px-6 py-28 text-center">
            {[Heart, Star, Sparkles, Heart, Star].map((DecorIcon, index) => (
              <DecorIcon
                key={index}
                className={`animate-twinkle absolute size-7 ${index % 2 ? "text-blue-deep/45" : "text-pink-deep/45"}`}
                strokeWidth={1.2}
                style={{ left: `${8 + index * 21}%`, top: `${16 + (index % 2) * 62}%`, animationDelay: `${index * 0.45}s` }}
              />
            ))}
            <Reveal>
              <p className="text-reveal-gradient font-script text-4xl sm:text-5xl">{EVENT.parents}</p>
              <Divider />
              <p className="mx-auto max-w-2xl rounded-3xl bg-card/80 p-6 font-display text-3xl italic leading-snug text-foreground sm:text-4xl">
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
