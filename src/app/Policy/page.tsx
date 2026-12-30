import Link from "next/link";
import { Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("Policy");
export default function Page() {
  return (
    <>
      <Intro
        tag="Privacidade"
        title="Seus dados neste site."
        copy="Veja quais informações passam pelos canais da NextSolve e como entrar em contato sobre seus dados."
        pic=""
      />
      <section className="shell rows">
        <article>
          <h2>Contato</h2>
          <p>
            O formulário solicita nome, telefone, e-mail e mensagem para
            responder à solicitação. O EmailJS processa o envio à equipe. Evite
            incluir documentos, senhas ou informações sensíveis.
          </p>
        </article>
        <article>
          <h2>Navegação</h2>
          <p>
            Usamos Vercel Analytics para acompanhar visitas e páginas acessadas.
            A hospedagem pode processar informações técnicas da requisição, como
            endereço IP e navegador.
          </p>
        </article>
        <article>
          <h2>Serviços externos</h2>
          <p>
            Ao abrir um projeto, uma rede social ou o WhatsApp, passam a valer
            as práticas de privacidade do serviço acessado.
          </p>
        </article>
        <article>
          <h2>Solicitações</h2>
          <p>
            Para consultar, corrigir ou pedir a exclusão de informações, fale
            com a equipe e indique o canal e a data aproximada do contato. Você
            também pode solicitar detalhes sobre retenção e compartilhamento.
          </p>
        </article>
      </section>
      <section className="shell section">
        <Link className="btn" href="/contact">
          Falar sobre meus dados ↗
        </Link>
      </section>
    </>
  );
}
