import { CTA, Intro } from "@/components/Shared";
import { meta } from "@/components/site";

export const metadata = meta("Processes");
export default function Page() {
  return (
    <>
      <Intro
        tag="Processos"
        title="Como uma ideia chega ao usuário."
        copy="Em cada etapa, uma decisão aproxima o produto da rotina de quem vai usá-lo."
        pic="processImage"
      />
      <section className="shell rows">
        <article>
          <h2>01 · Diagnóstico</h2>
          <p>
            Mapeamos o fluxo atual e definimos um objetivo observável, como
            reduzir o tempo entre um pedido e sua confirmação.
          </p>
        </article>
        <article>
          <h2>02 · Escopo</h2>
          <p>
            Separamos funções essenciais de melhorias futuras. A proposta
            registra entregas, dependências, orçamento e prazos.
          </p>
        </article>
        <article>
          <h2>03 · Protótipo</h2>
          <p>
            Organizamos as telas em um fluxo navegável. Sua equipe testa o
            caminho principal antes da implementação.
          </p>
        </article>
        <article>
          <h2>04 · Desenvolvimento</h2>
          <p>
            Implementamos as funções por etapas e apresentamos versões para
            validar regras, permissões e integrações.
          </p>
        </article>
        <article>
          <h2>05 · Publicação</h2>
          <p>
            Conferimos a navegação em diferentes telas, testamos os fluxos
            críticos e combinamos como acompanhar a operação após o lançamento.
          </p>
        </article>
      </section>
      <CTA />
    </>
  );
}
