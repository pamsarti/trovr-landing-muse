import { AboutStory } from "@/components/about/AboutStory";
import { Link } from "@tanstack/react-router";
import { ALL_TRIPS } from "@/lib/trips-data";
import { EXPERIENCE_IDS, TRIP_PRESENTATION } from "@/lib/trip-presentation";
import { TripCard } from "./TripsChrome";

export const experiences = EXPERIENCE_IDS.flatMap((id) => {
  const trip = ALL_TRIPS.find((item) => item.id === id);
  return trip ? [trip] : [];
});

export function ExperienceGrid({ home = false }: { home?: boolean }) {
  return (
    <section className="experience-section scroll-mt-20" id={home ? undefined : "experiencias"}>
      {home ? (
        <>
          <h2>O que você quer viver na próxima viagem?</h2>
          <p className="experience-lead">Kite no Egito e nas Maldivas, com uma turma pra dividir os velejos e tudo o que acontece fora da água. Conheça as próximas expedições e converse com a Pamela antes de reservar.</p>
        </>
      ) : (
        <>
          <p className="experience-label">Viagens Trovr</p>
          <h1>Escolha o que você quer viver.</h1>
          <p className="experience-lead">Tem viagem que começa com uma onda. Outra, com a vontade de ver o que existe abaixo da superfície. Conheça as experiências e conte como você imagina a sua, por conta própria ou com um grupo.</p>
        </>
      )}
      <div className={home ? "mt-10 grid gap-10 sm:grid-cols-2" : "mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"}>
        {experiences.filter((trip) => !home || trip.id === "kite-safari-egito-2027" || trip.id === "kite-safari-maldivas-2027").map((trip) => {
          const copy = TRIP_PRESENTATION[trip.id];
          return (
            <div key={trip.id}>
              <TripCard trip={trip} presentation />
              {!home && copy?.story && (
                <Link to="/journal/$slug" params={{ slug: "providencia-colombia-island-guide" }} className="mx-1 text-sm underline underline-offset-4">
                  Ler o relato de Providencia →
                </Link>
              )}
              {!home && copy?.soon && (
                <Link to="/trips/$id" params={{ id: trip.id }} hash="interesse" className="mx-1 text-sm underline underline-offset-4">
                  Quero fazer parte dessa trip
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function HowToTravel() {
  return (
    <section className="experience-section">
      <h2>Como você quer viajar?</h2>
      <div className="my-6 grid gap-6 sm:grid-cols-2">
        <div><h3>Vou sem conhecer ninguém</h3><p>Você pode chegar por conta própria e viver a viagem com a turma Trovr. Antes da reserva, a gente conversa sobre o formato e o que você procura.</p></div>
        <div><h3>Vou com amigos</h3><p>Seus amigos também são bem-vindos. Conheçam as saídas disponíveis e conversem com a Pamela sobre as vagas e a experiência.</p></div>
      </div>
      <Link to="/" hash="contato" className="experience-button">Fale com a Trovr</Link>
    </section>
  );
}

export function ExperienceAbout() {
  return (
    <section className="experience-section" id="sobre">
      <p className="experience-label">Sobre a Trovr</p>
      <h2>A vontade de viver algo dá o primeiro passo.</h2>
      <AboutStory className="experience-lead space-y-6" />
      <Link to="/journal/$slug" params={{ slug: "providencia-colombia-island-guide" }} className="mt-4 inline-block underline">Leia o relato de Providencia no Diário de Campo →</Link>
    </section>
  );
}
