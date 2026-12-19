export type SafariPhoto = { src: string; alt: string };
export type KiteSafari = {
  id: string;
  title: string;
  place: string;
  dates: string;
  departures: string[];
  arrival: string;
  audience: string;
  equipment: string;
  summary: string;
  experience: string;
  route: string;
  routeNote: string;
  destinationPhoto?: SafariPhoto & { caption: string };
  destinationPhotos?: (SafariPhoto & { caption: string })[];
  lifePhotos?: SafariPhoto[];
  foodPhoto?: SafariPhoto;
  days: { label: string; title: string; body: string }[];
  ship: { name: string; description: string; life: string };
  food: string;
  included: { title: string; body: string }[];
  extras: { title: string; body: string }[];
  inclusionNote: string;
  cabins: { name: string; deck: string; description: string; price: string; estimate?: string; photo: SafariPhoto; additionalPhoto?: SafariPhoto }[];
  cabinNote: string;
  preparation: { title: string; body: string }[];
  faq: { question: string; answer: string }[];
  photos: { hero: SafariPhoto; experience: SafariPhoto; daily: SafariPhoto; ship: SafariPhoto; closing: SafariPhoto };
};

const image = (file: string, alt: string): SafariPhoto => ({ src: `/images/kite-2027/${file}.webp`, alt });

