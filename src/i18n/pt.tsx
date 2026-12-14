import type { Messages } from "./types";

/**
 * Portuguese (Brazil) catalog. Typed `satisfies Messages` so TypeScript fails
 * the build if any key from en.tsx is missing or has the wrong shape.
 *
 * Voice: experienced traveller, curated-specialist — not agency/operator
 * marketing. No clichés, no exclamation-mark hype. Rich entries keep the exact
 * same inline markup (<em>/<br/>/&nbsp;) as English.
 */
export const pt = {
  nav: {
    spots: "Lugares",
    sports: "Viagens",
    journal: "Histórias",
    about: "Sobre",
    itinerary: "Crie sua viagem",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchToPt: "Ver em português",
    switchToEn: "Ver em inglês",
  },

  footer: {
    tagline: "Uma comunidade que viaja junto.",
    spotsTagline: "Um guia para viajar além dos roteiros de sempre.",
    copyright: "© 2026 trovr",
    copyrightEmail: "© 2026 · hello@trovr.agency",
  },

  notFound: {
    title: "Página não encontrada",
    body: "A página que você procura não existe ou foi movida.",
    goHome: "Ir para o início",
  },

  errorPage: {
    title: "Esta página não carregou",
    body: "Algo deu errado do nosso lado. Você pode recarregar ou voltar ao início.",
    tryAgain: "Tentar de novo",
  },

  home: {
    heroKicker: "Uma comunidade que viaja junto",
    heroHeadline: () => (
      <>
        Tem coisa que você só vive <em className="italic font-normal">quando encontra gente pra viver junto.</em>
      </>
    ),
    heroBody:
      "Sair de barco para nadar com baleias jubartes em Tonga, surfar a longa esquerda de Chicama ou mergulhar com tubarões em Providencia. Escolha o que você quer viver e descubra onde essa viagem pode começar.",
    primaryCta: "Explorar lugares",
    secondaryCta: "Crie sua viagem",
    pauseGallery: "Pausar galeria de imagens",
    playGallery: "Reproduzir galeria de imagens",
    sportsKicker: "Escolha o que quer viver",
    sportsTitle: "Às vezes, a viagem começa antes do destino.",
    sportsBody:
      "Comece por um esporte, uma paisagem ou uma forma de viajar. Descubra onde viver essa experiência, quando ir e o que existe ao redor dela.",
    explore: "Explorar",
    mapKicker: "Mapa Trovr",
    mapTitle: "Um mundo de possibilidades fora da rota habitual.",
    mapBody:
      "Escolha o esporte, a região ou a época do ano. No mapa, você encontra lugares para praticar e informações sobre as condições de cada lugar.",
    mapCta: "Explorar o mapa",
    placesKicker: "Curadoria Trovr",
    placesTitle: "Lugares com uma razão verdadeira para ir.",
    placesBody:
      "Não procuramos apenas destinos bonitos. Escolhemos lugares onde existe algo para viver: uma atividade, uma cultura, uma paisagem ou uma história que justifique o deslocamento.",
    allPlaces: "Ver todos os lugares",
    placeCta: "Conhecer este destino",
    storiesKicker: "Diário de campo",
    storiesTitle: "Contexto para entender um lugar antes de chegar.",
    storiesBody:
      "Em Providencia, saímos de barco para mergulhar com tubarões. Em Koh Tao, a viagem virou uma história sobre aprender a mergulhar em apneia. No Diário de Campo, você encontra relatos de quem esteve lá e guias para planejar a sua viagem.",
    storiesCta: "Ver todas as histórias",
    manifestoKicker: "Viajar além do óbvio",
    manifestoHeadline: () => (
      <>
        Não é sobre chegar onde ninguém foi. É sobre viver o lugar{"\u00A0"}
        <em className="italic font-normal">de outro jeito.</em>
      </>
    ),
    manifestoP1:
      "Viajar fora do óbvio não significa perseguir lugares secretos ou transformar destinos em troféus. Significa escolher com mais curiosidade, entender o contexto e permitir que a experiência conduza a viagem.",
    manifestoP2:
      "Você pode chegar por uma onda, uma trilha, um trem, uma montanha ou uma conversa. O destino importa, mas o que você encontra quando presta atenção importa ainda mais.",
    manifestoClosing:
      "Na Trovr, o lugar não é apenas um ponto no mapa. É o começo de uma descoberta.",
    founderKicker: "A curadoria por trás da Trovr",
    founderTitle: "Menos listas prontas. Mais razões para viajar.",
    founderBody:
      "A Trovr seleciona lugares pelo que você pode viver e aprender neles. Cada recomendação considera a experiência, a melhor época, a cultura local e as informações necessárias para transformar interesse em uma viagem possível.",
    founderCta: "Conheça a Trovr",
    serviceKicker: "Viagem Trovr",
    serviceTitle: "Uma viagem que começa pelo que você quer viver.",
    serviceBody:
      "Talvez você queira surfar a longa esquerda de Chicama, passar alguns dias fazendo kitesurf a bordo ou sair de barco para mergulhar com tubarões em Providencia. A Trovr ajuda a transformar o que você quer viver num roteiro que caiba nas suas datas e no seu ritmo.",
    serviceDisclaimer:
      "Você pode começar mesmo sem destino definido. A candidatura não gera cobrança nem contratação automática.",
    serviceCta: "Conhecer a Viagem Trovr",
    faqKicker: "Perguntas frequentes",
    faqTitle: "Como usar a Trovr para viajar fora do óbvio.",
    faq: [
      {
        question: "O que é a Trovr e como ela ajuda a planejar uma viagem fora do óbvio?",
        answer:
          "A Trovr é uma comunidade que viaja junto em expedições de esporte, natureza e aventura. Você pode vir com amigos ou sem conhecer ninguém; antes da reserva, conversa com a Pamela para entender se a experiência combina com você.",
      },
      {
        question: "O que significa viajar fora do óbvio?",
        answer:
          "Não significa procurar apenas destinos secretos ou remotos. Significa conhecer um lugar além dos pontos turísticos, com contexto local, experiências relevantes e escolhas que tenham relação com o seu jeito de viajar.",
      },
      {
        question: "Como encontrar destinos por esporte, experiência ou época do ano?",
        answer:
          "Consulte as próximas expedições no site. Cada página apresenta destino, datas, formato, valores e o contato para conversar com a Pamela antes de reservar.",
      },
      {
        question: "Como a Trovr escolhe os lugares e experiências que publica?",
        answer:
          "A curadoria considera o que existe de relevante para viver ou aprender, a melhor época, a cultura local e a qualidade das informações disponíveis. Um lugar entra na Trovr quando há uma razão real para ir, não apenas uma boa fotografia.",
      },
      {
        question: "A Trovr vende passagens, hospedagens ou pacotes de viagem?",
        answer:
          "A Trovr comercializa as expedições apresentadas nas páginas de viagem. Antes da reserva, você conversa com a Pamela e recebe os valores, condições e escopo da experiência. Passagens, seguro e outros serviços indicados como extras são contratados à parte.",
      },
      {
        question: "A Trovr também cria roteiros personalizados?",
        answer:
          "Neste momento, o foco da Trovr são as expedições em grupo divulgadas no site. Você pode conversar com a Pamela sobre a preparação e registrar interesse em próximas experiências.",
      },
    ],
  },

  newsletter: {
    kicker: "Cartas da Trovr",
    headline: () => (
      <>
        Ideias para sair{"\u00A0"}
        <em className="italic font-normal">dos roteiros de sempre.</em>
      </>
    ),
    subtext:
      "Receba lugares, experiências, histórias locais, temporadas esportivas e novas formas de conhecer o mundo.",
    emailPlaceholder: "Digite seu email",
    subscribe: "Receber descobertas",
    subscribing: "Inscrevendo…",
    success: "Pronto. A próxima descoberta chega por email.",
    error: "Algo deu errado. Tente novamente.",
  },

  about: {
    heroHeadline: "Uma comunidade que viaja junto.",
    heroSubtext:
      "Esporte, natureza e aventura com uma turma pra viver junto. Você pode chegar com amigos ou sem conhecer ninguém. A gente cuida dos detalhes para você aproveitar a experiência.",

    whyP1:
      "A Trovr reúne, em um só lugar, conteúdo sobre destinos, esportes, temporadas e cultura local, curadoria de experiências e apoio para transformar uma ideia de viagem em um caminho possível.",
    whyP2:
      "Você pode chegar para descobrir um lugar, pedir ajuda com um roteiro, apresentar uma operação ou hospedagem, propor uma pauta, construir uma parceria ou simplesmente pesquisar antes de decidir.",
    whyP3:
      "Em todos esses casos, a Trovr começa entendendo o contexto. Depois conecta conteúdo, pesquisa e curadoria para indicar o próximo passo com clareza, sem transformar a experiência em um pacote genérico.",
    contactCta: "Conheça as próximas expedições",

    curateHeading: "Como escolhemos.",
    curateIntro: () => (
      <>
        Tudo&nbsp; começa com uma pergunta simples: o que existe ali que realmente vale a viagem? A
        resposta precisa ir além da fotografia e reunir experiência, contexto e informação útil.
      </>
    ),
    curateIntro2: "Três pilares orientam as experiências da Trovr:",
    principle1Title: "Energia para viver.",
    principle1Body:
      "Esporte, natureza e aventura para experimentar, se desafiar e aproveitar os dias. Cada pessoa participa respeitando seu nível e seus limites.",
    principle2Title: "Uma turma para compartilhar.",
    principle2Body:
      "Gente aberta a conhecer pessoas, dividir histórias e aproveitar a experiência junto. Afinidade e acolhimento, com liberdade para cada um.",
    principle3Title: "Cuidado em cada escolha.",
    principle3Body:
      "Organização, conforto, informação clara e atenção aos detalhes. Uma experiência espontânea para quem participa, preparada com cuidado por quem organiza.",
    curateClosing:
      "Energia, conexão e cuidado. É essa combinação que orienta as viagens e a comunidade Trovr.",

    newsletterHeadline: "Receba as Cartas da Trovr.",
    newsletterSubtext: "Novos destinos, histórias, guias e temporadas esportivas no seu email.",
    newsletterSuccess: "Pronto. A próxima descoberta chega por email.",

    faqHeading: "Perguntas comuns.",
    faq: [
      {
        question: "O que é a Trovr?",
        answer:
          "A Trovr é uma comunidade que viaja junto para viver esporte, natureza e aventura com boa companhia e cuidado. O kite inaugura as expedições; a vontade de viver novas experiências é o que conecta a turma.",
      },
      {
        question: "Qual é o papel da Trovr e de quem opera a viagem?",
        answer:
          "A Trovr escolhe as experiências e os parceiros, reúne a turma e orienta os participantes. Os operadores executam os serviços locais contratados. Pamela acompanha as primeiras expedições. Antes de reservar, você recebe a proposta, os serviços incluídos e as condições completas.",
      },
      {
        question: "Quem pode entrar em contato com a Trovr?",
        answer:
          "Viajantes, pessoas ainda pesquisando, operadores, anfitriões, destinos, marcas e projetos editoriais são bem-vindos. O formulário organiza o tipo de interesse para que cada conversa siga para o caminho certo.",
      },
    ],
  },

  comingSoon: {
    kicker: "Expedições Trovr",
    headline: "Em breve…",
    body: "Ainda estamos moldando esta. Deixe seu email na página inicial e você será o primeiro a saber quando ela abrir.",
    backHome: "Voltar ao início",
  },

  journalIndex: {
    title: "Histórias para viajar além do óbvio.",
    subtitle:
      "Cultura local, experiências, notícias selecionadas e informação prática para entender o que existe além dos pontos turísticos.",
    moreHeading: "Mais conteúdos e guias.",
    story: "história",
    stories: "histórias",
    readTheStory: "Ler história",
  },

  inquiry: {
    heading: "Interessado?",
    subheading: "Conte sobre você. Voltamos com os detalhes.",
    name: "Nome",
    email: "Email",
    phone: "Telefone (opcional)",
    when: "Quando você está pensando?",
    whenPlaceholder: "ex.: agosto de 2026 ou flexível",
    about: "Uma linha sobre você",
    aboutPlaceholder: "Sua experiência, o que você busca…",
    submit: "Enviar pedido",
    sending: "Enviando…",
    success: "Seu contato chegou!",
    nextStep: "A gente vai te chamar no WhatsApp pra conversar sobre a viagem.",
    exploreSelected: "Explore a viagem que você escolheu",
    exploreTrips: "Conheça as próximas expedições",
    error: "Algo deu errado. Tente novamente.",
    tripsLikeThis: "Viagens como esta.",
    factOperator: "Operador",
    factSeason: "Temporada",
    factLevel: "Nível",
    factDuration: "Duração",
    factPrice: "Faixa de preço",
    notFound: "Viagem não encontrada.",
    loadError: "Esta viagem não carregou.",
    tryAgain: "Tentar de novo",
  },

  spotsChrome: {
    footerTagline: "Um guia para viajar além dos roteiros de sempre.",
    comingSoon: "Em breve",
    soon: "— em breve",
  },

  spotFields: {
    break_type: "Tipo de onda",
    bottom_type: "Tipo de fundo",
    recommended_level: "Nível recomendado",
    ideal_swell: "Swell ideal",
    ideal_wind: "Vento ideal",
    ideal_tide: "Maré ideal",
    hazards: "Perigos",
    crowds: "Lotação",
    distance: "Distância",
    elevation: "Elevação",
    profile: "Perfil",
    difficulty: "Dificuldade",
    estimated_time: "Tempo estimado",
    route_type: "Tipo de rota",
    terrain_water: "Terreno e água",
    elevation_profile: "Elevação e perfil",
    terrain_surface: "Terreno e superfície",
    technical_grade: "Grau técnico",
    route_shape: "Formato da rota",
    support_water: "Apoio e água",
    distance_shape: "Distância e formato",
    surface: "Superfície",
    trail_type: "Tipo de trilha",
    technical_difficulty: "Dificuldade técnica",
    physical_demand: "Exigência física",
    status_condition: "Status e condição",
    bike_access: "Bicicleta e acesso",
    depth: "Profundidade",
    certification_level: "Nível de certificação",
    access_type: "Acesso",
    dive_type: "Tipo de mergulho",
    visibility: "Visibilidade",
    current: "Corrente",
    marine_life: "Vida marinha",
    season_water_temp: "Temporada e temp. da água",
    wind_by_month: "Vento ao longo do ano",
    best_season: "Temporada recomendada",
    wind_direction: "Direção do vento",
    water_type: "Tipo de água",
    bottom_water: "Fundo e água",
    tide_current: "Maré e corrente",
    level_discipline: "Nível e modalidade",
    hazards_launch: "Perigos e decolagem",
    kite_wing: "Kitesurf / Wingfoil",
    holding: "Fundeio",
    protection: "Proteção",
    mooring: "Ancoradouro",
    services: "Serviços",
    hazards_price: "Perigos e preço",
    km_by_difficulty: "Pistas por dificuldade",
    altitude_vertical: "Altitude e desnível",
    lifts: "Remontes",
    season: "Temporada",
    snowpark: "Snowpark",
    snow_history: "Histórico de neve",
    pass_price: "Preço do passe",
    discipline: "Modalidade",
    number_of_routes: "Número de vias",
    grade_distribution: "Distribuição de graus",
    rock_type: "Tipo de rocha",
    aspect: "Orientação",
    approach: "Aproximação",
    height_protection: "Altura e proteção",
    riding_level: "Nível de montaria",
    pace: "Ritmo",
    terrain: "Terreno",
    horse_breed: "Raça do cavalo",
    riding_style: "Estilo de montaria",
    duration: "Duração",
    whats_included: "O que está incluído",
  },

  spotFieldsShort: {
    break_type: "Onda",
    bottom_type: "Fundo",
    recommended_level: "Nível",
    ideal_swell: "Swell",
    ideal_wind: "Vento",
    ideal_tide: "Maré",
    hazards: "Perigos",
    crowds: "Lotação",
    wind_direction: "Direção do vento",
    water_type: "Água",
    season: "Temporada",
    discipline: "Modalidade",
    riding_level: "Nível de montaria",
    terrain: "Terreno",
    horse_breed: "Raça do cavalo",
    distance: "Distância",
    elevation: "Elevação",
    difficulty: "Dificuldade",
    depth: "Profundidade",
    visibility: "Visibilidade",
    current: "Corrente",
    marine_life: "Vida marinha",
  },

  spotStatus: {
    source_claims: "Fonte original",
    estimate: "Estimativa",
  },
  spotStatusNote:
    "Informações sinalizadas vêm da fonte original ou são estimativas e ainda não foram verificadas de forma independente pela Trovr.",

  seo: {
    siteTitle: "Trovr | Comunidade e expedições",
    siteDescription:
      "Uma comunidade que viaja junto para viver esporte, natureza e aventura. Conheça as expedições e converse com a Pamela antes de reservar.",
    homeTitle: "Trovr | Comunidade e expedições",
    homeDescription:
      "Kite Safari no Egito e nas Maldivas em 2027, com Pamela e uma turma para compartilhar os velejos e a vida a bordo. Conheça as expedições da Trovr.",
    aboutTitle: "Sobre a Trovr | Viagens de esporte e natureza",
    aboutDescription:
      "Conheça a origem, a comunidade e o cuidado por trás das expedições de esporte, natureza e aventura da Trovr.",
    journalTitle: "Conteúdo de viagem fora do óbvio | Trovr",
    journalDescription:
      "Artigos, notícias, guias, cultura local e experiências para conhecer destinos além dos pontos turísticos e planejar viagens fora do óbvio.",
    tripsTitle: "Viagens por esporte, experiência e conceito | Trovr",
    tripsDescription:
      "Conheça o Kite Safari no Egito e nas Maldivas em 2027, com datas, cabines e valores, além das experiências de surf, baleias e mergulho da Trovr.",
    comingSoonTitle: "Em Breve — Trovr",
    comingSoonDescription: "Esta expedição chega em breve.",
  },
} satisfies Messages;
