import Portfolio from "@/components/Portfolio";
import { CTA, Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("Projects");
export default function Page() {
  return (
    <>
      <Intro
        tag="Portfólio"
        title="Projetos selecionados."
        copy="Explore interfaces para gestão, vendas e atendimento. Use os filtros para encontrar projetos do seu setor."
        pic=""
      />
      <section className="shell">
        <Portfolio />
      </section>
      <CTA />
    </>
  );
}
