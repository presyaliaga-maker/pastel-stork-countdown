import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  full_name: z.string().trim().min(2, "Escribe tu nombre y apellido").max(120),
  attending: z.boolean(),
  companions: z.number().int().min(0).max(10),
  message: z.string().trim().max(1000).optional(),
  prediction: z.enum(["nino", "nina"]).nullable(),
});

const field =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-none transition focus:border-pink-deep focus:ring-2 focus:ring-pink-soft";

export function Rsvp({ prediction, setPrediction }: { prediction: "nino" | "nina" | null; setPrediction: (p: "nino" | "nina") => void }) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<boolean | null>(null);
  const [companions, setCompanions] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | boolean>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (attending === null) return setError("Cuéntanos si asistirás");
    const parsed = schema.safeParse({ full_name: name, attending, companions: attending ? companions : 0, message: message || undefined, prediction });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
    setSending(true);
    const { error: err } = await supabase.from("rsvps").insert({ ...parsed.data, message: parsed.data.message ?? null });
    setSending(false);
    if (err) return setError("No pudimos guardar tu respuesta. Intenta de nuevo.");
    setDone(attending);
  };

  if (done !== null)
    return (
      <div className="animate-rise mx-auto max-w-md rounded-3xl border border-pink-soft bg-card p-10 text-center shadow-soft">
        <div className="animate-float text-5xl">{done ? "💗" : "🧸"}</div>
        <p className="text-reveal-gradient mt-4 font-script text-4xl">¡Gracias, {name.split(" ")[0]}!</p>
        <p className="mt-3 text-muted-foreground">
          {done ? "Tu asistencia quedó confirmada. ¡Nos hace muy felices celebrar contigo!" : "Te extrañaremos, gracias por avisarnos y por tu cariño."}
        </p>
      </div>
    );

  const choice = (active: boolean) =>
    `flex-1 rounded-xl border px-4 py-3 text-sm uppercase tracking-widest transition ${
      active ? "border-pink-deep bg-reveal-gradient text-primary-foreground" : "border-input bg-card text-foreground hover:border-blue-deep"
    }`;

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-5 rounded-3xl border border-blue-soft/70 bg-card/80 p-6 shadow-soft backdrop-blur sm:p-8">
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Nombre y apellido</label>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
      </div>
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">¿Asistirás al evento?</label>
        <div className="flex gap-3">
          <button type="button" className={choice(attending === true)} onClick={() => setAttending(true)}>Sí</button>
          <button type="button" className={choice(attending === false)} onClick={() => setAttending(false)}>No</button>
        </div>
      </div>
      {attending && (
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Número de acompañantes</label>
          <input type="number" min={0} max={10} className={field} value={companions} onChange={(e) => setCompanions(Math.max(0, Math.min(10, Number(e.target.value) || 0)))} />
        </div>
      )}
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Predicción: ¿niño o niña?</label>
        <div className="flex gap-3">
          <button type="button" onClick={() => setPrediction("nino")} className={`flex-1 rounded-xl border px-4 py-3 text-sm transition ${prediction === "nino" ? "border-blue-deep bg-blue-soft text-blue-deep" : "border-input bg-card hover:border-blue-deep"}`}>NIÑO 💙</button>
          <button type="button" onClick={() => setPrediction("nina")} className={`flex-1 rounded-xl border px-4 py-3 text-sm transition ${prediction === "nina" ? "border-pink-deep bg-pink-soft text-pink-deep" : "border-input bg-card hover:border-pink-deep"}`}>NIÑA 💗</button>
        </div>
      </div>
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Mensaje para los futuros papitos</label>
        <textarea rows={3} className={field} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button disabled={sending} className="w-full rounded-full bg-reveal-gradient py-4 text-sm font-medium uppercase tracking-[0.3em] text-primary-foreground shadow-soft transition hover:scale-[1.02] disabled:opacity-60">
        {sending ? "Enviando..." : "Confirmar asistencia"}
      </button>
    </form>
  );
}
