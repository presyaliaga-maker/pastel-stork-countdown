import { useState } from "react";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Heart, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParentsNames } from "@/components/invite/ParentsNames";
import { EVENT } from "@/config/event";
import { publishWish } from "@/lib/wishes.functions";
import { wishesQuery } from "@/lib/wishes-query";
import { wishInput } from "@/lib/wishes-schema";

export function Wishes({ guestName = "" }: { guestName?: string }) {
  const { data: wishes } = useSuspenseQuery(wishesQuery());
  const queryClient = useQueryClient();
  const publish = useServerFn(publishWish);
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);
  const mutation = useMutation({
    mutationFn: publish,
    onSuccess: async () => {
      setMessage("");
      await queryClient.invalidateQueries({ queryKey: ["public-wishes"] });
    },
  });
  return (
    <div className="mx-auto mt-8 max-w-xl">
      <form className="space-y-5 border-y border-pink-soft py-7" onSubmit={(event) => {
        event.preventDefault();
        const parsed = wishInput.safeParse({ guest_name: name, message });
        setInvalid(!parsed.success);
        if (parsed.success) mutation.mutate({ data: parsed.data });
      }}>
        <div>
          <label htmlFor="wish-name" className="mb-2 block text-sm font-medium">{EVENT.wishesNameLabel}</label>
          <input id="wish-name" required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-blue-soft" />
        </div>
        <div>
          <label htmlFor="parents-message" className="mb-3 block font-display text-2xl"><ParentsNames text={EVENT.wishesLabel} /></label>
          <textarea id="parents-message" required value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={4} className="w-full rounded-md border border-input bg-card p-4 outline-none focus:ring-2 focus:ring-blue-soft" />
        </div>
        <p className="text-sm text-muted-foreground">{EVENT.wishesNotice}</p>
        {(invalid || mutation.isError) && <p role="alert" className="text-sm text-destructive">{EVENT.wishesError}</p>}
        {mutation.isSuccess && <p role="status" className="text-sm text-blue-deep">{EVENT.wishesSuccess}</p>}
        <Button type="submit" disabled={mutation.isPending} className="h-auto w-full gap-3 rounded-full bg-reveal-gradient py-4 text-base text-primary-foreground"><Send className={mutation.isPending ? "animate-pulse" : ""} />{EVENT.wishesSubmit}</Button>
      </form>
      <div className="mt-8 space-y-5" aria-live="polite">
        {wishes.length === 0 && <p className="text-center text-sm text-muted-foreground">{EVENT.wishesEmpty}</p>}
        {wishes.map((wish, index) => (
          <article key={wish.id} className={`rounded-lg border bg-card p-5 ${index % 2 ? "border-blue-soft" : "border-pink-soft"}`}>
            <div className="flex items-center gap-2"><Heart className={`size-4 ${index % 2 ? "text-blue-deep" : "text-pink-deep"}`} strokeWidth={1.5} /><h3 className="break-words font-display text-xl font-semibold">{wish.guest_name}</h3></div>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{wish.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}