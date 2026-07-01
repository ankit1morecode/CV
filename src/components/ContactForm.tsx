import { useState } from "react";
import { z } from "zod";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "A bit more, please").max(2000),
});

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setStatus("sending");
    const { error: dbError } = await supabase.from("contact_messages").insert(parsed.data);
    if (dbError) {
      setStatus("error");
      setError("Couldn't send — try email instead.");
      return;
    }
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          maxLength={100}
          className="rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm outline-none transition-smooth focus:border-primary"
          required
        />
        <input
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          maxLength={255}
          className="rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm outline-none transition-smooth focus:border-primary"
          required
        />
      </div>
      <textarea
        placeholder="What's on your mind?"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        maxLength={2000}
        rows={4}
        className="resize-none rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm outline-none transition-smooth focus:border-primary"
        required
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Usually replies within 24 hours.</p>
        <button
          type="submit"
          disabled={status === "sending" || status === "sent"}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.03] disabled:opacity-60 disabled:hover:scale-100"
        >
          {status === "sending" ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
          ) : status === "sent" ? (
            <><CheckCircle2 className="h-4 w-4" /> Message sent</>
          ) : (
            <><Send className="h-4 w-4" /> Send message</>
          )}
        </button>
      </div>
    </form>
  );
}
