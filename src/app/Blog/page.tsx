import Portfolio from "@/components/Portfolio";
import { CTA, Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("Blog");
export default function Page() {
  return (
    <>
      <Intro
        tag="Blog"
        title="Decisões de produto."
        copy="Guias curtos para quem planeja contratar, construir ou melhorar um sistema."
        pic=""
      />
      <div className="shell posts">
        <details>
          <summary>Como definir a primeira versão de um sistema</summary>
          <p>
            Escolha uma tarefa que alguém precisa concluir do início ao fim. Em
            uma confeitaria, pode ser receber o pedido com sabor, tamanho e data
            de retirada.
          </p>
          <p>
            Agora retire uma função por vez. Sem um programa de fidelidade, o
            pedido continua possível. Sem a data, a equipe precisa telefonar
            para o cliente. Essa diferença ajuda a definir prioridades.
          </p>
          <p>
            Teste o fluxo com três pedidos reais anonimizados. Registre onde foi
            necessário sair do sistema para terminar a tarefa.
          </p>
        </details>
        <details>
          <summary>Quando vale automatizar uma planilha?</summary>
          <p>
            Observe uma semana de uso. Conte quantas vezes alguém copia dados,
            procura a última versão ou corrige uma linha duplicada.
          </p>
          <p>
            Se o problema está nos nomes das colunas, padronize primeiro. Se
            dois setores precisam atualizar o mesmo pedido ao mesmo tempo, um
            sistema compartilhado pode resolver a disputa entre versões.
          </p>
          <p>
            Comece por uma etapa e compare o tempo e a quantidade de correções
            antes de ampliar a automação.
          </p>
        </details>
        <details>
          <summary>O que testar antes de publicar uma loja</summary>
          <p>
            Faça uma compra de teste no celular. Selecione uma variante, altere
            a quantidade, volte ao catálogo e confira se a sacola manteve suas
            escolhas.
          </p>
          <p>
            Tente também um cupom inválido e um produto sem estoque. A mensagem
            deve dizer como continuar sem obrigar o cliente a recomeçar.
          </p>
          <p>
            Por fim, compare o valor exibido na revisão com o registro recebido
            pela loja e confira o que acontece ao atualizar a confirmação.
          </p>
        </details>
      </div>
      <section className="shell section">
        <h2>Na prática</h2>
        <Portfolio preview />
      </section>
      <CTA />
    </>
  );
}
