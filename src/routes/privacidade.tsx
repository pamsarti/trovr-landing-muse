import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade | Trovr" },
      {
        name: "description",
        content: "Saiba como a Trovr trata dados de navegação, atendimento, reservas e pagamentos.",
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacidade` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="trovr-public bg-paper text-ink">
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-coffee">Privacidade</p>
        <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
          Política de privacidade
        </h1>
        <p className="mt-5 text-sm text-coffee">Última atualização: 8 de dezembro de 2026.</p>

        <div className="mt-12 space-y-10 text-base leading-7 text-coffee">
          <section>
            <h2 className="font-serif text-3xl text-ink">Quem cuida dos dados</h2>
            <p className="mt-4">A TROVR SERVICOS TURISTICOS LTDA, CNPJ 70.338.837/0001-20, é responsável pelo tratamento dos dados no atendimento e nas reservas Trovr. Para dúvidas ou solicitações, escreva para <a className="underline" href="mailto:atendimento@trovr.com.br">atendimento@trovr.com.br</a>.</p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">O que coletamos</h2>
            <p className="mt-4">
              Quando você autoriza métricas opcionais, podemos registrar páginas visitadas, cliques,
              origem aproximada da visita, dispositivo e interações com conteúdos. Não usamos essas
              ferramentas para coletar deliberadamente dados sensíveis.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Formulários</h2>
            <p className="mt-4">
              Ao enviar a newsletter ou um pedido de contato ou serviço, tratamos os dados
              informados para responder à solicitação e prestar o serviço pedido. Não vendemos esses
              dados.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Atendimento e reservas</h2>
            <p className="mt-4">Usamos nome, contato, interesse na viagem e informações necessárias para responder ao seu pedido, preparar propostas e executar a reserva. O atendimento e a organização utilizam WhatsApp/Meta, Gmail, Notion e Make, conforme a função de cada ferramenta. Também conservamos os registros necessários para obrigações legais e exercício de direitos. Evitamos dados excessivos; informações de saúde, quando necessárias, são tratadas separadamente em canal reservado, com finalidade e fundamento específicos.</p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Pagamento e operadores</h2>
            <p className="mt-4">A cobrança das expedições utiliza o Asaas. Os dados financeiros completos são informados no ambiente do provedor; não envie número completo de cartão ou código de segurança pelo WhatsApp. Compartilhamos com operadores e fornecedores somente os dados necessários ao serviço contratado.</p>
            <p className="mt-4">Em viagens internacionais, a proposta e o aviso da reserva identificam o operador, o país e a finalidade do compartilhamento. O fundamento aplicável à transferência precisa ser definido antes do envio. O aceite da viagem não constitui autorização genérica para compartilhar quaisquer dados.</p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Grupo, imagem e futuras ofertas</h2>
            <p className="mt-4">O grupo de WhatsApp é opcional: os participantes podem ver contatos e informações de perfil dos demais. Quem preferir não entrar recebe os avisos essenciais individualmente. Marketing de novas viagens e uso publicitário de imagem, voz ou relato dependem de escolhas específicas e separadas. A reserva não exige autorização publicitária, e o consentimento pode ser revogado.</p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Guarda e seus direitos</h2>
            <p className="mt-4">Conservamos somente os dados necessários à finalidade, às obrigações legais e à comprovação de direitos, revisando a necessidade de guarda. Você pode solicitar confirmação do tratamento, acesso, correção e demais direitos aplicáveis pelo e-mail acima. A exclusão pode ter limites quando houver necessidade legal de conservação. Não utilizamos automaticamente dados de uma reserva em outros projetos da empresa.</p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Ferramentas de métricas</h2>
            <p className="mt-4">
              Podemos utilizar Netlify Web Analytics, Google Analytics e Microsoft Clarity para
              entender o desempenho e melhorar a experiência. Também utilizamos o Pixel da Meta
              para medir visitas e solicitações recebidas a partir dos anúncios e formar públicos
              de publicidade. Google Analytics, Clarity e o Pixel da Meta só são carregados depois
              do seu consentimento no site. O Pixel recebe eventos de navegação e de solicitação,
              além de informações técnicas do navegador; não enviamos nome, e-mail, orçamento
              ou respostas do formulário como parâmetros desses eventos.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Suas escolhas</h2>
            <p className="mt-4">
              Você pode recusar as métricas opcionais ou mudar sua decisão no botão “Privacidade”.
              Também pode solicitar informações, correção ou exclusão dos dados enviados pelos
              canais oficiais da Trovr.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">Atualizações</h2>
            <p className="mt-4">
              Esta política poderá ser atualizada para refletir mudanças no site ou nas ferramentas
              utilizadas. A data acima sempre indica a versão mais recente.
            </p>
          </section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
