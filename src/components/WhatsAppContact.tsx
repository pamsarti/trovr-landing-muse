import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { MessageCircle, X } from "lucide-react";

export function contactMessage(name: string, original: string, path: string, source: string) {
  const topic = original.replace(/^Oi, Pamela!\s*/i, "").replace(/^Olá, Trovr!\s*/i, "").replace(/^Oi, Trovr!\s*/i, "");
  const interest = path === "/viagem" ? "Quero saber mais sobre um roteiro personalizado para a minha viagem!" : topic.includes("Instagram") ? "Quero conhecer as próximas trips!" : topic;
  const page = path === "/" ? "inicial" : path === "/trips" ? "de viagens" : path === "/viagem" ? "de roteiro personalizado" : path === "/about" ? "sobre a Trovr" : path.startsWith("/trips/") ? "desta viagem" : "de contato";
  const origin = source === "instagram" ? "Vim pelo Instagram. " : path === "/links" ? "Vim pela central de links da Trovr. " : `Vim pelo site da Trovr, na página ${page}. `;
  return `Oi, Trovr! Sou ${name.trim()}. ${origin}${interest}`;
}

export function WhatsAppContact() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const [pending, setPending] = useState<{ href: string; source: string; path: string } | null>(null);
  const [name, setName] = useState("");
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source")?.toLowerCase();
    if (utm === "instagram" || utm === "ig") {
      try { sessionStorage.setItem("trovr-contact-source", "instagram"); } catch { /* Session storage is optional. */ }
    }
    const handle = (event: MouseEvent) => {
      const anchor = (event.target as Element)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || event.defaultPrevented || event.button !== 0) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.hostname !== "wa.me" || url.pathname !== "/5511936215678") return;
      event.preventDefault();
      let source = window.location.pathname === "/links" ? "instagram" : "";
      try { source = sessionStorage.getItem("trovr-contact-source") ?? source; } catch { /* Use the current page. */ }
      opener.current = anchor;
      setPending({ href: url.href, source, path: window.location.pathname });
    };
    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, [pathname]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!pending || !name.trim()) return;
    const url = new URL(pending.href);
    url.searchParams.set("text", contactMessage(name, url.searchParams.get("text") ?? "Quero conversar sobre uma viagem!", pending.path, pending.source));
    window.location.assign(url.href);
  }
  return <Dialog.Root open={Boolean(pending)} onOpenChange={open => { if (!open) setPending(null); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
      <Dialog.Content className="trovr-public experience-site contact-name-dialog" onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus(); }}>
        <Dialog.Close className="contact-name-close" aria-label="Fechar"><X size={22} /></Dialog.Close>
        <p className="experience-label">Uma conversa com a Trovr</p>
        <Dialog.Title className="contact-name-title">Como podemos te chamar?</Dialog.Title>
        <Dialog.Description className="experience-lead">Conta seu nome pra gente continuar esse papo no WhatsApp.</Dialog.Description>
        <form onSubmit={submit} className="mt-7">
          <label htmlFor="contact-name" className="block mb-2">Seu nome</label>
          <input id="contact-name" className="form-field" autoComplete="given-name" value={name} onChange={event => setName(event.target.value)} required maxLength={80} pattern=".*\S.*" placeholder="Digite seu nome" />
          <button type="submit" className="experience-button contact-name-submit"><MessageCircle size={20} aria-hidden="true" />Continuar no WhatsApp</button>
          <p className="mt-4 text-sm text-stone">Você confere a mensagem no WhatsApp antes de enviar.</p>
        </form>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