/** Informações comerciais transcritas dos dois materiais Trovr enviados por Pamela. */
export const KITE_SAFARIS: Record<string, KiteSafari> = {
  "kite-safari-egito-2027": {
    id: "kite-safari-egito-2027",
    title: "Kite Safari no Egito",
    place: "Mar Vermelho, Egito",
    dates: "11 a 18 de setembro de 2027",
    departures: ["11 a 18 de setembro de 2027"],
    arrival: "Aeroporto Internacional de Hurghada · HRG",
    audience: "Iniciante, intermediário e avançado. Aulas à parte, com disponibilidade a confirmar.",
    equipment: "Leve seu kite ou consulte aluguel e disponibilidade com a Trovr.",
    summary: "Sete noites entre velejos e histórias pra dividir. A Pamela acompanha a turma Trovr no Heaven Liberty, em um barco compartilhado com outros viajantes do operador.",
    experience: "Acordar no mar. Cair na água. Voltar pro barco e querer mais. No kite safari, você dorme a bordo e navega entre ilhas para velejar. São sete noites no Mar Vermelho, com comida na mesa, tempo para descansar e gente para dividir as histórias do dia.",
    route: "Geisum, Tawila, Ashrafi, Abu Mungar e Gubal estão entre as possíveis paradas. Onde a gente veleja a cada dia depende do vento, do mar e das condições do grupo.",
    routeNote: "Rota sujeita às condições de navegação, vento e autorizações locais.",
    destinationPhotos: [
      { ...image("egito-geisum", "Praia e mar de South Geisum"), caption: "Geisum" },
      { ...image("egito-tawila", "Águas de Tawila no Mar Vermelho"), caption: "Tawila" },
      { ...image("egito-abu-mungar", "Banco de areia e mar de Abu Mungar"), caption: "Abu Mungar" },
      { ...image("egito-a1", "Praia e lagoa de Ashrafi com kites"), caption: "Ashrafi · Lagoa e praia" },
      { ...image("egito-a8", "Vista aérea da lagoa de Ashrafi, identificada pela Dragonfly Kite Safaris"), caption: "Ashrafi · Vista da lagoa" },
      { ...image("egito-g1", "Recife de Gubal com barcos ancorados"), caption: "Gubal · Recifes e mar" },
      { ...image("egito-g2", "Ponta da ilha de Gubal ao entardecer"), caption: "Gubal · Ao entardecer" },
    ],
    days: [
      { label: "11 set · Chegada", title: "Encontro em Hurghada.", body: "Embarque, encontro com o grupo e primeira noite na marina. Saímos cedo na manhã seguinte." },
      { label: "12 a 16 set · Kite", title: "Eat. Sleep. Kite. Repeat.", body: "Dias entre ilhas, buscando vento e boas condições. Nas pausas, o barco espera com comida e descanso." },
      { label: "17 set · Último velejo", title: "Kite de manhã. Sunset no porto.", body: "Última sessão, retorno a Hurghada para o pôr do sol e jantar a bordo." },
      { label: "18 set · Despedida", title: "Já pensando na próxima.", body: "Desembarque depois da última noite a bordo. Hora de seguir viagem." },
    ],
    ship: {
      name: "Heaven Liberty",
      description: "Um iate de 37 metros preparado para viagens de kite, com cabines com ar-condicionado, banheiro privativo e espaço para descansar depois de um dia inteiro na água.",
      life: "Entre os velejos, a turma se encontra à mesa para comer, no deck para conversar e se divertir ou descansa no solário. E, no dia seguinte, acorda com o mar logo ali.",
    },
    food: "Café da manhã, almoço e jantar a bordo. Frutas e snacks para os intervalos são servidos no deck. As bebidas não alcoólicas estão incluídas; cervejas e vinhos são cobrados à parte.",
    included: [
      { title: "Transfer", body: "Do aeroporto de Hurghada ao barco." },
      { title: "Sete noites a bordo", body: "Acomodação no Heaven Liberty, na cabine escolhida." },
      { title: "Pensão completa", body: "Café da manhã, almoço e jantar." },
      { title: "Entre os velejos", body: "Bebidas não alcoólicas, frutas e snacks." },
      { title: "Quando o vento der uma pausa", body: "Wakeboard, snorkeling e stand up paddle, conforme as condições." },
      { title: "Marine Park Fee", body: "Taxa do parque marinho incluída." },
      { title: "Tawila", body: "Taxa de acesso incluída, caso a ilha entre na rota." },
    ],
    extras: [
      { title: "Aulas de kite", body: "Disponibilidade e valor a confirmar." },
      { title: "Aluguel de kite", body: "Disponibilidade e valor a confirmar." },
      { title: "Cervejas e vinhos", body: "Consumo à parte." },
    ],
    inclusionNote: "Passagens, seguro, aulas, aluguel de equipamento e consumo de bar são contratados à parte.",
    cabins: [
      { name: "Medium deck", deck: "Deck principal · cabine compartilhada", description: "Camas separadas que podem ser unidas para casais. Ar-condicionado, banheiro privativo e vista para o mar.", price: "R$ 12.000,00", photo: image("egito-medium", "Cabine Medium deck do Heaven Liberty") },
      { name: "Upper deck", deck: "Deck superior · cabine compartilhada", description: "Camas separadas que podem ser unidas para casais. Ar-condicionado, banheiro privativo e vista para o mar.", price: "R$ 13.500,00", photo: image("egito-upper", "Cabine Upper deck do Heaven Liberty") },
    ],
    cabinNote: "Valores por pessoa em cabine compartilhada. Roupa de cama e toalhas incluídas. Pix à vista com 2% de desconto; cartão em até 6x sem juros sobre o valor integral; ou 35% de entrada e saldo em até cinco parcelas, quitado até 01/07/2027. Cronograma conforme a data da reserva. Descontos não cumulativos.",
    preparation: [
      { title: "Documentos e visto", body: "Confira o passaporte e as exigências de entrada no Egito para sua nacionalidade." },
      { title: "Seguro pessoal", body: "Confira se a cobertura inclui kitesurf e as atividades da viagem." },
      { title: "Medicamentos", body: "Leve os de uso pessoal e as receitas, quando necessárias." },
      { title: "Uma noite a mais?", body: "Podemos orientar e indicar contatos. Hotel, passagens e seguro são contratados à parte." },
    ],
    faq: [
      { question: "Como faço minha reserva?", answer: "Primeiro, converse com a Pamela sobre a experiência, seu perfil e a disponibilidade. Depois você recebe a proposta individual e os termos completos para conferir e aceitar. O pagamento é enviado após essa etapa; não há compra automática pelo site." },
      { question: "Quando a saída é confirmada?", answer: "A turma Trovr depende de dez clientes, além da Pamela. A confirmação será comunicada por escrito até 01/03/2027. A reserva individual não confirma a saída coletiva. Se a Trovr não formar o grupo e cancelar a saída, os valores pagos pelo programa serão devolvidos integralmente. Antes de contratar passagens ou outros serviços não reembolsáveis, confira a situação da saída com a Pamela." },
      { question: "Nunca fiz kite. Posso ir?", answer: "Fale com a Pamela antes de reservar. A viagem prioriza quem já veleja; iniciantes podem participar quando houver suporte adequado. Aulas dependem de instrutor disponível e têm valor à parte." },
      { question: "E se não tiver vento?", answer: "A equipe tem alternativas como wakeboard, snorkel e stand up para os dias em que o vento dá uma trégua, conforme as condições." },
      { question: "As ilhas já estão definidas?", answer: "As possíveis paradas estão previstas, mas a rota pode mudar conforme o vento, o mar e as autorizações locais. O objetivo é buscar boas condições para velejar." },
      { question: "Preciso levar meu kite?", answer: "A gente recomenda levar seu próprio kite. Se não tiver, consulte a Trovr sobre disponibilidade e valores de aluguel." },
    ],
    photos: {
      hero: image("egito-hero", "Kitesurfistas nas águas turquesa do Mar Vermelho"),
      experience: image("egito-a4", "Sessão de kitesurf nas águas rasas de Ashrafi"),
      daily: image("egito-a3", "Barco ancorado junto à lagoa de Ashrafi"),
      ship: image("egito-heaven-liberty", "Iate Heaven Liberty, base do Kite Safari no Egito"),
      closing: image("egito-hero", "Sessão de kitesurf no Mar Vermelho"),
    },
  },
  "kite-safari-maldivas-2027": {
    id: "kite-safari-maldivas-2027",
    title: "Kite Safari nas Maldivas",
    place: "Maldivas",
    destinationPhoto: { ...image("maldivas-dhigurah", "Vista aérea da praia, vegetação e recifes de Dhigurah, no atol de Ari"), caption: "Dhigurah · Atol de Ari" },
    lifePhotos: [image("maldivas-md3", "Área sombreada do solário do Adora"), image("maldivas-mv3", "Lounge do Adora com vista para o mar")],
    foodPhoto: image("maldivas-mg1", "Salão de refeições a bordo do Adora"),
    dates: "26 de setembro a 3 de outubro de 2027",
    departures: ["26 de setembro a 3 de outubro de 2027"],
    arrival: "Malé · Aeroporto Internacional de Velana · MLE",
    audience: "Se ainda não sabe velejar, fale com a Trovr antes de reservar: aulas dependem de instrutor disponível e são cobradas à parte.",
    equipment: "Leve seu kite. Aluguel sujeito à disponibilidade.",
    summary: "Sete noites entre velejos, ilhas e histórias pra dividir. A Pamela acompanha a turma Trovr no Adora, em um barco compartilhado com outros viajantes do operador.",
    experience: "Acordar no mar. Cair na água. Voltar pro barco e querer mais. O Adora é sua casa por sete noites, enquanto você navega entre as ilhas das Maldivas. O dia pode render um velejo, um snorkel ou uma visita às ilhas. Na volta, tem a turma e as histórias para dividir a bordo.",
    route: "Malé Norte, Malé Sul, Vaavu e Ari estão nos planos da viagem. As paradas acompanham as condições de vento, mar e navegação.",
    routeNote: "Rota proposta, sujeita às condições de vento, mar, navegação e à programação da viagem. Não há garantia de velejos diários.",
    days: [
      { label: "Dia 1 · Chegada", title: "Encontro em Malé.", body: "Transfer para o Adora, malas na cabine e primeiras conversas com a turma." },
      { label: "Dias 2 a 6 · Entre as ilhas", title: "A prancha vai junto.", body: "Dias entre velejos, snorkel e visitas às ilhas, conforme as condições e a programação." },
      { label: "Dia 7 · Último dia inteiro", title: "Só mais um dia assim.", body: "Tempo para aproveitar o mar e reunir a turma para a última noite no Adora." },
      { label: "Dia 8 · Até a próxima", title: "Já pensando na próxima.", body: "Desembarque e retorno ao aeroporto." },
    ],
    ship: {
      name: "Adora",
      description: "Um iate de 37 metros, com 11 cabines e capacidade para até 21 hóspedes. Todas as cabines têm ar-condicionado e banheiro privativo.",
      life: "Dormir a bordo. Acordar nas Maldivas. Passar o dia no mar. Entre uma sessão e outra, tem solário, música, conversa e um lugar para esticar o pós-velejo.",
    },
    food: "Café da manhã, almoço e jantar em buffet. Um encontro para dividir as histórias do dia. Água, chá e café estão incluídos; bebidas e snacks do bar são cobrados à parte.",
    included: [
      { title: "Transfers", body: "Recepção e transfers entre aeroporto e barco, nos dias e horários previstos." },
      { title: "Sete noites no Adora", body: "Cabine com ar-condicionado e banheiro privativo." },
      { title: "Pensão completa", body: "Café da manhã, almoço e jantar; água, chá e café." },
      { title: "Atividades", body: "Snorkeling, SUP e visitas a ilhas, conforme programação." },
      { title: "Velejos", body: "Sessões conforme vento, mar e navegação." },
      { title: "Taxas", body: "Taxa ambiental e demais taxas previstas na proposta." },
    ],
    extras: [
      { title: "Aluguel de kite", body: "Sujeito à disponibilidade." },
      { title: "Aulas de kite", body: "Disponibilidade de instrutor e valores a confirmar." },
      { title: "Bar", body: "Bebidas e snacks do bar cobrados à parte." },
    ],
    inclusionNote: "Equipamento de kite disponível para aluguel, porém sujeito à disponibilidade. O vento pode variar e não há garantia de velejos diários.",
    cabins: [
      { name: "Standard", deck: "Deck inferior · dupla/twin · 9 m²", description: "Até 2 hóspedes. Cama de casal + solteiro ou duas camas de solteiro, conforme a cabine. Ar-condicionado e banheiro privativo.", price: "R$ 25.900,00", photo: image("maldivas-ms1", "Cabine Standard do Adora"), additionalPhoto: image("maldivas-ms2", "Outra cabine Standard do Adora") },
      { name: "Ocean View", deck: "Deck superior · dupla/twin · 9 m²", description: "Até 2 hóspedes. Cama de casal + solteiro, com vista para o mar e varanda. Ar-condicionado e banheiro privativo.", price: "R$ 27.900,00", photo: image("maldivas-mo2", "Cabine Ocean View do Adora"), additionalPhoto: image("maldivas-mo3", "Outra cabine Ocean View do Adora") },
      { name: "Superior", deck: "Deck intermediário · ocupação individual · 9 m²", description: "Uma cama de casal. Categoria indicada para ocupação individual. Ar-condicionado e banheiro privativo.", price: "R$ 31.900,00", photo: image("maldivas-mu2", "Cabine Superior do Adora"), additionalPhoto: image("maldivas-mu3", "Outro ângulo da cabine Superior do Adora") },
    ],
    cabinNote: "Valores por pessoa na ocupação indicada; Superior individual. Pix à vista com 2% de desconto; cartão em até 6x sem juros sobre o valor integral; ou 35% de entrada e saldo em até cinco parcelas, quitado até 01/07/2027. Cronograma conforme a data da reserva. Descontos não cumulativos.",
    preparation: [
      { title: "Documentos", body: "Confira o passaporte e as exigências de entrada nas Maldivas para sua nacionalidade." },
      { title: "Seguro pessoal", body: "Confira se o seguro cobre kitesurf e as atividades da viagem." },
      { title: "Seu equipamento", body: "Leve seu kite ou consulte a Trovr sobre aluguel e disponibilidade." },
      { title: "Uma noite a mais?", body: "Podemos orientar e indicar contatos. Hotel, passagens e seguro são contratados à parte." },
    ],
    faq: [
      { question: "Como faço minha reserva?", answer: "Primeiro, converse com a Pamela sobre a experiência, seu perfil e a disponibilidade. Depois você recebe a proposta individual e os termos completos para conferir e aceitar. O pagamento é enviado após essa etapa; não há compra automática pelo site." },
      { question: "Quando a saída é confirmada?", answer: "A turma Trovr depende de nove clientes e a Pamela. A confirmação será comunicada por escrito até 26/05/2027. A reserva individual não confirma a saída coletiva. Se a Trovr não formar o grupo e cancelar a saída, os valores pagos pelo programa serão devolvidos integralmente. Antes de contratar passagens ou outros serviços não reembolsáveis, confira a situação da saída com a Pamela." },
      { question: "Posso ir sem saber velejar?", answer: "Fale com a Trovr antes de reservar. As aulas dependem de instrutor disponível e têm valor à parte." },
      { question: "E se não tiver vento?", answer: "Tem snorkel, stand up e visitas às ilhas, conforme a programação. O vento pode variar, e não há garantia de velejos diários." },
      { question: "Como funcionam os pagamentos?", answer: "Pix à vista com 2% de desconto; cartão em até 6x sem juros sobre o valor integral; ou 35% de entrada e saldo em até cinco parcelas, quitado até 01/07/2027. Cronograma conforme a data da reserva. Descontos não cumulativos." },
      { question: "Preciso levar meu kite?", answer: "Leve seu equipamento ou consulte a Trovr sobre aluguel, sujeito à disponibilidade." },
    ],
    photos: {
      hero: image("maldivas-hero", "Adora navegando junto a uma ilha das Maldivas"),
      experience: image("maldivas-hero", "Adora navegando junto a uma ilha das Maldivas"),
      daily: image("maldivas-md1", "Adora junto a uma praia das Maldivas"),
      ship: image("maldivas-mv1", "Área de convivência no deck do Adora"),
      closing: image("maldivas-mf1", "Adora ao pôr do sol nas Maldivas"),
    },
  },
};
