import { MessageCircle } from "lucide-react";
import { TRIP_PRESENTATION } from "@/lib/trip-presentation";
import { TRIP_HERO_PHOTOS } from "@/lib/trip-hero-photos";
import { ACTIVITY_LABEL, tripImage, type Trip } from "@/lib/trips-data";
import "./trip-opening.css";

export function TripOpening({ trip, contactHref }: { trip: Trip; contactHref?: string }) {
  const copy = TRIP_PRESENTATION[trip.id];
  const photo = TRIP_HERO_PHOTOS[trip.id];
  const label = (copy
    ? [copy.place, copy.type]
    : [trip.country, ACTIVITY_LABEL[trip.activity]]
  ).filter(Boolean).join(" · ");

  const whatsappHref = contactHref ?? `https://wa.me/5511936215678?text=${encodeURIComponent(`Olá, Trovr! Quero fazer parte da trip ${copy?.title ?? trip.destination}.`)}`;

  return (
    <section className={`trip-opening${trip.id === "tonga-jubartes" ? " trip-opening-whale" : ""}`}>
      <img
        src={photo?.src ?? tripImage(trip)}
        alt={photo?.alt ?? trip.destination}
        data-photo={photo?.src.split("/").pop()?.split(".")[0]}
        style={{ objectPosition: photo?.objectPosition }}
        className={copy?.soon ? "experience-photo-muted" : undefined}
        fetchPriority="high"
      />
      <div className="trip-opening-copy">
        <p className="trip-opening-label">{label}{copy?.soon && <span className="trip-opening-status"> — Em breve</span>}</p>
        <h1>{copy?.title ?? trip.destination}</h1>
        {copy?.departureLabel && <p className="trip-opening-dates">{copy.departureLabel} · 7 noites a bordo</p>}
        <p className="trip-opening-summary">{copy?.summary ?? trip.detail}</p>
        {(
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="experience-button">
            <MessageCircle size={20} aria-hidden="true" /> Quero fazer parte dessa trip
          </a>
        )}
      </div>
    </section>
  );
}
