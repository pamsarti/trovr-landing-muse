import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import rawTrips from "@/data/trips.json";
import { ALL_TRIPS, findTrip } from "./trips-data";
import { EXPERIENCE_IDS, TRIP_PRESENTATION } from "./trip-presentation";
import { KITE_SAFARIS } from "./kite-safaris";
import { TRIP_HERO_PHOTOS } from "./trip-hero-photos";

describe("Kite Safaris 2027 — materiais aprovados e integração do catálogo", () => {
  it("prioriza as duas saídas e preserva as outras experiências", () => {
    expect(EXPERIENCE_IDS).toEqual(["kite-safari-egito-2027", "kite-safari-maldivas-2027", "chicama-surfe", "tonga-jubartes", "providencia-tubaroes"]);
    expect(ALL_TRIPS.map((trip) => trip.id).sort()).toEqual([...EXPERIENCE_IDS].sort());
    for (const id of EXPERIENCE_IDS) expect(findTrip(id)).toBeTruthy();
    expect(rawTrips.find((trip) => trip.id === "kite-a-bordo")?.hidden).toBe(true);
    for (const id of ["alula-cavalgada", "noruega-esqui-vela", "andean-explorer", "serengeti-balao"]) expect(rawTrips.find((trip) => trip.id === id)?.hidden).toBe(true);
  });
  it("mantém Medium e Upper com os valores corretos da página 8 do Egito", () => {
    const safari = KITE_SAFARIS["kite-safari-egito-2027"];
    expect(safari.departures).toEqual(["11 a 18 de setembro de 2027"]);
    expect(safari.ship.name).toBe("Heaven Liberty");
    expect(safari.cabins.map(({ name, price }) => [name, price])).toEqual([["Medium deck", "R$ 12.000,00"], ["Upper deck", "R$ 13.500,00"]]);
    expect(safari.included.map((item) => item.title)).toContain("Marine Park Fee");
  });
  it("mantém somente a semana de 26 de setembro, três categorias e preços em reais das Maldivas", () => {
    const safari = KITE_SAFARIS["kite-safari-maldivas-2027"];
    expect(safari.departures).toEqual(["26 de setembro a 3 de outubro de 2027"]);
    expect(safari.ship.name).toBe("Adora");
    expect(safari.cabins.map(({ name, price }) => [name, price])).toEqual([["Standard", "R$ 25.900,00"], ["Ocean View", "R$ 27.900,00"], ["Superior", "R$ 31.900,00"]]);
    expect(safari.cabins[2].deck).toContain("individual");
    expect(safari.included.map((item) => item.title)).toContain("Taxas");
    expect(safari.extras.map((item) => item.title)).toContain("Aulas de kite");
    expect(safari.routeNote).toContain("Não há garantia de velejos diários");
  });
  it("abre as fichas ativas com fotos locais existentes, sem Em breve", () => {
    for (const safari of Object.values(KITE_SAFARIS)) {
      expect(findTrip(safari.id)?.status).toBe("active");
      expect(TRIP_PRESENTATION[safari.id]?.soon).not.toBe(true);
      expect(TRIP_PRESENTATION[safari.id]?.departureLabel).toBe(safari.dates);
      expect(TRIP_HERO_PHOTOS[safari.id]?.src).toBe(safari.photos.hero.src);
      for (const photo of [...Object.values(safari.photos), ...safari.cabins.map((cabin) => cabin.photo)]) expect(existsSync(`public${photo.src}`), photo.src).toBe(true);
    }
  });
});
