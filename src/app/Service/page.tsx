import { CTA, FAQ, Intro, Services } from "@/components/Shared";
import { meta } from "@/components/site";

export const metadata = meta("Service");
export default function Page() {
  return (
    <>
      <Intro
        tag="Serviços"
        title="De um site a um sistema de gestão."
        copy="Escolha o ponto de partida pela tarefa que sua equipe precisa resolver."
        pic="solution2"
      />
      <section className="shell">
        <Services />
      </section>
      <FAQ />
      <CTA />
    </>
  );
}
