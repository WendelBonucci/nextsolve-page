import { Intro } from "@/components/Shared";
import { meta } from "@/components/site";

export const metadata = meta("Community");
export default function Page() {
  return (
    <>
      <Intro
        tag="Comunidade"
        title="Desenvolver em conjunto."
        copy="Um espaço no WhatsApp para compartilhar soluções, pedir opiniões sobre projetos e conhecer outros desenvolvedores."
        pic="slide-03"
      />
      <section className="shell rows">
        <article>
          <h2>Para começar</h2>
          <p>
            Apresente-se com seu nome, a tecnologia que está estudando e um
            projeto em que gostaria de receber sugestões.
          </p>
        </article>
        <article>
          <h2>Ao pedir ajuda</h2>
          <p>
            Explique o resultado esperado, o que aconteceu e o que já tentou.
            Oculte credenciais, dados de clientes e informações internas antes
            de enviar capturas de tela.
          </p>
        </article>
      </section>
      <section className="shell section">
        <a
          className="btn"
          href="https://chat.whatsapp.com/IdD1UPQBtkYJJDvJL7zXmy?s=cl&p=i&mlu=0&ilr=0"
        >
          Abrir convite no WhatsApp ↗
        </a>
        <p>
          Ao entrar no grupo, seu telefone poderá ficar visível para outros
          participantes.
        </p>
      </section>
    </>
  );
}
