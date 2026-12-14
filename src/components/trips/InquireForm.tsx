import { useState, type FormEvent } from "react";
import { useT } from "@/i18n/useT";
import { ContactChannels } from "@/components/ContactChannels";
import { TripCard } from "./TripsChrome";
import { bookableExperiences } from "@/lib/trip-presentation";

export function InquireForm({
  tripId,
  tripName,
  operator,
  soon = false,
  anchorId,
}: {
  tripId?: string;
  tripName?: string;
  operator?: string;
  soon?: boolean;
  anchorId?: string;
}) {
  const t = useT();
  const [company, setCompany] = useState("");
  const [receipt, setReceipt] = useState<{ tripName: string | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    // Submit to Netlify Forms: form-encoded POST to the STATIC "/__forms.html"
    // path (not "/", which the SSR function owns and would swallow, returning a
    // 200 HTML page that looks like success). Static paths are served before the
    // SSR catch-all, so Netlify's form pipeline actually captures the submission.
    const data = new FormData(e.currentTarget);
    data.set("source_page", typeof window !== "undefined" ? window.location.href : "");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      // Proof of a real capture: Netlify's form pipeline answers with its
      // "Your form submission has been received" success page (and/or a 303
      // redirect to it). A plain 200 that echoes our own static __forms.html —
      // what `vite dev` returns locally, since it has no form backend, and what
      // the SSR function would return if it intercepted the POST — is NOT a
      // capture, so we must not show the success state.
      const body = await res.text();
      const captured =
        res.ok && (res.redirected || /form submission has been received/i.test(body));
      if (!captured) throw new Error("Not captured by Netlify Forms");
      setReceipt({ tripName: data.get("trip_name")?.toString() ?? null });
    } catch {
      setError(t.inquiry.error);
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    const selected = bookableExperiences.find(
      ({ trip, presentation }) => tripId ? trip.id === tripId : presentation.title === receipt.tripName,
    );
    const recommendations = selected ? [selected] : bookableExperiences;

    return (
      <section id={anchorId ?? (tripId ? "interesse" : "contato")} className="mt-12 scroll-mt-24">
        <div role="status" className="rounded-2xl bg-[#e6ebdf] px-6 py-9 text-center sm:px-10">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">{t.inquiry.success}</h2>
          <p className="mt-3 text-stone">{t.inquiry.nextStep}</p>
        </div>
        {recommendations.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-5 font-serif text-2xl text-ink">
              {selected ? t.inquiry.exploreSelected : t.inquiry.exploreTrips}
            </h3>
            <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
              {recommendations.map(({ trip }) => (
                <TripCard key={trip.id} trip={trip} presentation />
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <form
      name="inquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      id={anchorId ?? (tripId ? "interesse" : "contato")}
      className="experience-form mt-12"
    >
      <input type="hidden" name="form-name" value="inquiry" />
      {tripId && <input type="hidden" name="trip_id" value={tripId} />}
      {tripName && <input type="hidden" name="trip_name" value={tripName} />}
      {operator && <input type="hidden" name="operator" value={operator} />}
      <p className="hidden">
        <label>
          Não preencha este campo: <input name="bot-field" />
        </label>
      </p>
      <h2>{soon ? "Receba novidades sobre o kitesurf a bordo" : tripId ? "Vamos falar sobre essa experiência?" : "Conte o que você quer viver"}</h2>
      <p className="mt-3 text-stone">{soon ? "Deixe seu contato para receber novidades quando a viagem ganhar forma." : "Compartilhe o que você tem em mente. A conversa começa com a experiência que você quer viver."}</p>
      {!soon && <ContactChannels context={tripName} whatsappOnly />}
      <div className="mt-6 grid gap-4">
        <Field name="name" label="Nome" required />
        <Field name="email" label="E-mail" type="email" required />
        <Field name="phone" label="WhatsApp com DDD" type="tel" required />
        {!soon && (
          <>
            {!tripId && (
              <label>Qual experiência chamou sua atenção?
                <select name="trip_name" className="experience-field">
                  <option>Ainda estou explorando</option>
                  {bookableExperiences.map(({ trip, presentation }) => (
                    <option key={trip.id}>{presentation.title}</option>
                  ))}
                </select>
              </label>
            )}
            <label>Como você pensa em viajar?
              <select name="company" className="experience-field" value={company} onChange={(event) => setCompany(event.target.value)} required>
                <option value="">Escolha uma opção</option>
                <option>Vou por conta própria</option>
                <option>Já tenho um grupo</option>
                <option>Tenho interesse em viajar com outras pessoas</option>
              </select>
            </label>
            {company === "Já tenho um grupo" && (
              <label>Quantas pessoas, aproximadamente?
                <input name="group_size" type="number" min={2} className="experience-field" />
              </label>
            )}
            <Field name="when" label="Quando você pensa em ir? (opcional)" placeholder="Ex.: no segundo semestre ou tenho flexibilidade" />
            <label>O que mais quer contar? (opcional)
              <textarea name="about" rows={2} className="experience-field" />
            </label>
          </>
        )}
      </div>
      {tripId && !soon && (
        <p className="mt-5 text-sm text-stone">
          Depois do envio, a Trovr entra em contato por e-mail para conversar sobre a época, como você quer viajar e os próximos passos.
        </p>
      )}
      {error && <p className="mt-4 text-sm text-red-600">{t.inquiry.error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="mt-8 w-full border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
      >
        {submitting ? t.inquiry.sending : soon ? "Quero receber novidades" : "Enviar meu interesse"}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={"inquiry-" + name} className="text-[11px] uppercase tracking-[0.2em] text-stone">{label}</label>
      <input
        id={"inquiry-" + name}
        name={name}
        type={type}
        autoComplete={type === "tel" ? "tel" : undefined}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full border border-stone/30 bg-transparent px-3 py-2 font-serif text-base text-ink focus:border-ink focus:outline-none"
      />
    </div>
  );
}
