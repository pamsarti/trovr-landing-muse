import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pt } from "@/i18n/pt";
import { KITE_SAFARIS } from "./kite-safaris";

describe("reposicionamento: entrada e reserva", () => {
  it("mantém a entrada principal nas expedições, sem vender a curadoria anterior", () => {
    const header = readFileSync("src/components/SiteHeader.tsx", "utf8");
    const home = readFileSync("src/routes/index.tsx", "utf8");
    expect(header).not.toMatch(/href: "\/viagem"/);
    expect(home).not.toMatch(/<TrovrWelcomeWall\s*\/>/);
    expect(pt.about.heroHeadline).toBe("Uma comunidade que viaja junto.");
    expect(pt.about.faq.map(item => item.answer).join(" ")).not.toContain("Crie sua viagem");
  });

  it.each([
    ["kite-safari-egito-2027", "01/03/2027", "dez clientes"],
    ["kite-safari-maldivas-2027", "26/05/2027", "nove clientes"],
  ])("informa a condição coletiva e a ordem de reserva em %s", (id, date, minimum) => {
    const faq = KITE_SAFARIS[id].faq;
    const booking = faq.find(item => item.question === "Como faço minha reserva?")!.answer;
    const confirmation = faq.find(item => item.question === "Quando a saída é confirmada?")!.answer;
    expect(booking).toMatch(/proposta individual.*aceitar.*pagamento/i);
    expect(confirmation).toContain(date);
    expect(confirmation).toContain(minimum);
    expect(confirmation).toContain("A reserva individual não confirma a saída coletiva");
    expect(confirmation).toContain("devolvidos integralmente");
  });
});
