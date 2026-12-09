import { MessageCircle } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: "Próximas experiências e contatos | Trovr" },
      { name: "description", content: "Conheça as expedições da Trovr nas Maldivas e no Egito, planeje seu roteiro e fale com a Trovr." },
    ],
    links: [{ rel: "canonical", href: "https://trovr.com.br/links" }],
  }),
  component: LinksPage,
});

const links = [
  { title: "Kite Safari nas Maldivas", detail: "26 set – 3 out · 2027", href: "/trips/kite-safari-maldivas-2027?utm_source=instagram&utm_medium=bio&utm_content=maldivas", id: "maldivas" },
  { title: "Kite Safari no Egito", detail: "11 – 18 set · 2027", href: "/trips/kite-safari-egito-2027?utm_source=instagram&utm_medium=bio&utm_content=egito", id: "egito" },
  { title: "Roteiro personalizado", detail: "Uma viagem pensada pra você", href: "/viagem?utm_source=instagram&utm_medium=bio&utm_content=roteiro", id: "roteiro" },
  { title: "Conheça a Trovr", detail: "Explore nosso site", href: "/", id: "site" },
  { title: "Quero fazer parte dessa trip", detail: "Converse pelo WhatsApp", href: "https://wa.me/5511936215678?text=Oi%2C%20Trovr!%20Quero%20conhecer%20as%20pr%C3%B3ximas%20trips!", id: "whatsapp" },
];

function LinksPage() {
  return (
    <main className="trovr-public experience-site links-page bg-paper text-ink font-sans">
      <div className="links-shell">
        <a href="/" className="links-brand" aria-label="Trovr — página inicial">TROVR</a>
        <h1>Tem coisa que você só vive quando encontra gente pra viver junto.</h1>
        <p className="experience-lead">Esporte, natureza e aventura. Bora viver a próxima?</p>
        <nav aria-label="Experiências e contatos da Trovr" className="links-list">
          {links.map(link => <a key={link.id} href={link.href} data-analytics-event="open_contact" data-analytics-name={link.id} data-analytics-category="instagram_bio" data-analytics-variant="central_links" className="links-item">
            <span className="links-item-title">{link.title}</span>
            <span className="links-item-detail">{link.detail}</span>
            {(link.id === "maldivas" || link.id === "egito") && <span className="links-item-cta">Quero fazer parte dessa trip</span>}
            {link.id === "whatsapp" && <MessageCircle size={22} aria-hidden="true" />}
          </a>)}
        </nav>
        <p className="mt-8 text-stone">Uma comunidade que viaja junto.</p>
        <button type="button" onClick={() => window.dispatchEvent(new Event("trovr-open-privacy"))} className="mt-4 text-sm underline underline-offset-4">Preferências de privacidade</button>
      </div>
    </main>
  );
}
