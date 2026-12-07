const paragraphs = [
  "Uma meia maratona na Argentina. Kitesurf no Egito. Snowboard no Japão. Para Pamela, planejar uma viagem sempre começa com alguma coisa que ela quer viver.",
  "Nas viagens, nos esportes e no contato com a natureza, ela sente vontade de experimentar coisas novas e viver histórias que vai levar para o resto da vida. Aprender alguma coisa só pelo prazer de tentar, viver essas experiências agora, sem esperar pelas condições perfeitas. Chegar a um lugar onde tudo é novo e sentir aquela vontade de conhecer mais.",
  "A Trovr nasce dessa vontade de viver tudo aquilo que a gente fica deixando para depois. De trocar o “um dia eu vou” pela emoção de estar ali, vivendo algo que, até pouco tempo antes, só existia na imaginação.",
  "É por isso que a Trovr reúne pessoas pra viajar, viver o esporte e explorar a natureza. Pode vir com amigos ou sem conhecer ninguém: antes da reserva, você conversa com a Pamela para entender se a experiência combina com você.",
];

export function AboutStory({ className }: { className?: string }) {
  return (
    <div className={className}>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p><strong>Uma comunidade que viaja junto.</strong></p>
    </div>
  );
}
