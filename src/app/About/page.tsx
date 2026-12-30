import Link from "next/link";
import { CTA, Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("About");
export default function Page() {
  return (
    <>
      <Intro
        tag="Quem somos"
        title="Uma comunidade que virou estúdio."
        copy="A NextSolve Studio Vision nasceu em 2024 para conectar pessoas interessadas em desenvolvimento de software. O ponto de partida foi a troca de experiências entre programadores."
        pic="solution3"
      />
      <section className="shell rows">
        <article>
          <h2>O que nos reúne</h2>
          <p>
            Gostamos de entender como as pessoas trabalham. Uma planilha
            repetida em três setores ou um pedido que se perde no WhatsApp pode
            ser o começo de um projeto.
          </p>
        </article>
        <article>
          <h2>Como trabalhamos</h2>
          <p>
            Antes de escrever código, desenhamos o caminho que o usuário precisa
            percorrer. Com um protótipo em mãos, a equipe do cliente consegue
            apontar o que falta e o que pode sair.
          </p>
        </article>
        <article>
          <h2>O que entregamos</h2>
          <p>
            De uma página de vendas a um sistema de gestão, buscamos uma
            primeira versão que possa ser usada e avaliada por quem conhece a
            operação.
          </p>
        </article>
      </section>
      <div className="shell">
        <Link className="more" href="/Processes">
          Ver etapas de trabalho ↗
        </Link>
      </div>
      <CTA />
    </>
  );
}
