import Link from "next/link";
import { Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("Work");
export default function Page() {
  return (
    <>
      <Intro
        tag="Trabalhe conosco"
        title="Mostre como você resolve problemas."
        copy="Quer trabalhar com a NextSolve? Consulte oportunidades pelo LinkedIn ou apresente seu portfólio à equipe."
        pic="slide-01"
      />
      <section className="shell rows">
        <article>
          <h2>Escolha um projeto</h2>
          <p>
            Envie um link público para o trabalho que melhor representa suas
            habilidades. Conte qual parte você desenvolveu e como testou o
            resultado.
          </p>
        </article>
        <article>
          <h2>Mostre suas decisões</h2>
          <p>
            Explique um obstáculo técnico, as alternativas que considerou e a
            escolha que fez. Para projetos em equipe, destaque sua contribuição.
          </p>
        </article>
      </section>
      <section className="shell section actions">
        <Link className="btn" href="/contact">
          Apresentar portfólio ↗
        </Link>
        <a href="https://www.linkedin.com/company/next-solve-studio-vision/posts/?feedView=all">
          Acompanhar no LinkedIn ↗
        </a>
      </section>
    </>
  );
}
