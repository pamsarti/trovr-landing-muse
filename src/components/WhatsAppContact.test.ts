import { describe, expect, it } from "vitest";
import { contactMessage } from "./WhatsAppContact";

describe("WhatsApp message context", () => {
  it("keeps trip and cabin with the entered name and Instagram origin", () => {
    expect(contactMessage(" Mariana ", "Olá, Trovr! Quero conversar sobre Maldivas · Cabine Ocean View.", "/trips/maldivas", "instagram")).toBe("Oi, Trovr! Sou Mariana. Vim pelo Instagram. Quero conversar sobre Maldivas · Cabine Ocean View.");
  });
  it("uses the personalized itinerary context instead of a generic footer message", () => {
    expect(contactMessage("Ana", "Olá, Trovr! Quero conversar sobre uma viagem.", "/viagem", "")).toContain("roteiro personalizado");
  });
  it("does not attribute an untracked site visit to Instagram", () => {
    expect(contactMessage("João", "Olá, Trovr! Quero conversar sobre Egito.", "/trips/egito", "")).not.toContain("Instagram");
  });
});
