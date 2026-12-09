import { MessageCircle } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: "Próximas experiências e contatos | Trovr" },
      { name: "description", content: "Conheça as expedições da Trovr nas Maldivas e no Egito, planeje seu roteiro e fale com a Pamela." },
    ],
    links: [{ rel: "canonical", href: "https://trovr.com.br/links" }],
  }),
  component: LinksPage,
});

const links = [
  { title: "Kite Safari nas Maldivas", detail: "26 set – 3 out · 2027", href: "/trips/kite-safari-maldivas-2027", id: "maldivas" },
  { title: "Kite Safari no Egito", detail: "11 – 18 set · 2027", href: "/trips/kite-safari-egito-2027", id: "egito" },
  { title: "Roteiro personalizado", detail: "Uma viagem pensada pra você", href: "/viagem", id: "roteiro" },
  { title: "Conheça a Trovr", detail: "Explore nosso site", href: "/", id: "site" },
  { title: "Quero fazer parte dessa trip", detail: "Converse pelo WhatsApp", href: "https://wa.me/5511936215678?text=Oi%2C%20Pamela!%20Vim%20pelo%20Instagram%20da%20Trovr.", id: "whatsapp" },
];

function LinksPage() {
  return (
    <main style={{ minHeight: "100svh", background: "linear-gradient(155deg, #183d36, #28554a 55%, #556b52)", color: "#f7f4ee", padding: "48px 24px 160px" }}>
      <div style={{ maxWidth: 580, margin: "0 auto", textAlign: "center" }}>
        <a href="/" aria-label="Trovr — página inicial" style={{ display: "inline-flex", width: 104, height: 104, alignItems: "center", justifyContent: "center", border: "1px solid #d8c8ae88", borderRadius: "50%", color: "inherit", fontFamily: "Georgia, serif", fontSize: 25, letterSpacing: 2 }}>TROVR</a>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "clamp(26px, 6vw, 36px)", lineHeight: 1.25, margin: "28px 0 12px" }}>Tem coisa que você só vive quando encontra gente pra viver junto.</h1>
        <p style={{ fontSize: 14, color: "#e5ddcf", margin: "0 0 32px" }}>Esporte, natureza e aventura. Bora viver a próxima?</p>
        <nav aria-label="Experiências e contatos da Trovr" style={{ display: "grid", gap: 14 }}>
          {links.map((link) => <a key={link.id} href={link.href} data-analytics-event="open_contact" data-analytics-name={link.id} data-analytics-category="instagram_bio" data-analytics-variant="central_links" className="trovr-bio-link" style={{ display: "flex", minHeight: 86, flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid #f7f4eeaa", borderRadius: 48, padding: "16px 24px", color: "inherit", textDecoration: "none" }}><span style={{ fontSize: 17, fontWeight: 500 }}>{link.title}</span><span style={{ fontSize: 12, color: "#e5ddcf", marginTop: 5 }}>{link.detail}</span>{(link.id === "maldivas" || link.id === "egito") && <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, marginTop: 10 }}><MessageCircle size={20} aria-hidden="true" />Quero fazer parte dessa trip</span>}</a>)}
        </nav>
        <p style={{ fontSize: 12, color: "#d8c8ae", marginTop: 32 }}>Uma comunidade que viaja junto.</p>
        <button onClick={() => window.dispatchEvent(new Event("trovr-open-privacy"))} style={{ fontSize: 11, marginTop: 12, textDecoration: "underline", cursor: "pointer" }}>Preferências de privacidade</button>
      </div>
      <style>{`.trovr-bio-link{transition:background .18s,transform .18s}.trovr-bio-link:hover{background:#ffffff12;transform:translateY(-2px)}.trovr-bio-link:focus-visible{outline:3px solid #d8c8ae;outline-offset:4px}`}</style>
    </main>
  );
}
