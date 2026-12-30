import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Portfolio from "@/components/Portfolio";
import { CTA, Services } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("Home");
export default function Home() {
  return (
    <>
      <section className="cosmos">
        <div className="shell launch">
          <div className="orbit" aria-hidden="true">
            <div className="planet" />
            <div className="ring" />
            <div className="ring second" />
          </div>
          <div className="pitch">
            <small>NextSolve Studio Vision</small>
            <h1>
              Software feito
              <br />
              para <em>o seu negócio.</em>
            </h1>
            <p>
              Criamos sites, aplicativos e sistemas que conectam sua equipe,
              automatizam tarefas e aproximam seus clientes.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Iniciar projeto <FiArrowUpRight />
              </Link>
              <Link className="ghost" href="/Projects">
                Ver projetos
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="shell section">
        <div className="heading">
          <h2>O que fazemos</h2>
          <Link href="/Service">Todos os serviços ↗</Link>
        </div>
        <Services preview />
      </section>
      <section className="shell section">
        <div className="heading">
          <h2>Projetos em destaque</h2>
          <Link href="/Projects">Ver portfólio ↗</Link>
        </div>
        <Portfolio preview />
      </section>
      <section className="shell section">
        <small>Quem somos</small>
        <h2>Da comunidade ao estúdio</h2>
        <p>
          A NextSolve nasceu em 2024 para reunir desenvolvedores. Hoje,
          trabalhamos com empresas para transformar processos manuais em
          produtos digitais.
        </p>
        <Link className="more" href="/About">
          Conheça nossa história ↗
        </Link>
      </section>
      <CTA />
    </>
  );
}
