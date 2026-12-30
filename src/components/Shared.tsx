import Image from "next/image";
import Link from "next/link";
import {
  FiActivity,
  FiArrowUpRight,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiShoppingBag,
  FiSmartphone,
} from "react-icons/fi";
export function Intro({
  tag,
  title,
  copy,
  pic,
}: {
  tag: string;
  title: string;
  copy: string;
  pic?: string;
}) {
  return (
    <section className="intro shell">
      <div>
        <small>{tag}</small>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {pic && (
        <div className="scene">
          <Image
            fill
            priority
            sizes="(max-width:760px) 92vw, 490px"
            src={`/Ilustrative/${pic}.png`}
            alt=""
          />
        </div>
      )}
    </section>
  );
}
export function CTA() {
  return (
    <section className="shell call">
      <h2>O que você quer construir?</h2>
      <Link className="btn" href="/contact">
        Conversar com a equipe <FiArrowUpRight />
      </Link>
    </section>
  );
}
const services = [
  [
    "Sistemas de gestão",
    "Conecte vendas, estoque e financeiro para evitar o lançamento da mesma informação em várias planilhas.",
    FiLayers,
  ],
  [
    "Sites e landing pages",
    "Mostre seu trabalho e dê ao visitante um caminho direto para pedir um orçamento.",
    FiGlobe,
  ],
  [
    "Automação com IA",
    "Organize solicitações e extraia dados de documentos, com revisão da equipe antes de ações importantes.",
    FiCpu,
  ],
  [
    "Lojas virtuais",
    "Reúna catálogo, carrinho e finalização de pedidos em uma experiência adaptada ao celular.",
    FiShoppingBag,
  ],
  [
    "Aplicativos",
    "Leve rotinas de campo, consultas e registros para dispositivos Android e iOS.",
    FiSmartphone,
  ],
  [
    "Evolução de software",
    "Identifique gargalos, corrija falhas e amplie sistemas que já fazem parte da rotina.",
    FiActivity,
  ],
] as const;
export function Services({ preview = false }: { preview?: boolean }) {
  return (
    <div className="tiles">
      {services.slice(0, preview ? 3 : 6).map(([title, copy, Icon]) => (
        <article key={title}>
          <Icon />
          <h3>{title}</h3>
          <p>{copy}</p>
          <Link
            className="more"
            href={preview ? `/Service#${title.split(" ")[0]}` : "/contact"}
          >
            {preview ? "Conhecer serviço" : "Pedir orçamento"} ↗
          </Link>
          {!preview && <span className="anchor" id={title.split(" ")[0]} />}
        </article>
      ))}
    </div>
  );
}
export function FAQ() {
  return (
    <section className="shell section">
      <h2>Dúvidas frequentes</h2>
      {[
        [
          "O que preciso para pedir um orçamento?",
          "Descreva o problema, quem usa o produto e o que precisa funcionar primeiro. Se houver um prazo, inclua a data.",
        ],
        [
          "Como é definido o prazo?",
          "A estimativa depende das telas, integrações e etapas de validação. Uma primeira versão com menos funções pode antecipar o teste com usuários.",
        ],
        [
          "Posso melhorar um sistema existente?",
          "Sim. Comece contando o que já funciona e onde a equipe encontra dificuldades. Evite enviar senhas ou informações de clientes.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Link className="more" href="/contact">
        Falar com a equipe ↗
      </Link>
    </section>
  );
}
