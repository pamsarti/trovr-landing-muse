import { MessageCircle } from "lucide-react";
import { TripOpening } from "./TripOpening";
import type { Trip } from "@/lib/trips-data";
import { KITE_SAFARIS } from "@/lib/kite-safaris";
import { InquireForm } from "./InquireForm";
import { ContactChannels } from "@/components/ContactChannels";
import { TripsHeader } from "./TripsChrome";
import "./kite-trip.css";

export function KiteTripPage({ trip }: { trip: Trip }) {
  const safari = KITE_SAFARIS[trip.id];
  const inquiryContext = `${safari.title} · ${safari.dates}`;
  const whatsappHref = (cabin?: string) => `https://wa.me/5511936215678?text=${encodeURIComponent(`Olá, Trovr! Quero conversar sobre ${inquiryContext}${cabin ? ` · Cabine ${cabin}` : ""}.`)}`;
  return (
    <main className="trovr-public experience-site bg-paper text-ink font-sans antialiased">
      <TripsHeader current="trips" experience transparent />
      <div className="kite-page">
        <TripOpening trip={trip} contactHref={whatsappHref()} />
        <nav className="kite-nav" aria-label="Nesta ficha">
          <a href="#experiencia">A experiência</a><a href="#dia-a-dia">Dia a dia</a><a href="#lugares">Os lugares</a>
          <a href="#gastronomia">Gastronomia</a><a href="#mais-tempo">Vida a bordo</a>
          <a href="#inclusoes">O que está incluído</a><a href="#cabines">Cabines e valores</a>
        </nav>
        <section id="experiencia" className="kite-shell kite-section kite-split kite-experience">
          <div>
            <p className="kite-kicker">A experiência</p>
            <h2>É kitesurf até<br />dizer chega.</h2>
            <p className="kite-lead">{safari.experience}</p>
            <dl className="safari-facts">
              <div><dt>Quando</dt><dd>{safari.departures.map((date) => <span className="block" key={date}>{date}</span>)}</dd></div>
              <div><dt>Duração</dt><dd>8 dias · 7 noites a bordo</dd></div>
              <div><dt>Chegada</dt><dd>{safari.arrival}</dd></div>
              <div><dt>Equipamento</dt><dd>{safari.equipment}</dd></div>
              <div className="safari-fact-wide"><dt>Para quem</dt><dd>{safari.audience}</dd></div>
            </dl>
          </div>
          <figure className="kite-wide"><img src={safari.photos.experience.src} alt={safari.photos.experience.alt} /></figure>
        </section>
        <section id="dia-a-dia" className="kite-shell kite-section kite-split">
          <figure><img src={safari.photos.daily.src} alt={safari.photos.daily.alt} loading="lazy" /></figure>
          <div>
            <p className="kite-kicker">Dia a dia</p><h2>O roteiro segue o vento.</h2>
            <dl className="kite-rhythm safari-rhythm">
              {safari.days.map((day) => <div key={day.label}><dt><span className="kite-kicker block">{day.label}</span>{day.title}</dt><dd>{day.body}</dd></div>)}
            </dl>
          </div>
        </section>
        <section id="lugares" className="kite-shell safari-route">
          <p className="kite-kicker">Os lugares</p><h2>Uma ilha depois da outra.</h2>
          <p className="kite-lead">{safari.route}</p><p className="safari-note">{safari.routeNote}</p>
          {safari.destinationPhotos && <div className="safari-destination-grid">{safari.destinationPhotos.map((photo) => <figure className="safari-destination" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </figure>)}</div>}
          {safari.destinationPhoto && <figure className="safari-destination">
            <img src={safari.destinationPhoto.src} alt={safari.destinationPhoto.alt} width={3200} height={2133} loading="lazy" />
            <figcaption>{safari.destinationPhoto.caption}</figcaption>
          </figure>}
        </section>
        <section id="gastronomia" className="kite-section kite-food">
          <div className="kite-shell">
            <h2>Gastronomia</h2><p className="kite-lead safari-food-copy">{safari.food}</p>
            <div className="kite-food-pair">
              <figure><img src={safari.foodPhoto?.src ?? "https://images.pexels.com/photos/31372386/pexels-photo-31372386.jpeg?auto=compress&w=1800"} alt={safari.foodPhoto?.alt ?? "Peixe grelhado servido com pão e limão"} loading="lazy" /></figure>
              <figure><img src="https://images.pexels.com/photos/37363605/pexels-photo-37363605.jpeg?auto=compress&w=1600" alt="Mesa de brunch com frutas, salada e pães" loading="lazy" /></figure>
            </div>
          </div>
        </section>
        <section id="mais-tempo" className="kite-feature safari-ship">
          <img src={safari.photos.ship.src} alt={safari.photos.ship.alt} loading="lazy" />
          <div className="kite-shell"><p className="kite-kicker">Sua casa no mar</p><h2>{safari.ship.name}</h2><p>{safari.ship.description}</p><p className="mt-5">{safari.ship.life}</p></div>
        </section>
        {safari.lifePhotos && <div className="kite-shell safari-life-photos">{safari.lifePhotos.map((photo) => <figure key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /></figure>)}</div>}
        <section id="inclusoes" className="kite-shell kite-section">
          <h2>O que vai com a viagem.</h2>
          <p className="kite-kicker">Incluído</p>
          <dl className="safari-inclusions">{safari.included.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
          <p className="kite-kicker mt-10">Extras</p>
          <dl className="safari-inclusions safari-extras">{safari.extras.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
          <p className="safari-note">{safari.inclusionNote}</p>
        </section>
        <section id="cabines" className="kite-section safari-cabins-section">
          <div className="kite-shell">
            <p className="kite-kicker">Cabines e valores</p><h2>Seu canto a bordo.</h2>
            <div className={`safari-cabins ${safari.cabins.length === 2 ? "safari-cabins-two" : ""}`}>
              {safari.cabins.map((cabin) => <article className="safari-cabin" key={cabin.name}>
                <div className="safari-cabin-photos" aria-label={`Fotos da cabine ${cabin.name}`} tabIndex={cabin.additionalPhoto ? 0 : undefined}>
                  <img src={cabin.photo.src} alt={cabin.photo.alt} loading="lazy" />
                  {cabin.additionalPhoto && <img src={cabin.additionalPhoto.src} alt={cabin.additionalPhoto.alt} loading="lazy" />}
                </div>
                {cabin.additionalPhoto && <p className="safari-photo-hint">Deslize para ver outro ângulo →</p>}
                <div className="safari-cabin-copy"><h3>{cabin.name}</h3><p className="kite-kicker">{cabin.deck}</p><p>{cabin.description}</p>
                  <p className="safari-price">{cabin.price}<span>por pessoa</span></p>
                  {cabin.estimate && <p className="safari-note">Estimativa em reais: {cabin.estimate}</p>}
                  <a className="experience-button" href={whatsappHref(cabin.name)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true" /> Quero fazer parte dessa trip</a>
                </div>
              </article>)}
            </div>
            <p className="safari-note">{safari.cabinNote}</p>
          </div>
        </section>
        <section className="kite-shell kite-section safari-preparation">
          <p className="kite-kicker">Antes de embarcar</p><h2>Pra chegar e aproveitar.</h2>
          <dl className="safari-inclusions">{safari.preparation.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
          <div className="safari-faq">{safari.faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
        </section>
        <section id="interesse" className="kite-contact">
          <img src={safari.photos.closing.src} alt={safari.photos.closing.alt} loading="lazy" />
          <div className="kite-contact-content">
            <p className="kite-kicker">{safari.title} · {safari.dates}</p>
            <h2>Bora tirar essa viagem<br />do “quem sabe um dia eu vou”?</h2>
            <p>Converse com a gente sobre cabines, valores e como participar.</p>
            <ContactChannels context={inquiryContext} dark whatsappOnly />
            <details className="kite-contact-email">
              <summary>Prefiro deixar meus dados para conversar</summary>
              <InquireForm anchorId="consulta-kite" tripId={trip.id} tripName={inquiryContext} operator={trip.operator} />
            </details>
            <p className="kite-contact-brand">TROVR</p>
          </div>
        </section>
      </div>
    </main>
  );
}
