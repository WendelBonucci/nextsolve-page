import Form from "@/components/Form";
import { FAQ, Intro } from "@/components/Shared";
import { meta } from "@/components/site";
export const metadata = meta("contact");
export default function Page() {
  return (
    <>
      <div className="shell contact">
        <Intro
          tag="Contato"
          title="Vamos conversar?"
          copy="Conte o que precisa melhorar, quem vai usar a solução e se existe uma data importante. Para suporte, indique o projeto e descreva a dificuldade."
          pic=""
        />
        <Form />
      </div>
      <FAQ />
    </>
  );
}
